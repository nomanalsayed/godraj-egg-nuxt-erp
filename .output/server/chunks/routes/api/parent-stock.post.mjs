import { d as defineEventHandler, r as readBody, c as createError } from '../../nitro/nitro.mjs';
import { b as getDatabase } from '../../_/db.mjs';
import { v as validateParentStockInput } from '../../_/validation.mjs';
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

const parentStock_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const db = getDatabase();
  const errors = validateParentStockInput(body);
  if (errors.length > 0) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      data: { errors }
    });
  }
  try {
    if (body.type === "parent_stock") {
      db.prepare(`
        INSERT INTO parent_stock (age, week_date, birds)
        VALUES (?, ?, ?)
      `).run(body.age, body.week_date, body.value);
    } else {
      db.prepare(`
        INSERT INTO production_data (age, week_date, production_type, value)
        VALUES (?, ?, 'MANUAL_ENTRY', ?)
      `).run(body.age, body.week_date, body.value);
    }
    return { success: true };
  } catch (err) {
    const error = err;
    throw createError({
      statusCode: 500,
      statusMessage: "Database insertion failed: " + error.message
    });
  }
});

export { parentStock_post as default };
//# sourceMappingURL=parent-stock.post.mjs.map
