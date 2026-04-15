import { defineComponent, shallowRef, getCurrentInstance, provide, cloneVNode, h, createElementBlock, ref, watch, toRef, isRef, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import { b as useRoute, c as useRouter, a as useNuxtApp } from './server.mjs';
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

defineComponent({
  name: "ServerPlaceholder",
  render() {
    return createElementBlock("div");
  }
});
const clientOnlySymbol = Symbol.for("nuxt:client-only");
const __nuxt_component_0 = defineComponent({
  name: "ClientOnly",
  inheritAttrs: false,
  props: ["fallback", "placeholder", "placeholderTag", "fallbackTag"],
  ...false,
  setup(props, { slots, attrs }) {
    const mounted = shallowRef(false);
    const vm = getCurrentInstance();
    if (vm) {
      vm._nuxtClientOnly = true;
    }
    provide(clientOnlySymbol, true);
    return () => {
      if (mounted.value) {
        const vnodes = slots.default?.();
        if (vnodes && vnodes.length === 1) {
          return [cloneVNode(vnodes[0], attrs)];
        }
        return vnodes;
      }
      const slot = slots.fallback || slots.placeholder;
      if (slot) {
        return h(slot);
      }
      const fallbackStr = props.fallback || props.placeholder || "";
      const fallbackTag = props.fallbackTag || props.placeholderTag || "span";
      return createElementBlock(fallbackTag, attrs, fallbackStr);
    };
  }
});

const useStateKeyPrefix = "$s";
function useState(...args) {
  const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
  if (typeof args[0] !== "string") {
    args.unshift(autoKey);
  }
  const [_key, init] = args;
  if (!_key || typeof _key !== "string") {
    throw new TypeError("[nuxt] [useState] key must be a string: " + _key);
  }
  if (init !== void 0 && typeof init !== "function") {
    throw new Error("[nuxt] [useState] init must be a function: " + init);
  }
  const key = useStateKeyPrefix + _key;
  const nuxtApp = useNuxtApp();
  const state = toRef(nuxtApp.payload.state, key);
  if (state.value === void 0 && init) {
    const initialValue = init();
    if (isRef(initialValue)) {
      nuxtApp.payload.state[key] = initialValue;
      return initialValue;
    }
    state.value = initialValue;
  }
  return state;
}
const useAuthUser = () => {
  return useState("authUser", () => ({
    id: "admin-001",
    name: "Admin User",
    roles: ["Admin"],
    email: "admin@example.com"
  }));
};
const useAuth = () => {
  const user = useAuthUser();
  const hasRole = (role) => user.value?.roles?.includes(role) || false;
  return {
    user,
    hasRole,
    login: () => {
      user.value = {
        id: "admin-001",
        name: "Admin User",
        roles: ["Admin"],
        email: "admin@example.com"
      };
    },
    logout: () => {
      user.value = null;
    }
  };
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[week]",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    useRouter();
    const auth = useAuth();
    ref("(unknown)");
    const toWeek = (p) => (Array.isArray(p) ? Number(p[0]) : Number(p)) || 1;
    const currentWeek = ref(toWeek(route.params.week));
    const form = ref(null);
    const loading = ref(false);
    const errorMsg = ref("");
    const lastResponseText = ref("");
    const isCreateMode = ref(false);
    async function loadWeek(w) {
      loading.value = true;
      errorMsg.value = "";
      lastResponseText.value = "";
      form.value = null;
      isCreateMode.value = false;
      try {
        const res = await fetch(`/api/standards/week/${w}`, {
          headers: { Authorization: `Bearer ${auth.user.value?.token ?? ""}` },
          cache: "no-store"
        });
        if (res.status === 404) {
          isCreateMode.value = true;
          form.value = {
            week: w,
            male: 100,
            female: 100,
            depletion: 0.5,
            livability: 99.5,
            hand_wk_he: 0,
            he_w_b: 0,
            hhhe_cumm: 0
          };
          return;
        }
        if (!res.ok) {
          lastResponseText.value = await res.text().catch(() => "");
          throw new Error(`GET failed (${res.status})`);
        }
        form.value = await res.json();
      } catch (e) {
        errorMsg.value = e?.message || "Load failed";
        console.error("[standards] load error", e);
      } finally {
        loading.value = false;
      }
    }
    watch(() => route.params.week, (nw) => {
      currentWeek.value = toWeek(nw);
      loadWeek(currentWeek.value);
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = __nuxt_component_0;
      _push(ssrRenderComponent(_component_ClientOnly, _attrs, {}, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/standards/edit/week/[week].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_week_-omGM_FYF.mjs.map
