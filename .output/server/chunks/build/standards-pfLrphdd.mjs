import { defineComponent, withAsyncContext, computed, ref, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderClass } from 'vue/server-renderer';
import { u as useHead } from './server.mjs';
import { u as useFetch } from './fetch-CCVdxKco.mjs';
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
import '@vue/shared';
import './asyncData-BdXBh3c6.mjs';
import 'perfect-debounce';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "standards",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { data: apiData, refresh: refreshNuxtData } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/standards", "$quUE-x8QiR")), __temp = await __temp, __restore(), __temp);
    const standardsData = computed(() => apiData.value?.data || []);
    const showWeekEditModal = ref(false);
    const editingWeekData = ref(null);
    const isCreateMode = ref(false);
    const showUploadModal = ref(false);
    const uploadError = ref("");
    const uploadSuccess = ref("");
    const selectedFile = ref(null);
    useHead({
      title: "Standards (LIRM) - Godrej Egg",
      meta: [
        { name: "description", content: "LIRM standards for egg production" }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-74a8b9e8><h1 class="text-3xl font-bold mb-6" data-v-74a8b9e8>Standards (LIRM)</h1><div class="bg-white p-6 rounded-lg shadow mb-6" data-v-74a8b9e8><div class="flex justify-between items-center mb-4" data-v-74a8b9e8><h2 class="text-2xl font-bold" data-v-74a8b9e8>Standard LIRM (Layer In Rearing &amp; Maturity)</h2><div class="flex items-center gap-4" data-v-74a8b9e8><button class="btn bg-gray-500 hover:bg-gray-600" data-v-74a8b9e8><svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-74a8b9e8><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" data-v-74a8b9e8></path></svg> Bulk Upload </button><button class="btn btn-primary" data-v-74a8b9e8><svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-74a8b9e8><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" data-v-74a8b9e8></path></svg> Add Week </button></div></div><div class="overflow-x-auto mt-6" data-v-74a8b9e8><table class="min-w-full divide-y divide-gray-200 text-xs" data-v-74a8b9e8><thead class="bg-gray-50" data-v-74a8b9e8><tr data-v-74a8b9e8><th class="px-3 py-2 text-left font-medium text-gray-500 uppercase tracking-wider" data-v-74a8b9e8>Week</th><th class="px-3 py-2 text-left font-medium text-gray-500 uppercase tracking-wider" data-v-74a8b9e8>Male</th><th class="px-3 py-2 text-left font-medium text-gray-500 uppercase tracking-wider" data-v-74a8b9e8>Female</th><th class="px-3 py-2 text-left font-medium text-gray-500 uppercase tracking-wider" data-v-74a8b9e8>Avg Fem</th><th class="px-3 py-2 text-left font-medium text-gray-500 uppercase tracking-wider" data-v-74a8b9e8>M House PS %</th><th class="px-3 py-2 text-left font-medium text-gray-500 uppercase tracking-wider" data-v-74a8b9e8>Select HE %</th><th class="px-3 py-2 text-left font-medium text-gray-500 uppercase tracking-wider" data-v-74a8b9e8>HHHE PS1</th><th class="px-3 py-2 text-left font-medium text-gray-500 uppercase tracking-wider" data-v-74a8b9e8>HHHE PS2</th><th class="px-3 py-2 text-left font-medium text-gray-500 uppercase tracking-wider" data-v-74a8b9e8>Depletion %</th><th class="px-3 py-2 text-left font-medium text-gray-500 uppercase tracking-wider" data-v-74a8b9e8>Cumm Depl %</th><th class="px-3 py-2 text-left font-medium text-gray-500 uppercase tracking-wider" data-v-74a8b9e8>Livability %</th><th class="px-3 py-2 text-left font-medium text-gray-500 uppercase tracking-wider" data-v-74a8b9e8>Hand Wk HE</th><th class="px-3 py-2 text-left font-medium text-gray-500 uppercase tracking-wider" data-v-74a8b9e8>HE/W/B</th><th class="px-3 py-2 text-left font-medium text-gray-500 uppercase tracking-wider" data-v-74a8b9e8>HHHE Cumm</th><th class="px-3 py-2 text-left font-medium text-gray-500 uppercase tracking-wider" data-v-74a8b9e8>Actions</th></tr></thead><tbody class="bg-white divide-y divide-gray-200" data-v-74a8b9e8><!--[-->`);
      ssrRenderList(unref(standardsData), (item) => {
        _push(`<tr data-v-74a8b9e8><td class="px-3 py-2 whitespace-nowrap font-medium text-gray-900" data-v-74a8b9e8>${ssrInterpolate(item.week)}</td><td class="px-3 py-2 whitespace-nowrap text-gray-500" data-v-74a8b9e8>${ssrInterpolate(item.male)}</td><td class="px-3 py-2 whitespace-nowrap text-gray-500" data-v-74a8b9e8>${ssrInterpolate(item.female)}</td><td class="px-3 py-2 whitespace-nowrap text-gray-500" data-v-74a8b9e8>${ssrInterpolate(item.avg_fem)}</td><td class="px-3 py-2 whitespace-nowrap text-gray-500" data-v-74a8b9e8>${ssrInterpolate(item.m_house_ps)}%</td><td class="px-3 py-2 whitespace-nowrap text-gray-500" data-v-74a8b9e8>${ssrInterpolate(item.select_he)}%</td><td class="px-3 py-2 whitespace-nowrap text-gray-500" data-v-74a8b9e8>${ssrInterpolate(item.hhhe_ps1)}</td><td class="px-3 py-2 whitespace-nowrap text-gray-500" data-v-74a8b9e8>${ssrInterpolate(item.hhhe_ps2)}</td><td class="px-3 py-2 whitespace-nowrap text-red-500" data-v-74a8b9e8>${ssrInterpolate(item.depletion)}%</td><td class="px-3 py-2 whitespace-nowrap text-red-500" data-v-74a8b9e8>${ssrInterpolate(item.cumm_depl)}%</td><td class="px-3 py-2 whitespace-nowrap text-green-600 font-semibold" data-v-74a8b9e8>${ssrInterpolate(item.livability)}%</td><td class="px-3 py-2 whitespace-nowrap text-gray-500" data-v-74a8b9e8>${ssrInterpolate(item.hand_wk_he)}</td><td class="px-3 py-2 whitespace-nowrap text-gray-500" data-v-74a8b9e8>${ssrInterpolate(item.he_w_b)}</td><td class="px-3 py-2 whitespace-nowrap text-blue-600 font-semibold" data-v-74a8b9e8>${ssrInterpolate(item.hhhe_cumm)}</td><td class="px-3 py-2 whitespace-nowrap text-right text-sm font-medium" data-v-74a8b9e8><button class="text-blue-600 hover:text-blue-900" data-v-74a8b9e8><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-74a8b9e8><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.536L16.732 3.732z" data-v-74a8b9e8></path></svg></button></td></tr>`);
      });
      _push(`<!--]--></tbody></table></div></div>`);
      if (unref(showWeekEditModal) && unref(editingWeekData)) {
        _push(`<div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" data-v-74a8b9e8><div class="bg-white rounded-lg p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto" data-v-74a8b9e8><div class="flex justify-between items-center mb-4" data-v-74a8b9e8><h3 class="text-xl font-bold" data-v-74a8b9e8>${ssrInterpolate(unref(isCreateMode) ? "Add New Week" : "Edit Week " + unref(editingWeekData).week)}</h3><button class="text-gray-500 hover:text-gray-700" data-v-74a8b9e8><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-74a8b9e8><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" data-v-74a8b9e8></path></svg></button></div><div class="grid grid-cols-2 gap-4" data-v-74a8b9e8><div data-v-74a8b9e8><label class="block text-sm font-medium text-gray-700" data-v-74a8b9e8>Week</label><input${ssrRenderAttr("value", unref(editingWeekData).week)} type="number" class="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3 bg-gray-100"${ssrIncludeBooleanAttr(!unref(isCreateMode)) ? " disabled" : ""} data-v-74a8b9e8></div><div data-v-74a8b9e8><label class="block text-sm font-medium text-gray-700" data-v-74a8b9e8>Male</label><input${ssrRenderAttr("value", unref(editingWeekData).male)} type="number" class="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3" data-v-74a8b9e8></div><div data-v-74a8b9e8><label class="block text-sm font-medium text-gray-700" data-v-74a8b9e8>Female</label><input${ssrRenderAttr("value", unref(editingWeekData).female)} type="number" class="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3" data-v-74a8b9e8></div><div data-v-74a8b9e8><label class="block text-sm font-medium text-gray-700" data-v-74a8b9e8>Avg Fem</label><input${ssrRenderAttr("value", unref(editingWeekData).avg_fem)} type="number" class="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3" data-v-74a8b9e8></div><div data-v-74a8b9e8><label class="block text-sm font-medium text-gray-700" data-v-74a8b9e8>M House PS %</label><input${ssrRenderAttr("value", unref(editingWeekData).m_house_ps)} type="number" class="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3" data-v-74a8b9e8></div><div data-v-74a8b9e8><label class="block text-sm font-medium text-gray-700" data-v-74a8b9e8>Select HE %</label><input${ssrRenderAttr("value", unref(editingWeekData).select_he)} type="number" class="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3" data-v-74a8b9e8></div><div data-v-74a8b9e8><label class="block text-sm font-medium text-gray-700" data-v-74a8b9e8>HHHE PS1</label><input${ssrRenderAttr("value", unref(editingWeekData).hhhe_ps1)} type="number" class="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3" data-v-74a8b9e8></div><div data-v-74a8b9e8><label class="block text-sm font-medium text-gray-700" data-v-74a8b9e8>HHHE PS2</label><input${ssrRenderAttr("value", unref(editingWeekData).hhhe_ps2)} type="number" class="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3" data-v-74a8b9e8></div><div data-v-74a8b9e8><label class="block text-sm font-medium text-gray-700" data-v-74a8b9e8>Depletion %</label><input${ssrRenderAttr("value", unref(editingWeekData).depletion)} type="number" class="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3" data-v-74a8b9e8></div><div data-v-74a8b9e8><label class="block text-sm font-medium text-gray-700" data-v-74a8b9e8>Cumm Depl %</label><input${ssrRenderAttr("value", unref(editingWeekData).cumm_depl)} type="number" class="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3" data-v-74a8b9e8></div><div data-v-74a8b9e8><label class="block text-sm font-medium text-gray-700" data-v-74a8b9e8>Livability %</label><input${ssrRenderAttr("value", unref(editingWeekData).livability)} type="number" class="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3" data-v-74a8b9e8></div><div data-v-74a8b9e8><label class="block text-sm font-medium text-gray-700" data-v-74a8b9e8>Hand Wk HE</label><input${ssrRenderAttr("value", unref(editingWeekData).hand_wk_he)} type="number" class="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3" data-v-74a8b9e8></div><div data-v-74a8b9e8><label class="block text-sm font-medium text-gray-700" data-v-74a8b9e8>HE/W/B</label><input${ssrRenderAttr("value", unref(editingWeekData).he_w_b)} type="number" class="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3" data-v-74a8b9e8></div><div data-v-74a8b9e8><label class="block text-sm font-medium text-gray-700" data-v-74a8b9e8>HHHE Cumulative</label><input${ssrRenderAttr("value", unref(editingWeekData).hhhe_cumm)} type="number" class="mt-1 block w-full rounded-md border border-gray-300 shadow-sm py-2 px-3" data-v-74a8b9e8></div></div><div class="mt-6 flex justify-between items-center" data-v-74a8b9e8>`);
        if (!unref(isCreateMode)) {
          _push(`<button class="btn bg-red-600 hover:bg-red-700" data-v-74a8b9e8>Delete</button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="flex justify-end gap-3 flex-grow" data-v-74a8b9e8><button class="btn bg-gray-200 text-gray-700 hover:bg-gray-300" data-v-74a8b9e8>Cancel</button><button class="btn btn-primary" data-v-74a8b9e8>Save Changes</button></div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(showUploadModal)) {
        _push(`<div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" data-v-74a8b9e8><div class="bg-white rounded-lg p-8 max-w-xl w-full space-y-6" data-v-74a8b9e8><div class="flex justify-between items-start" data-v-74a8b9e8><h3 class="text-2xl font-bold text-gray-800" data-v-74a8b9e8>Bulk Upload Standards</h3><button class="text-gray-500 hover:text-gray-700" data-v-74a8b9e8><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-74a8b9e8><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" data-v-74a8b9e8></path></svg></button></div><div class="space-y-2" data-v-74a8b9e8><h4 class="text-lg font-semibold text-gray-700" data-v-74a8b9e8>Step 1: Download Template</h4><p class="text-sm text-gray-600" data-v-74a8b9e8>Download the sample CSV file and fill it with your data. Do not change the column headers.</p><a href="/samples/standards_lirm.csv" download="sample_standards.csv" class="inline-flex items-center text-sm text-blue-600 hover:underline" data-v-74a8b9e8><svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-74a8b9e8><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" data-v-74a8b9e8></path></svg> Download Sample CSV </a></div><hr data-v-74a8b9e8><div class="space-y-2" data-v-74a8b9e8><h4 class="text-lg font-semibold text-gray-700" data-v-74a8b9e8>Step 2: Upload File</h4><label for="file-upload" class="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500" data-v-74a8b9e8><div class="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-center" data-v-74a8b9e8><svg class="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true" data-v-74a8b9e8><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-74a8b9e8></path></svg><span class="mt-2 block text-sm font-medium" data-v-74a8b9e8>${ssrInterpolate(unref(selectedFile) ? unref(selectedFile).name : "Click to select a file")}</span><span class="mt-1 block text-xs text-gray-500" data-v-74a8b9e8>CSV up to 1MB</span></div></label><input id="file-upload" name="file-upload" type="file" class="sr-only" accept=".csv" data-v-74a8b9e8></div>`);
        if (unref(uploadError) || unref(uploadSuccess)) {
          _push(`<div class="${ssrRenderClass([{ "bg-red-100 text-red-700": unref(uploadError), "bg-green-100 text-green-700": unref(uploadSuccess) }, "p-4 rounded-md"])}" data-v-74a8b9e8><p class="text-sm font-medium" data-v-74a8b9e8>${ssrInterpolate(unref(uploadError) || unref(uploadSuccess))}</p></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="mt-8 flex justify-end gap-3" data-v-74a8b9e8><button class="btn bg-gray-200 text-gray-700 hover:bg-gray-300" data-v-74a8b9e8>Cancel</button><button${ssrIncludeBooleanAttr(!unref(selectedFile)) ? " disabled" : ""} class="btn btn-primary disabled:bg-gray-400 disabled:cursor-not-allowed" data-v-74a8b9e8>Upload File</button></div></div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/standards.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const standards = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-74a8b9e8"]]);

export { standards as default };
//# sourceMappingURL=standards-pfLrphdd.mjs.map
