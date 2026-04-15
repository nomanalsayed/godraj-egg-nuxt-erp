import { defineComponent, ref, reactive, computed, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { useRoute, useRouter } from 'vue-router';
import { u as useHead } from './server.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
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
  __name: "[houseId]",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    useRouter();
    route.params.houseId;
    const house = ref(null);
    const unit = ref(null);
    const showEditHouseModal = ref(false);
    const houseForm = reactive({
      label: "",
      capacity_ps: 0,
      status: "available"
    });
    const statusBadge = (status) => {
      const classes = {
        running: "bg-blue-100 text-blue-800",
        available: "bg-yellow-100 text-yellow-800",
        closed: "bg-gray-100 text-gray-800",
        maintenance: "bg-purple-100 text-purple-800"
      };
      return classes[status] || "bg-gray-100 text-gray-800";
    };
    useHead({ title: computed(() => house.value?.label || "House Details") });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-293bb8d0>`);
      if (house.value) {
        _push(`<div data-v-293bb8d0><div class="flex justify-between items-center" data-v-293bb8d0><div data-v-293bb8d0><h1 class="text-3xl font-bold mb-2" data-v-293bb8d0>${ssrInterpolate(house.value.label)}</h1><p class="text-lg text-gray-500 mb-4" data-v-293bb8d0>Unit: ${ssrInterpolate(unit.value.name)}</p><span class="${ssrRenderClass([statusBadge(house.value.status), "px-2 py-1 text-xs font-semibold rounded-full"])}" data-v-293bb8d0>${ssrInterpolate(house.value.status)}</span></div><div class="flex gap-4" data-v-293bb8d0><button class="btn btn-secondary" data-v-293bb8d0>Edit</button><button class="btn btn-danger" data-v-293bb8d0>Delete</button></div></div><div class="mt-6 bg-white p-6 rounded-lg shadow-lg" data-v-293bb8d0><h2 class="text-2xl font-bold text-gray-700 mb-4" data-v-293bb8d0>House Details</h2><div class="grid grid-cols-2 gap-4" data-v-293bb8d0><div data-v-293bb8d0><p class="text-sm text-gray-500" data-v-293bb8d0>Capacity (PS)</p><p class="text-lg font-semibold" data-v-293bb8d0>${ssrInterpolate(house.value.capacity_ps)}</p></div><div data-v-293bb8d0><p class="text-sm text-gray-500" data-v-293bb8d0>Availability</p><p class="text-lg font-semibold" data-v-293bb8d0>${ssrInterpolate(house.value.is_occupied_now ? "Occupied" : "Available")}</p></div></div></div><div class="mt-6 bg-white p-6 rounded-lg shadow-lg" data-v-293bb8d0><h2 class="text-2xl font-bold text-gray-700 mb-4" data-v-293bb8d0>Placement Timeline</h2></div></div>`);
      } else {
        _push(`<div data-v-293bb8d0><p data-v-293bb8d0>Loading house details...</p></div>`);
      }
      if (showEditHouseModal.value) {
        _push(`<div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" data-v-293bb8d0><div class="bg-white rounded-lg p-6 max-w-md w-full" data-v-293bb8d0><h3 class="text-xl font-bold mb-4" data-v-293bb8d0>Edit House</h3><div class="space-y-4" data-v-293bb8d0><div data-v-293bb8d0><label class="block text-sm font-medium text-gray-700" data-v-293bb8d0>House Label</label><input${ssrRenderAttr("value", houseForm.label)} type="text" class="form-input" data-v-293bb8d0></div><div data-v-293bb8d0><label class="block text-sm font-medium text-gray-700" data-v-293bb8d0>Capacity (PS)</label><input${ssrRenderAttr("value", houseForm.capacity_ps)} type="number" class="form-input" data-v-293bb8d0></div><div data-v-293bb8d0><label class="block text-sm font-medium text-gray-700" data-v-293bb8d0>Status</label><select class="form-select" data-v-293bb8d0><option value="available" data-v-293bb8d0${ssrIncludeBooleanAttr(Array.isArray(houseForm.status) ? ssrLooseContain(houseForm.status, "available") : ssrLooseEqual(houseForm.status, "available")) ? " selected" : ""}>Available</option><option value="running" data-v-293bb8d0${ssrIncludeBooleanAttr(Array.isArray(houseForm.status) ? ssrLooseContain(houseForm.status, "running") : ssrLooseEqual(houseForm.status, "running")) ? " selected" : ""}>Running</option><option value="closed" data-v-293bb8d0${ssrIncludeBooleanAttr(Array.isArray(houseForm.status) ? ssrLooseContain(houseForm.status, "closed") : ssrLooseEqual(houseForm.status, "closed")) ? " selected" : ""}>Closed</option><option value="maintenance" data-v-293bb8d0${ssrIncludeBooleanAttr(Array.isArray(houseForm.status) ? ssrLooseContain(houseForm.status, "maintenance") : ssrLooseEqual(houseForm.status, "maintenance")) ? " selected" : ""}>Maintenance</option></select></div></div><div class="mt-6 flex justify-end gap-3" data-v-293bb8d0><button class="btn btn-secondary" data-v-293bb8d0>Cancel</button><button class="btn btn-primary" data-v-293bb8d0>Save</button></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/houses/[houseId].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _houseId_ = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-293bb8d0"]]);

export { _houseId_ as default };
//# sourceMappingURL=_houseId_-BsvQ3Zj1.mjs.map
