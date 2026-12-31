const fs = require('node:fs/promises');
const path = require('node:path');
const mysql = require('mysql2/promise');
const { splitStatements } = require('../src/database/migrations.cjs');
let current = '';
(async () => {
  if (!process.env.MYSQL_URL) throw Error('MYSQL_URL required: select a dedicated staging database');
  const connection=await mysql.createConnection(process.env.MYSQL_URL);
  try {
    await connection.execute('CREATE TABLE IF NOT EXISTS schema_migrations (name VARCHAR(191) NOT NULL PRIMARY KEY, applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB');
    const dir=path.join(__dirname,'../migrations');
    for(const name of (await fs.readdir(dir)).filter(n=>n.endsWith('.sql')).sort()) {
      const [rows]=await connection.execute('SELECT name FROM schema_migrations WHERE name = ?',[name]);
      if(rows.length) continue;
      current=name;
      for(const statement of splitStatements(await fs.readFile(path.join(dir,name),'utf8'))) await connection.query(statement);
      await connection.execute('INSERT INTO schema_migrations (name) VALUES (?)',[name]);
      console.log('Applied',name);
    }
  } finally {await connection.end();}
})().catch(error=>{console.error('Migration failed'+(current&&' in '+current)+(error.code?' ('+error.code+')':'')+'; check database access and schema');process.exitCode=1;});
