import { d as defineEventHandler, c as createError } from '../../../../nitro/nitro.mjs';
import { k as getSingleWeekStandard, m as deleteWeekStandard } from '../../../../_/db.mjs';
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

const _week__delete = defineEventHandler(async (event) => {
  var _a;
  const weekParam = (_a = event.context.params) == null ? void 0 : _a.week;
  if (!weekParam) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: "Week parameter is required"
    });
  }
  const week = parseInt(weekParam, 10);
  if (isNaN(week)) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: "Invalid week number"
    });
  }
  const existing = await getSingleWeekStandard(week);
  if (!existing) {
    throw createError({
      statusCode: 404,
      statusMessage: "Not Found",
      message: JSON.stringify({ code: "NOT_FOUND" })
    });
  }
  try {
    await deleteWeekStandard(week);
    return { success: true };
  } catch (error) {
    console.error(`Error deleting standard for week ${week}:`, error);
    throw createError({
      statusCode: 500,
      statusMessage: "Internal Server Error",
      message: error.message || "Failed to delete week standard"
    });
  }
});

export { _week__delete as default };
//# sourceMappingURL=_week_.delete.mjs.map
