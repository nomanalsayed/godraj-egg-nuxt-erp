import { d as defineEventHandler, g as getQuery } from '../../nitro/nitro.mjs';
import { b as getDatabase } from '../../_/db.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'better-sqlite3';
import 'crypto';
import 'path';

const parentStock_get = defineEventHandler((event) => {
  const db = getDatabase();
  const query = getQuery(event);
  const age = query.age ? parseInt(query.age) : null;
  const weekDate = query.weekDate;
  let sql = "SELECT * FROM parent_stock WHERE 1=1";
  const params = [];
  if (age !== null) {
    sql += " AND age = ?";
    params.push(age);
  }
  if (weekDate) {
    sql += " AND week_date = ?";
    params.push(weekDate);
  }
  sql += " ORDER BY age, week_date";
  const stmt = db.prepare(sql);
  const results = stmt.all(...params);
  return {
    success: true,
    data: results
  };
});

export { parentStock_get as default };
//# sourceMappingURL=parent-stock.get.mjs.map
