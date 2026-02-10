(function() {
  "use strict";
  try {
    if (typeof document != "undefined") {
      var elementStyle = document.createElement("style");
      elementStyle.appendChild(document.createTextNode("[data-v-176a00cb] svg {\n  width: 100%;\n  height: 100%;\n}"));
      document.head.appendChild(elementStyle);
    }
  } catch (e) {
    console.error("vite-plugin-css-injected-by-js", e);
  }
})();
(function(global, factory) {
  typeof exports === "object" && typeof module !== "undefined" ? factory(exports, require("vue")) : typeof define === "function" && define.amd ? define(["exports", "vue"], factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, factory(global.BaseIcon = {}, global.Vue));
})(this, (function(exports2, vue) {
  "use strict";
  const _hoisted_1 = ["innerHTML"];
  const notFound = '<svg xmlns="http://www.w3.org/2000/svg" fill="#abc" viewBox="0 0 256 256"><path d="M48,48V208H80a8,8,0,0,1,0,16H40a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16ZM216,32H176a8,8,0,0,0,0,16h32V208H176a8,8,0,0,0,0,16h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32Z"></path></svg>';
  const _sfc_main = /* @__PURE__ */ vue.defineComponent({
    __name: "BaseIcon",
    props: {
      name: {},
      iconPath: { default: "/icons" },
      size: { default: "md" }
    },
    setup(__props) {
      const props = __props;
      const sizeClasses = {
        "2xs": "w-3 min-w-3 h-3",
        "xs": "w-4 min-w-4 h-4",
        "sm": "w-5 min-w-5 h-5",
        "md": "w-6 min-w-6 h-6",
        "lg": "w-8 min-w-8 h-8",
        "xl": "w-10 min-w-10 h-10",
        "2xl": "w-12 min-w-12 h-12",
        "3xl": "w-16 min-w-16 h-16",
        "auto": ""
      };
      const iconClasses = vue.computed(() => sizeClasses[props.size]);
      const svgHtml = vue.ref("");
      const spanRef = vue.ref(null);
      const isServer = typeof window === "undefined";
      async function getSvgContent(name) {
        const warnNotFound = () => console.warn(`[astro-icon] Icon "${name}" not found at ${props.iconPath}/${name}.svg`);
        if (isServer) {
          const path = await import("path");
          const fs = await import("fs/promises");
          try {
            const filePath = path.join(process.cwd(), "public", props.iconPath, `${name}.svg`);
            return await fs.readFile(filePath, "utf8");
          } catch {
            warnNotFound();
            return notFound;
          }
        } else {
          try {
            const res = await fetch(`${props.iconPath}/${name}.svg`);
            if (res.ok) return await res.text();
            throw new Error();
          } catch {
            warnNotFound();
            return notFound;
          }
        }
      }
      if (isServer) {
        vue.onServerPrefetch(async () => {
          svgHtml.value = await getSvgContent(props.name);
        });
      }
      vue.watch(
        () => props.name,
        async (newName) => {
          svgHtml.value = await getSvgContent(newName);
        }
      );
      vue.onMounted(async () => {
        var _a;
        if (!((_a = spanRef.value) == null ? void 0 : _a.innerHTML.length)) {
          svgHtml.value = await getSvgContent(props.name);
        }
      });
      return (_ctx, _cache) => {
        return vue.openBlock(), vue.createElementBlock("span", {
          ref_key: "spanRef",
          ref: spanRef,
          class: vue.normalizeClass(["inline-flex justify-content align-center", iconClasses.value]),
          innerHTML: svgHtml.value
        }, null, 10, _hoisted_1);
      };
    }
  });
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const BaseIcon = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-176a00cb"]]);
  exports2.BaseIcon = BaseIcon;
  Object.defineProperty(exports2, Symbol.toStringTag, { value: "Module" });
}));
