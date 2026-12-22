// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'
import { parseYamlDocuments, run } from '../../scripts/module-rules.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const capture = `
local direction, engine = arg[2], arg[3]
local db = {
    query = function(_, statement)
        local table_name = statement:match("table_info%('?([%w_]+)'?%)") or statement:match("table_name = '([^']+)'")
        assert(table_name, statement)
        for i = 4, #arg do
            if arg[i] == table_name then return { { name = "command_versions" } }, nil end
        end
        return {}, nil
    end,
    execute = function(_, statement)
        io.write(statement, "\\0"); return {}, nil
    end,
}
package.preload.migration = function()
    return { define = function(fn)
        migration = function(_, body) body() end
        database = function(dialect, body) if dialect == engine then body() end end
        up = function(body) if direction == "up" then body(db) end end
        down = function(body) if direction == "down" then body(db) end end
        fn()
    end }
end
dofile(arg[1])
`

async function migrationStatements(source, direction, engine = 'sqlite', present = []) {
  const result = await run('lua', ['-', resolve(root, 'src', source), direction, engine, ...present], {}, capture)
  return result.split('\0').filter(Boolean)
}

function statements(name, direction, engine, present) {
  return migrationStatements(`migrations/${name}.lua`, direction, engine, present)
}

test('Work retains the released migration IDs and binds every migration to the target database', async () => {
  const [work, migrations] = await parseYamlDocuments(await Promise.all([
    readFile(resolve(root, 'src/_index.yaml'), 'utf8'),
    readFile(resolve(root, 'src/migrations/_index.yaml'), 'utf8'),
  ]))
  const ids = migrations.entries.filter(entry => entry.meta?.type === 'migration')
    .map(entry => migrations.namespace + ':' + entry.name)
  for (const released of ['kickside.work.migrations:01_work', 'kickside.work.migrations:02_command_versions']) {
    assert.ok(ids.includes(released), `Missing released migration ${released}`)
  }
  const db = work.entries.find(entry => entry.name === 'target_db')
  const targets = db.targets.filter(target => target.entry.startsWith(migrations.namespace + ':'))
  for (const target of targets) assert.equal(target.path, '.meta.target_db', target.entry)
  assert.deepEqual(targets.map(target => target.entry).sort(), ids.sort())
})

test('Work creates and drops the final schema with an empty retention position', async () => {
  for (const engine of ['sqlite', 'postgres']) {
    const up = await statements('01_work', 'up', engine)
    assert.doesNotMatch(up.join('\n'), /command_versions/i)
    assert.doesNotMatch(up.join('\n'), /\b(?:INSERT INTO|ALTER TABLE|IF NOT EXISTS|PRAGMA|snapshot_seq)\b/i)
    for (const ddl of [
      "ui_app text NOT NULL DEFAULT ''",
      "described_digest text NOT NULL DEFAULT ''",
      'CREATE INDEX kickside_work_key_alias_endpoint ON kickside_work_key_alias (board_id, item_id, key)',
      'CREATE INDEX kickside_work_key_alias_destination ON kickside_work_key_alias (to_board_id, to_item_id)',
      'CREATE INDEX kickside_work_plugin_active ON kickside_work_plugin (board_id, plugin) WHERE active = 1',
    ]) {
      assert.ok(up.join('\n').toLowerCase().includes(ddl.toLowerCase()), `${engine} DDL must contain ${ddl}`)
    }
  }
  const up = await statements('01_work', 'up')
  const down = await statements('01_work', 'down')
  const result = await run('python3', ['-c', `
