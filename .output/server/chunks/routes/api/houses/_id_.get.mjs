import { d as defineEventHandler } from '../../../nitro/nitro.mjs';
import { a as getHouse } from '../../../_/db.mjs';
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

const _id__get = defineEventHandler(async (event) => {
  var _a;
  const houseId = (_a = event.context.params) == null ? void 0 : _a.id;
  return getHouse(houseId);
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map
