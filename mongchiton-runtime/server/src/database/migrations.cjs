// Splits a migration file into statements. Whole-line `--` comments go first: they may hold a ";".
// Migrations here are plain DDL/DML; no statement carries a ";" or "--" line inside a string.
const splitStatements = sql => sql.replace(/^\s*--.*$/gm, '').split(';').map(s => s.trim()).filter(Boolean);
module.exports = { splitStatements };
