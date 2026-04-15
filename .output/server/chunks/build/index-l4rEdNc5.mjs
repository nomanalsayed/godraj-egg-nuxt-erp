import { _ as __nuxt_component_0 } from './nuxt-link-BSgiNfGP.mjs';
import { defineComponent, ref, reactive, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrRenderComponent, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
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
import 'vue-router';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const units = ref([]);
    const showUnitModal = ref(false);
    const isCreateMode = ref(false);
    const unitForm = reactive({
      name: "",
      status: "active"
    });
    const statusBadge = (status) => {
      const classes = {
        active: "bg-green-100 text-green-800",
        inactive: "bg-red-100 text-red-800"
      };
      return classes[status] || "bg-gray-100 text-gray-800";
    };
    useHead({ title: "Farm Units" });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_nuxt_link = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-6051aa62><h1 class="text-3xl font-bold mb-6" data-v-6051aa62>Farm Units</h1><div class="bg-white p-6 rounded-lg shadow-lg" data-v-6051aa62><div class="flex justify-between items-center mb-4" data-v-6051aa62><h2 class="text-2xl font-bold text-gray-700" data-v-6051aa62>All Units</h2><button class="btn btn-primary" data-v-6051aa62>Add Unit</button></div><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-v-6051aa62><!--[-->`);
      ssrRenderList(units.value, (unit) => {
        _push(`<div class="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow" data-v-6051aa62><div class="flex justify-between items-start" data-v-6051aa62><h3 class="text-xl font-bold text-gray-800" data-v-6051aa62>${ssrInterpolate(unit.name)}</h3><span class="${ssrRenderClass([statusBadge(unit.status), "px-2 py-1 text-xs font-semibold rounded-full"])}" data-v-6051aa62>${ssrInterpolate(unit.status)}</span></div><div class="mt-4 grid grid-cols-3 gap-4 text-center" data-v-6051aa62><div data-v-6051aa62><p class="text-2xl font-bold" data-v-6051aa62>${ssrInterpolate(unit.houses)}</p><p class="text-sm text-gray-500" data-v-6051aa62>Houses</p></div><div data-v-6051aa62><p class="text-2xl font-bold text-green-500" data-v-6051aa62>${ssrInterpolate(unit.available)}</p><p class="text-sm text-gray-500" data-v-6051aa62>Available</p></div><div data-v-6051aa62><p class="text-2xl font-bold text-blue-500" data-v-6051aa62>${ssrInterpolate(unit.running)}</p><p class="text-sm text-gray-500" data-v-6051aa62>Running</p></div></div><div class="mt-6 flex justify-end items-center gap-4" data-v-6051aa62><button class="text-gray-500 hover:text-gray-700" data-v-6051aa62>Edit</button>`);
        _push(ssrRenderComponent(_component_nuxt_link, {
          to: `/units/${unit.id}`,
          class: "text-blue-600 hover:underline"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`View Details`);
            } else {
              return [
                createTextVNode("View Details")
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</div></div>`);
      });
      _push(`<!--]--></div></div>`);
      if (showUnitModal.value) {
        _push(`<div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" data-v-6051aa62><div class="bg-white rounded-lg p-6 max-w-md w-full" data-v-6051aa62><h3 class="text-xl font-bold mb-4" data-v-6051aa62>${ssrInterpolate(isCreateMode.value ? "Add New Unit" : "Edit Unit")}</h3><div class="space-y-4" data-v-6051aa62><div data-v-6051aa62><label class="block text-sm font-medium text-gray-700" data-v-6051aa62>Unit Name</label><input${ssrRenderAttr("value", unitForm.name)} type="text" class="form-input" data-v-6051aa62></div><div data-v-6051aa62><label class="block text-sm font-medium text-gray-700" data-v-6051aa62>Status</label><select class="form-select" data-v-6051aa62><option value="active" data-v-6051aa62${ssrIncludeBooleanAttr(Array.isArray(unitForm.status) ? ssrLooseContain(unitForm.status, "active") : ssrLooseEqual(unitForm.status, "active")) ? " selected" : ""}>Active</option><option value="inactive" data-v-6051aa62${ssrIncludeBooleanAttr(Array.isArray(unitForm.status) ? ssrLooseContain(unitForm.status, "inactive") : ssrLooseEqual(unitForm.status, "inactive")) ? " selected" : ""}>Inactive</option></select></div></div><div class="mt-6 flex justify-end gap-3" data-v-6051aa62><button class="btn btn-secondary" data-v-6051aa62>Cancel</button><button class="btn btn-primary" data-v-6051aa62>Save</button></div></div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/units/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-6051aa62"]]);

export { index as default };
//# sourceMappingURL=index-l4rEdNc5.mjs.map