import json, sqlite3, sys
up, down = json.load(sys.stdin)
db = sqlite3.connect(':memory:')
for sql in up: db.execute(sql)
assert db.execute("SELECT COUNT(*) FROM kickside_work_retention").fetchone() == (0,)
db.execute("INSERT INTO kickside_work_board_meta (board_id, title, description, icon, applied_seq) VALUES ('board','Title','','',1)")
assert db.execute("SELECT ui_app FROM kickside_work_board_meta").fetchone() == ('',)
db.execute("UPDATE kickside_work_board_meta SET ui_app='fixture:tracker_ui'")
assert db.execute("SELECT ui_app FROM kickside_work_board_meta").fetchone() == ('fixture:tracker_ui',)
for sql in down: db.execute(sql)
print(json.dumps(db.execute("SELECT name FROM sqlite_master WHERE type='table' AND name LIKE 'kickside_work_%'").fetchall()))
`], {}, JSON.stringify([up, down]))
  assert.deepEqual(JSON.parse(result), [])
})

test('the forward migration skips installed columns on partial and repeated runs', async () => {
  for (const engine of ['sqlite', 'postgres']) {
    const present = ['kickside_work_board_meta']
    assert.deepEqual(await statements('02_command_versions', 'up', engine, present), [
      "ALTER TABLE kickside_work_board ADD COLUMN command_versions text NOT NULL DEFAULT '{}'",
    ])
    present.push('kickside_work_board')
    assert.deepEqual(await statements('02_command_versions', 'up', engine, present), [])
  }
})

test('the forward migration initializes command versions on a board installed by 01', async () => {
  for (const engine of ['sqlite', 'postgres']) {
    const upgrade = await statements('02_command_versions', 'up', engine)
    assert.deepEqual(upgrade, ['board_meta', 'board'].map(table =>
      `ALTER TABLE kickside_work_${table} ADD COLUMN command_versions text NOT NULL DEFAULT '{}'`))
  }
  const initial = await statements('01_work', 'up')
  const upgrade = await statements('02_command_versions', 'up')
  await run('python3', ['-c', `
import json, sqlite3, sys
initial, upgrade = json.load(sys.stdin)
db = sqlite3.connect(':memory:')
for sql in initial: db.execute(sql)
db.execute("""INSERT INTO kickside_work_board
  (board_id,key_prefix,generation,schema_version,compiled,digest,applied_seq,counter,tombstone_floor_seq,created_at,updated_at)
  VALUES ('board','WORK',1,1,'{}','digest',10,0,0,'2026','2026')""")
for sql in upgrade: db.execute(sql)
assert db.execute("SELECT applied_seq, command_versions FROM kickside_work_board WHERE board_id = 'board'").fetchone() == (10, '{}')
`], {}, JSON.stringify([initial, upgrade]))
})

test('an install created by Work 0.1.56 to 0.1.70 ends with the prefix and retention tables of a new one', async () => {
  const tables = ['kickside_work_prefix', 'kickside_work_retention']
  for (const engine of ['sqlite', 'postgres']) {
    assert.deepEqual(await statements('05_prefix_and_retention_columns', 'up', engine), [])
  }
  const initial = await statements('01_work', 'up')
  const upgrade = await statements('05_prefix_and_retention_columns', 'up', 'sqlite', tables)
  await run('python3', ['-c', `
import json, sqlite3, sys
initial, upgrade = json.load(sys.stdin)
def shape(db):
    out = {}
    for table in ('kickside_work_prefix', 'kickside_work_retention'):
        sql, = db.execute('SELECT sql FROM sqlite_master WHERE name=?', (table,)).fetchone()
        out[table] = (db.execute('PRAGMA table_xinfo(' + table + ')').fetchall(), sql.count('CHECK'), sql.rstrip().endswith('STRICT'),
            db.execute("SELECT name, sql FROM sqlite_master WHERE type='index' AND sql IS NOT NULL AND tbl_name=?", (table,)).fetchall())
    return out
