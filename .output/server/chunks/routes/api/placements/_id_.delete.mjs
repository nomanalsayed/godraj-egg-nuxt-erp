import { d as defineEventHandler } from '../../../nitro/nitro.mjs';
import { d as deletePlacement } from '../../../_/db.mjs';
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

const _id__delete = defineEventHandler(async (event) => {
  var _a;
  const placementId = (_a = event.context.params) == null ? void 0 : _a.id;
  return deletePlacement(placementId);
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
