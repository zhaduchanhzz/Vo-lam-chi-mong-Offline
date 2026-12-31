// Run only against an isolated database: MYSQL_TEST_URL=... node --test server/tests/mysql.integration.cjs
const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs/promises');const path=require('node:path');
const {spawn}=require('node:child_process');const {once}=require('node:events');
const {MysqlStore}=require('../src/database/mysql.cjs');const {splitStatements}=require('../src/database/migrations.cjs');
test('MySQL schema, bulk save, reload, revision conflict and rollback',{skip:!process.env.MYSQL_TEST_URL},async()=>{
 const store=MysqlStore.connect(process.env.MYSQL_TEST_URL),other=MysqlStore.connect(process.env.MYSQL_TEST_URL);
 try {
  const migration=await fs.readFile(path.join(__dirname,'../migrations/001_state.sql'),'utf8');
  for(const sql of splitStatements(migration))await store.pool.query(sql);
  const initial=await store.load();assert.equal(initial.roles.length,0);await other.load();
  const snapshot={next:100003,roles:[{id:100001,account:'a',name:'A',scene:20001,x:85,known:{}},{id:100002,account:'b',name:'B',scene:20001,x:86}]};
  await store.write(snapshot);assert.deepEqual(await store.load(),snapshot);
  await assert.rejects(other.write({...snapshot,next:999}),/Stale writer/);
  assert.deepEqual(await store.load(),snapshot);
  const [plan]=await store.pool.execute('EXPLAIN SELECT id FROM characters WHERE account = ?',['a']);
  assert.equal(plan[0].key,'idx_character_account');
  await assert.rejects(store.write({next:100004,roles:[{id:100003,account:'c',name:'C',scene:20001},{id:100004,account:'d',scene:20001}]}));
  assert.deepEqual(await store.load(),snapshot);
 }finally{await store.close();await other.close();}
});
test('a role deleted in the admin panel stays deleted after a restart on MySQL',{skip:!process.env.MYSQL_TEST_URL,timeout:30000},async()=>{
 const dir=await fs.mkdtemp(path.join(require('node:os').tmpdir(),'mct-mysql-')); // the admin audit log lands beside STATE_FILE
 const root=path.join(__dirname,'../..'),port=32197,token='integration-admin-token',env={...process.env,MYSQL_URL:process.env.MYSQL_TEST_URL,REDIS_URL:'',ADMIN_REMOTE:'',ADMIN_LOCAL:'',ADMIN_TOKEN:token,OPEN_LOGIN:'1',OFFLINE:'1',PORT:String(port),STATE_FILE:path.join(dir,'state.json')};
 const setup=MysqlStore.connect(process.env.MYSQL_TEST_URL);
 try{for(const file of ['001_state.sql','002_accounts.sql'])for(const sql of splitStatements(await fs.readFile(path.join(root,'server/migrations',file),'utf8')))await setup.pool.query(sql);}finally{await setup.close();}
 const start=async()=>{const child=spawn(process.execPath,['server/index.cjs'],{cwd:root,env,stdio:['ignore','pipe','inherit']});
  await Promise.race([once(child.stdout,'data'),once(child,'exit').then(()=>{throw Error('server did not start');})]);
  return async()=>{if(child.exitCode===null){const exit=once(child,'exit');child.kill();await exit;}};};
 const post=async(route,body)=>{const res=await fetch(`http://127.0.0.1:${port}/${route}`,{method:'POST',headers:{authorization:'Bearer '+token,'x-vlcm-admin':'1','content-type':'application/json'},body:JSON.stringify(body)});return{status:res.status,body:await res.json()};};
 const list=async()=>{const {body}=await post('api/login',{account:'delete-test'});return{token:body.token,ids:(await post('api/role/list',{token:body.token})).body.roles.map(r=>r.id)};};
 let stop=await start();
 try{
  const session=(await list()).token;
  const keep=(await post('api/role/create',{token:session,name:'Giữ Lại',party:1,head:10})).body.role;
  const gone=(await post('api/role/create',{token:session,name:'Bị Xóa',party:1,head:10})).body.role;
  await stop();stop=await start();
  const before=(await list()).ids;assert.ok(before.includes(keep.id)&&before.includes(gone.id));
  assert.equal((await post(`admin-api/roles/${gone.id}/delete`,{confirmName:'Bị Xóa'})).status,200);
  await stop();stop=await start();
  const after=(await list()).ids;assert.ok(after.includes(keep.id));assert.ok(!after.includes(gone.id),'deleted role came back');
 }finally{await stop();await fs.rm(dir,{recursive:true,force:true});}
});