fresh = sqlite3.connect(':memory:')
for sql in initial: fresh.execute(sql)
db = sqlite3.connect(':memory:')
for sql in initial: db.execute(sql)
for sql in ('DROP TABLE kickside_work_prefix', 'DROP TABLE kickside_work_retention',
    'CREATE TABLE kickside_work_prefix (prefix TEXT NOT NULL PRIMARY KEY, board_id TEXT NOT NULL, claimed_seq INTEGER NOT NULL, claim_version INTEGER NOT NULL) STRICT',
    'CREATE INDEX kickside_work_prefix_board ON kickside_work_prefix (board_id)',
    """CREATE TABLE kickside_work_retention (owner_id TEXT NOT NULL PRIMARY KEY, orphan_after TEXT NOT NULL, board_after TEXT NOT NULL,
        inclusive INTEGER NOT NULL, board_scan TEXT NOT NULL CHECK (board_scan IN ('all','pending')), board_through TEXT,
        discovery_turn INTEGER NOT NULL DEFAULT 0, pending_page_budget INTEGER NOT NULL DEFAULT 0 CHECK (pending_page_budget >= 0)) STRICT""",
    """INSERT INTO kickside_work_board (board_id,key_prefix,generation,schema_version,compiled,digest,applied_seq,counter,tombstone_floor_seq,created_at,updated_at)
        VALUES ('board','WORK',1,1,'{}','digest',10,2,0,'2026','2026')""",
    "INSERT INTO kickside_work_prefix VALUES ('WORK','board',4,1), ('OLD','board',2,3), ('GONE','deleted',5,1)",
    "INSERT INTO kickside_work_retention VALUES ('work','M','board',1,'pending','last',7,40)"):
    db.execute(sql)
for sql in upgrade: db.execute(sql)
assert shape(db) == shape(fresh), (shape(db), shape(fresh))
assert db.execute('SELECT * FROM kickside_work_prefix ORDER BY prefix').fetchall() == [('OLD','board',2,None), ('WORK','board',4,None)]
assert db.execute('SELECT * FROM kickside_work_retention').fetchall() == [('work','board',1,'pending','last',7,40)]
`], {}, JSON.stringify([initial, upgrade]))
})

test('purged comments and incoming board links have bounded ordered seeks on a populated board', async () => {
  const initial = await statements('01_work', 'up')
  const result = await run('python3', ['-c', `
import json,sqlite3,sys
initial=json.load(sys.stdin)
db=sqlite3.connect(':memory:')
for sql in initial: db.execute(sql)
for i in range(20000):
 db.execute("INSERT INTO kickside_work_comment (board_id,comment_id,item_id,body,mentions,author,version,deleted,created_at) VALUES (?,?,?,?,?,?,1,?,?)",('board',f'c{i:06d}','unrelated','body','[]','fixture',i%2,'2000'))
db.execute("INSERT INTO kickside_work_comment (board_id,comment_id,item_id,body,mentions,author,version,deleted,created_at) VALUES ('board','z-dead','purged','body','[]','fixture',1,0,'2000')")
for i in range(20000):
 db.execute("INSERT INTO kickside_work_link VALUES (?,?,?,?,?,?,?)",('source',f'link{i:06d}','relates','unrelated','target','2000',1))
for source in ('a','b'):
 for kind in ('blocks','relates'):
  db.execute("INSERT INTO kickside_work_link VALUES (?,?,?,?,?,?,?)",(source,'same',kind,'target-board','target-item','2000',1))
db.commit()
query='SELECT comment_id FROM kickside_work_comment WHERE board_id=$1 AND item_id=$2 ORDER BY comment_id LIMIT $3'
plans=[]
for analyzed in (False,True):
 if analyzed: db.execute('ANALYZE')
 plan=db.execute('EXPLAIN QUERY PLAN '+query,('board','purged',100)).fetchall()
 plans.append(plan)
 assert not any('TEMP B-TREE' in row[3] for row in plan),plan
 assert any('board_id=? AND item_id=?' in row[3] for row in plan),plan
 ticks=[0]
 def tick(): ticks[0]+=1;return 0
 db.set_progress_handler(tick,1)
 assert db.execute(query,('board','purged',100)).fetchall()==[('z-dead',)]
 db.set_progress_handler(None,0)
 assert ticks[0]<100, ticks
 deleted='SELECT comment_id FROM kickside_work_comment WHERE board_id=$1 AND deleted>0 AND deleted<=$2 ORDER BY deleted,comment_id LIMIT $3'
 plan=db.execute('EXPLAIN QUERY PLAN '+deleted,('board',2026,100)).fetchall()
 assert not any('TEMP B-TREE' in row[3] for row in plan),plan
 assert any('kickside_work_comment_deleted' in row[3] for row in plan),plan
 incoming='SELECT board_id,from_id,type,to_board_id,to_id FROM kickside_work_link WHERE to_board_id=$1 ORDER BY to_id,board_id,from_id,type LIMIT $2'
 plan=db.execute('EXPLAIN QUERY PLAN '+incoming,('target-board',3)).fetchall()
 assert not any('TEMP B-TREE' in row[3] for row in plan),plan
 assert any('kickside_work_link_target' in row[3] and 'to_board_id=?' in row[3] for row in plan),plan
 rows=db.execute(incoming,('target-board',3)).fetchall()
 assert len(rows)==3 and len(set(rows))==3
