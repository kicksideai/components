// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parse } from "../ui/node_modules/yaml/dist/index.js";

const read = (file) =>
  readFileSync(new URL("../" + file, import.meta.url), "utf8");
const entries = parse(read("src/_index.yaml")).entries;
const policies = parse(read("src/security/_index.yaml")).entries;
const byName = (name) => entries.find((x) => x.name === name);
const policy = (name) => policies.find((x) => x.name === name);
const ids = (name) => policy(name).policy.resources;

test("one Docker entry and one lazy component served by the embedded bundle", () => {
  const nav = entries.filter((e) => e.meta?.type === "ui.nav_item");
  const views = entries.filter((e) => e.meta?.type === "view.component");
  assert.equal(nav.length, 1);
  assert.equal(views.length, 1);
  const view = views[0].meta;
  assert.equal(nav[0].access, "kickside.docker:page");
  assert.equal(nav[0].meta.component_tag, view.tag_name);
  assert.equal(nav[0].meta.path, "/docker");
  assert.equal(
    JSON.parse(read("static/wippy-meta.json")).wippy.tagName,
    view.tag_name,
  );
  assert.equal(byName("ui_static").path, "/" + view.base_path);
  const entry = read("static/" + view.entry_point);
  assert.match(entry, /as webComponent/);
  assert.match(entry, /import\.meta\.url/);
  assert.match(entry, /from "@wippy-fe\/proxy"/);
  const lazy = entry.match(/import\("\.\/(App-[^"]+\.js)"\)/);
  assert.ok(lazy);
  assert.doesNotMatch(entry, /from ["']\.\//);
  assert.doesNotMatch(read("static/" + lazy[1]), /["']\.\/index\.js/);
});

test("Member composition cannot discover Docker without explicit View Docker", () => {
  const publicPolicies = policies.filter((p) => !p.meta.private);
  assert.deepEqual(publicPolicies.map((p) => p.name).sort(), [
    "module_access",
    "operation_exec",
    "operation_logs",
    "operation_manage",
    "operation_operate",
  ]);
  for (const p of publicPolicies) {
    assert.equal(p.meta.intent, "module_management");
    assert.deepEqual(p.groups, []);
    assert.ok(p.meta.title);
    assert.ok(p.meta.comment);
  }
  assert.deepEqual(policy("module_access").meta.includes, [
    "kickside.docker.security:page_access",
  ]);
  assert.deepEqual(ids("page_access").sort(), [
    "kickside.docker:inventory.endpoint",
    "kickside.docker:page",
    "kickside.docker:ui_static",
  ]);
  assert.ok(ids("module_access").includes("kickside.docker:nav"));
});

test("distinct grants protect all writes, commands and log reads on the authenticated router", () => {
  const endpoints = entries.filter((e) => e.kind === "http.endpoint");
  assert.equal(endpoints.length, 5);
  for (const e of endpoints) {
    const id = "kickside.docker:" + e.name;
    assert.ok(
      byName("api_router").targets.some(
        (t) => t.entry === id && t.path === ".meta.router",
      ),
    );
    assert.equal(e.method, e.func === "inventory" ? "GET" : "POST");
    if (e.func !== "inventory")
      assert.deepEqual(ids("operation_" + e.func), [id]);
    assert.equal(byName(e.func).method, e.func);
  }
  for (const p of policies)
    assert.ok(p.policy.resources.every((x) => !x.includes("*")));
  assert.deepEqual(ids("local_socket"), ["/var/run/docker.sock"]);
  assert.equal(policy("local_socket").meta.service_only, true);
  assert.equal(byName("engines").default, "{}");
});
