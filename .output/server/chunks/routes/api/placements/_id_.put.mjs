import { d as defineEventHandler, r as readBody } from '../../../nitro/nitro.mjs';
import { u as updatePlacement } from '../../../_/db.mjs';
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

const _id__put = defineEventHandler(async (event) => {
  var _a;
  const placementId = (_a = event.context.params) == null ? void 0 : _a.id;
  const body = await readBody(event);
  return updatePlacement(placementId, body);
});

export { _id__put as default };
//# sourceMappingURL=_id_.put.mjs.map