print(json.dumps(plans))
`], {}, JSON.stringify(initial))
  assert.ok(JSON.parse(result).length === 2)
})

// Tie-heavy populations expose a partial ORDER BY index even with LIMIT 1.
test('every age-retention class has a populated eligibility and complete-order seek', async () => {
  const { readFile } = await import('node:fs/promises')
  const initial = await statements('01_work', 'up')
  const result = await run('python3', ['-c', `
import json,sqlite3,sys
initial=json.load(sys.stdin)
db=sqlite3.connect(':memory:')
for sql in initial: db.execute(sql)
def insert(table,values):
 cols=db.execute('PRAGMA table_info(kickside_work_'+table+')').fetchall()
 payload={c[1]:(0 if c[2].upper() in ('INTEGER','BIGINT') else '') for c in cols if c[3] and c[4] is None}
 payload.update(values)
 db.execute('INSERT INTO kickside_work_'+table+' ('+','.join(payload)+') VALUES ('+','.join('?' for _ in payload)+')',list(payload.values()))
insert('board',dict(board_id='board',generation=30000))
for n in range(20000):
 key=f'{n:06d}'
 insert('change',dict(board_id='board',at='2000',seq=1,n=n,kind='field',subject='i:'+key))
 insert('receipt',dict(board_id='board',at='2000',seq=n,command_key='plain/'+key))
 insert('key_alias',dict(board_id='board',at='2000',key=key))
 insert('interval',dict(board_id='board',ended_at='2000',item_id=key,field_id=1,start_seq=1))
 insert('generation',dict(board_id='board',applied_at='2000',generation=n))
 insert('approval',dict(board_id='board',at='2000',item_id=key,visit=1,actor='fixture'))
 insert('stage_run',dict(board_id='board',started='2000',item_id=key,visit=1,attempt=1))
 insert('job',dict(board_id='board',failed_at='2000',job_id=key,status='failed',job_type='migration'))
 insert('visibility',dict(board_id='board',at='2000',seq=n,item_id=key))
 insert('item',dict(board_id='baseline',item_id=key,number=n,life='live'))
 insert('visibility',dict(board_id='baseline',item_id=key,seq=n,at='2000'))
 insert('item',dict(board_id='board',item_id=key,number=n,life='purged',life_at='2000',purge_pending=0))
 insert('comment',dict(board_id='board',comment_id=key,item_id=key,deleted=1,edited_at='2000'))
 insert('operation',dict(board_id='board',operation_id=key,key=key,kind='bulk',status='done',actor_context=json.dumps(dict(captured_at='2000-01-01T00:00:00Z'))))
