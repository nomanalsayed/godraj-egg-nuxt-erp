import { k as getSingleWeekStandard, l as createWeekStandard } from '../../../_/db.mjs';
import { d as defineEventHandler, r as readBody, c as createError } from '../../../nitro/nitro.mjs';
import 'better-sqlite3';
import 'crypto';
import 'path';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const week_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  if (body.week === void 0 || body.week < 1 || body.week > 71) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: "Invalid week number"
    });
  }
  try {
    const existing = await getSingleWeekStandard(body.week);
    if (existing) {
      throw createError({
        statusCode: 409,
        statusMessage: "Conflict",
        message: JSON.stringify({ code: "ALREADY_EXISTS" })
      });
    }
    const created = await createWeekStandard(body);
    return { success: true, data: created };
  } catch (error) {
    if (error.statusCode === 409) {
      throw error;
    }
    console.error(`Error creating standard for week ${body.week}:`, error);
    throw createError({
      statusCode: 500,
      statusMessage: "Internal Server Error",
      message: "Failed to create week standard"
    });
  }
});

export { week_post as default };
//# sourceMappingURL=week.post.mjs.map
