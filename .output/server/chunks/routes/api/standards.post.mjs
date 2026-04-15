import { d as defineEventHandler, r as readBody, c as createError } from '../../nitro/nitro.mjs';
import { j as upsertWeekStandards } from '../../_/db.mjs';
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

const standards_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const requiredFields = [
    "week",
    "male",
    "female",
    "avg_fem",
    "m_house_ps",
    "select_he",
    "lirm1",
    "lirm2",
    "lirm3",
    "hhhe_ps1",
    "hhhe_ps2",
    "depletion",
    "cumm_depl",
    "livability",
    "hand_wk_he",
    "he_w_b",
    "hhhe_cumm"
  ];
  for (const field of requiredFields) {
    if (body[field] === void 0 || body[field] === null) {
      throw createError({
        statusCode: 400,
        statusMessage: `${field} is required`
      });
    }
  }
  try {
    await upsertWeekStandards([{
      week: Number(body.week),
      male: Number(body.male),
      female: Number(body.female),
      avg_fem: Number(body.avg_fem),
      m_house_ps: Number(body.m_house_ps),
      select_he: Number(body.select_he),
      lirm1: Number(body.lirm1),
      lirm2: Number(body.lirm2),
      lirm3: Number(body.lirm3),
      hhhe_ps1: Number(body.hhhe_ps1),
      hhhe_ps2: Number(body.hhhe_ps2),
      depletion: Number(body.depletion),
      cumm_depl: Number(body.cumm_depl),
      livability: Number(body.livability),
      hand_wk_he: Number(body.hand_wk_he),
      he_w_b: Number(body.he_w_b),
      hhhe_cumm: Number(body.hhhe_cumm)
    }]);
    return { status: "success" };
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to save standards data",
      data: error
    });
  }
});

export { standards_post as default };
//# sourceMappingURL=standards.post.mjs.map
