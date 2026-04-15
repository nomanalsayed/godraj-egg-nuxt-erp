import { defineComponent, ref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import { useRouter } from 'vue-router';
import { u as useHead } from './server.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const houses = ref([]);
    const units = ref([]);
    useRouter();
    const getUnitName = (unitId) => {
      const unit = units.value.find((u) => u.id === unitId);
      return unit ? unit.name : "N/A";
    };
    const statusBadge = (status) => {
      const classes = {
        running: "bg-blue-100 text-blue-800",
        available: "bg-yellow-100 text-yellow-800",
        closed: "bg-gray-100 text-gray-800",
        maintenance: "bg-purple-100 text-purple-800"
      };
      return classes[status] || "bg-gray-100 text-gray-800";
    };
    useHead({ title: "All Houses" });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)}><h1 class="text-3xl font-bold mb-6">All Houses</h1><div class="bg-white p-6 rounded-lg shadow-lg"><div class="overflow-x-auto"><table class="min-w-full divide-y divide-gray-200 text-sm"><thead class="bg-gray-100"><tr><th class="px-4 py-2 text-left font-semibold text-gray-600">House</th><th class="px-4 py-2 text-left font-semibold text-gray-600">Unit</th><th class="px-4 py-2 text-left font-semibold text-gray-600">Capacity (PS)</th><th class="px-4 py-2 text-left font-semibold text-gray-600">Status</th><th class="px-4 py-2 text-left font-semibold text-gray-600">Availability</th><th class="px-4 py-2 text-left font-semibold text-gray-600">Actions</th></tr></thead><tbody class="bg-white divide-y divide-gray-200"><!--[-->`);
      ssrRenderList(houses.value, (house) => {
        _push(`<tr class="cursor-pointer hover:bg-gray-50"><td class="px-4 py-2 font-medium">${ssrInterpolate(house.label)}</td><td class="px-4 py-2">${ssrInterpolate(getUnitName(house.unit_id))}</td><td class="px-4 py-2">${ssrInterpolate(house.capacity_ps)}</td><td class="px-4 py-2"><span class="${ssrRenderClass([statusBadge(house.status), "px-2 py-1 text-xs font-semibold rounded-full"])}">${ssrInterpolate(house.status)}</span></td><td class="px-4 py-2">${ssrInterpolate(house.is_occupied_now ? "Occupied" : "Available")}</td><td class="px-4 py-2"></td></tr>`);
      });
      _push(`<!--]--></tbody></table></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/houses/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CkDLjc-8.mjs.map
