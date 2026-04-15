import { d as defineEventHandler, r as readBody, c as createError } from '../../../nitro/nitro.mjs';
import { f as upsertPlacements } from '../../../_/db.mjs';
import { a as validatePlacement } from '../../../_/validation.mjs';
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

const parseDate = (dateStr) => {
  if (!dateStr || dateStr.trim() === "") return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) return dateStr;
  }
  const parts = dateStr.match(/^(\d{1,2})-([A-Za-z]{3})-(\d{2})$/);
  if (parts) {
    const day = parseInt(parts[1], 10);
    const monthStr = parts[2].toLowerCase();
    const year = parseInt(parts[3], 10);
    const months = { "jan": 0, "feb": 1, "mar": 2, "apr": 3, "may": 4, "jun": 5, "jul": 6, "aug": 7, "sep": 8, "oct": 9, "nov": 10, "dec": 11 };
    if (monthStr in months) {
      const month = months[monthStr];
      const fullYear = 2e3 + year;
      const d = new Date(Date.UTC(fullYear, month, day));
      if (!isNaN(d.getTime())) {
        return d.toISOString().split("T")[0];
      }
    }
  }
  return null;
};
const upload_post = defineEventHandler(async (event) => {
  try {
    const { data } = await readBody(event);
    if (!Array.isArray(data)) {
      throw createError({ statusCode: 400, message: "Invalid request body." });
    }
    const errors = [];
    const processedRows = data.map((row, index) => {
      const plannedQty = parseInt(row.ps_quantity_planned, 10);
      const placement = {
        unit_name: row.unit_name,
        house_name: row.house_name,
        ps_quantity_planned: isNaN(plannedQty) ? 0 : plannedQty,
        ps_quantity_actual: row.ps_quantity_actual ? parseInt(row.ps_quantity_actual, 10) : null,
        date_in: parseDate(row.date_in),
        date_lay: parseDate(row.date_lay),
        date_cull: parseDate(row.date_cull),
        date_ready_next: parseDate(row.date_ready_next),
        remarks: row.remarks,
        source_batch: row.source_batch,
        origin: row.origin,
        fiscal_year: row.fiscal_year,
        status: row.status
      };
      const validationErrors = validatePlacement(placement);
      if (validationErrors.length > 0) {
        errors.push({ row: index + 1, errors: validationErrors });
      }
      return placement;
    });
    if (errors.length > 0) {
      throw createError({
        statusCode: 400,
        statusMessage: "Bad Request",
        data: { errors }
      });
    }
    const validPlacements = processedRows.filter((p) => p.date_in && p.ps_quantity_planned > 0);
    if (validPlacements.length > 0) {
      upsertPlacements(validPlacements);
    }
    return { statusCode: 200, message: `Data processed. Found ${validPlacements.length} valid rows.` };
  } catch (error) {
    console.error("--- Error during data processing ---", error);
    throw createError({
      statusCode: 500,
      statusMessage: `Error during data processing: ${error.message}`
    });
  }
});

export { upload_post as default };
//# sourceMappingURL=upload.post.mjs.map
