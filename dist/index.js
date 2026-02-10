(function(){"use strict";try{if(typeof document<"u"){var e=document.createElement("style");e.appendChild(document.createTextNode("[data-v-176a00cb] svg{width:100%;height:100%}")),document.head.appendChild(e)}}catch(t){console.error("vite-plugin-css-injected-by-js",t)}})();
import { defineComponent as m, computed as v, ref as u, onServerPrefetch as d, watch as _, onMounted as g, openBlock as x, createElementBlock as y, normalizeClass as H } from "vue";
const M = ["innerHTML"], f = '<svg xmlns="http://www.w3.org/2000/svg" fill="#abc" viewBox="0 0 256 256"><path d="M48,48V208H80a8,8,0,0,1,0,16H40a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16ZM216,32H176a8,8,0,0,0,0,16h32V208H176a8,8,0,0,0,0,16h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32Z"></path></svg>', P = /* @__PURE__ */ m({
  __name: "BaseIcon",
  props: {
    name: {},
    iconPath: { default: "/icons" },
    size: { default: "md" }
  },
  setup(a) {
    const t = a, o = {
      "2xs": "w-3 min-w-3 h-3",
      xs: "w-4 min-w-4 h-4",
      sm: "w-5 min-w-5 h-5",
      md: "w-6 min-w-6 h-6",
      lg: "w-8 min-w-8 h-8",
      xl: "w-10 min-w-10 h-10",
      "2xl": "w-12 min-w-12 h-12",
      "3xl": "w-16 min-w-16 h-16",
      auto: ""
    }, c = v(() => o[t.size]), e = u(""), l = u(null), w = typeof window > "u";
    async function i(n) {
      const r = () => console.warn(`[astro-icon] Icon "${n}" not found at ${t.iconPath}/${n}.svg`);
      if (w) {
        const s = await import("path"), h = await import("fs/promises");
        try {
          const p = s.join(process.cwd(), "public", t.iconPath, `${n}.svg`);
          return await h.readFile(p, "utf8");
        } catch {
          return r(), f;
        }
      } else
        try {
          const s = await fetch(`${t.iconPath}/${n}.svg`);
          if (s.ok) return await s.text();
          throw new Error();
        } catch {
          return r(), f;
        }
    }
    return w && d(async () => {
      e.value = await i(t.name);
    }), _(
      () => t.name,
      async (n) => {
        e.value = await i(n);
      }
    ), g(async () => {
      var n;
      (n = l.value) != null && n.innerHTML.length || (e.value = await i(t.name));
    }), (n, r) => (x(), y("span", {
      ref_key: "spanRef",
      ref: l,
      class: H(["inline-flex justify-content align-center", c.value]),
      innerHTML: e.value
    }, null, 10, M));
  }
}), $ = (a, t) => {
  const o = a.__vccOpts || a;
  for (const [c, e] of t)
    o[c] = e;
  return o;
}, B = /* @__PURE__ */ $(P, [["__scopeId", "data-v-176a00cb"]]);
export {
  B as BaseIcon
};
