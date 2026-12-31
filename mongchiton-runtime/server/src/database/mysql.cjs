const mysql = require('mysql2/promise');
class MysqlStore {
  constructor(pool) { this.pool = pool; this.revision = null; this.deleted = new Set(); }
  static connect(url) {
    return new MysqlStore(mysql.createPool({ uri: url, connectionLimit: 4, waitForConnections: true, queueLimit: 32, connectTimeout: 5000, enableKeepAlive: true }));
  }
  async load() {
    const connection = await this.pool.getConnection();
    try {
      await connection.query('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ');
      await connection.beginTransaction();
      const [meta] = await connection.execute('SELECT next_role_id, revision FROM game_state_meta WHERE id = 1');
      if (meta.length !== 1) throw Error('Missing migrations');
      const [rows] = await connection.execute('SELECT state_json FROM characters ORDER BY id');
      await connection.commit();
      this.revision = Number(meta[0].revision);
      return { next: meta[0].next_role_id, roles: rows.map(r => typeof r.state_json === 'string' ? JSON.parse(r.state_json) : r.state_json) };
    } catch (error) { await connection.rollback(); throw error; }
    finally { connection.release(); }
  }
  // Records an explicit deletion for the next write(). A role that is merely missing from a snapshot is
  // never deleted, so an empty or partial snapshot cannot wipe the table.
  deleteRole(id) { this.deleted.add(id); }
  async write(snapshot) {
    // Fixed before the first await: a role deleted while this write runs belongs to the next one,
    // whose snapshot no longer holds it.
    const deleted = [...this.deleted];
    const connection = await this.pool.getConnection();
    try {
      await connection.beginTransaction();
      const [rows] = await connection.execute('SELECT revision FROM game_state_meta WHERE id = 1 FOR UPDATE');
      if (Number(rows[0]?.revision) !== this.revision) throw Error('Stale writer revision');
      const revision = this.revision + 1;
      for (let offset = 0; offset < snapshot.roles.length; offset += 100) {
        const batch = snapshot.roles.slice(offset,offset+100);
        const values = batch.flatMap(r => [r.id,r.account,r.name,r.scene,JSON.stringify(r),revision]);
        await connection.execute('INSERT INTO characters (id,account,name,scene_id,state_json,revision) VALUES '+batch.map(()=>'(?,?,?,?,?,?)').join(',')+' ON DUPLICATE KEY UPDATE account=VALUES(account),name=VALUES(name),scene_id=VALUES(scene_id),state_json=VALUES(state_json),revision=VALUES(revision)',values);
      }
      if (deleted.length) await connection.execute('DELETE FROM characters WHERE id IN ('+deleted.map(()=>'?').join(',')+')',deleted);
      await connection.execute('UPDATE game_state_meta SET next_role_id = ?, revision = ? WHERE id = 1',[snapshot.next,revision]);
      await connection.commit(); this.revision = revision;
      for (const id of deleted) this.deleted.delete(id); // kept after a failure, so the next write retries
    } catch (error) { await connection.rollback(); throw error; }
    finally { connection.release(); }
  }
  async close() { await this.pool.end(); }
}
module.exports = { MysqlStore };