queries=[
 ('change','board_id=? AND at<?','at,seq,n'),
 ('receipt','board_id=? AND seq<=?','seq,command_key'),
 ('key_alias','board_id=? AND at<?','at,key'),
 ('interval','board_id=? AND ended_at<?','ended_at,item_id,field_id,start_seq'),
 ('generation',"board_id=? AND applied_at<? AND generation<(SELECT generation FROM kickside_work_board WHERE board_id='board') AND NOT EXISTS (SELECT 1 FROM kickside_work_item i WHERE i.board_id='board' AND i.life IN ('live','trashed') AND i.process_generation<=kickside_work_generation.generation) AND NOT EXISTS (SELECT 1 FROM kickside_work_job j WHERE j.board_id='board' AND j.status BETWEEN 'pending' AND 'running')",'applied_at,generation'),
 ('approval',"board_id=? AND at<? AND NOT EXISTS (SELECT 1 FROM kickside_work_item i WHERE i.board_id='board' AND i.item_id=kickside_work_approval.item_id AND i.life<>'purged' AND COALESCE(json_extract(i.process_data,'$.visit'),i.visit)=kickside_work_approval.visit)",'at,item_id,visit,actor'),
 ('stage_run',"board_id=? AND COALESCE(finished,started)<? AND NOT EXISTS (SELECT 1 FROM kickside_work_item i WHERE i.board_id='board' AND i.item_id=kickside_work_stage_run.item_id AND i.life<>'purged')",'COALESCE(finished,started),item_id,visit,attempt'),
 ('job',"board_id=? AND status='failed' AND job_type NOT IN ('reindex','recompute') AND failed_at<?",'failed_at,job_id'),
 ('visibility','board_id=? AND seq>0 AND at<?','seq,item_id'),
 ('item',"board_id=? AND life='purged' AND purge_pending=0 AND life_at<?",'life_at,item_id'),
 ('comment','board_id=? AND deleted>0 AND deleted<=?','deleted,comment_id'),
 ('operation',"board_id=? AND status IN ('done','cancelled','failed') AND (substr(json_extract(actor_context, '$.captured_at'), 1, 19) || '.000000000Z')<?","(substr(json_extract(actor_context, '$.captured_at'), 1, 19) || '.000000000Z'),operation_id"),
]
plans=[]
for analyzed in (False,True):
 if analyzed: db.execute('ANALYZE')
 for table,where,order in queries:
  sql='SELECT * FROM kickside_work_'+table+' WHERE '+where+' ORDER BY '+order+' LIMIT 1'
  args=('board',20000 if table=='receipt' else '2026')
  plan=db.execute('EXPLAIN QUERY PLAN '+sql,args).fetchall()
  assert not any('TEMP B-TREE' in row[3] for row in plan),(table,plan)
  ticks=[0]
  def tick(): ticks[0]+=1;return 0
  db.set_progress_handler(tick,1)
  assert len(db.execute(sql,args).fetchall())==1,table
  db.set_progress_handler(None,0)
  assert ticks[0]<1000,(table,ticks,plan)
  plans.append([table,analyzed,ticks[0],plan])
