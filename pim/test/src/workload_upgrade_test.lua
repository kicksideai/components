-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local sql = require("sql")
local json = require("json")
local funcs = require("funcs")
local uuid = require("uuid")

return {run = test.run_cases(function()
    test.describe("PIM outstanding workload upgrade", function()
        test.it("restores a merge and an unfinished model release at its current scan position", function()
            local catalog, owner, job = uuid.v7(), uuid.v7(), uuid.v7()
            local actor = {kind = "user", id = owner}
            local prior = assert(json.encode({version = 2, principal = actor, authorized_by = actor,
                credential_id = uuid.v7(), captured_at = "2024-01-15T09:30:00Z"}))
            local db = assert(sql.get("app:db"))
            assert(db:execute([[CREATE TABLE IF NOT EXISTS kickside_mcp_credentials
                (credential_id TEXT PRIMARY KEY,actor_id TEXT NOT NULL,whitelist_json TEXT NOT NULL)]]))
            assert(db:execute([[INSERT INTO kickside_pim_merge
                (catalog_id,vocabulary,from_code,into_code,identity,requested_by,created_at)
                VALUES ($1,'colors','red','rouge',$2,$3,'2024-01-15T09:30:00Z')]],{catalog,prior,owner}))
            assert(db:execute([[INSERT INTO kickside_pim_release_job
                (catalog_id,request_id,model_id,version,root,identity,job_id,after_product,status)
                VALUES ($1,'req','model',1,1,$2,$3,'product-99','queued')]],{catalog,prior,job}))
            db:release()
            for _, migration in ipairs({"03_merge_authority","04_release_authority"}) do
                for _, direction in ipairs({"up", "down"}) do
                    local result = assert(funcs.call("kickside.pim.migrations:" .. migration,
                        {database_id = "app:db", id = uuid.v7(), direction = direction}))
                    test.eq(result.status, "complete", tostring(result.error))
                end
            end
            db = assert(sql.get("app:db"))
            local merges = assert(db:query("SELECT identity,into_code FROM kickside_pim_merge WHERE catalog_id=$1",{catalog}))
            local releases = assert(db:query("SELECT identity,job_id,after_product FROM kickside_pim_release_job WHERE catalog_id=$1",{catalog}))
            db:release()
            for _, row in ipairs({merges[1],releases[1]}) do
                local restored = assert(json.decode(row.identity))
                test.eq(restored.principal.id, owner)
                test.eq(restored.authorized_by.id, owner)
                test.is_nil(restored.credential_id)
            end
            test.eq(merges[1].into_code,"rouge")
            test.eq(releases[1].job_id,job)
            test.eq(releases[1].after_product,"product-99")
        end)
        test.it("preserves the admitted subtree when historical release and merge intents reach storage", function()
            local h = require("fixture").catalog()
            local catalog, owner, credential = h.id, h.actor:id(), uuid.v7()
            local actor = {kind = "user", id = owner}
            local prior = {version = 2, principal = actor, authorized_by = actor,
                credential_id = credential, captured_at = "2024-05-01T00:00:00Z"}
            local db = assert(sql.get("app:db"))
            assert(db:execute([[CREATE TABLE IF NOT EXISTS kickside_mcp_credentials
                (credential_id TEXT PRIMARY KEY,actor_id TEXT NOT NULL,whitelist_json TEXT NOT NULL)]]))
            local placement = assert(db:query("SELECT CAST(path AS text) AS path FROM kickside_components WHERE component_id=$1", {catalog}))[1]
            assert(db:execute("INSERT INTO kickside_mcp_credentials (credential_id,actor_id,whitelist_json) VALUES ($1,$2,$3)",
                {credential, uuid.v7(), assert(json.encode({catalog}))}))
            local releases, merges = require("release_job_repo"), require("merge_repo")
            local body = {request_id = "late-release", product_id = "model", version = 1, root = true, identity = prior}
            local tx = assert(db:begin())
            local recorded, restore_err = releases.insert(tx, catalog, body, uuid.v7())
            test.is_nil(recorded)
            test.is_true(errors.is(restore_err, errors.PERMISSION_DENIED), tostring(restore_err))
            assert(tx:rollback())
            assert(db:execute("UPDATE kickside_mcp_credentials SET actor_id=$1 WHERE credential_id=$2", {owner, credential}))
            tx = assert(db:begin())
            assert(releases.insert(tx, catalog, body, uuid.v7()))
            assert(merges.record(tx, {catalog_id = catalog, vocabulary = "color", from = "red",
                into = "rouge", identity = prior, requested_by = owner, created_at = prior.captured_at}))
            assert(tx:commit())
            assert(db:execute("DELETE FROM kickside_mcp_credentials WHERE credential_id=$1", {credential}))
            local release = assert(releases.get(db, catalog, "late-release"))
            local merge = assert(merges.get(db, catalog, "color", "red"))
            db:release()
            for _, row in ipairs({release, merge}) do
                test.eq(row.identity.principal.id, owner)
                test.eq(row.identity.authorized_by.id, owner)
                test.is_nil(row.identity.credential_id)
                test.eq(row.identity.workload_scope.kind, "mcp")
                test.eq(#row.identity.workload_scope.prefixes, 1)
                test.eq(row.identity.workload_scope.prefixes[1], placement.path)
            end
            test.eq(prior.credential_id, credential)
        end)
    end)
end)}
