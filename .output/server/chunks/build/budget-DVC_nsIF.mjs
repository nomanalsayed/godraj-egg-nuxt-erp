import { defineComponent, withAsyncContext, computed, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrRenderComponent } from 'vue/server-renderer';
import { Bar, Pie } from 'vue-chartjs';
import { Chart, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, ArcElement } from 'chart.js';
import { u as useFetch } from './fetch-CCVdxKco.mjs';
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
import '@vue/shared';
import './asyncData-BdXBh3c6.mjs';
import 'perfect-debounce';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "budget",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    Chart.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, ArcElement);
    const { data: apiData } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/budget", "$lCIfkJOcrN")), __temp = await __temp, __restore(), __temp);
    const budgetData = computed(() => apiData.value?.data || []);
    const headers = ["Category", "Budget", "Actual", "Variance", "Variance %", "Status"];
    const getVariance = (item) => {
      const variance = item.actual - item.budget;
      const percentage = variance / item.budget * 100;
      return {
        value: variance,
        percentage,
        class: variance > 0 ? "text-green-600" : "text-red-600"
      };
    };
    const getStatus = (percentage) => {
      if (Math.abs(percentage) < 5) {
        return { text: "On Track", class: "bg-green-100 text-green-800" };
      } else if (Math.abs(percentage) < 10) {
        return { text: "Warning", class: "bg-yellow-100 text-yellow-800" };
      } else {
        return { text: "Alert", class: "bg-red-100 text-red-800" };
      }
    };
    const chartOptions = {
      responsive: true,
      maintainAspectRatio: false
    };
    const barChartData = computed(() => ({
      labels: budgetData.value.map((item) => item.category),
      datasets: [
        {
          label: "Budget",
          backgroundColor: "#4A5568",
          data: budgetData.value.map((item) => item.budget)
        },
        {
          label: "Actual",
          backgroundColor: "#2563EB",
          data: budgetData.value.map((item) => item.actual)
        }
      ]
    }));
    const pieChartData = computed(() => ({
      labels: budgetData.value.filter((item) => item.category.includes("Cost")).map((item) => item.category),
      datasets: [
        {
          backgroundColor: ["#4A5568", "#718096", "#A0AEC0", "#CBD5E0"],
          data: budgetData.value.filter((item) => item.category.includes("Cost")).map((item) => item.actual)
        }
      ]
    }));
    useHead({
      title: "Budget & Variance - Godrej Egg",
      meta: [
        { name: "description", content: "Budget vs actuals variance analysis" }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(_attrs)} data-v-d08b0ae9><h1 class="text-3xl font-bold mb-6" data-v-d08b0ae9> Budget &amp; Variance </h1><div class="bg-white p-6 rounded-lg shadow mb-6" data-v-d08b0ae9><div class="flex justify-between items-center mb-4" data-v-d08b0ae9><h2 class="text-2xl font-bold" data-v-d08b0ae9> Budget vs Actuals Variance Analysis </h2><div class="flex items-center gap-4" data-v-d08b0ae9><button class="btn btn-primary" data-v-d08b0ae9><svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-d08b0ae9><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" data-v-d08b0ae9></path></svg> Upload SAP Actuals </button></div></div><div class="overflow-x-auto mb-6" data-v-d08b0ae9><table class="min-w-full divide-y divide-gray-200" data-v-d08b0ae9><thead class="bg-gray-50" data-v-d08b0ae9><tr data-v-d08b0ae9><!--[-->`);
      ssrRenderList(headers, (header) => {
        _push(`<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" data-v-d08b0ae9>${ssrInterpolate(header)}</th>`);
      });
      _push(`<!--]--></tr></thead><tbody class="bg-white divide-y divide-gray-200" data-v-d08b0ae9><!--[-->`);
      ssrRenderList(unref(budgetData), (item) => {
        _push(`<tr data-v-d08b0ae9><td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900" data-v-d08b0ae9>${ssrInterpolate(item.category)}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500" data-v-d08b0ae9>${ssrInterpolate(item.budget.toLocaleString())}</td><td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500" data-v-d08b0ae9>${ssrInterpolate(item.actual.toLocaleString())}</td><td class="${ssrRenderClass([getVariance(item).class, "px-6 py-4 whitespace-nowrap text-sm"])}" data-v-d08b0ae9>${ssrInterpolate(getVariance(item).value.toLocaleString())}</td><td class="${ssrRenderClass([getVariance(item).class, "px-6 py-4 whitespace-nowrap text-sm"])}" data-v-d08b0ae9>${ssrInterpolate(getVariance(item).percentage.toFixed(2))}% </td><td class="px-6 py-4 whitespace-nowrap text-sm" data-v-d08b0ae9><span class="${ssrRenderClass([getStatus(getVariance(item).percentage).class, "px-2 py-1 text-xs font-semibold rounded-full"])}" data-v-d08b0ae9>${ssrInterpolate(getStatus(getVariance(item).percentage).text)}</span></td></tr>`);
      });
      _push(`<!--]--></tbody></table></div><div class="grid grid-cols-1 md:grid-cols-2 gap-6" data-v-d08b0ae9><div class="bg-gray-50 p-4 rounded-lg h-96 flex flex-col" data-v-d08b0ae9><h3 class="text-lg font-semibold mb-2" data-v-d08b0ae9> Budget vs Actual Comparison </h3><div class="flex-1" data-v-d08b0ae9>`);
      _push(ssrRenderComponent(unref(Bar), {
        data: unref(barChartData),
        options: chartOptions
      }, null, _parent));
      _push(`</div></div><div class="bg-gray-50 p-4 rounded-lg h-96 flex flex-col" data-v-d08b0ae9><h3 class="text-lg font-semibold mb-2" data-v-d08b0ae9> Cost Breakdown </h3><div class="flex-1" data-v-d08b0ae9>`);
      _push(ssrRenderComponent(unref(Pie), {
        data: unref(pieChartData),
        options: chartOptions
      }, null, _parent));
      _push(`</div></div></div></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/budget.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const budget = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d08b0ae9"]]);

export { budget as default };
//# sourceMappingURL=budget-DVC_nsIF.mjs.map
