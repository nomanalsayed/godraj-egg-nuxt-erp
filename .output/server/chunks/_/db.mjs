import Database from 'better-sqlite3';
import { randomUUID } from 'crypto';
import { join } from 'path';

let db = null;
function getDatabase() {
  if (!db) {
    const dbPath = join(process.cwd(), "data", "godrej-egg.db");
    db = new Database(dbPath);
  }
  return db;
}
const getUnits = () => {
  try {
    const db2 = getDatabase();
    const result = db2.prepare("SELECT * FROM farm_units").all();
    return { data: result };
  } catch (error) {
    console.error("Error getting units:", error);
    throw error;
  }
};
const getUnit = (id) => {
  const db2 = getDatabase();
  const result = db2.prepare("SELECT * FROM farm_units WHERE id = ?").get(id);
  return { data: result };
};
const createUnit = (unit) => {
  try {
    const db2 = getDatabase();
    const id = randomUUID();
    const newUnit = { ...unit, id };
    const stmt = db2.prepare(`
      INSERT INTO farm_units (id, name, status)
      VALUES (@id, @name, @status)
    `);
    stmt.run(newUnit);
    const createdUnit = db2.prepare("SELECT * FROM farm_units WHERE id = ?").get(id);
    return { data: createdUnit };
  } catch (error) {
    console.error("Error creating unit:", error);
    throw error;
  }
};
const updateUnit = (id, unit) => {
  const db2 = getDatabase();
  const fields = Object.keys(unit).filter((k) => k !== "id");
  const setClause = fields.map((f) => `${f} = @${f}`).join(", ");
  const stmt = db2.prepare(`UPDATE farm_units SET ${setClause} WHERE id = @id`);
  stmt.run({ ...unit, id });
  const updatedUnit = db2.prepare("SELECT * FROM farm_units WHERE id = ?").get(id);
  return { data: updatedUnit };
};
const deleteUnit = (id) => {
  const db2 = getDatabase();
  db2.prepare("DELETE FROM farm_units WHERE id = ?").run(id);
  return { message: "Unit deleted" };
};
const getHouses = (options) => {
  const db2 = getDatabase();
  const { unit_id } = options;
  let whereClauses = [];
  let params = [];
  if (unit_id) {
    whereClauses.push("unit_id = ?");
    params.push(unit_id);
  }
  const whereString = whereClauses.length > 0 ? `WHERE ${whereClauses.join(" AND ")}` : "";
  const result = db2.prepare(`SELECT * FROM houses ${whereString}`).all(params);
  return { data: result };
};
const getHouse = (id) => {
  const db2 = getDatabase();
  const result = db2.prepare("SELECT * FROM houses WHERE id = ?").get(id);
  return { data: result };
};
const linkHousesToUnit = (unitId, houseIds) => {
  const db2 = getDatabase();
  const stmt = db2.prepare("UPDATE houses SET unit_id = ? WHERE id = ?");
  const transaction = db2.transaction((ids) => {
    for (const id of ids) {
      stmt.run(unitId, id);
    }
  });
  transaction(houseIds);
  return { message: "Houses linked" };
};
const getPlacements = (options) => {
  const db2 = getDatabase();
  const { fy, unit, house, status, page = 1, pageSize = 50 } = options;
  let whereClauses = [];
  let params = [];
  if (fy) {
    whereClauses.push("fiscal_year = ?");
    params.push(fy);
  }
  if (unit) {
    whereClauses.push("unit_id = ?");
    params.push(unit);
  }
  if (house) {
    whereClauses.push("house_id = ?");
    params.push(house);
  }
  if (status) {
    whereClauses.push("status = ?");
    params.push(status);
  }
  const whereString = whereClauses.length > 0 ? `WHERE ${whereClauses.join(" AND ")}` : "";
  const countResult = db2.prepare(`SELECT COUNT(*) as total FROM placements ${whereString}`).get(params);
  const total = countResult.total;
  const offset = (page - 1) * pageSize;
  let query = `SELECT * FROM placements ${whereString} ORDER BY date_in DESC LIMIT ? OFFSET ?`;
  params.push(pageSize, offset);
  let data = db2.prepare(query).all(params);
  return {
    data,
    meta: {
      total,
      page,
      page_size: pageSize
    }
  };
};
const createPlacement = (placement) => {
  const db2 = getDatabase();
  const id = randomUUID();
  const newPlacement = { ...placement, id };
  const stmt = db2.prepare(`
        INSERT INTO placements (id, unit_id, house_id, ps_quantity_planned, ps_quantity_actual, date_in, date_lay, date_cull, date_ready_next, remarks, origin, status, fiscal_year)
        VALUES (@id, @unit_id, @house_id, @ps_quantity_planned, @ps_quantity_actual, @date_in, @date_lay, @date_cull, @date_ready_next, @remarks, @origin, @status, @fiscal_year)
    `);
  stmt.run(newPlacement);
  return db2.prepare("SELECT * FROM placements WHERE id = ?").get(id);
};
const updatePlacement = (id, placement) => {
  const db2 = getDatabase();
  const fields = Object.keys(placement).filter((k) => k !== "id");
  const setClause = fields.map((f) => `${f} = @${f}`).join(", ");
  const stmt = db2.prepare(`UPDATE placements SET ${setClause} WHERE id = @id`);
  stmt.run({ ...placement, id });
  return db2.prepare("SELECT * FROM placements WHERE id = ?").get(id);
};
const deletePlacement = (id) => {
  const db2 = getDatabase();
  db2.prepare("DELETE FROM placements WHERE id = ?").run(id);
  return { message: "Placement deleted" };
};
const upsertPlacements = (placements) => {
  const db2 = getDatabase();
  try {
    const insertStmt = db2.prepare(`
            INSERT INTO placements (id, unit_id, house_id, ps_quantity_planned, ps_quantity_actual, date_in, date_lay, date_cull, date_ready_next, remarks, origin, status, fiscal_year)
            VALUES (@id, @unit_id, @house_id, @ps_quantity_planned, @ps_quantity_actual, @date_in, @date_lay, @date_cull, @date_ready_next, @remarks, @origin, @status, @fiscal_year)
        `);
    const upsertTransaction = db2.transaction((items) => {
      for (const item of items) {
        const id = randomUUID();
        insertStmt.run({ ...item, id });
      }
    });
    upsertTransaction(placements);
    return { message: `${placements.length} records processed.` };
  } catch (error) {
    console.error("--- DATABASE ERROR in upsertPlacements ---", error);
    throw error;
  }
};
const getSingleWeekStandard = (week) => {
  const db2 = getDatabase();
  const result = db2.prepare("SELECT * FROM standards WHERE week = ?").get(week);
  return result;
};
const createWeekStandard = (data) => {
  const db2 = getDatabase();
  const stmt = db2.prepare(`
    INSERT INTO standards (
      week, male, female, depletion, livability, 
      hand_wk_he, he_w_b, hhhe_cumm
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.run(
    data.week,
    data.male,
    data.female,
    data.depletion,
    data.livability,
    data.hand_wk_he,
    data.he_w_b,
    data.hhhe_cumm
  );
  return data;
};
const upsertWeekStandards = (data) => {
  const db2 = getDatabase();
  const stmt = db2.prepare(`
    INSERT INTO standards (
      week, male, female, avg_fem, m_house_ps, select_he, hhhe_ps1, hhhe_ps2,
      depletion, cumm_depl, livability, hand_wk_he, he_w_b, hhhe_cumm
    ) VALUES (
      @week, @male, @female, @avg_fem, @m_house_ps, @select_he, @hhhe_ps1, @hhhe_ps2,
      @depletion, @cumm_depl, @livability, @hand_wk_he, @he_w_b, @hhhe_cumm
    ) ON CONFLICT(week) DO UPDATE SET
      male = excluded.male,
      female = excluded.female,
      avg_fem = excluded.avg_fem,
      m_house_ps = excluded.m_house_ps,
      select_he = excluded.select_he,
      hhhe_ps1 = excluded.hhhe_ps1,
      hhhe_ps2 = excluded.hhhe_ps2,
      depletion = excluded.depletion,
      cumm_depl = excluded.cumm_depl,
      livability = excluded.livability,
      hand_wk_he = excluded.hand_wk_he,
      he_w_b = excluded.he_w_b,
      hhhe_cumm = excluded.hhhe_cumm
  `);
  const transaction = db2.transaction((items) => {
    for (const item of items) {
      const fullItem = {
        week: item.week || 0,
        male: item.male || 0,
        female: item.female || 0,
        avg_fem: item.avg_fem || 0,
        m_house_ps: item.m_house_ps || 0,
        select_he: item.select_he || 0,
        hhhe_ps1: item.hhhe_ps1 || 0,
        hhhe_ps2: item.hhhe_ps2 || 0,
        depletion: item.depletion || 0,
        cumm_depl: item.cumm_depl || 0,
        livability: item.livability || 0,
        hand_wk_he: item.hand_wk_he || 0,
        he_w_b: item.he_w_b || 0,
        hhhe_cumm: item.hhhe_cumm || 0
      };
      stmt.run(fullItem);
    }
  });
  transaction(data);
};
const getStandards = () => {
  const db2 = getDatabase();
  const result = db2.prepare("SELECT * FROM standards ORDER BY week").all();
  return { data: result };
};
const calculateReports = () => {
  const db2 = getDatabase();
  const reports = db2.prepare(`
    SELECT 
      ps.week_date,
      ps.age,
      ps.birds AS stock_count,
      pd.value AS production_value,
      std.*,
      (ps.birds * std.hhhe_ps1) AS weekly_production,
      (pd.value * std.livability) AS adjusted_production,
      (ps.birds * std.depletion) AS weekly_depletion,
      (ps.birds * std.cumm_depl) AS cumulative_depletion
    FROM parent_stock ps
    LEFT JOIN production_data pd 
      ON ps.week_date = pd.week_date 
      AND pd.production_type = 'HE_PRODUCTION'
    LEFT JOIN standards std 
      ON ps.age = std.week
    ORDER BY ps.week_date DESC
  `).all();
  return { data: reports };
};
const updateSingleWeekStandard = (week, data) => {
  const db2 = getDatabase();
  const stmt = db2.prepare(`
    UPDATE standards SET
      male = COALESCE(?, male),
      female = COALESCE(?, female),
      depletion = COALESCE(?, depletion),
      livability = COALESCE(?, livability),
      hand_wk_he = COALESCE(?, hand_wk_he),
      he_w_b = COALESCE(?, he_w_b),
      hhhe_cumm = COALESCE(?, hhhe_cumm)
    WHERE week = ?
  `);
  stmt.run(
    data.male,
    data.female,
    data.depletion,
    data.livability,
    data.hand_wk_he,
    data.he_w_b,
    data.hhhe_cumm,
    week
  );
};
const deleteWeekStandard = (week) => {
  const db2 = getDatabase();
  const stmt = db2.prepare("DELETE FROM standards WHERE week = ?");
  const result = stmt.run(week);
  if (result.changes === 0) {
    console.warn(`Attempted to delete non-existent record for week ${week}`);
  }
};

export { getHouse as a, getDatabase as b, getPlacements as c, deletePlacement as d, createPlacement as e, upsertPlacements as f, getHouses as g, calculateReports as h, getStandards as i, upsertWeekStandards as j, getSingleWeekStandard as k, createWeekStandard as l, deleteWeekStandard as m, updateSingleWeekStandard as n, getUnits as o, createUnit as p, deleteUnit as q, getUnit as r, updateUnit as s, linkHousesToUnit as t, updatePlacement as u };
//# sourceMappingURL=db.mjs.map
