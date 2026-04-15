import { d as defineEventHandler, c as createError } from '../../../../nitro/nitro.mjs';
import { k as getSingleWeekStandard } from '../../../../_/db.mjs';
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

const _week__get = defineEventHandler(async (event) => {
  var _a;
  const weekParam = (_a = event.context.params) == null ? void 0 : _a.week;
  if (!weekParam) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: "Week parameter is required"
    });
  }
  const week = parseInt(weekParam);
  if (isNaN(week) || week < 1 || week > 71) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: "Invalid week number"
    });
  }
  try {
    const data = await getSingleWeekStandard(week);
    if (!data) {
      throw createError({
        statusCode: 404,
        statusMessage: "Not Found",
        message: "Week data not found"
      });
    }
    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to retrieve week data"
    };
  }
});

export { _week__get as default };
//# sourceMappingURL=_week_.get.mjs.map