print(json.dumps(plans))
`], {}, JSON.stringify(initial))
  assert.equal(JSON.parse(result).length,24)
})

test('PostgreSQL initial schema supplies complete populated ordered indexes',
  {skip: !process.env.WORK_MIGRATION_POSTGRES}, async () => {
    const initial = await statements('01_work','up','postgres')
    const schema = `work_age_${process.pid}`
    async function psql(script) {
      const args=['exec','-i',process.env.WORK_MIGRATION_PG_CONTAINER || 'kickside-test-pg','psql','-X','-qAt','-v','ON_ERROR_STOP=1','-U','kickside','-d','kickside_test_work']
      return process.env.WORK_MIGRATION_SSH ? run('ssh',[process.env.WORK_MIGRATION_SSH,'docker',...args],{},script) : run('docker',args,{},script)
    }
    const key="lpad(n::text,6,'0')"
    const at="'2000'"
    const tables=[
      ['change',{seq:'1',n:'n',at}],
      ['receipt',{command_key:key,at,seq:'n'}],
      ['key_alias',{key,at}],
      ['interval',{item_id:key,ended_at:at}],
      ['generation',{generation:'n',applied_at:at}],
      ['approval',{item_id:key,at}],
      ['stage_run',{item_id:key,started:at}],
      ['job',{job_id:key,status:"'failed'",job_type:"'migration'",failed_at:at}],
      ['item',{item_id:key,number:'n',life:"'purged'",life_at:at}],
      ['comment',{comment_id:key,deleted:'1',edited_at:at}],
      ['operation',{operation_id:key,key,kind:"'bulk'",status:"'done'",actor_context:`'${JSON.stringify({captured_at:'2000-01-01T00:00:00Z'})}'`}],
    ].map(([name,values])=>({name:`kickside_work_${name}`,values:{board_id:"'board'",...values}}))
    const queries=[
      ['change',"at<'2026'",'at,seq,n','change_at'],
      ['receipt','seq<=20000','seq,command_key','receipt_expiry'],
      ['key_alias',"at<'2026'",'at,key','key_alias_expiry'],
      ['interval',"ended_at<'2026'",'ended_at,item_id,field_id,start_seq','interval_expiry'],
      ['generation',"applied_at<'2026'",'applied_at,generation','generation_expiry'],
      ['approval',"at<'2026'",'at,item_id,visit,actor','approval_age'],
      ['stage_run',"COALESCE(finished,started)<'2026'",'COALESCE(finished,started),item_id,visit,attempt','stage_run_age'],
      ['job',"status='failed' AND job_type NOT IN ('reindex','recompute') AND failed_at<'2026'",'failed_at,job_id','job_failed'],
      ['item',"life='purged' AND purge_pending=0 AND life_at<'2026'",'life_at,item_id','item_expiry'],
      ['comment',"deleted>0 AND deleted<=2026",'deleted,comment_id','comment_deleted'],
      ['operation',"status IN ('done','cancelled','failed') AND (substr((actor_context::jsonb ->> 'captured_at'), 1, 19) || '.000000000Z')<'2026'","(substr((actor_context::jsonb ->> 'captured_at'), 1, 19) || '.000000000Z'),operation_id",'operation_expiry'],
      ['visibility',"seq>0 AND at<'2026'",'seq,item_id','visibility_floor'],
    ]
    await psql(`CREATE SCHEMA ${schema};`)
    try {
      await psql(`SET search_path TO ${schema}; ${initial.join(';')};
DO $fixture$
DECLARE entry jsonb; columns text; expressions text;
BEGIN
FOR entry IN SELECT value FROM jsonb_array_elements($seed$${JSON.stringify(tables)}$seed$::jsonb)
LOOP
 SELECT string_agg(quote_ident(column_name),',' ORDER BY ordinal_position),
        string_agg(COALESCE(entry->'values'->>column_name,CASE WHEN data_type IN ('bigint','integer','smallint') THEN '0' ELSE quote_literal('') END),',' ORDER BY ordinal_position)
 INTO columns,expressions FROM information_schema.columns
 WHERE table_schema=current_schema() AND table_name=entry->>'name'
 AND ((is_nullable='NO' AND column_default IS NULL) OR entry->'values' ? column_name);
 EXECUTE format('INSERT INTO %I (%s) SELECT %s FROM generate_series(1,20000) n',entry->>'name',columns,expressions);
END LOOP;
END $fixture$;
INSERT INTO kickside_work_visibility SELECT 'board',lpad(n::text,6,'0'),n,'{}','2000' FROM generate_series(1,20000) n;
`)
      for (const analyzed of [false,true]) {
        if(analyzed) await psql(`SET search_path TO ${schema}; ANALYZE;`)
        for(const [name,where,order,index] of queries) {
          const plan=await psql(`SET search_path TO ${schema}; EXPLAIN SELECT * FROM kickside_work_${name} WHERE board_id='board' AND ${where} ORDER BY ${order} LIMIT 1;`)
          assert.match(plan,new RegExp(`kickside_work_${index}`),`${name}: ${plan}`)
          assert.doesNotMatch(plan,/Sort|Seq Scan/,`${name}: ${plan}`)
        }
      }
      const kept=await psql(`SET search_path TO ${schema}; SELECT COUNT(*) FROM kickside_work_change; SELECT indexdef FROM pg_indexes WHERE schemaname='${schema}' AND indexname='kickside_work_change_at';`)
      assert.match(kept,/20000/);assert.match(kept,/\(board_id, at, seq, n\)/)
    } finally { await psql(`DROP SCHEMA ${schema} CASCADE;`) }
  })


// Execute the actual candidate SQL builder and collection declarations under Lua;
// measure rows inspected against retained populations, not merely returned rows.
