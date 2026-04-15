import { d as defineEventHandler, g as getQuery } from '../../nitro/nitro.mjs';
import { g as getHouses } from '../../_/db.mjs';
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

const houses_get = defineEventHandler(async (event) => {
  const query = getQuery(event);
  return getHouses(query);
});

export { houses_get as default };
//# sourceMappingURL=houses.get.mjs.map
