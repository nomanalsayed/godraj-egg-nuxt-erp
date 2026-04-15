import { defineComponent, ref, computed, reactive, watch, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrInterpolate, ssrRenderStyle, ssrRenderClass } from 'vue/server-renderer';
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
  __name: "placement",
  __ssrInlineRender: true,
  setup(__props) {
    const placements = ref([]);
    const units = ref([]);
    const activeUnits = computed(() => units.value.filter((u) => u.status === "active"));
    const houses = ref([]);
    const isLoading = ref(false);
    const showPlacementModal = ref(false);
    const showImportModal = ref(false);
    const isCreateMode = ref(false);
    const uploadStatus = ref("");
    const selectedFile = ref(null);
    const placementForm = reactive({});
    const filters = reactive({
      fy: "FY26",
      unit: "",
      house: "",
      status: ""
    });
    const timelineRange = computed(() => {
      if (filters.fy === "FY26") {
        return { start: /* @__PURE__ */ new Date("2025-04-01"), end: /* @__PURE__ */ new Date("2026-03-31") };
      }
      const start = /* @__PURE__ */ new Date();
      start.setDate(1);
      start.setMonth(0);
      const end = new Date(start.getFullYear() + 1, 0, 0);
      return { start, end };
    });
    const totalTimelineDays = computed(() => {
      const diff = timelineRange.value.end.getTime() - timelineRange.value.start.getTime();
      return diff / (1e3 * 60 * 60 * 24);
    });
    const timelineMonths = computed(() => {
      const months = [];
      let current = new Date(timelineRange.value.start);
      while (current < timelineRange.value.end) {
        months.push({ name: current.toLocaleString("default", { month: "short" }) });
        current.setMonth(current.getMonth() + 1);
      }
      return months;
    });
    const groupedPlacements = computed(() => {
      const groups = {};
      for (const p of placements.value) {
        const key = `${p.unit_name} / ${p.house_name}`;
        if (!groups[key]) {
          groups[key] = { key, placements: [] };
        }
        groups[key].placements.push(p);
      }
      return Object.values(groups);
    });
    const getPosition = (dateIn) => {
      if (!dateIn) return "0%";
      const startDate = new Date(dateIn);
      const offset = (startDate.getTime() - timelineRange.value.start.getTime()) / (1e3 * 60 * 60 * 24);
      const percentage = offset / totalTimelineDays.value * 100;
      return `${Math.max(0, percentage)}%`;
    };
    const getWidth = (dateIn, dateReady) => {
      if (!dateIn || !dateReady) return "5%";
      const startDate = new Date(dateIn);
      const endDate = new Date(dateReady);
      const duration = (endDate.getTime() - startDate.getTime()) / (1e3 * 60 * 60 * 24);
      const percentage = duration / totalTimelineDays.value * 100;
      return `${Math.max(1, percentage)}%`;
    };
    const fetchPlacements = async () => {
      isLoading.value = true;
      try {
        const query = new URLSearchParams({
          page: "1",
          pageSize: "999",
          ...filters.fy && { fy: filters.fy },
          ...filters.unit && { unit: filters.unit },
          ...filters.house && { house: filters.house },
          ...filters.status && { status: filters.status }
        }).toString();
        const response = await $fetch(`/api/placements?${query}`);
        placements.value = response.data;
      } catch (e) {
        console.error("Failed to fetch placements", e);
      } finally {
        isLoading.value = false;
      }
    };
    watch(filters, () => fetchPlacements(), { deep: true });
    const statusBadge = (status) => {
      const classes = {
        planned: "bg-yellow-400",
        running: "bg-blue-400",
        closed: "bg-gray-400"
      };
      return classes[status || ""] || "bg-pink-400";
    };
    const formatDate = (dateStr) => {
      if (!dateStr) return "N/A";
      return new Date(dateStr).toLocaleDateString("en-GB");
    };
    useHead({ title: "Placement Schedule" });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-b4dcb752><h1 class="text-3xl font-bold mb-6" data-v-b4dcb752>PS Placement Schedule</h1><div class="bg-white p-6 rounded-lg shadow-lg" data-v-b4dcb752><div class="mb-4" data-v-b4dcb752><div class="flex justify-between items-center mb-4" data-v-b4dcb752><h2 class="text-2xl font-bold text-gray-700" data-v-b4dcb752>Placement Overview</h2><div class="flex items-center gap-2" data-v-b4dcb752><button class="btn btn-secondary" data-v-b4dcb752>Import CSV</button><button class="btn btn-secondary" data-v-b4dcb752>Export CSV</button><button class="btn btn-primary" data-v-b4dcb752>Add Placement</button></div></div><div class="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 border rounded-lg bg-gray-50" data-v-b4dcb752><input${ssrRenderAttr("value", filters.fy)} type="text" placeholder="Fiscal Year (e.g., FY26)" class="form-input" data-v-b4dcb752><input${ssrRenderAttr("value", filters.unit)} type="text" placeholder="Unit Name" class="form-input" data-v-b4dcb752><input${ssrRenderAttr("value", filters.house)} type="text" placeholder="House Name" class="form-input" data-v-b4dcb752><select class="form-select" data-v-b4dcb752><option value="" data-v-b4dcb752${ssrIncludeBooleanAttr(Array.isArray(filters.status) ? ssrLooseContain(filters.status, "") : ssrLooseEqual(filters.status, "")) ? " selected" : ""}>All Statuses</option><option value="planned" data-v-b4dcb752${ssrIncludeBooleanAttr(Array.isArray(filters.status) ? ssrLooseContain(filters.status, "planned") : ssrLooseEqual(filters.status, "planned")) ? " selected" : ""}>Planned</option><option value="running" data-v-b4dcb752${ssrIncludeBooleanAttr(Array.isArray(filters.status) ? ssrLooseContain(filters.status, "running") : ssrLooseEqual(filters.status, "running")) ? " selected" : ""}>Running</option><option value="closed" data-v-b4dcb752${ssrIncludeBooleanAttr(Array.isArray(filters.status) ? ssrLooseContain(filters.status, "closed") : ssrLooseEqual(filters.status, "closed")) ? " selected" : ""}>Closed</option></select></div></div><div class="mb-8 p-4 border rounded-lg" data-v-b4dcb752><h3 class="text-xl font-bold mb-4" data-v-b4dcb752>Timeline View</h3><div class="timeline-container overflow-x-auto" data-v-b4dcb752><div class="timeline-header" data-v-b4dcb752><!--[-->`);
      ssrRenderList(timelineMonths.value, (month) => {
        _push(`<div class="timeline-month" data-v-b4dcb752>${ssrInterpolate(month.name)}</div>`);
      });
      _push(`<!--]--></div><!--[-->`);
      ssrRenderList(groupedPlacements.value, (group) => {
        _push(`<div class="timeline-row" data-v-b4dcb752><div class="row-label" data-v-b4dcb752>${ssrInterpolate(group.key)}</div><div class="row-bars" data-v-b4dcb752><!--[-->`);
        ssrRenderList(group.placements, (p) => {
          _push(`<div class="timeline-bar-wrapper" style="${ssrRenderStyle({ left: getPosition(p.date_in), width: getWidth(p.date_in, p.date_ready_next) })}" data-v-b4dcb752><div class="${ssrRenderClass([statusBadge(p.status), "timeline-bar"])}" data-v-b4dcb752><span class="timeline-tooltip" data-v-b4dcb752>${ssrInterpolate(p.remarks)} (${ssrInterpolate(formatDate(p.date_in))} - ${ssrInterpolate(formatDate(p.date_ready_next))})</span></div></div>`);
        });
        _push(`<!--]--></div></div>`);
      });
      _push(`<!--]--></div></div><div class="overflow-x-auto" data-v-b4dcb752><table class="min-w-full divide-y divide-gray-200 text-xs" data-v-b4dcb752><thead class="bg-gray-100" data-v-b4dcb752><tr data-v-b4dcb752><th class="px-4 py-2 text-left font-semibold text-gray-600" data-v-b4dcb752>Unit &amp; House</th><th class="px-4 py-2 text-left font-semibold text-gray-600" data-v-b4dcb752>PS Qty (Plan/Actual)</th><th class="px-4 py-2 text-left font-semibold text-gray-600" data-v-b4dcb752>In</th><th class="px-4 py-2 text-left font-semibold text-gray-600" data-v-b4dcb752>Lay</th><th class="px-4 py-2 text-left font-semibold text-gray-600" data-v-b4dcb752>Cull</th><th class="px-4 py-2 text-left font-semibold text-gray-600" data-v-b4dcb752>Ready for Next</th><th class="px-4 py-2 text-left font-semibold text-gray-600" data-v-b4dcb752>Gap (Wks)</th><th class="px-4 py-2 text-left font-semibold text-gray-600" data-v-b4dcb752>Remarks / Status</th><th class="px-4 py-2 text-left font-semibold text-gray-600" data-v-b4dcb752>Source/Origin</th><th class="px-4 py-2 text-left font-semibold text-gray-600" data-v-b4dcb752>Actions</th></tr></thead><tbody class="bg-white divide-y divide-gray-200" data-v-b4dcb752>`);
      if (isLoading.value) {
        _push(`<tr data-v-b4dcb752>...Loading</tr>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<!--[-->`);
      ssrRenderList(placements.value, (p) => {
        _push(`<tr data-v-b4dcb752><td class="px-4 py-2 font-medium" data-v-b4dcb752>${ssrInterpolate(p.unit_name)} / ${ssrInterpolate(p.house_name)}</td><td class="px-4 py-2" data-v-b4dcb752>${ssrInterpolate(p.ps_quantity_planned)} / ${ssrInterpolate(p.ps_quantity_actual || "N/A")}</td><td class="px-4 py-2" data-v-b4dcb752>${ssrInterpolate(formatDate(p.date_in))}</td><td class="px-4 py-2" data-v-b4dcb752>${ssrInterpolate(formatDate(p.date_lay))}</td><td class="px-4 py-2" data-v-b4dcb752>${ssrInterpolate(formatDate(p.date_cull))}</td><td class="px-4 py-2" data-v-b4dcb752>${ssrInterpolate(formatDate(p.date_ready_next))}</td><td class="px-4 py-2 font-bold" data-v-b4dcb752>${ssrInterpolate(p.gap_weeks)}</td><td class="px-4 py-2" data-v-b4dcb752><span class="${ssrRenderClass([statusBadge(p.status), "px-2 py-1 text-xs font-semibold rounded-full"])}" data-v-b4dcb752>${ssrInterpolate(p.status)}</span><p class="text-gray-500" data-v-b4dcb752>${ssrInterpolate(p.remarks)}</p></td><td class="px-4 py-2" data-v-b4dcb752>${ssrInterpolate(p.origin)}</td><td class="px-4 py-2 space-x-2" data-v-b4dcb752><button class="text-blue-500" data-v-b4dcb752>Edit</button><button class="text-red-500" data-v-b4dcb752>Delete</button></td></tr>`);
      });
      _push(`<!--]--></tbody></table></div></div>`);
      if (showPlacementModal.value) {
        _push(`<div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" data-v-b4dcb752><div class="bg-white rounded-lg p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto" data-v-b4dcb752><h3 class="text-xl font-bold mb-4" data-v-b4dcb752>${ssrInterpolate(isCreateMode.value ? "Add Placement" : "Edit Placement")}</h3><div class="grid grid-cols-1 md:grid-cols-3 gap-4" data-v-b4dcb752><div class="md:col-span-1" data-v-b4dcb752><label class="block text-sm font-medium text-gray-700" data-v-b4dcb752>Unit</label><select class="form-select" data-v-b4dcb752><!--[-->`);
        ssrRenderList(activeUnits.value, (unit) => {
          _push(`<option${ssrRenderAttr("value", unit.id)} data-v-b4dcb752${ssrIncludeBooleanAttr(Array.isArray(placementForm.unit_id) ? ssrLooseContain(placementForm.unit_id, unit.id) : ssrLooseEqual(placementForm.unit_id, unit.id)) ? " selected" : ""}>${ssrInterpolate(unit.name)}</option>`);
        });
        _push(`<!--]--></select></div><div class="md:col-span-1" data-v-b4dcb752><label class="block text-sm font-medium text-gray-700" data-v-b4dcb752>House</label><select class="form-select" data-v-b4dcb752><!--[-->`);
        ssrRenderList(houses.value, (house) => {
          _push(`<option${ssrRenderAttr("value", house.id)} data-v-b4dcb752${ssrIncludeBooleanAttr(Array.isArray(placementForm.house_id) ? ssrLooseContain(placementForm.house_id, house.id) : ssrLooseEqual(placementForm.house_id, house.id)) ? " selected" : ""}>${ssrInterpolate(house.label)}</option>`);
        });
        _push(`<!--]--></select></div><input${ssrRenderAttr("value", placementForm.fiscal_year)} placeholder="Fiscal Year" class="form-input" data-v-b4dcb752><input${ssrRenderAttr("value", placementForm.ps_quantity_planned)} type="number" placeholder="PS Qty Planned" class="form-input" data-v-b4dcb752><input${ssrRenderAttr("value", placementForm.ps_quantity_actual)} type="number" placeholder="PS Qty Actual" class="form-input" data-v-b4dcb752><input${ssrRenderAttr("value", placementForm.date_in)} type="date" placeholder="Date In" class="form-input" data-v-b4dcb752><input${ssrRenderAttr("value", placementForm.date_lay)} type="date" placeholder="Date Lay" class="form-input" data-v-b4dcb752><input${ssrRenderAttr("value", placementForm.date_cull)} type="date" placeholder="Date Cull" class="form-input" data-v-b4dcb752><input${ssrRenderAttr("value", placementForm.date_ready_next)} type="date" placeholder="Date Ready Next" class="form-input" data-v-b4dcb752><input${ssrRenderAttr("value", placementForm.gap_weeks)} type="number" placeholder="Gap Weeks" class="form-input" data-v-b4dcb752><input${ssrRenderAttr("value", placementForm.origin)} placeholder="Origin" class="form-input" data-v-b4dcb752><select class="form-select" data-v-b4dcb752><option value="planned" data-v-b4dcb752${ssrIncludeBooleanAttr(Array.isArray(placementForm.status) ? ssrLooseContain(placementForm.status, "planned") : ssrLooseEqual(placementForm.status, "planned")) ? " selected" : ""}>Planned</option><option value="running" data-v-b4dcb752${ssrIncludeBooleanAttr(Array.isArray(placementForm.status) ? ssrLooseContain(placementForm.status, "running") : ssrLooseEqual(placementForm.status, "running")) ? " selected" : ""}>Running</option><option value="closed" data-v-b4dcb752${ssrIncludeBooleanAttr(Array.isArray(placementForm.status) ? ssrLooseContain(placementForm.status, "closed") : ssrLooseEqual(placementForm.status, "closed")) ? " selected" : ""}>Closed</option></select><textarea placeholder="Remarks" class="form-input md:col-span-3" data-v-b4dcb752>${ssrInterpolate(placementForm.remarks)}</textarea></div><div class="mt-6 flex justify-end gap-3" data-v-b4dcb752><button class="btn btn-secondary" data-v-b4dcb752>Cancel</button><button class="btn btn-primary" data-v-b4dcb752>Save</button></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (showImportModal.value) {
        _push(`<div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" data-v-b4dcb752><div class="bg-white rounded-lg p-8 max-w-xl w-full space-y-6" data-v-b4dcb752><div class="flex justify-between items-start" data-v-b4dcb752><h3 class="text-2xl font-bold text-gray-800" data-v-b4dcb752>Import Placements CSV</h3><button class="text-gray-500 hover:text-gray-700" data-v-b4dcb752><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-b4dcb752><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" data-v-b4dcb752></path></svg></button></div><div class="space-y-2" data-v-b4dcb752><h4 class="text-lg font-semibold text-gray-700" data-v-b4dcb752>Step 1: Download Template</h4><p class="text-sm text-gray-600" data-v-b4dcb752>Download the sample CSV file and fill it with your data. Do not change the column headers.</p><a href="/samples/placements.csv" download="placements_sample.csv" class="inline-flex items-center text-sm text-blue-600 hover:underline" data-v-b4dcb752><svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-b4dcb752><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" data-v-b4dcb752></path></svg> Download Sample CSV </a></div><hr data-v-b4dcb752><div class="space-y-2" data-v-b4dcb752><h4 class="text-lg font-semibold text-gray-700" data-v-b4dcb752>Step 2: Upload File</h4><label for="file-upload" class="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500" data-v-b4dcb752><div class="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-center" data-v-b4dcb752><svg class="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true" data-v-b4dcb752><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-v-b4dcb752></path></svg><span class="mt-2 block text-sm font-medium" data-v-b4dcb752>${ssrInterpolate(selectedFile.value ? selectedFile.value.name : "Click to select a file")}</span><span class="mt-1 block text-xs text-gray-500" data-v-b4dcb752>CSV up to 1MB</span></div></label><input id="file-upload" name="file-upload" type="file" class="sr-only" accept=".csv" data-v-b4dcb752></div>`);
        if (uploadStatus.value) {
          _push(`<div class="${ssrRenderClass([{ "bg-red-100 text-red-700": uploadStatus.value.includes("failed"), "bg-green-100 text-green-700": !uploadStatus.value.includes("failed") }, "p-4 rounded-md"])}" data-v-b4dcb752><p class="text-sm font-medium" data-v-b4dcb752>${ssrInterpolate(uploadStatus.value)}</p></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="mt-8 flex justify-end gap-3" data-v-b4dcb752><button class="btn btn-secondary" data-v-b4dcb752>Cancel</button><button${ssrIncludeBooleanAttr(!selectedFile.value) ? " disabled" : ""} class="btn btn-primary disabled:bg-gray-400 disabled:cursor-not-allowed" data-v-b4dcb752>Upload File</button></div></div></div>`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/placement.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const placement = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b4dcb752"]]);

export { placement as default };
//# sourceMappingURL=placement-wytMwmBV.mjs.map
