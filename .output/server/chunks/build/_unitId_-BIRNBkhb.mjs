import { _ as __nuxt_component_0 } from './nuxt-link-BSgiNfGP.mjs';
import { defineComponent, ref, computed, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderClass, ssrRenderList, ssrRenderComponent, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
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
  __name: "[unitId]",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    useRouter();
    route.params.unitId;
    const unit = ref(null);
    const houses = ref([]);
    const allHouses = ref([]);
    const selectedHouses = ref([]);
    const activeTab = ref("houses");
    const showLinkHouseModal = ref(false);
    const showEditUnitModal = ref(false);
    const showFeedback = ref(false);
    const statusBadge = (status) => {
      const classes = {
        active: "bg-green-100 text-green-800",
        inactive: "bg-red-100 text-red-800",
        running: "bg-blue-100 text-blue-800",
        available: "bg-yellow-100 text-yellow-800",
        closed: "bg-gray-100 text-gray-800",
        maintenance: "bg-purple-100 text-purple-800"
      };
      return classes[status] || "bg-gray-100 text-gray-800";
    };
    useHead({ title: computed(() => unit.value?.name || "Unit Details") });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-685107a0>`);
      if (unit.value) {
        _push(`<div data-v-685107a0><div class="flex justify-between items-center" data-v-685107a0><div data-v-685107a0><h1 class="text-3xl font-bold mb-2" data-v-685107a0>${ssrInterpolate(unit.value.name)}</h1><span class="${ssrRenderClass([statusBadge(unit.value.status), "px-2 py-1 text-xs font-semibold rounded-full"])}" data-v-685107a0>${ssrInterpolate(unit.value.status)}</span></div><div class="flex gap-4" data-v-685107a0><button class="btn btn-secondary" data-v-685107a0>Edit</button><button class="btn btn-danger" data-v-685107a0>Delete</button></div></div><div class="mt-6" data-v-685107a0><div class="flex border-b border-gray-200" data-v-685107a0><button class="${ssrRenderClass([{ "border-b-2 border-blue-500": activeTab.value === "houses" }, "px-4 py-2 text-lg font-medium"])}" data-v-685107a0>Houses</button><button class="${ssrRenderClass([{ "border-b-2 border-blue-500": activeTab.value === "placements" }, "px-4 py-2 text-lg font-medium"])}" data-v-685107a0>Placements</button></div>`);
        if (activeTab.value === "houses") {
          _push(`<div class="mt-4" data-v-685107a0><div class="bg-white p-6 rounded-lg shadow-lg" data-v-685107a0><div class="flex justify-between items-center mb-4" data-v-685107a0><h2 class="text-2xl font-bold text-gray-700" data-v-685107a0>Houses in ${ssrInterpolate(unit.value.name)}</h2><button class="btn btn-primary" data-v-685107a0>Link Houses</button></div><div class="overflow-x-auto" data-v-685107a0><table class="min-w-full divide-y divide-gray-200 text-sm" data-v-685107a0><thead class="bg-gray-100" data-v-685107a0><tr data-v-685107a0><th class="px-4 py-2 text-left font-semibold text-gray-600" data-v-685107a0>House</th><th class="px-4 py-2 text-left font-semibold text-gray-600" data-v-685107a0>Capacity (PS)</th><th class="px-4 py-2 text-left font-semibold text-gray-600" data-v-685107a0>Status</th><th class="px-4 py-2 text-left font-semibold text-gray-600" data-v-685107a0>Availability</th><th class="px-4 py-2 text-left font-semibold text-gray-600" data-v-685107a0>Actions</th></tr></thead><tbody class="bg-white divide-y divide-gray-200" data-v-685107a0><!--[-->`);
          ssrRenderList(houses.value, (house) => {
            _push(`<tr data-v-685107a0><td class="px-4 py-2 font-medium" data-v-685107a0>${ssrInterpolate(house.label)}</td><td class="px-4 py-2" data-v-685107a0>${ssrInterpolate(house.capacity_ps)}</td><td class="px-4 py-2" data-v-685107a0><span class="${ssrRenderClass([statusBadge(house.status), "px-2 py-1 text-xs font-semibold rounded-full"])}" data-v-685107a0>${ssrInterpolate(house.status)}</span></td><td class="px-4 py-2" data-v-685107a0>${ssrInterpolate(house.is_occupied_now ? "Occupied" : "Available")}</td><td class="px-4 py-2" data-v-685107a0>`);
            _push(ssrRenderComponent(_component_nuxt_link, {
              to: `/houses/${house.id}`,
              class: "text-blue-600 hover:underline"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`View`);
                } else {
                  return [
                    createTextVNode("View")
                  ];
                }
              }),
              _: 2
            }, _parent));
            _push(`</td></tr>`);
          });
          _push(`<!--]--></tbody></table></div></div></div>`);
        } else {
          _push(`<!---->`);
        }
        if (activeTab.value === "placements") {
          _push(`<div class="mt-4" data-v-685107a0><div class="bg-white p-6 rounded-lg shadow-lg" data-v-685107a0><h2 class="text-2xl font-bold text-gray-700 mb-4" data-v-685107a0>Placements in ${ssrInterpolate(unit.value.name)}</h2></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
      } else {
        _push(`<div data-v-685107a0><p data-v-685107a0>Loading unit details...</p></div>`);
      }
      if (showFeedback.value) {
        _push(`<div class="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg" data-v-685107a0> Unit saved successfully! </div>`);
      } else {
        _push(`<!---->`);
      }
      if (showEditUnitModal.value) {
        _push(`<div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" data-v-685107a0><div class="bg-white rounded-lg p-6 max-w-md w-full" data-v-685107a0><h3 class="text-xl font-bold mb-4" data-v-685107a0>Edit Unit</h3><div class="space-y-4" data-v-685107a0><div data-v-685107a0><label class="block text-sm font-medium text-gray-700" data-v-685107a0>Unit Name</label><input${ssrRenderAttr("value", unit.value.name)} type="text" class="form-input" data-v-685107a0></div><div data-v-685107a0><label class="block text-sm font-medium text-gray-700" data-v-685107a0>Status</label><select class="form-select" data-v-685107a0><option value="active" data-v-685107a0${ssrIncludeBooleanAttr(Array.isArray(unit.value.status) ? ssrLooseContain(unit.value.status, "active") : ssrLooseEqual(unit.value.status, "active")) ? " selected" : ""}>Active</option><option value="inactive" data-v-685107a0${ssrIncludeBooleanAttr(Array.isArray(unit.value.status) ? ssrLooseContain(unit.value.status, "inactive") : ssrLooseEqual(unit.value.status, "inactive")) ? " selected" : ""}>Inactive</option></select></div></div><div class="mt-6 flex justify-end gap-3" data-v-685107a0><button class="btn btn-secondary" data-v-685107a0>Cancel</button><button class="btn btn-primary" data-v-685107a0>Save</button></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (showLinkHouseModal.value) {
        _push(`<div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" data-v-685107a0><div class="bg-white rounded-lg p-6 max-w-md w-full" data-v-685107a0><h3 class="text-xl font-bold mb-4" data-v-685107a0>Link Houses to ${ssrInterpolate(unit.value.name)}</h3><div class="space-y-4" data-v-685107a0><div data-v-685107a0><label class="block text-sm font-medium text-gray-700" data-v-685107a0>Select Houses</label><select multiple class="form-multiselect" data-v-685107a0><!--[-->`);
        ssrRenderList(allHouses.value, (house) => {
          _push(`<option${ssrRenderAttr("value", house.id)} data-v-685107a0${ssrIncludeBooleanAttr(Array.isArray(selectedHouses.value) ? ssrLooseContain(selectedHouses.value, house.id) : ssrLooseEqual(selectedHouses.value, house.id)) ? " selected" : ""}>${ssrInterpolate(house.label)}</option>`);
        });
        _push(`<!--]--></select></div></div><div class="mt-6 flex justify-end gap-3" data-v-685107a0><button class="btn btn-secondary" data-v-685107a0>Cancel</button><button class="btn btn-primary" data-v-685107a0>Save</button></div></div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/units/[unitId].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _unitId_ = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-685107a0"]]);

export { _unitId_ as default };
//# sourceMappingURL=_unitId_-BIRNBkhb.mjs.map
