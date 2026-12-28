import Yr from "primevue/config";
import Gr from "primevue/contextmenu";
import Qr from "primevue/menu";
import Xr from "primevue/portal";
import { renderSlot as zt, createCommentVNode as E, h as Zr, Teleport as ea, ref as b, inject as Yt, onMounted as Ke, onUnmounted as Ge, watch as ce, createApp as ta, reactive as ra, defineComponent as Oe, openBlock as l, createElementBlock as u, createElementVNode as x, normalizeClass as ge, createVNode as y, unref as c, toDisplayString as $, createTextVNode as B, createBlock as P, createSlots as Cr, withCtx as R, computed as M, Fragment as N, renderList as Y, withDirectives as Sr, vShow as $r, resolveDynamicComponent as he, withModifiers as zr, resolveComponent as aa, mergeProps as Me, onScopeDispose as oa } from "vue";
import { addCollection as ia, Icon as q } from "@iconify/vue";
import { config as ar, addIcons as na, on as At, applyThemeMode as gt, host as Pt, hostCss as sa, loadCss as la, api as at, loadByTagName as ca, define as pa } from "@wippy-fe/proxy";
import { getActivePinia as da, createPinia as ua, setActivePinia as ma } from "pinia";
import Pe from "primevue/inputtext";
import H from "primevue/button";
import fa from "primevue/drawer";
import va from "primevue/dialog";
import Ye from "primevue/tag";
import Nt from "primevue/checkbox";
import ot from "primevue/select";
import ha from "primevue/message";
import ga from "primevue/tabs";
import xa from "primevue/tablist";
import ba from "primevue/tab";
import ya from "primevue/selectbutton";
import ka from "primevue/autocomplete";
import or from "primevue/textarea";
import wa from "primevue/toggleswitch";
import _a from "primevue/fileupload";
import Ca from "primevue/multiselect";
const Sa = "data-wippy-overlay-layer";
function Er() {
  return typeof window < "u" && typeof window.document < "u";
}
function Vr() {
  return Er() && typeof HTMLElement < "u" && "popover" in HTMLElement.prototype;
}
function $a() {
  return Vr() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("anchor-name: --a") && CSS.supports("position-area", "bottom span-right") && CSS.supports("position-try-fallbacks", "flip-block") && CSS.supports("min-width", "min(anchor-size(width), 100vw)") && CSS.supports("max-width", "stretch");
}
const za = /\bp-(?:select|multiselect|treeselect|cascadeselect)-overlay\b/;
let Ea = 0;
const Et = /* @__PURE__ */ new WeakMap();
function ir(e, t) {
  const r = e.style;
  r.setProperty("position", "fixed", "important"), r.setProperty("inset", "auto", "important"), r.setProperty("margin", "0", "important"), r.setProperty("position-anchor", t), r.setProperty("position-area", "bottom span-right"), r.setProperty("position-try-fallbacks", "flip-block, flip-inline, flip-block flip-inline"), r.setProperty("min-width", "min(anchor-size(width), 100vw)", "important"), r.setProperty("max-width", "stretch", "important");
}
function Va(e, t) {
  if (!za.test(e.className))
    return;
  const r = e.style.cssText;
  ir(e, t), e.getAttribute("popover") !== "manual" && e.setAttribute("popover", "manual");
  try {
    e.matches(":popover-open") || e.showPopover();
  } catch {
  }
  if (!e.matches(":popover-open")) {
    e.removeAttribute("popover"), e.style.cssText = r;
    return;
  }
  if (!Et.has(e)) {
    const i = new MutationObserver(() => {
      const s = e.style;
      (s.top !== "auto" || s.left !== "auto" || s.margin !== "0px" || s.getPropertyPriority("top") !== "important" || s.getPropertyPriority("left") !== "important" || s.getPropertyPriority("margin") !== "important" || s.getPropertyPriority("min-width") !== "important" || s.maxWidth !== "stretch" || s.getPropertyPriority("max-width") !== "important") && ir(e, t);
    });
    i.observe(e, { attributes: !0, attributeFilter: ["style"] }), Et.set(e, i);
  }
}
function Gt(e) {
  const t = Et.get(e);
  t && (t.disconnect(), Et.delete(e));
}
function Ta(e) {
  const t = e && typeof e.getRootNode == "function" ? e.getRootNode() : null;
  return t instanceof ShadowRoot ? t : null;
}
function Mt(e) {
  e.style.top = "0px", e.style.left = "0px";
  const t = e.getBoundingClientRect();
  e.style.top = `${-window.scrollY - t.top}px`, e.style.left = `${-window.scrollX - t.left}px`;
}
const Vt = /* @__PURE__ */ new Set(), Qt = /* @__PURE__ */ new WeakMap();
let nr = !1, Ut = !1;
const sr = ["w-theme-dark", "w-theme-light"], xt = "data-wippy-theme-root", Ft = /* @__PURE__ */ new WeakMap();
function Ia(e) {
  const t = [];
  let r = e ? e.parentNode : null;
  for (; r && r.nodeType === 1; )
    t.push(r), r = r.parentNode;
  return t;
}
function Aa(e, t, r) {
  const i = [...Ia(t), r.host], s = () => {
    let d;
    for (const m of i) {
      if (sr.some((h) => m.classList.contains(h))) {
        d = m;
        break;
      }
      if (m.hasAttribute(xt))
        break;
    }
    for (const m of sr)
      e.classList.toggle(m, !!(d && d.classList.contains(m)));
    d ? e.setAttribute(xt, "") : e.removeAttribute(xt);
  };
  s();
  const p = new MutationObserver(s);
  for (const d of i)
    p.observe(d, { attributes: !0, attributeFilter: ["class", xt] });
  Ft.set(e, p);
}
function Tr(e) {
  Ft.get(e)?.disconnect(), Ft.delete(e);
}
function Pa() {
  Ut = !1;
  for (const e of Vt) {
    if (!e.isConnected) {
      for (const t of Array.from(e.children))
        t instanceof HTMLElement && Gt(t);
      Vt.delete(e), Qt.get(e)?.disconnect(), Tr(e);
      continue;
    }
    e.childElementCount > 0 && Mt(e);
  }
}
function lr() {
  Ut || (Ut = !0, requestAnimationFrame(Pa));
}
function Oa(e) {
  const t = document.createElement("div");
  t.setAttribute(Sa, "");
  const r = Vr();
  if (t.style.cssText = r ? "position:fixed;width:0 !important;height:0 !important;margin:0 !important;border:0 !important;padding:0 !important;background:transparent !important;color:inherit !important;overflow:visible !important;" : "position:fixed;top:0;left:0;width:0;height:0;", r && t.setAttribute("popover", "manual"), e.appendChild(t), r) {
    try {
      t.showPopover();
    } catch {
    }
    t.matches(":popover-open") || (t.removeAttribute("popover"), t.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;");
  }
  Mt(t);
  const i = new MutationObserver((s) => {
    const p = t.__wippyAnchorName;
    for (const d of s) {
      if (p)
        for (const m of Array.from(d.addedNodes))
          m instanceof HTMLElement && Va(m, p);
      for (const m of Array.from(d.removedNodes))
        m instanceof HTMLElement && Gt(m);
    }
    t.isConnected && t.childElementCount > 0 && Mt(t);
  });
  return i.observe(t, { childList: !0 }), Qt.set(t, i), Vt.add(t), nr || (nr = !0, window.addEventListener("scroll", lr, { capture: !0, passive: !0 }), window.addEventListener("resize", lr, { passive: !0 })), t;
}
function cr(e) {
  if (!(!e.hostRoot || e.layer) && (e.layer = Oa(e.hostRoot), Aa(e.layer, e.$el, e.hostRoot), $a())) {
    const t = e.$el ? e.$el.parentElement : null;
    t && (e.anchorName = `--wippy-a-${++Ea}`, e.anchorTrigger = t, t.style.setProperty("anchor-name", e.anchorName), e.layer.__wippyAnchorName = e.anchorName);
  }
}
function pr(e) {
  if (e.anchorTrigger && (e.anchorTrigger.style.removeProperty("anchor-name"), e.anchorTrigger = null), e.anchorName = null, e.layer) {
    for (const t of Array.from(e.layer.children))
      t instanceof HTMLElement && Gt(t);
    Vt.delete(e.layer), Qt.get(e.layer)?.disconnect(), Tr(e.layer), e.layer.remove(), e.layer = null;
  }
}
let dr = !1;
function Na() {
  if (dr)
    return;
  const e = Qr;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), i = this.container && !r.includes(this.container), s = !(this.target && r.includes(this.target));
      this.overlayVisible && i && s ? this.hide() : !this.popup && i && s && (this.focusedOptionIndex = -1);
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, dr = !0);
}
let ur = !1;
function Ra() {
  if (ur)
    return;
  const e = Gr;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), i = this.container && !r.includes(this.container), s = this.visible ? !(this.target && r.includes(this.target)) : !0;
      i && s && this.hide();
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, ur = !0);
}
let mr = !1;
function La() {
  if (mr)
    return;
  mr = !0;
  const e = Xr;
  e.computed = e.computed || {}, e.computed.inline = function() {
    return !!this.disabled || this.appendTo === "self";
  }, e.computed.resolvedTarget = function() {
    return this.appendTo == null || this.appendTo === "body" ? this.hostRoot ? this.layer : document.body : this.appendTo;
  }, e.data = function() {
    return { mounted: !1, hostRoot: null, layer: null, anchorName: null, anchorTrigger: null };
  }, e.mounted = function() {
    Er() && (this.hostRoot = Ta(this.$el), this.mounted = !0, this.hostRoot && (this.inline || cr(this), this.$watch("inline", (t) => {
      t ? pr(this) : cr(this);
    })));
  }, e.render = function() {
    return this.inline ? zt(this.$slots, "default", { key: 0 }) : this.mounted ? Zr(ea, { key: 1, to: this.resolvedTarget || document.body }, [
      zt(this.$slots, "default")
    ]) : E("", !0);
  }, e.unmounted = function() {
    pr(this);
  };
}
const ja = {
  install: (e) => {
    Na(), Ra(), La(), e.use(Yr, { theme: "none" });
  }
};
var Bt = "data-wippy-visible";
function fr(e) {
  const t = e.getAttribute(Bt);
  return t === "true" ? !0 : t === "false" ? !1 : null;
}
var Ma = Object.defineProperty, Ir = (e) => {
  throw TypeError(e);
}, Ua = (e, t, r) => t in e ? Ma(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, X = (e, t, r) => Ua(e, typeof t != "symbol" ? t + "" : t, r), Ar = (e, t, r) => t.has(e) || Ir("Cannot " + r), Fa = (e, t, r) => (Ar(e, t, "read from private field"), r ? r.call(e) : t.get(e)), Ba = (e, t, r) => t.has(e) ? Ir("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), Da = (e, t, r, i) => (Ar(e, t, "write to private field"), t.set(e, r), r), Ha = [
  "themeConfigUrl",
  "primeVueCssUrl",
  "markdownCssUrl",
  "iframeCssUrl"
], qa = [
  ":where([data-wippy-theme-root]).w-theme-light",
  ":where([data-wippy-theme-root]).w-theme-dark"
].join(`,
`);
function vr(e) {
  const t = e.startsWith("--") ? e : `--${e}`;
  return /^--[-\w\u0080-\uFFFF]+$/.test(t) ? t : null;
}
function Wa(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (r)
      for (const [i, s] of Object.entries(r)) {
        if ((i === "@light" || i === "@dark") && s && typeof s == "object") {
          for (const [d, m] of Object.entries(s)) {
            const h = typeof m == "string" ? vr(d) : null;
            h && t.add(h);
          }
          continue;
        }
        const p = typeof s == "string" ? vr(i) : null;
        p && t.add(p);
      }
  return [...t].sort();
}
function Ja(e) {
  if (e.length === 0)
    return "";
  const t = e.map((r) => `  ${r}: inherit;`).join(`
`);
  return `${qa} {
${t}
}`;
}
function Ka(e, t) {
  const r = Ja(t);
  r && Pr(e, r, "@wippy-fe/css-variables-bridge");
}
function Ya(e, t) {
  const i = (t ?? Ha).map(async (s) => {
    const p = sa[s];
    if (!p)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${s}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await la(p);
    } catch (d) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${s}" (${p}):`, d), null;
    }
  });
  return Promise.all(i).then((s) => {
    for (const p of s) {
      if (!p)
        continue;
      const d = document.createElement("style");
      d.textContent = p, d.setAttribute("role", "@wippy-fe/host-css"), e.appendChild(d);
    }
  });
}
function Ga(e, t) {
  const r = document.createElement("style");
  r.textContent = t, e.appendChild(r);
}
function Pr(e, t, r) {
  if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype) {
    const s = new CSSStyleSheet();
    s.replaceSync(t), e.adoptedStyleSheets = [...e.adoptedStyleSheets, s];
    return;
  }
  const i = document.createElement("style");
  i.setAttribute("role", r), i.textContent = t, e.appendChild(i);
}
function Qa(e, t) {
  Pr(e, t, "@wippy-fe/custom-css");
}
function Or(e) {
  return e.__wippyHost ?? null;
}
function Xa(e) {
  return e.replace(/-([a-z])/g, (t, r) => r.toUpperCase());
}
function Za(e, t, r) {
  switch (r.type) {
    case "string":
      return { value: t };
    case "number": {
      const i = Number.parseFloat(t);
      return Number.isNaN(i) ? { value: void 0, error: `Invalid ${e}: expected a number` } : { value: i };
    }
    case "integer": {
      const i = Number.parseInt(t, 10);
      return Number.isNaN(i) ? { value: void 0, error: `Invalid ${e}: expected an integer` } : { value: i };
    }
    case "boolean":
      return { value: t !== "false" };
    case "array":
    case "object":
      try {
        const i = JSON.parse(t);
        return r.type === "array" && !Array.isArray(i) ? { value: void 0, error: `Invalid ${e}: expected a JSON array` } : { value: i };
      } catch {
        return { value: void 0, error: `Invalid ${e}: must be valid JSON` };
      }
    default:
      return { value: t };
  }
}
function Rt(e, t) {
  const r = {}, i = [];
  for (const [s, p] of Object.entries(t.properties)) {
    const d = e.getAttribute(s), m = Xa(s);
    if (d === null) {
      p.default !== void 0 && (r[m] = p.default);
      continue;
    }
    const h = Za(s, d, p);
    h.error ? i.push(h.error) : r[m] = h.value;
  }
  return { props: r, errors: i };
}
var eo = class {
  constructor(e, t) {
    X(this, "_props"), X(this, "_errors"), X(this, "_content"), X(this, "_hostVisibility"), X(this, "_propsListeners", /* @__PURE__ */ new Set()), X(this, "_contentListeners", /* @__PURE__ */ new Set()), X(this, "_hostVisibilityListeners", /* @__PURE__ */ new Set()), X(this, "_disposed", !1), X(this, "_emitToDom"), X(this, "props"), X(this, "events"), X(this, "content"), X(this, "hostVisibility"), this._props = e.props, this._errors = e.errors, this._content = e.content, this._hostVisibility = e.hostVisibility, this._emitToDom = t;
    const r = this;
    this.props = {
      get value() {
        return r._props;
      },
      get errors() {
        return r._errors;
      },
      subscribe(i, s) {
        return r._subscribeProps(i, s);
      }
    }, this.events = {
      emit(i, s) {
        r._disposed || r._emitToDom(i, s);
      }
    }, this.content = e.hasContent ? {
      get value() {
        return r._content;
      },
      subscribe(i, s) {
        return r._subscribeContent(i, s);
      }
    } : null, this.hostVisibility = {
      get value() {
        return r._hostVisibility;
      },
      subscribe(i, s) {
        return r._subscribeHostVisibility(i, s);
      }
    };
  }
  /** @internal */
  notifyProps(e, t) {
    if (!this._disposed) {
      this._props = e, this._errors = t;
      for (const r of this._propsListeners)
        r(e, t);
    }
  }
  /** @internal */
  notifyContent(e) {
    if (!this._disposed) {
      this._content = e;
      for (const t of this._contentListeners)
        t(e);
    }
  }
  /** @internal */
  notifyHostVisibility(e, t) {
    if (!(this._disposed || e === t)) {
      this._hostVisibility = e;
      for (const r of this._hostVisibilityListeners)
        r(e, t);
    }
  }
  /** @internal */
  dispose() {
    this._disposed || (this._disposed = !0, this._propsListeners.clear(), this._contentListeners.clear(), this._hostVisibilityListeners.clear());
  }
  _subscribeProps(e, t) {
    if (this._disposed || t?.signal?.aborted)
      return () => {
      };
    this._propsListeners.add(e), t?.immediate && e(this._props, this._errors);
    const r = () => {
      this._propsListeners.delete(e), t?.signal?.removeEventListener("abort", r);
    };
    return t?.signal?.addEventListener("abort", r, { once: !0 }), r;
  }
  _subscribeContent(e, t) {
    if (this._disposed || t?.signal?.aborted)
      return () => {
      };
    this._contentListeners.add(e), t?.immediate && e(this._content);
    const r = () => {
      this._contentListeners.delete(e), t?.signal?.removeEventListener("abort", r);
    };
    return t?.signal?.addEventListener("abort", r, { once: !0 }), r;
  }
  _subscribeHostVisibility(e, t) {
    if (this._disposed || t?.signal?.aborted)
      return () => {
      };
    this._hostVisibilityListeners.add(e), t?.immediate && e(this._hostVisibility, this._hostVisibility);
    const r = () => {
      this._hostVisibilityListeners.delete(e), t?.signal?.removeEventListener("abort", r);
    };
    return t?.signal?.addEventListener("abort", r, { once: !0 }), r;
  }
}, _t, to = class extends HTMLElement {
  constructor() {
    super(), X(this, "_internals"), X(this, "_contentObserver", null), X(this, "_initialized", !1), X(this, "_container", null), Ba(this, _t, null), X(this, "_attachment", 0), X(this, "_reactive", null), X(this, "_lastProps", null), X(this, "_lastErrors", []), X(this, "_lastContent", null), X(this, "_themeUnsub", null), X(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = fr(this);
  }
  /**
   * Override to provide the component's configuration.
   * Must be static because `observedAttributes` reads it before construction.
   *
   * Specify the generic to get typed `validateProps`:
   * ```ts
   * static get wippyConfig(): WippyElementConfig<MyProps> { ... }
   * ```
   */
  static get wippyConfig() {
    return { propsSchema: { properties: {} } };
  }
  /**
   * Derived from the props schema + any `extraObservedAttributes`.
   */
  static get observedAttributes() {
    const e = this.wippyConfig, t = Object.keys(e.propsSchema.properties), r = e.extraObservedAttributes ?? [];
    return [.../* @__PURE__ */ new Set([...t, ...r, Bt])];
  }
  /**
   * Host-owned logical activity. `null` means no host manages this element.
   * It is not CSS visibility or viewport intersection.
   */
  get hostVisible() {
    return this._hostVisible;
  }
  /**
   * Panel-scoped `host` wrapper attached by the managed-layout shell's
   * content resolvers (`ComponentResolver` / `WebComponentPackageLoader`).
   *
   * Inside a managed-layout panel, this is a wrapper around the universal
   * `host` API where context-aware calls (`layout.broadcast / send / on`)
   * are routed through the panel-bound bus — so `sourcePanelId` is
   * attributed correctly without postMessage indirection. Layout
   * mutations and other host methods pass through unchanged.
   *
   * `null` outside a managed-layout context (compat shell, chat sidebar,
   * standalone playground). Subclass code that needs a host in those
   * cases can fall back to `import { host } from '@wippy-fe/proxy'`.
   */
  get host() {
    return Or(this);
  }
  /**
   * Emit a CustomEvent that bubbles and crosses shadow DOM boundaries.
   */
  emitEvent(e, t) {
    this.dispatchEvent(new CustomEvent(e, {
      bubbles: !0,
      composed: !0,
      detail: t
    }));
  }
  /**
   * Opt-in reactive adapter — framework-agnostic. Subscribe to prop
   * changes, content changes, or emit typed events from a non-Vue
   * consumer without re-rolling reactivity.
   *
   * ```ts
   * class MyEl extends WippyElement<{ count: number }, { tick: { n: number } }> {
   *   protected onMount() {
   *     const ctrl = new AbortController()
   *     this.reactive.props.subscribe(({ count }) => {
   *       this.shadowRoot!.querySelector('.n')!.textContent = String(count)
   *     }, { signal: ctrl.signal, immediate: true })
   *   }
   *   tick(n: number) { this.reactive.events.emit('tick', { n }) }
   * }
   * ```
   *
   * Allocation cost is zero unless this getter is touched. Disposed on
   * `disconnectedCallback`; a fresh adapter is allocated on the next
   * access after reconnect.
   */
  get reactive() {
    if (!this._reactive) {
      const e = this.constructor.wippyConfig, t = !!e.contentTemplate;
      let r, i;
      if (this._lastProps !== null)
        r = this._lastProps, i = this._lastErrors;
      else {
        const p = Rt(this, e.propsSchema);
        e.validateProps && p.errors.push(...e.validateProps(p.props)), r = p.props, i = p.errors, this._lastProps = r, this._lastErrors = i;
      }
      const s = t ? this._lastContent ?? this._extractContent(e.contentTemplate) : null;
      t && this._lastContent === null && (this._lastContent = s), this._reactive = new eo(
        { props: r, errors: i, content: s, hasContent: t, hostVisibility: this._hostVisible },
        this.emitEvent.bind(this)
      );
    }
    return this._reactive;
  }
  // ── Lifecycle ──────────────────────────────────────────────
  connectedCallback() {
    const e = ++this._attachment;
    this._internals.states.add("loading");
    try {
      const t = this.constructor.wippyConfig, r = this._initialized, i = Fa(this, _t) ?? Da(this, _t, this.shadowRoot ?? this.attachShadow({ mode: t.shadowMode ?? "open" }));
      let s;
      if (this._container)
        s = this._container;
      else {
        if (this.onInit(i), e !== this._attachment)
          return;
        t.inlineCss && Ga(i, t.inlineCss);
        try {
          const T = ar?.theming, C = Wa(
            T?.global?.cssVariables,
            T?.children?.cssVariables
          );
          Ka(i, C);
        } catch {
        }
        if (t.customCss !== !1)
          try {
            const T = ar?.theming, C = [T?.global?.customCSS, T?.children?.customCSS].filter(Boolean).join(`
`);
            C && Qa(i, C);
          } catch {
          }
        (t.hostCssKeys === void 0 || t.hostCssKeys.length > 0) && Ya(i, t.hostCssKeys), s = document.createElement("div"), s.setAttribute("data-wippy-theme-root", "");
        const w = t.containerClasses ?? [];
        w.length > 0 && s.classList.add(...w), i.appendChild(s), this._container = s, na(ia);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = At("@theme", (w) => this._applyTheme(w)));
      const { props: p, errors: d } = Rt(this, t.propsSchema);
      t.validateProps && d.push(...t.validateProps(p));
      const m = p;
      this._lastProps = m, this._lastErrors = d;
      let h = null;
      if (t.contentTemplate && (h = this._extractContent(t.contentTemplate), this._lastContent = h, this._contentObserver = new MutationObserver(() => {
        const w = this._extractContent(t.contentTemplate);
        this._lastContent = w, this._reactive?.notifyContent(w), this.onContentChanged(w);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(i, s, m, d, h, r), e !== this._attachment)
        return;
      this._internals.states.delete("loading"), this._internals.states.add("ready"), r || (this._initialized = !0), this.onReady(), e === this._attachment && this.emitEvent("load");
    } catch (t) {
      if (e !== this._attachment || (this.onError(t), e !== this._attachment))
        return;
      this._internals.states.delete("loading"), this._internals.states.add("error"), this.emitEvent("error", {
        message: t instanceof Error ? t.message : String(t),
        error: t
      });
    }
  }
  /**
   * Applies a forced theme mode to this host element AND the shadow container.
   * The container class drives in-shadow selectors (Tailwind `dark:` utilities,
   * `.w-theme-dark &`); the host-element class drives `:host(.w-theme-*)`
   * selectors. On `@theme` broadcasts the resolved `mode` is passed in directly
   * (don't re-read `getThemeMode()` — the proxy's config-vs-emit order isn't a
   * contract); on the initial connect it defaults to the host's current mode.
   * No-op for an older proxy without `getThemeMode` — `applyThemeMode` clamps
   * `undefined` to 'auto'.
   */
  _applyTheme(e = Pt.getThemeMode?.()) {
    gt(e, this), this._container && gt(e, this._container);
  }
  disconnectedCallback() {
    const e = ++this._attachment;
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), gt("auto", this), this._container && gt("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), e === this._attachment && (this.emitEvent("unload"), e === this._attachment && (this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus));
  }
  attributeChangedCallback(e, t, r) {
    if (t === r)
      return;
    if (e === Bt) {
      const m = this._hostVisible, h = fr(this);
      if (h === m)
        return;
      this._hostVisible = h, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(h, m), this.onHostVisibilityChanged(h, m));
      return;
    }
    const i = this.constructor.wippyConfig, { props: s, errors: p } = Rt(this, i.propsSchema);
    i.validateProps && p.push(...i.validateProps(s));
    const d = s;
    this._lastProps = d, this._lastErrors = p, this._reactive?.notifyProps(d, p), this.onPropsChanged(d, p);
  }
  // ── Hooks ──────────────────────────────────────────────────
  /** Called right after shadow DOM is attached, before CSS or container. */
  onInit(e) {
  }
  /** Called after internals state is set to ready, before the `load` event. */
  onReady() {
  }
  /** Called when connectedCallback throws. Default logs to console. */
  onError(e) {
    console.error(`${this.constructor.name} initialization failed:`, e);
  }
  /** Called when observed attributes change. Override to update framework state. */
  onPropsChanged(e, t) {
  }
  /**
   * Called when the host changes logical activity. `null` means unmanaged.
   * This does not imply a DOM remount or a CSS/viewport visibility change.
   */
  onHostVisibilityChanged(e, t) {
  }
  /**
   * Extract text from a child `<template data-type="...">` element.
   *
   * A template keeps its children in one of two places. Parsed HTML (page
   * markup, `innerHTML`) puts them in `template.content`, a DocumentFragment.
   * DOM APIs add them as the template element's own child nodes and leave
   * `template.content` empty: that is how a Vue SFC sets
   * `<template data-type="...">{{ text }}</template>`. The content fragment is
   * read first, then the element's own children. Only text is returned, never
   * markup, in both cases.
   */
  _extractContent(e) {
    const t = this.querySelector(`template[data-type="${e}"]`);
    return t ? t.content.textContent?.trim() || t.textContent?.trim() || "" : null;
  }
  /** Called when child `<template>` content changes. Override to update framework state. */
  onContentChanged(e) {
  }
};
_t = /* @__PURE__ */ new WeakMap();
function ro(e) {
  return e.__wippyHostBus ?? null;
}
function ao(e) {
  return e.dataset.wippyPanelId ?? null;
}
var oo = Object.defineProperty, io = (e, t, r) => t in e ? oo(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, Ae = (e, t, r) => io(e, typeof t != "symbol" ? t + "" : t, r);
function hr(e, t, r) {
  const i = e.createElement("div"), s = r ? t.failed : t.loading;
  i.dataset.lazyState = r ? "failed" : "loading", i.setAttribute("role", r ? "alert" : "status"), i.setAttribute("aria-label", s), i.style.cssText = "display:grid;place-items:center;text-align:center;";
  const p = t.surface === "page";
  if (i.style.cssText += p ? "block-size:100%;min-block-size:0;" : "min-block-size:2rem;font-size:.875rem;", r)
    i.style.color = "var(--p-danger-500, currentColor)", i.textContent = !p && t.iconOnly ? "⚠" : s, !p && t.iconOnly && (i.title = s);
  else {
    const d = e.createElement("style");
    d.textContent = '@media (prefers-reduced-motion: no-preference) { [data-lazy-state="loading"] > [data-wippy-spinner] { animation: wippy-lazy-spin 1s linear infinite; } } @keyframes wippy-lazy-spin { to { transform: rotate(1turn); } }';
    const m = e.createElement("span");
    m.dataset.wippySpinner = "", m.setAttribute("aria-hidden", "true"), m.style.cssText = "display:block;box-sizing:border-box;inline-size:1em;block-size:1em;border:2px solid var(--p-surface-300, currentColor);border-top-color:var(--p-primary-color, currentColor);border-radius:50%;", m.style.fontSize = p ? "2rem" : "1em", i.append(d, m);
  }
  return i;
}
var Nr = /* @__PURE__ */ Symbol("wippy:emit"), Rr = /* @__PURE__ */ Symbol("wippy:props"), no = /* @__PURE__ */ Symbol("wippy:props_error"), so = /* @__PURE__ */ Symbol("wippy:content"), lo = /* @__PURE__ */ Symbol("wippy:panel-id"), co = /* @__PURE__ */ Symbol("wippy:layout-bus"), po = /* @__PURE__ */ Symbol("wippy:host"), Lr = /* @__PURE__ */ Symbol("wippy:host-visibility");
function uo() {
  const e = Yt(Rr);
  if (!e)
    throw new Error("useProps() must be called inside a WippyVueElement");
  return e;
}
function mo() {
  const e = Yt(Nr);
  if (!e)
    throw new Error("useEvents() must be called inside a WippyVueElement");
  return e;
}
function fo() {
  const e = Yt(Lr);
  if (!e)
    throw new Error("useHostVisibility() must be called inside a WippyVueElement");
  return e;
}
function Xt(e) {
  const t = fo();
  let r = !1, i = null, s = !1;
  function p() {
    if (i)
      return s = !0, i;
    let d;
    try {
      d = Promise.resolve(e());
    } catch (h) {
      d = Promise.reject(h);
    }
    const m = d.finally(() => {
      if (i === m && (i = null, r && s))
        return s = !1, p();
    });
    return i = m, m;
  }
  return Ke(() => (r = !0, p())), Ge(() => {
    r = !1, s = !1;
  }), ce(t, (d, m) => {
    if (r && m === !1 && d === !0)
      return p();
  }), t;
}
var bt = /* @__PURE__ */ new WeakMap();
function gr(e, t) {
  const r = bt.get(e);
  if (r)
    return r;
  const i = Promise.resolve().then(t);
  return bt.set(e, i), i.catch(() => {
    bt.get(e) === i && bt.delete(e);
  }), i;
}
var vo = class extends to {
  constructor() {
    super(...arguments), Ae(this, "_vueApp", null), Ae(this, "_mountingApp", !1), Ae(this, "_mountState", "idle"), Ae(this, "_feedback", null), Ae(this, "_propsRef", b({})), Ae(this, "_errorsRef", b([])), Ae(this, "_contentRef", b(null)), Ae(this, "_hostVisibilityRef", b(null)), Ae(this, "_bridgeAbort", null);
  }
  /**
   * Override to provide Vue-specific configuration.
   */
  static get vueConfig() {
    throw new Error("WippyVueElement subclass must override static get vueConfig()");
  }
  /** Prepare the implementation without creating a Vue or Pinia instance. */
  static async preloadImplementation() {
    const e = this.vueConfig;
    e.mountLifecycle && !e.rootComponent && e.lazyConfig && await gr(this, e.lazyConfig);
  }
  /** Undefined on configurations that use only the legacy load event. */
  get wippyMountState() {
    return this.constructor.vueConfig.mountLifecycle ? this._mountState : void 0;
  }
  onMount(e, t, r, i, s, p) {
    const d = this.constructor, m = d.vueConfig, h = new AbortController();
    this._bridgeAbort = h;
    const w = () => !h.signal.aborted && this._bridgeAbort === h;
    this._mountState = "mounting", this._propsRef.value = r, this._errorsRef.value = i, this._contentRef.value = s ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const C of i)
      if (this.emitEvent("invalid", { message: C }), !w())
        return;
    this.reactive.props.subscribe((C, S) => {
      this._propsRef.value = C, this._errorsRef.value = [...S];
      for (const k of S)
        this.emitEvent("invalid", { message: k });
    }, { signal: h.signal }), this.reactive.content && this.reactive.content.subscribe((C) => {
      this._contentRef.value = C;
    }, { signal: h.signal }), this.reactive.hostVisibility.subscribe((C) => {
      this._hostVisibilityRef.value = C;
    }, { signal: h.signal });
    const T = (C) => {
      if (!w())
        return;
      const S = da(), k = ta(C.rootComponent);
      let _ = !1, z = !1, I, V;
      this._mountingApp = !0;
      try {
        const A = ua();
        if (C.piniaPlugins)
          for (const J of C.piniaPlugins)
            A.use(J);
        k.use(A);
        for (const J of C.plugins ?? [])
          k.use(J);
        if (k.provide(Rr, this._propsRef), k.provide(no, this._errorsRef), k.provide(Nr, this.emitEvent.bind(this)), k.provide(so, this._contentRef), k.provide(Lr, this._hostVisibilityRef), k.provide(lo, ao(this)), k.provide(co, ro(this)), k.provide(po, Or(this)), C.providers?.(k, this), !w())
          return;
        if (V = k.config.errorHandler, m.mountLifecycle && (k.config.errorHandler = (J, oe, ee) => {
          z || (I = J), z = !0, V?.(J, oe, ee);
        }), k.mount(t), _ = !0, z)
          throw I;
        w() && (this._vueApp = k);
      } finally {
        m.mountLifecycle && _ && (k.config.errorHandler = V);
        try {
          _ && (z || !w()) && k.unmount();
        } finally {
          ma(S), this._mountingApp = !1;
        }
      }
      m.mountLifecycle && queueMicrotask(() => {
        w() && this.isConnected && (this._mountState = "mounted", this.dispatchEvent(new Event("wippy-mounted")));
      });
    };
    if (m.rootComponent) {
      if (this._mountingApp && m.mountLifecycle) {
        queueMicrotask(() => {
          try {
            T(m);
          } catch (C) {
            w() && (this._mountState = "failed", this.emitEvent("error", { message: C instanceof Error ? C.message : String(C), error: C }));
          }
        });
        return;
      }
      try {
        T(m);
      } catch (C) {
        if (w())
          throw this._mountState = "failed", C;
      }
    } else if (m.lazyConfig) {
      const C = t.ownerDocument, S = m.lazyUi;
      S?.surface === "page" && (t.style.blockSize = "100%", t.style.minBlockSize = "0");
      let k = !1, _, z;
      const I = () => {
        clearTimeout(_), clearTimeout(z), this._feedback?.remove(), this._feedback = null;
      };
      h.signal.addEventListener("abort", I, { once: !0 });
      const V = () => {
        if (!w() || k)
          return;
        const ee = S ? hr(C, S, !1) : C.createElement("wippy-loading");
        ee.setAttribute("no-bg", ""), this._feedback = ee, t.appendChild(ee);
      }, A = (ee) => {
        if (!w())
          return;
        k = !0, I(), this._mountState = "failed";
        const Q = S?.failed ?? (ee instanceof Error ? ee.message : String(ee)), L = S ? hr(C, S, !0) : C.createElement("wippy-error");
        S || (L.setAttribute("title", "Failed to load"), L.setAttribute("message", Q)), this._feedback = L, t.appendChild(L), this.emitEvent("error", S ? { message: Q, error: ee } : { message: Q });
      }, J = S?.delay ?? (S?.surface === "compact" ? 200 : 0);
      J > 0 ? _ = setTimeout(V, J) : V(), S && (z = setTimeout(() => A(new Error("The component did not load in time.")), S.timeout ?? 3e4)), (m.mountLifecycle ? gr(d, m.lazyConfig) : m.lazyConfig()).then((ee) => {
        !w() || k || (k = !0, I(), T(ee));
      }, (ee) => {
        k || A(ee);
      }).catch(A);
    } else
      throw this._mountState = "failed", new Error("WippyVueElement vueConfig must provide rootComponent or lazyConfig");
  }
  onUnmount() {
    this._bridgeAbort?.abort(), this._bridgeAbort = null, this._mountState = "idle", this._feedback?.remove(), this._feedback = null;
    const e = this._vueApp;
    this._vueApp = null, e?.unmount();
  }
};
class it extends Error {
  constructor(t, r, i) {
    super(t.message ?? t.error ?? `${r} failed`), this.name = "ApiError", this.kind = t.kind, this.details = t.details, this.retryable = t.retryable, this.status = i;
  }
}
function Ct(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function jr(e, t, r) {
  return new it({
    message: typeof e.message == "string" ? e.message : void 0,
    error: typeof e.error == "string" ? e.error : void 0,
    kind: typeof e.kind == "string" ? e.kind : void 0,
    details: Ct(e.details) ? e.details : void 0,
    retryable: typeof e.retryable == "boolean" ? e.retryable : void 0
  }, t, r);
}
function Dt(e, t) {
  if (e instanceof it) return e;
  if (Ct(e) && Ct(e.response) && Ct(e.response.data)) {
    const { data: r, status: i } = e.response;
    return jr(r, t, typeof i == "number" ? i : void 0);
  }
  return e instanceof Error ? e : new it({ kind: "UNAVAILABLE" }, t);
}
async function Zt(e, t) {
  let r;
  try {
    r = (await e()).data;
  } catch (i) {
    throw Dt(i, t);
  }
  if (r?.success === !0 && r.data !== void 0) return r.data;
  throw r?.success === !1 ? jr(r, t) : new it({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
}
const Mr = "/api/v1/pim/catalogs", tt = /* @__PURE__ */ new Map(), pt = /* @__PURE__ */ new Map(), yt = /* @__PURE__ */ new Map(), kt = /* @__PURE__ */ new Map();
function Ue(e, t, r) {
  return Zt(() => at.get(e, { params: r }), t);
}
function xr(e, t, r) {
  return Zt(() => at.post(e, t), r);
}
function Ce(e) {
  return `${Mr}/${encodeURIComponent(e)}`;
}
function Ht(e, t) {
  return `${Ce(e)}/assets/${encodeURIComponent(t)}`;
}
function Lt(e) {
  if (typeof e != "string") return;
  const t = e.trim();
  if (!(!t.startsWith("/") || t.startsWith("//") || /[\x00-\x1f\x7f]/.test(t)))
    return t;
}
function ho(e, t, r) {
  const i = Lt(r?.route) ?? Lt(r?.path) ?? Lt(r?.url);
  if (i) return i;
  const s = encodeURIComponent(e), p = typeof t == "string" ? t : "", d = typeof r?.thread_class == "string" ? r.thread_class : "";
  if (p === "kickside.pim.binding:catalog" || d === "pim.catalog") return `/pim/${s}`;
  if (p === "kickside.work.binding:board" || d === "work.board") return `/work-kanban/${s}`;
  if (p.startsWith("kickside.crm.") || d === "crm") return `/crm/${s}`;
  if (p.startsWith("kickside.knowledge.") || d === "knowledge") return `/knowledge/${s}`;
  if (p.startsWith("kickside.agents.")) return `/agents/${s}`;
  if (p.startsWith("kickside.automation.")) return `/automation/${s}`;
  if (p.startsWith("kickside.docscout.")) return `/docscout/${s}`;
  if (p.startsWith("kickside.research.")) return `/research/${s}`;
  if (p.startsWith("kickside.dashboards.")) return `/dashboards/${s}`;
  if (p.startsWith("kickside.channel.") || p.startsWith("kickside.dm.") || p.startsWith("kickside.sessions.")) return `/sessions/${s}`;
}
let br;
function go() {
  const e = br ?? at.get("/api/v1/settings/tabs").then(
    ({ data: t }) => t?.success === !0 && Array.isArray(t.tabs) && t.tabs.some((r) => r.key === "pim"),
    () => !1
  );
  return br = e, e;
}
const D = {
  administration: go,
  catalogSummary: (e) => Ue(`${Ce(e)}/summary`, "catalog summary"),
  listCatalogs: (e, t, r) => Ue(Mr, "catalog list", {
    ...e == null ? {} : { after: String(e) },
    ...t ? { text: t } : {},
    ...r ? { ui_app: r } : {}
  }),
  schema: (e) => Ue(`${Ce(e)}/schema`, "schema"),
  schemaOptions: (e) => Ue(`${Ce(e)}/schema/options`, "schema options"),
  query: (e, t) => xr(`${Ce(e)}/query`, t, "query"),
  product: (e, t, r, i) => Ue(`${Ce(e)}/product`, "product", {
    ...t.id ? { id: t.id } : { sku: t.sku ?? "" },
    ...r ? { context: JSON.stringify(r) } : {},
    ...i ? { token: i } : {}
  }),
  apply: (e, t, r) => xr(`${Ce(e)}/apply`, {
    items: t,
    ...r ? { idempotency: { namespace: "pim-ui", key: r } } : {}
  }, "apply"),
  uploadAsset: async (e, t, r) => {
    const i = new FormData();
    i.append("file", t, t.name || "file"), r && i.append("attribute", r);
    const s = await Zt(
      () => at.post(`${Ce(e)}/assets`, i, { headers: { "Content-Type": "multipart/form-data" } }),
      "asset upload"
    ), p = {
      asset_id: s.asset_id,
      filename: s.filename,
      media_type: s.media_type,
      size: s.size
    };
    return pt.set(`${e}\0${s.asset_id}`, Promise.resolve(p)), s;
  },
  assetMeta: (e, t) => {
    const r = `${e}\0${t}`;
    let i = pt.get(r);
    return i || (i = Ue(Ht(e, t), "asset", { meta: "true" }), pt.set(r, i), i.catch(() => {
      pt.get(r) === i && pt.delete(r);
    })), i;
  },
  componentMeta: (e) => {
    let t = yt.get(e);
    return t || (t = (async () => {
      let r;
      try {
        r = (await at.get(`/api/v1/components/${encodeURIComponent(e)}`)).data;
      } catch (d) {
        throw Dt(d, "component");
      }
      if (r?.success !== !0) throw new it({ error: r?.error }, "component");
      const i = r.meta && typeof r.meta == "object" ? r.meta : void 0, s = typeof i?.title == "string" ? i.title.trim() : typeof i?.name == "string" ? i.name.trim() : "", p = typeof i?.icon == "string" && i.icon.trim() ? i.icon.trim() : void 0;
      return {
        component_id: r.component_id || e,
        title: s || void 0,
        icon: p,
        impl_id: typeof r.impl_id == "string" ? r.impl_id : void 0,
        route: ho(r.component_id || e, r.impl_id, i)
      };
    })(), yt.set(e, t), t.catch(() => {
      yt.get(e) === t && yt.delete(e);
    })), t;
  },
  productMeta: (e, t) => {
    const r = `${e}\0${t}`;
    let i = kt.get(r);
    return i || (i = D.product(e, { id: t }).then((s) => {
      const p = s.values?.["core.name"]?.value, d = typeof p == "string" && p.trim() ? p.trim() : void 0;
      return { sku: s.product.sku, title: d };
    }), kt.set(r, i), i.catch(() => {
      kt.get(r) === i && kt.delete(r);
    })), i;
  },
  termsPage: (e, t, r) => {
    const i = JSON.stringify([e, t, r]);
    let s = tt.get(i);
    return s || (s = Ue(`${Ce(e)}/terms`, "terms", { vocabulary: t, limit: "50", ...r ? { after: r } : {} }), tt.set(i, s), s.catch(() => {
      tt.get(i) === s && tt.delete(i);
    })), s;
  },
  invalidateTerms: (e) => {
    for (const t of tt.keys()) JSON.parse(t)[0] === e && tt.delete(t);
  },
  history: (e, t) => Ue(`${Ce(e)}/history`, "history", Object.fromEntries(Object.entries(t).filter(([, r]) => r !== void 0).map(([r, i]) => [r, String(i)]))),
  // The directory answers { success, principals } outside the data envelope.
  principalLabels: async (e) => {
    const t = [...new Set(e)].map((i) => ({ type: "user", id: i }));
    if (!t.length) return {};
    let r;
    try {
      r = (await at.post("/api/v1/principals/resolve", { refs: t })).data;
    } catch (i) {
      throw Dt(i, "People");
    }
    if (r?.success !== !0 || !Array.isArray(r.principals)) throw new it({ error: r?.error }, "People");
    return Object.fromEntries(r.principals.filter((i) => i.label && i.label !== i.id).map((i) => [i.id, i.label]));
  }
}, qt = ra({ view: { name: "catalogs" } }), St = [];
function xo(e) {
  const t = { navigate: e };
  return St.push(t), () => {
    const r = St.indexOf(t);
    r >= 0 && St.splice(r, 1);
  };
}
function bo(e) {
  switch (e.name) {
    case "catalogs":
      return "";
    case "catalog":
      return e.id;
    case "product":
      return `${e.id}/p/${e.product}`;
  }
}
function Ur(e) {
  const t = e.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  return t.length === 0 ? { name: "catalogs" } : t.length === 1 ? { name: "catalog", id: t[0] } : t.length === 3 && t[1] === "p" ? { name: "product", id: t[0], product: t[2] } : { name: "catalog", id: t[0] };
}
function Se(e) {
  qt.view = e, St.at(-1)?.navigate(bo(e));
}
function Wt(e) {
  const t = e.detail?.route;
  typeof t == "string" && Se(Ur(t));
}
function Jt(e, t = "overview") {
  Pt.navigate(`/system/pim/${encodeURIComponent(e)}/${t}`);
}
function Fr() {
  const e = b(!1);
  return D.administration().then((t) => {
    e.value = t;
  }), e;
}
const yo = ["role"], ko = { class: "kx-empty-title" }, wo = {
  key: 0,
  class: "kx-empty-sub"
}, ut = /* @__PURE__ */ Oe({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {},
    tone: {}
  },
  emits: ["cta"],
  setup(e) {
    return (t, r) => (l(), u("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      x("div", {
        class: ge(["kx-empty-ico", e.tone])
      }, [
        y(c(q), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      x("div", ko, $(e.title), 1),
      e.hint || t.$slots.hint ? (l(), u("p", wo, [
        zt(t.$slots, "hint", {}, () => [
          B($(e.hint), 1)
        ])
      ])) : E("", !0),
      e.cta ? (l(), P(c(H), {
        key: 1,
        label: e.cta,
        onClick: r[0] || (r[0] = (i) => t.$emit("cta"))
      }, Cr({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: R(({ class: i }) => [
            y(c(q), {
              icon: e.ctaIcon,
              class: ge(i),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : E("", !0)
    ], 8, yo));
  }
});
function nt() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
const _o = { class: "kx-head" }, Co = { class: "kx-head-icon" }, So = { class: "kx-head-actions" }, $o = { class: "muted small" }, zo = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Eo = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Vo = {
  key: 3,
  class: "pim-entity-grid"
}, To = { class: "pim-card-heading" }, Io = { class: "pim-card-icon" }, Ao = ["title"], Po = ["title"], Oo = ["title"], No = {
  key: 4,
  class: "pim-more"
}, Ro = /* @__PURE__ */ Oe({
  __name: "Catalogs",
  setup(e) {
    const t = Fr(), r = b(""), i = b([]), s = b({}), p = b(!0), d = b(""), m = b(), h = nt(), w = M(() => i.value.filter((I) => I.title.toLocaleLowerCase().includes(r.value.trim().toLocaleLowerCase())));
    function T(I, V, A = V + "s") {
      return `${I.toLocaleString()} ${I === 1 ? V : A}`;
    }
    function C(I) {
      const V = s.value[I.catalog_id];
      if (V && "error" in V) return "Counts unavailable: " + V.error;
      const A = I.product_count ?? V?.products;
      return [
        A === void 0 ? "" : T(A, "product"),
        V ? T(V.attributes, "field") : "",
        V ? T(V.families, "family", "families") : ""
      ].filter(Boolean).join(" · ");
    }
    async function S(I) {
      try {
        const [V, A] = await Promise.all([
          D.schema(I.catalog_id),
          I.product_count === void 0 ? D.query(I.catalog_id, { limit: 1, count: !0, columns: [] }) : void 0
        ]);
        return [I.catalog_id, { attributes: Object.keys(V.attributes).length, families: Object.keys(V.families).filter((J) => J !== "generic").length, products: I.product_count ?? A?.total }];
      } catch (V) {
        return [I.catalog_id, { error: V instanceof Error ? V.message : "the catalog could not be read" }];
      }
    }
    function k(I) {
      return typeof I.ui_app != "string" || I.ui_app.trim() === "";
    }
    async function _(I) {
      const V = h();
      p.value = !0, d.value = "";
      try {
        const A = [];
        let J = I, oe;
        for (; ; ) {
          const Q = await D.listCatalogs(J);
          if (!V()) return;
          if (A.push(...Q.catalogs.filter(k)), oe = Q.after != null && Q.after !== J ? Q.after : void 0, A.length > 0 || oe == null) break;
          J = oe;
        }
        const ee = await Promise.all(A.map(S));
        if (!V()) return;
        i.value = I == null ? A : [...i.value, ...A], m.value = oe, s.value = { ...I == null ? {} : s.value, ...Object.fromEntries(ee) };
      } catch (A) {
        V() && (d.value = A instanceof Error ? A.message : "Could not load catalogs.");
      } finally {
        V() && (p.value = !1);
      }
    }
    const z = At("component.meta.changed", () => {
      _();
    });
    return Xt(_), Ge(() => {
      z(), h();
    }), (I, V) => (l(), u(N, null, [
      x("header", _o, [
        x("div", Co, [
          y(c(q), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        V[3] || (V[3] = x("div", { class: "kx-head-text" }, [
          x("h1", { class: "kx-title" }, "Products"),
          x("p", {
            class: "kx-head-sub",
            title: "Browse each catalog's products and edit their values."
          }, "Browse each catalog's products and edit their values.")
        ], -1)),
        x("div", So, [
          x("span", $o, $(T(i.value.length, "catalog")), 1),
          y(c(Pe), {
            modelValue: r.value,
            "onUpdate:modelValue": V[0] || (V[0] = (A) => r.value = A),
            class: "search",
            type: "search",
            "aria-label": "Search catalogs",
            placeholder: "Search catalogs"
          }, null, 8, ["modelValue"])
        ])
      ]),
      p.value && !i.value.length ? (l(), u("div", zo, "Loading…")) : d.value ? (l(), u("div", Eo, [
        B($(d.value) + " ", 1),
        y(c(H), {
          type: "button",
          onClick: V[1] || (V[1] = (A) => _()),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: R(() => [
            y(c(q), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            V[4] || (V[4] = B(" Retry", -1))
          ]),
          _: 1
        })
      ])) : i.value.length === 0 ? (l(), P(ut, {
        key: 2,
        icon: "tabler:packages",
        title: "No catalogs yet",
        hint: "An administrator creates catalogs in System → Catalogs."
      })) : (l(), u("div", Vo, [
        (l(!0), u(N, null, Y(w.value, (A) => (l(), u("article", {
          key: A.catalog_id,
          class: "kx-card pim-entity-card"
        }, [
          y(c(H), {
            unstyled: "",
            type: "button",
            class: "pim-interactive pim-card-open",
            "aria-label": "Open " + (A.title || "Untitled catalog"),
            onClick: (J) => c(Se)({ name: "catalog", id: A.catalog_id })
          }, {
            default: R(() => [
              x("span", To, [
                x("span", Io, [
                  y(c(q), {
                    icon: "tabler:packages",
                    "aria-hidden": "true"
                  })
                ]),
                x("span", {
                  class: "kx-card-name pim-one-line",
                  title: A.title
                }, $(A.title || "Untitled catalog"), 9, Ao)
              ]),
              A.description ? (l(), u("span", {
                key: 0,
                class: "pim-card-desc pim-one-line",
                title: A.description
              }, $(A.description), 9, Po)) : E("", !0),
              x("span", {
                class: "pim-card-meta pim-one-line",
                title: C(A)
              }, $(C(A) || "Counting…"), 9, Oo)
            ]),
            _: 2
          }, 1032, ["aria-label", "onClick"]),
          A.access.admin && c(t) ? (l(), P(c(H), {
            key: 0,
            text: "",
            severity: "secondary",
            size: "small",
            class: "pim-card-settings",
            "aria-label": "Settings for " + (A.title || "Untitled catalog"),
            title: "Catalog settings",
            onClick: (J) => c(Jt)(A.catalog_id)
          }, {
            default: R(() => [
              y(c(q), {
                icon: "tabler:settings",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])) : E("", !0)
        ]))), 128)),
        w.value.length ? E("", !0) : (l(), P(ut, {
          key: 0,
          class: "pim-grid-empty",
          icon: "tabler:search",
          title: "No catalogs match your search"
        }))
      ])),
      m.value != null ? (l(), u("div", No, [
        y(c(H), {
          type: "button",
          disabled: p.value,
          onClick: V[2] || (V[2] = (A) => _(m.value)),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: R(() => [
            y(c(q), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            }),
            V[5] || (V[5] = B(" Load more catalogs", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ])) : E("", !0)
    ], 64));
  }
}), er = () => ({ panels: [], columns: [], actions: [], editors: {}, links: {} });
function Lo(e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of Object.keys(e.attributes)) {
    const i = r.indexOf(".");
    i > 0 && t.add(r.slice(0, i));
  }
  return t;
}
function jo(e, t) {
  return (e.order ?? 100) - (t.order ?? 100) || e.tag.localeCompare(t.tag);
}
function Br(e) {
  const t = Lo(e), r = e.plugins.filter((s) => s.active && !s.problem).flatMap((s) => s.placements ?? []).filter((s) => e.access[s.access] === !0).filter((s) => !s.aspects?.length || s.aspects.some((p) => t.has(p))).sort(jo), i = er();
  for (const s of r)
    switch (s.slot) {
      case "panel":
        i.panels.push(s);
        break;
      case "column":
        i.columns.push(s);
        break;
      case "action":
        i.actions.push(s);
        break;
      case "editor":
        s.type_ref && !(s.type_ref in i.editors) && (i.editors[s.type_ref] = s.tag);
        break;
      case "link":
        if (s.kind && (s.target === "picker" || s.target === "detail")) {
          const p = i.links[s.kind] ??= {};
          p[s.target] ??= s.tag;
        }
        break;
    }
  return i;
}
function Mo(e) {
  return [.../* @__PURE__ */ new Set([
    ...e.panels.map((t) => t.tag),
    ...e.columns.map((t) => t.tag),
    ...e.actions.map((t) => t.tag),
    ...Object.values(e.editors),
    ...Object.values(e.links).flatMap((t) => [t.picker, t.detail]).filter((t) => !!t)
  ])];
}
const jt = /* @__PURE__ */ new Map();
function ft(e) {
  let t = jt.get(e);
  return t || (t = Promise.resolve().then(() => ca(e)).then(() => !0, () => (jt.delete(e), !1)), jt.set(e, t)), t;
}
const Uo = { class: "pim-stack tight" }, Fo = ["schema", "config"], Bo = {
  key: 1,
  class: "muted small",
  role: "status"
}, Do = /* @__PURE__ */ Oe({
  __name: "ScopeFilterForm",
  props: {
    schema: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, i = t, s = b("pending");
    async function p() {
      s.value = "pending", s.value = await ft("wc-schema-form") ? "ready" : "failed";
    }
    Ke(p);
    function d(m) {
      const h = m.detail;
      h && typeof h == "object" && !Array.isArray(h) && i("update:modelValue", h);
    }
    return (m, h) => (l(), u("div", Uo, [
      s.value === "ready" ? (l(), u("wc-schema-form", {
        key: 0,
        schema: JSON.stringify(r.schema),
        config: JSON.stringify(e.modelValue),
        onConfigChanged: d
      }, null, 40, Fo)) : s.value === "pending" ? (l(), u("span", Bo, "Filters are loading.")) : (l(), P(c(ha), {
        key: 2,
        role: "alert",
        severity: "error"
      }, {
        default: R(() => [
          h[2] || (h[2] = B("Filters could not be loaded. ", -1)),
          y(c(H), {
            type: "button",
            onClick: p,
            severity: "secondary",
            outlined: "",
            size: "small"
          }, {
            default: R(() => [...h[1] || (h[1] = [
              B("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })),
      y(c(H), {
        type: "button",
        class: "pim-filter-clear",
        disabled: !Object.keys(e.modelValue).length,
        onClick: h[0] || (h[0] = (w) => i("update:modelValue", {})),
        severity: "secondary",
        text: "",
        size: "small"
      }, {
        default: R(() => [
          y(c(q), {
            icon: "tabler:filter-off",
            "aria-hidden": "true"
          }),
          h[3] || (h[3] = B(" Clear filters", -1))
        ]),
        _: 1
      }, 8, ["disabled"])
    ]));
  }
}), Ho = /* @__PURE__ */ new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/avif"
]);
function qo(e) {
  return e ? Ho.has(e.split(";")[0].trim().toLowerCase()) : !1;
}
function yr(e) {
  return !Number.isFinite(e) || e < 0 ? "" : e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${(e / 1024).toFixed(1)} KB` : `${(e / (1024 * 1024)).toFixed(1)} MB`;
}
function Dr(e) {
  return e ? e.title && e.title !== e.sku ? `${e.sku} · ${e.title}` : e.sku : "";
}
function Hr(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? e : t.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
function Wo(e, t) {
  if (!e) return "";
  if (!t) return Hr(e);
  const r = /* @__PURE__ */ new Date(e.slice(0, 10) + "T00:00:00");
  return Number.isNaN(r.getTime()) ? e : r.toLocaleDateString(void 0, { dateStyle: "medium" });
}
function tr(e, t) {
  return !e || /[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|\b[\w.]+:[\w.-]+/i.test(e) ? t : e;
}
function mt(e) {
  const t = Math.abs(e.m).toString(), r = e.m < 0 ? "-" : "";
  if (e.e >= 0) return r + t + "0".repeat(e.e);
  const i = -e.e, s = t.padStart(i + 1, "0");
  return r + s.slice(0, s.length - i) + "." + s.slice(s.length - i);
}
function kr(e) {
  return !!e && e.cardinality === "one" && (e.form === "int" || e.form === "dec" || e.form === "quantity");
}
function Kt(e) {
  const t = e?.type.endsWith(":money") ? e.config?.currency : void 0;
  return typeof t == "string" ? t : "";
}
function Jo(e, t) {
  const r = typeof t?.config?.scale == "number" ? t.config.scale : void 0, i = t?.type.endsWith(":money") ?? !1;
  if (!i && r === void 0) return mt(e);
  const s = Math.max(0, -e.e), p = { ...r === void 0 ? {} : { minimumFractionDigits: r }, ...r === void 0 && !s ? {} : { maximumFractionDigits: Math.max(r ?? 0, s) } }, d = Number(mt(e)), m = Kt(t);
  return m ? /^[A-Za-z]{3}$/.test(m) ? new Intl.NumberFormat(void 0, { style: "currency", currency: m, ...p }).format(d) : new Intl.NumberFormat(void 0, p).format(d) + " " + m : new Intl.NumberFormat(void 0, { ...p, useGrouping: i }).format(d);
}
const Ko = { active: "Active", draft: "Draft", archived: "Archived" };
function rt(e) {
  return Ko[e] ?? Z(e);
}
function qr(e) {
  return e === "active" ? "success" : e === "draft" ? "warn" : "secondary";
}
function Z(e) {
  const r = (e.includes(".") ? e.slice(e.indexOf(".") + 1) : e).replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return r ? r[0].toUpperCase() + r.slice(1) : e;
}
const Yo = /^\s*[-+]?(\d+(\.\d*)?|\.\d+)\s*$/;
function wr(e, t, r) {
  if ((t?.form === "int" || t?.form === "dec") && typeof r == "string" && !Yo.test(r)) return "Enter a number.";
  const i = e.message ?? e.code ?? "The catalog did not accept this value.", s = e.attribute && i.startsWith(e.attribute + ": ") ? i.slice(e.attribute.length + 2) : i;
  return s[0].toUpperCase() + s.slice(1);
}
function rr(e) {
  const [t, r] = e.ref;
  return t === "term" ? r.slice(r.indexOf(":") + 1) : r;
}
function Tt(e) {
  const t = e.config?.target;
  return typeof t == "string" ? t : e.form === "ref" ? e.vocabulary ? "term" : "product" : "";
}
function Go(e) {
  const t = e.config?.units ?? {}, r = e.config?.canonical, i = Object.keys(t);
  return typeof r == "string" && i.includes(r) ? [r, ...i.filter((s) => s !== r)] : i;
}
function Qo(e, t) {
  return (e?.requirements ?? []).filter((r) => r.require.includes(t) || r.authored.includes(t)).map((r) => r.id);
}
function Wr(e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of e.declaration.aspects ?? []) {
    t.set(i.namespace, t.size);
    for (const s of i.attributes ?? []) t.set(i.namespace + "." + s.code, t.size);
  }
  const r = (i) => t.get(i) ?? Number.MAX_SAFE_INTEGER;
  return (i, s) => r(i) - r(s) || i.localeCompare(s);
}
function Xo(e, t) {
  return Object.values(e.channels).filter((r) => r.requirements.some((i) => t.includes(i))).map((r) => r.id);
}
function $t(e) {
  return e.type.endsWith(":date");
}
function dt(e, t) {
  return t == null ? [] : e.cardinality === "one" ? [t] : Array.isArray(t) ? t : [];
}
function It(e, t, r, i) {
  if (e == null) return "";
  const s = (d) => !!d && typeof d == "object" && "ref" in d && Array.isArray(d.ref) && d.ref[0] === "asset";
  if (Array.isArray(e) && e.length > 0 && e.every(s)) {
    const d = e.map((m) => i?.assets?.[m.ref[1]]?.filename).filter((m) => !!m);
    return d.length === e.length ? d.join(", ") : d.length > 0 ? `${d.join(", ")} (+${e.length - d.length})` : e.length === 1 ? "1 file" : `${e.length} files`;
  }
  const p = (d) => {
    if (d == null) return "";
    if (typeof d == "object" && "ref" in d) {
      const m = d, [h, w] = m.ref;
      if (h === "term") {
        const T = rr(m), C = w.slice(0, w.indexOf(":")), S = t?.[C]?.find((k) => k.code === T);
        return S ? Jr(S) : T;
      }
      return h === "asset" ? i?.assets?.[w]?.filename || "1 file" : h === "product" ? Dr(i?.products?.[w]) || "Linked product" : h === "component" ? i?.components?.[w]?.title || "Linked component" : "Linked " + Z(h).toLocaleLowerCase();
    }
    if (typeof d == "object" && "v" in d) {
      const m = d;
      return mt(m.v) + " " + m.u;
    }
    return typeof d == "object" && "m" in d ? Jo(d, r) : typeof d == "boolean" ? d ? "Yes" : "No" : typeof d == "object" ? JSON.stringify(d) : r?.form === "time" ? Wo(String(d), $t(r)) : tr(String(d), "Linked record");
  };
  return Array.isArray(e) ? e.map(p).join(", ") : p(e);
}
function Jr(e) {
  return e.labels.en ?? Object.values(e.labels)[0] ?? e.code;
}
function Zo(e, t, r, i, s) {
  const p = It(t, s, i), d = It(r, s, i);
  return !d && p ? `${e} cleared (was ${p})` : p ? `${e}: ${p} → ${d}` : `${e} set to ${d}`;
}
const ei = { class: "kx-head pim-head" }, ti = { class: "kx-head-icon" }, ri = { class: "kx-head-text" }, ai = ["title"], oi = ["title"], ii = { class: "kx-head-actions" }, ni = {
  class: "pim-toolbar",
  "aria-label": "Product filters"
}, si = { class: "pim-toolbar-end" }, li = { class: "pim-column-group" }, ci = { class: "pim-column-option" }, pi = {
  id: "scope-filters",
  class: "pim-scope-filters-row"
}, di = { class: "small muted" }, ui = {
  key: 0,
  class: "pim-selection"
}, mi = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, fi = {
  key: 2,
  class: "kx-loading",
  role: "status"
}, vi = {
  key: 3,
  class: "pim-table"
}, hi = {
  key: 4,
  class: "pim-table"
}, gi = { class: "pim-grid" }, xi = {
  key: 0,
  class: "pim-select-col"
}, bi = ["aria-sort"], yi = {
  key: 1,
  class: "num"
}, ki = {
  key: 0,
  class: "pim-select-col"
}, wi = ["title"], _i = ["title"], Ci = {
  key: 1,
  class: "num muted"
}, Si = { class: "pim-table-foot" }, $i = ["title"], zi = { class: "row pim-foot-pages" }, Ei = { class: "pim-stack tight" }, Vi = { class: "pim-stack tight" }, Ti = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Ii = { class: "pim-dialog-actions" }, wt = "version", Ai = /* @__PURE__ */ Oe({
  __name: "ProductsGrid",
  props: {
    catalogId: {},
    schema: {},
    slots: {},
    title: {}
  },
  setup(e) {
    const t = e, r = Fr();
    function i(a, o, n = o + "s") {
      return a + " " + (a === 1 ? o : n);
    }
    const s = M(() => [i(Object.keys(t.schema.attributes).length, "field"), i(Object.keys(t.schema.families).filter((a) => a !== "generic").length, "family", "families"), t.schema.rebuilding ? "Search is catching up" : ""].filter(Boolean).join(" · ")), p = b([]), d = b(), m = M(() => d.value === void 0 ? p.value.length + " on this page" : i(d.value, "product") + " · " + p.value.length + " on this page"), h = b(!0), w = b(""), T = b(""), C = b(""), S = b(""), k = b(!1), _ = b(!1), z = b(""), I = b(""), V = b(!1), A = b([]), J = b(), oe = b(), ee = b(0), Q = b([]), L = b([]), ie = b([]), xe = b({}), pe = nt(), Fe = M(() => p.value.map((a) => a.product_id)), j = M(() => t.slots.actions.filter((a) => a.target === "selection")), be = M(() => ie.value.filter((a) => t.schema.declaration.scopes?.includes(a.id)));
    function Qe(a) {
      return { type: "object", properties: Object.fromEntries(Object.entries(a.filters).flatMap(([o, n]) => n.ops.map((f) => [o + "." + f, {
        title: Z(o) + " " + f,
        ...f === "in" ? { type: "array", items: { type: n.type === "integer" ? "integer" : "string" } } : { type: n.type === "integer" ? "integer" : "string" }
      }]))) };
    }
    function $e() {
      return be.value.flatMap((a) => {
        const o = {};
        for (const [n, f] of Object.entries(xe.value[a.id] ?? {})) {
          if (f === void 0 || f === "") continue;
          const [O, F] = n.split("."), ae = a.filters[O];
          if (!ae || !ae.ops.includes(F)) throw new Error("Unsupported scope filter: " + n);
          const K = F === "in" ? f : [f];
          if (!Array.isArray(K) || !K.length || K.some((Le) => ae.type === "integer" ? !Number.isSafeInteger(Le) : typeof Le != "string")) throw new Error("Invalid scope filter: " + n);
          (o[O] ??= {})[F] = f;
        }
        return Object.keys(o).length ? [{ id: a.id, where: o }] : [];
      });
    }
    function Ne(a, o) {
      xe.value = { ...xe.value, [a]: o }, fe();
    }
    function fe() {
      J.value = void 0, oe.value = void 0, Q.value = [], Te();
    }
    function ze() {
      J.value = oe.value, Q.value = [], Te();
    }
    function ye(a, o) {
      Q.value = o ? [...Q.value, a] : Q.value.filter((n) => n !== a);
    }
    const Ee = b(!1), W = M(() => Object.keys(t.schema.families).filter((a) => a !== "generic").sort()), ke = [{ value: "", label: "Any status" }, { value: "active", label: "Active" }, { value: "draft", label: "Draft" }, { value: "archived", label: "Archived" }], Be = `pim.columns.${t.catalogId}`, De = M(() => Object.keys(t.schema.attributes).sort(Wr(t.schema))), He = M(() => {
      const a = /* @__PURE__ */ new Map();
      for (const o of De.value) {
        const n = o.slice(0, o.indexOf("."));
        a.set(n, [...a.get(n) ?? [], o]);
      }
      return [...a.entries()].map(([o, n]) => ({ aspect: o, codes: n }));
    });
    function st() {
      const a = new Set((t.schema.declaration.aspects ?? []).flatMap((o) => (o.attributes ?? []).map((n) => o.namespace + "." + n.code)));
      return De.value.filter((o) => a.has(o) && t.schema.attributes[o].index !== "none").slice(0, 4);
    }
    function ne() {
      try {
        const a = localStorage.getItem(Be), o = a ? JSON.parse(a) : null;
        return Array.isArray(o) ? o.filter((n) => typeof n == "string" && (n === wt || n in t.schema.attributes)) : null;
      } catch {
        return null;
      }
    }
    const se = ne(), re = b(se?.filter((a) => a !== wt) ?? st()), ve = b(!!se?.includes(wt)), we = b(!1), _e = b({}), le = b({ assets: {}, products: {}, components: {} });
    function lt(a, o) {
      const n = re.value.filter((f) => f !== a);
      o && n.push(a), re.value = De.value.filter((f) => n.includes(f)).slice(0, 12), te.value && !re.value.includes(te.value.field) && (te.value = void 0), qe(), fe();
    }
    function de(a) {
      ve.value = a, qe();
    }
    function qe() {
      try {
        localStorage.setItem(Be, JSON.stringify([...re.value, ...ve.value ? [wt] : []]));
      } catch {
      }
    }
    const ue = M(() => Object.fromEntries(t.schema.dimensions.map((a) => [a.name, a.members[0]])));
    function me(a) {
      const o = t.schema.attributes[a];
      if (!o || o.cardinality !== "one" || !["key", "number"].includes(o.index)) return !1;
      if (!o.scope.length) return !0;
      const n = t.schema.dimensions.filter((f) => o.scope.includes(f.name)).map((f) => f.name + "=" + ue.value[f.name]).join(";");
      return o.index_contexts.includes(n);
    }
    const te = b();
    function Ve(a) {
      te.value = te.value?.field !== a ? { field: a, dir: "asc" } : te.value.dir === "asc" ? { field: a, dir: "desc" } : void 0, fe();
    }
    function Xe(a) {
      const o = t.schema.attributes[a].scope;
      return o.length ? { ctx: Object.fromEntries(o.map((n) => [n, ue.value[n]])) } : {};
    }
    function We(a, o) {
      return It(a.values?.[o], _e.value, t.schema.attributes[o], le.value);
    }
    async function Re(a, o) {
      const n = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), O = /* @__PURE__ */ new Set();
      for (const G of a)
        for (const ct of re.value) {
          const Je = t.schema.attributes[ct];
          if (!(!Je || Je.form !== "ref"))
            for (const je of dt(Je, G.values?.[ct])) {
              if (!je || typeof je != "object" || !("ref" in je)) continue;
              const [Ot, et] = je.ref;
              Ot === "asset" && !le.value.assets?.[et] ? n.add(et) : Ot === "product" && !le.value.products?.[et] ? f.add(et) : Ot === "component" && !le.value.components?.[et] && O.add(et);
            }
        }
      if (!n.size && !f.size && !O.size) return;
      const [F, ae, K] = await Promise.all([
        typeof D.assetMeta == "function" ? Promise.all([...n].map(async (G) => {
          try {
            return [G, await D.assetMeta(t.catalogId, G)];
          } catch {
            return null;
          }
        })) : Promise.resolve([]),
        typeof D.productMeta == "function" ? Promise.all([...f].map(async (G) => {
          try {
            return [G, await D.productMeta(t.catalogId, G)];
          } catch {
            return null;
          }
        })) : Promise.resolve([]),
        typeof D.componentMeta == "function" ? Promise.all([...O].map(async (G) => {
          try {
            return [G, await D.componentMeta(G)];
          } catch {
            return null;
          }
        })) : Promise.resolve([])
      ]);
      if (!o()) return;
      const Le = { ...le.value.assets ?? {} };
      for (const G of F) G && (Le[G[0]] = G[1]);
      const vt = { ...le.value.products ?? {} };
      for (const G of ae) G && (vt[G[0]] = G[1]);
      const ht = { ...le.value.components ?? {} };
      for (const G of K) G && (ht[G[0]] = G[1]);
      le.value = { assets: Le, products: vt, components: ht };
    }
    async function Ze() {
      const a = /* @__PURE__ */ new Set();
      for (const n of re.value) {
        const f = t.schema.attributes[n]?.vocabulary;
        f && a.add(f);
      }
      const o = await Promise.all([...a].filter((n) => !_e.value[n]).map(async (n) => [n, (await D.termsPage(t.catalogId, n)).terms]));
      o.length && (_e.value = { ..._e.value, ...Object.fromEntries(o) });
    }
    async function Te() {
      const a = pe();
      h.value = !0, w.value = "";
      try {
        const o = { limit: 100, count: !0, columns: re.value, context: ue.value, ...J.value == null ? {} : { after: J.value } };
        T.value.trim() && (o.text = T.value.trim()), C.value && (o.family = C.value), S.value && (o.status = S.value), te.value && (o.sort = { ...te.value, ...Xe(te.value.field) });
        const n = $e();
        n.length && (o.scopes = n);
        const f = !!(o.text || o.family || o.status || o.scopes || o.after), [O] = await Promise.all([D.query(t.catalogId, o), Ze()]);
        if (!a()) return;
        p.value = O.items, Ee.value = f, oe.value = O.after, ee.value++, d.value = O.total, Re(O.items, a);
      } catch (o) {
        a() && (w.value = o instanceof Error ? o.message : "Could not load products.");
      } finally {
        a() && (h.value = !1);
      }
    }
    async function Ie() {
      const a = z.value.trim();
      if (a) {
        V.value = !0, w.value = "";
        try {
          const n = (await D.apply(t.catalogId, [{ product: { sku: a }, create: I.value ? { family: I.value } : {} }])).outcomes[0];
          if (n?.outcome === "conflict") throw new Error("Another product has this SKU.");
          if (!n || n.outcome !== "created") throw new Error(n?.findings?.[0]?.message || `product ${n?.outcome ?? "not created"}`);
          _.value = !1, z.value = "", Se({ name: "product", id: t.catalogId, product: n.product_id });
        } catch (o) {
          w.value = o instanceof Error ? o.message : "Could not create the product.";
        } finally {
          V.value = !1;
        }
      }
    }
    const g = nt();
    async function v() {
      const a = g(), o = async (O) => (await Promise.all(O.map(async (F) => await ft(F.tag) ? F.tag : null))).filter((F) => F !== null), [n, f] = await Promise.all([o(t.slots.columns), o(j.value)]);
      a() && (A.value = n, L.value = f);
    }
    let U;
    return ce(T, () => {
      pe(), clearTimeout(U), U = setTimeout(fe, 250);
    }), ce([C, S], fe), ce(() => t.schema, (a, o) => {
      if (D.invalidateTerms(t.catalogId), _e.value = {}, !o || a.schema_generation === o.schema_generation) {
        Te();
        return;
      }
      te.value && !me(te.value.field) && (te.value = void 0), fe();
    }, { immediate: !0 }), ce(() => t.schema.access.write, (a) => {
      a || (_.value = !1);
    }), Ke(async () => {
      try {
        ie.value = (await D.schemaOptions(t.catalogId)).scopes;
      } catch (a) {
        w.value = a instanceof Error ? a.message : "Could not load scope filters.";
      }
    }), ce(() => t.slots, () => {
      v();
    }, { immediate: !0 }), Ge(() => {
      clearTimeout(U), pe(), g();
    }), (a, o) => (l(), u(N, null, [
      x("header", ei, [
        y(c(H), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: o[0] || (o[0] = (n) => c(Se)({ name: "catalogs" }))
        }, {
          default: R(() => [
            y(c(q), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        x("div", ti, [
          y(c(q), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        x("div", ri, [
          x("h1", {
            class: "kx-title pim-one-line",
            title: e.title
          }, $(e.title || "Untitled catalog"), 9, ai),
          x("p", {
            class: "kx-head-sub",
            title: s.value
          }, $(s.value), 9, oi)
        ]),
        x("div", ii, [
          y(c(Pe), {
            modelValue: T.value,
            "onUpdate:modelValue": o[1] || (o[1] = (n) => T.value = n),
            type: "search",
            placeholder: "Search",
            "aria-label": "Search products",
            class: "search"
          }, null, 8, ["modelValue"]),
          zt(a.$slots, "default"),
          e.schema.access.write ? (l(), P(c(H), {
            key: 0,
            type: "button",
            class: "pim-primary",
            onClick: o[2] || (o[2] = (n) => _.value = !0)
          }, {
            default: R(() => [
              y(c(q), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              o[15] || (o[15] = B(" New product", -1))
            ]),
            _: 1
          })) : E("", !0)
        ])
      ]),
      x("div", ni, [
        y(c(ot), {
          modelValue: C.value,
          "onUpdate:modelValue": o[3] || (o[3] = (n) => C.value = n),
          "aria-label": "Family",
          placeholder: "Any family",
          options: [{ value: "", label: "Any family" }, ...W.value.map((n) => ({ value: n, label: c(Z)(n) }))],
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue", "options"]),
        y(c(ot), {
          modelValue: S.value,
          "onUpdate:modelValue": o[4] || (o[4] = (n) => S.value = n),
          "aria-label": "Status",
          placeholder: "Any status",
          options: ke,
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue"]),
        y(c(H), {
          severity: "secondary",
          outlined: "",
          "aria-expanded": we.value,
          onClick: o[5] || (o[5] = (n) => we.value = !we.value)
        }, {
          default: R(() => [
            y(c(q), {
              icon: "tabler:columns-3",
              "aria-hidden": "true"
            }),
            o[16] || (o[16] = B(" Columns", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"]),
        be.value.length ? (l(), P(c(H), {
          key: 0,
          type: "button",
          "aria-expanded": k.value,
          "aria-controls": "scope-filters",
          onClick: o[6] || (o[6] = (n) => k.value = !k.value),
          severity: "secondary",
          outlined: ""
        }, {
          default: R(() => [
            y(c(q), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            o[17] || (o[17] = B(" Filters", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : E("", !0),
        x("span", si, [
          e.schema.access.admin && c(r) ? (l(), u(N, { key: 0 }, [
            y(c(H), {
              severity: "secondary",
              text: "",
              onClick: o[7] || (o[7] = (n) => c(Jt)(e.catalogId))
            }, {
              default: R(() => [
                y(c(q), {
                  icon: "tabler:settings",
                  "aria-hidden": "true"
                }),
                o[18] || (o[18] = B(" Settings", -1))
              ]),
              _: 1
            }),
            y(c(H), {
              severity: "secondary",
              text: "",
              onClick: o[8] || (o[8] = (n) => c(Jt)(e.catalogId, "form-layout"))
            }, {
              default: R(() => [
                y(c(q), {
                  icon: "tabler:layout",
                  "aria-hidden": "true"
                }),
                o[19] || (o[19] = B(" Form layout", -1))
              ]),
              _: 1
            })
          ], 64)) : E("", !0)
        ])
      ]),
      y(c(fa), {
        visible: we.value,
        "onUpdate:visible": o[10] || (o[10] = (n) => we.value = n),
        header: "Columns",
        position: "right"
      }, {
        default: R(() => [
          (l(!0), u(N, null, Y(He.value, (n) => (l(), u("section", {
            key: n.aspect,
            class: "pim-column-group"
          }, [
            x("h3", null, $(c(Z)(n.aspect)), 1),
            (l(!0), u(N, null, Y(n.codes, (f) => (l(), u("label", {
              key: f,
              class: "pim-column-option"
            }, [
              y(c(Nt), {
                binary: "",
                "model-value": re.value.includes(f),
                "onUpdate:modelValue": (O) => lt(f, O)
              }, null, 8, ["model-value", "onUpdate:modelValue"]),
              B(" " + $(c(Z)(f)), 1)
            ]))), 128))
          ]))), 128)),
          x("section", li, [
            o[21] || (o[21] = x("h3", null, "Product", -1)),
            x("label", ci, [
              y(c(Nt), {
                binary: "",
                "model-value": ve.value,
                "onUpdate:modelValue": o[9] || (o[9] = (n) => de(n))
              }, null, 8, ["model-value"]),
              o[20] || (o[20] = B(" Version", -1))
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible"]),
      Sr(x("div", pi, [
        (l(!0), u(N, null, Y(be.value, (n) => (l(), u("section", {
          key: n.id,
          class: "pim-table pim-scope-filters"
        }, [
          x("h2", di, $(c(tr)(n.title, "Scope")) + " filters", 1),
          y(Do, {
            schema: Qe(n),
            "model-value": xe.value[n.id] ?? {},
            "onUpdate:modelValue": (f) => Ne(n.id, f)
          }, null, 8, ["schema", "model-value", "onUpdate:modelValue"])
        ]))), 128))
      ], 512), [
        [$r, k.value]
      ]),
      Q.value.length ? (l(), u("div", ui, [
        x("span", null, $(Q.value.length) + " selected", 1),
        (l(!0), u(N, null, Y(j.value.filter((n) => L.value.includes(n.tag)), (n) => (l(), P(he(n.tag), {
          key: n.tag,
          "catalog-id": e.catalogId,
          "product-ids": JSON.stringify(Q.value.filter((f) => Fe.value.includes(f))),
          target: "selection",
          onDone: Te
        }, null, 40, ["catalog-id", "product-ids"]))), 128))
      ])) : E("", !0),
      w.value && !_.value ? (l(), u("div", mi, $(w.value), 1)) : E("", !0),
      h.value ? (l(), u("div", fi, "Loading…")) : p.value.length === 0 ? (l(), u("div", vi, [
        Ee.value ? (l(), P(ut, {
          key: 0,
          icon: "tabler:package-off",
          title: "No products match",
          hint: "Change the search or the filters."
        })) : (l(), P(ut, {
          key: 1,
          icon: "tabler:packages",
          title: "No products yet",
          hint: e.schema.access.write ? "Create the first one with New product." : "Products appear here once somebody adds them."
        }, null, 8, ["hint"]))
      ])) : (l(), u("div", hi, [
        x("table", gi, [
          x("thead", null, [
            x("tr", null, [
              j.value.length ? (l(), u("th", xi, [...o[22] || (o[22] = [
                x("span", { class: "pim-visually-hidden" }, "Select", -1)
              ])])) : E("", !0),
              o[23] || (o[23] = x("th", null, "SKU", -1)),
              (l(!0), u(N, null, Y(re.value, (n) => (l(), u("th", {
                key: n,
                class: ge({ num: c(kr)(e.schema.attributes[n]) }),
                "aria-sort": te.value?.field === n ? te.value.dir === "asc" ? "ascending" : "descending" : void 0
              }, [
                me(n) ? (l(), P(c(H), {
                  key: 0,
                  unstyled: "",
                  type: "button",
                  class: "pim-sort kx-focus-outline",
                  title: "Sort by " + c(Z)(n),
                  onClick: (f) => Ve(n)
                }, {
                  default: R(() => [
                    x("span", null, $(c(Z)(n)), 1),
                    y(c(q), {
                      icon: te.value?.field !== n ? "tabler:arrows-sort" : te.value.dir === "asc" ? "tabler:sort-ascending" : "tabler:sort-descending",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  _: 2
                }, 1032, ["title", "onClick"])) : (l(), u(N, { key: 1 }, [
                  B($(c(Z)(n)), 1)
                ], 64))
              ], 10, bi))), 128)),
              o[24] || (o[24] = x("th", null, "Family", -1)),
              o[25] || (o[25] = x("th", null, "Status", -1)),
              ve.value ? (l(), u("th", yi, "Version")) : E("", !0),
              (l(!0), u(N, null, Y(e.slots.columns, (n) => (l(), u("th", {
                key: n.tag,
                class: "num"
              }, $(n.title), 1))), 128))
            ])
          ]),
          x("tbody", null, [
            (l(!0), u(N, null, Y(p.value, (n) => (l(), u("tr", {
              key: n.product_id
            }, [
              j.value.length ? (l(), u("td", ki, [
                y(c(Nt), {
                  "aria-label": "Select " + n.sku,
                  "model-value": Q.value.includes(n.product_id),
                  "onUpdate:modelValue": (f) => ye(n.product_id, f),
                  binary: ""
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ])) : E("", !0),
              x("td", null, [
                y(c(H), {
                  link: "",
                  size: "small",
                  class: "pim-sku mono",
                  label: n.sku,
                  title: n.sku,
                  onClick: (f) => c(Se)({ name: "product", id: e.catalogId, product: n.product_id })
                }, null, 8, ["label", "title", "onClick"])
              ]),
              (l(!0), u(N, null, Y(re.value, (f) => (l(), u("td", {
                key: f,
                class: ge({ muted: !We(n, f), num: c(kr)(e.schema.attributes[f]) }),
                title: We(n, f)
              }, $(We(n, f) || "—"), 11, wi))), 128)),
              x("td", {
                title: c(Z)(n.family)
              }, $(c(Z)(n.family)), 9, _i),
              x("td", null, [
                y(c(Ye), {
                  class: "kx-tag-sm",
                  severity: c(qr)(n.status)
                }, {
                  default: R(() => [
                    B($(c(rt)(n.status)), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ]),
              ve.value ? (l(), u("td", Ci, $(n.version), 1)) : E("", !0),
              (l(!0), u(N, null, Y(e.slots.columns, (f) => (l(), u("td", {
                key: f.tag,
                class: "num"
              }, [
                A.value.includes(f.tag) ? (l(), P(he(f.tag), {
                  key: 0,
                  "catalog-id": e.catalogId,
                  "product-ids": JSON.stringify(Fe.value),
                  "product-id": n.product_id,
                  revision: ee.value
                }, null, 8, ["catalog-id", "product-ids", "product-id", "revision"])) : E("", !0)
              ]))), 128))
            ]))), 128))
          ])
        ]),
        x("div", Si, [
          x("span", {
            class: "pim-foot-count",
            title: m.value
          }, $(m.value), 9, $i),
          x("span", zi, [
            y(c(H), {
              type: "button",
              disabled: h.value || J.value === void 0,
              onClick: fe,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "First page"
            }, {
              default: R(() => [
                y(c(q), {
                  icon: "tabler:chevrons-left",
                  "aria-hidden": "true"
                }),
                o[26] || (o[26] = x("span", { class: "pim-foot-label" }, "First page", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            y(c(H), {
              type: "button",
              disabled: h.value || oe.value == null,
              onClick: ze,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "Next page"
            }, {
              default: R(() => [
                o[27] || (o[27] = x("span", { class: "pim-foot-label" }, "Next page", -1)),
                y(c(q), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ])
      ])),
      y(c(va), {
        visible: _.value,
        modal: "",
        draggable: !1,
        closable: !V.value,
        "close-on-escape": !V.value,
        header: "New product",
        class: "pim-dialog pim-dialog-open",
        "onUpdate:visible": o[14] || (o[14] = (n) => _.value = n)
      }, {
        default: R(() => [
          x("form", {
            class: "pim-stack",
            onSubmit: zr(Ie, ["prevent"])
          }, [
            x("label", Ei, [
              o[28] || (o[28] = x("span", { class: "small muted" }, "SKU", -1)),
              y(c(Pe), {
                modelValue: z.value,
                "onUpdate:modelValue": o[11] || (o[11] = (n) => z.value = n),
                autofocus: "",
                placeholder: "SKU-001"
              }, null, 8, ["modelValue"])
            ]),
            x("label", Vi, [
              o[29] || (o[29] = x("span", { class: "small muted" }, "Family", -1)),
              y(c(ot), {
                modelValue: I.value,
                "onUpdate:modelValue": o[12] || (o[12] = (n) => I.value = n),
                placeholder: "Generic",
                options: [{ value: "", label: "Generic" }, ...W.value.map((n) => ({ value: n, label: c(Z)(n) }))],
                "option-label": "label",
                "option-value": "value",
                appendTo: "self"
              }, null, 8, ["modelValue", "options"])
            ]),
            w.value ? (l(), u("div", Ti, $(w.value), 1)) : E("", !0),
            x("div", Ii, [
              y(c(H), {
                type: "button",
                disabled: V.value,
                onClick: o[13] || (o[13] = (n) => _.value = !1),
                severity: "secondary",
                outlined: ""
              }, {
                default: R(() => [...o[30] || (o[30] = [
                  B("Cancel", -1)
                ])]),
                _: 1
              }, 8, ["disabled"]),
              y(c(H), {
                type: "submit",
                disabled: V.value || !z.value.trim()
              }, {
                default: R(() => [...o[31] || (o[31] = [
                  B("Create", -1)
                ])]),
                _: 1
              }, 8, ["disabled"])
            ])
          ], 32)
        ]),
        _: 1
      }, 8, ["visible", "closable", "close-on-escape"])
    ], 64));
  }
}), Pi = { class: "kx-head" }, Oi = { class: "kx-head-icon" }, Ni = { class: "kx-head-text" }, Ri = { class: "kx-title" }, Li = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, ji = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Mi = /* @__PURE__ */ Oe({
  __name: "CatalogShell",
  props: {
    catalogId: {}
  },
  setup(e) {
    const t = e, r = b(null), i = b(er()), s = b(""), p = b(""), d = b([]), m = nt(), h = M(() => i.value.actions.filter((S) => S.target === "catalog"));
    async function w(S) {
      const k = await Promise.all(h.value.map(async (_) => await ft(_.tag) ? _.tag : null));
      S() && (d.value = k.filter((_) => _ !== null));
    }
    async function T() {
      const S = m();
      p.value = "";
      try {
        const [k, _] = await Promise.all([D.schema(t.catalogId), D.catalogSummary(t.catalogId)]);
        if (!S()) return;
        r.value = k, i.value = Br(k), s.value = _.title || "Untitled catalog", w(S);
      } catch (k) {
        S() && (p.value = k instanceof Error ? k.message : "Could not load the catalog.");
      }
    }
    const C = At(`component.${t.catalogId}`, () => {
      T();
    });
    return Xt(T), Ge(() => {
      C(), m();
    }), (S, k) => r.value ? (l(), P(Ai, {
      key: 0,
      "catalog-id": e.catalogId,
      schema: r.value,
      slots: i.value,
      title: s.value
    }, {
      default: R(() => [
        (l(!0), u(N, null, Y(h.value, (_) => (l(), u(N, {
          key: _.tag
        }, [
          d.value.includes(_.tag) ? (l(), P(he(_.tag), {
            key: 0,
            "catalog-id": e.catalogId,
            "product-ids": "[]",
            target: "catalog",
            onDone: T,
            onNavigate: c(Wt)
          }, null, 40, ["catalog-id", "onNavigate"])) : E("", !0)
        ], 64))), 128))
      ]),
      _: 1
    }, 8, ["catalog-id", "schema", "slots", "title"])) : (l(), u(N, { key: 1 }, [
      x("header", Pi, [
        y(c(H), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: k[0] || (k[0] = (_) => c(Se)({ name: "catalogs" }))
        }, {
          default: R(() => [
            y(c(q), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        x("div", Oi, [
          y(c(q), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        x("div", Ni, [
          x("h1", Ri, $(s.value || "Catalog"), 1),
          k[1] || (k[1] = x("p", { class: "kx-head-sub" }, "Products", -1))
        ])
      ]),
      p.value ? (l(), u("div", Li, [
        B($(p.value) + " ", 1),
        y(c(H), {
          type: "button",
          onClick: T,
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: R(() => [
            y(c(q), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            k[2] || (k[2] = B(" Retry", -1))
          ]),
          _: 1
        })
      ])) : (l(), u("div", ji, "Loading…"))
    ], 64));
  }
}), Ui = { class: "pim-stack tight" }, Fi = {
  key: 2,
  class: "kx-err inline",
  role: "alert"
}, Bi = /* @__PURE__ */ Oe({
  __name: "TermPicker",
  props: {
    catalogId: {},
    attribute: {},
    modelValue: {},
    disabled: { type: Boolean },
    revision: {},
    inputId: {},
    label: {},
    readonly: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, i = t, s = b([]), p = b(), d = b(""), m = b(!1), h = nt(), w = M(() => r.attribute.cardinality !== "one"), T = M(() => dt(r.attribute, r.modelValue).map((k) => typeof k == "string" ? k : rr(k))), C = M(() => {
      const k = s.value.filter((z) => !z.retired || T.value.includes(z.code)).map((z) => ({ value: z.code, label: Jr(z) })), _ = new Set(k.map((z) => z.value));
      return [...T.value.filter((z) => !_.has(z)).map((z) => ({ value: z, label: z })), ...k];
    });
    async function S(k) {
      const _ = h();
      d.value = "", m.value = !0;
      try {
        const z = await D.termsPage(r.catalogId, r.attribute.vocabulary, k);
        if (!_()) return;
        s.value = k ? [...s.value, ...z.terms] : z.terms, p.value = z.next;
      } catch (z) {
        _() && (d.value = z instanceof Error ? z.message : "Could not load the choices.");
      } finally {
        _() && (m.value = !1);
      }
    }
    return ce(() => [r.catalogId, r.attribute.vocabulary, r.revision], () => {
      S();
    }, { immediate: !0 }), Ge(() => {
      h();
    }), (k, _) => (l(), u("div", Ui, [
      e.readonly ? (l(), u("p", {
        key: 0,
        class: ge(["pim-read", { muted: !T.value.length }])
      }, $(C.value.filter((z) => T.value.includes(z.value)).map((z) => z.label).join(", ") || "Not set"), 3)) : (l(), P(he(w.value ? c(Ca) : c(ot)), {
        key: 1,
        "input-id": e.inputId,
        "aria-label": e.label,
        "model-value": w.value ? T.value : T.value[0],
        options: C.value,
        "option-label": "label",
        "option-value": "value",
        filter: "",
        "reset-filter-on-hide": "",
        "show-clear": "",
        "append-to": "self",
        display: w.value ? "chip" : void 0,
        placeholder: w.value ? "Choose" : "Not set",
        disabled: e.disabled,
        loading: m.value,
        "empty-message": "No choices yet",
        "empty-filter-message": "No match in the loaded choices",
        "onUpdate:modelValue": _[1] || (_[1] = (z) => i("update:modelValue", w.value ? z ?? [] : z ?? void 0))
      }, Cr({ _: 2 }, [
        p.value ? {
          name: "footer",
          fn: R(() => [
            y(c(H), {
              type: "button",
              class: "pim-more-terms",
              label: "Load more choices",
              text: "",
              size: "small",
              loading: m.value,
              onClick: _[0] || (_[0] = zr((z) => S(p.value), ["stop"]))
            }, null, 8, ["loading"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["input-id", "aria-label", "model-value", "options", "display", "placeholder", "disabled", "loading"])),
      d.value ? (l(), u("div", Fi, $(d.value), 1)) : E("", !0)
    ]));
  }
});
function Di(e, t, r) {
  return e + "|" + JSON.stringify(Object.fromEntries([...t].sort().map((i) => [i, r[i] ?? "*"])));
}
function Hi(e) {
  const t = JSON.parse(e);
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("Enter a JSON object.");
  return t;
}
const qi = {
  key: 1,
  class: "pim-stack"
}, Wi = {
  key: 3,
  class: "row"
}, Ji = {
  key: 4,
  class: "pim-money"
}, Ki = {
  class: "pim-currency",
  "aria-hidden": "true"
}, Yi = {
  key: 6,
  class: "pim-quantity"
}, Gi = {
  key: 9,
  class: "pim-assets"
}, Qi = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Xi = {
  key: 1,
  class: "pim-asset-list"
}, Zi = ["href"], en = ["src", "alt"], tn = { class: "pim-asset-meta" }, rn = { class: "pim-asset-name" }, an = {
  key: 0,
  class: "muted small"
}, on = {
  key: 2,
  class: "pim-read muted"
}, nn = {
  key: 3,
  class: "pim-asset-upload"
}, sn = {
  key: 10,
  class: "pim-picker"
}, ln = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, cn = {
  key: 1,
  class: "pim-chips"
}, pn = {
  key: 2,
  class: "pim-read muted"
}, dn = {
  key: 2,
  class: "pim-chips"
}, un = { key: 2 }, mn = ["inert"], fn = {
  key: 0,
  class: "pim-chips"
}, vn = { key: 2 }, hn = ["value"], gn = {
  key: 2,
  class: "muted small"
}, xn = ["id"], _r = 25 * 1024 * 1024, bn = /* @__PURE__ */ Oe({
  __name: "FieldControl",
  props: {
    catalogId: {},
    attributeCode: {},
    revision: {},
    attribute: {},
    modelValue: {},
    editorTag: {},
    linkTag: {},
    detailTag: {},
    context: {},
    inputId: {},
    label: {},
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    problem: {}
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: t }) {
    const r = e, i = t, s = b(!1);
    Ke(async () => {
      Tt(r.attribute) === "component" && (s.value = await ft("wc-component-picker"));
    });
    function p(g) {
      const U = g.detail?.thread_id;
      if (!U) {
        j(w.value ? W.value : void 0);
        return;
      }
      const a = { ref: ["component", U] };
      j(w.value ? [...W.value.filter((o) => o.ref[1] !== U), a] : a);
    }
    const d = M(() => r.attribute), m = M(() => Tt(d.value)), h = M(() => dt(d.value, r.modelValue).map((g) => typeof g == "string" ? g : rr(g))), w = M(() => d.value.cardinality !== "one"), T = M(() => r.readonly && !r.editorTag && d.value.form !== "ref"), C = M(() => {
      const g = r.modelValue;
      return It(g, void 0, d.value);
    }), S = M(() => r.inputId ?? "f-" + d.value.id), k = M(() => Array.isArray(r.modelValue) ? r.modelValue : []), _ = b([]);
    let z = 0, I = null;
    ce(() => r.modelValue, () => {
      _.value = I?.length === k.value.length ? I : k.value.map((g, v) => _.value[v] ?? z++), I = null;
    }, { immediate: !0 });
    function V(g, v) {
      const U = [...k.value];
      U[g] = v, j(U);
    }
    function A() {
      const g = d.value.form === "record" ? {} : d.value.form === "bool" ? !1 : d.value.form === "int" || d.value.form === "dec" ? 0 : "";
      I = [..._.value, z++], j([...k.value, g]);
    }
    const J = /* @__PURE__ */ new Set();
    function oe(g, v) {
      v ? J.delete(g) : J.add(g), i("validity", J.size === 0);
    }
    function ee(g) {
      J.delete(_.value[g]), i("validity", J.size === 0), I = _.value.filter((v, U) => U !== g), j(k.value.filter((v, U) => U !== g));
    }
    const Q = b(""), L = M(() => Q.value || r.problem || ""), ie = M(() => L.value ? { "aria-invalid": !0, "aria-describedby": S.value + "-problem" } : {}), xe = b("");
    let pe = "";
    ce(() => r.modelValue, (g) => {
      const v = JSON.stringify(g ?? {}, null, 1);
      v !== pe && (pe = v, xe.value = v, Q.value = "", d.value.form === "record" && !w.value && i("validity", !0));
    }, { immediate: !0 });
    function Fe(g) {
      xe.value = g;
      try {
        const v = Hi(g);
        pe = JSON.stringify(v, null, 1), Q.value = "", i("validity", !0), j(v);
      } catch (v) {
        Q.value = v instanceof Error ? v.message : "Enter a JSON object.", i("validity", !1);
      }
    }
    function j(g) {
      i("update:modelValue", g);
    }
    const be = M(() => typeof r.modelValue == "string" ? r.modelValue : r.modelValue == null ? "" : String(r.modelValue)), Qe = M(() => {
      const g = r.modelValue;
      return g == null ? "" : typeof g == "string" || typeof g == "number" ? String(g) : mt(g);
    }), $e = M(() => Go(d.value)), Ne = M(() => {
      const g = r.modelValue;
      if (g && typeof g == "object" && "v" in g) {
        const v = g;
        return { amount: mt(v.v), unit: v.u };
      }
      if (typeof g == "string") {
        const [v, U] = g.split(/\s+/);
        return { amount: v ?? "", unit: U ?? $e.value[0] ?? "" };
      }
      return { amount: "", unit: $e.value[0] ?? "" };
    });
    function fe(g, v) {
      j(g.trim() === "" ? void 0 : `${g.trim()} ${v}`);
    }
    const ze = b(""), ye = b([]), Ee = b(""), W = M(() => dt(d.value, r.modelValue).filter((g) => !!g && typeof g == "object" && "ref" in g)), ke = b({});
    async function Be() {
      const g = typeof ze.value == "string" ? ze.value.trim() : "";
      if (!g) {
        ye.value = [];
        return;
      }
      try {
        ye.value = (await D.query(r.catalogId, { text: g, limit: 8 })).items;
      } catch (v) {
        Ee.value = v instanceof Error ? v.message : "Could not search products.";
      }
    }
    function De(g) {
      const v = g.values?.["core.name"], U = typeof v == "string" && v.trim() ? v.trim() : void 0;
      ke.value[g.product_id] = { sku: g.sku, title: U };
      const a = { ref: ["product", g.product_id] };
      j(w.value ? [...W.value.filter((o) => o.ref[1] !== g.product_id), a] : a), ze.value = "", ye.value = [];
    }
    function He(g) {
      const v = W.value.filter((U) => U.ref[1] !== g);
      j(w.value ? v : void 0);
    }
    function st(g) {
      Se({ name: "product", id: r.catalogId, product: g });
    }
    async function ne() {
      if (m.value === "product")
        for (const g of W.value) {
          const v = g.ref[1];
          if (!ke.value[v])
            try {
              const U = await D.product(r.catalogId, { id: v }), a = U.values?.["core.name"]?.value, o = typeof a == "string" && a.trim() ? a.trim() : void 0;
              ke.value[v] = { sku: U.product.sku, title: o };
            } catch {
              ke.value[v] = { sku: "Linked product" };
            }
        }
    }
    Ke(ne), ce(W, ne);
    const se = b({}), re = b(""), ve = b(!1), we = M(() => {
      const g = d.value.config?.max_bytes;
      return typeof g == "number" && g > 0 ? Math.min(g, _r) : _r;
    }), _e = M(() => {
      const g = d.value.config?.media_types;
      return Array.isArray(g) && g.length ? g.filter((v) => typeof v == "string").join(",") : void 0;
    });
    async function le() {
      if (!(m.value !== "asset" || typeof D.assetMeta != "function"))
        for (const g of W.value) {
          const v = g.ref[1];
          if (!se.value[v])
            try {
              const U = await D.assetMeta(r.catalogId, v);
              U && (se.value[v] = U);
            } catch {
            }
        }
    }
    Ke(le), ce(W, le);
    async function lt(g) {
      const v = g.files, U = Array.isArray(v) ? v : v ? [v] : [];
      if (!U.length || typeof D.uploadAsset != "function") return;
      re.value = "";
      const a = w.value ? U : [U[0]];
      for (const o of a) {
        if (o.size <= 0) {
          re.value = `${o.name || "File"} is empty.`;
          return;
        }
        if (o.size > we.value) {
          re.value = `${o.name || "File"} exceeds the ${yr(we.value)} limit.`;
          return;
        }
      }
      ve.value = !0;
      try {
        let o = [...W.value];
        for (const n of a) {
          const f = await D.uploadAsset(r.catalogId, n, r.attributeCode);
          se.value[f.asset_id] = {
            asset_id: f.asset_id,
            filename: f.filename,
            media_type: f.media_type,
            size: f.size
          };
          const O = { ref: ["asset", f.asset_id] };
          o = w.value ? [...o.filter((F) => F.ref[1] !== f.asset_id), O] : [O];
        }
        j(w.value ? o : o[0]);
      } catch (o) {
        re.value = o instanceof Error ? o.message : "Could not upload file.";
      } finally {
        ve.value = !1;
      }
    }
    const de = b({});
    async function qe() {
      if (!(m.value !== "component" || typeof D.componentMeta != "function"))
        for (const g of W.value) {
          const v = g.ref[1];
          if (!de.value[v])
            try {
              const U = await D.componentMeta(v);
              U && (de.value[v] = U);
            } catch {
            }
        }
    }
    Ke(qe), ce(W, qe);
    function ue(g) {
      return de.value[g]?.title || "Linked component";
    }
    function me(g) {
      return de.value[g]?.icon;
    }
    function te(g) {
      return de.value[g]?.route;
    }
    function Ve(g) {
      const v = te(g);
      v && Pt.navigate(v);
    }
    function Xe(g) {
      const v = g.split(",").map((a) => a.trim()).filter(Boolean);
      if (!v.length) return j(void 0);
      const U = v.map((a) => ({ ref: [m.value, a] }));
      j(w.value ? U : U[0]);
    }
    const We = M(() => typeof r.modelValue == "string" ? r.modelValue.slice(0, $t(d.value) ? 10 : 16) : "");
    function Re(g) {
      if (!g) return j(void 0);
      j($t(d.value) ? g : g + ":00Z");
    }
    const Ze = M(() => JSON.stringify(r.modelValue ?? null)), Te = M(() => JSON.stringify(r.attribute.config ?? {}));
    function Ie(g) {
      const v = g.detail;
      j(v && typeof v == "object" && "value" in v ? v.value : v);
    }
    return (g, v) => {
      const U = aa("FieldControl", !0);
      return l(), u(N, null, [
        T.value ? (l(), u("p", {
          key: 0,
          class: ge(["pim-read", { muted: !C.value }])
        }, $(C.value || "Not set"), 3)) : w.value && e.attribute.form !== "ref" && !e.editorTag ? (l(), u("div", qi, [
          (l(!0), u(N, null, Y(k.value, (a, o) => (l(), u("div", {
            key: _.value[o],
            class: "row"
          }, [
            y(U, {
              "catalog-id": e.catalogId,
              "attribute-code": e.attributeCode,
              attribute: { ...e.attribute, cardinality: "one" },
              "input-id": S.value + "-" + o,
              revision: e.revision,
              "model-value": a,
              disabled: e.disabled,
              context: e.context,
              "onUpdate:modelValue": (n) => V(o, n),
              onValidity: (n) => oe(_.value[o], n)
            }, null, 8, ["catalog-id", "attribute-code", "attribute", "input-id", "revision", "model-value", "disabled", "context", "onUpdate:modelValue", "onValidity"]),
            y(c(H), {
              type: "button",
              disabled: e.disabled,
              "aria-label": "Remove value " + (o + 1),
              onClick: (n) => ee(o),
              severity: "secondary",
              outlined: ""
            }, {
              default: R(() => [
                y(c(q), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                }),
                v[12] || (v[12] = B(" Remove", -1))
              ]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])
          ]))), 128)),
          y(c(H), {
            type: "button",
            disabled: e.disabled,
            onClick: A,
            severity: "secondary",
            outlined: ""
          }, {
            default: R(() => [
              y(c(q), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              v[13] || (v[13] = B(" Add value", -1))
            ]),
            _: 1
          }, 8, ["disabled"])
        ])) : e.editorTag ? (l(), P(he(e.editorTag), {
          key: 2,
          "catalog-id": e.catalogId,
          value: Ze.value,
          config: Te.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: Ie
        }, null, 40, ["catalog-id", "value", "config", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "bool" ? (l(), u("label", Wi, [
          y(c(wa), {
            "input-id": S.value,
            "model-value": e.modelValue === !0,
            disabled: e.disabled,
            "onUpdate:modelValue": v[0] || (v[0] = (a) => j(a))
          }, null, 8, ["input-id", "model-value", "disabled"]),
          x("span", null, $(e.modelValue === !0 ? "Yes" : e.modelValue === !1 ? "No" : "Not set"), 1)
        ])) : c(Kt)(e.attribute) ? (l(), u("div", Ji, [
          y(c(Pe), Me(ie.value, {
            id: S.value,
            type: "text",
            inputmode: "decimal",
            value: Qe.value,
            disabled: e.disabled,
            onInput: v[1] || (v[1] = (a) => j(a.target.value === "" ? void 0 : a.target.value))
          }), null, 16, ["id", "value", "disabled"]),
          x("span", Ki, $(c(Kt)(e.attribute)), 1)
        ])) : e.attribute.form === "int" || e.attribute.form === "dec" ? (l(), P(c(Pe), Me({ key: 5 }, ie.value, {
          id: S.value,
          type: "text",
          inputmode: "decimal",
          value: Qe.value,
          disabled: e.disabled,
          onInput: v[2] || (v[2] = (a) => j(a.target.value === "" ? void 0 : a.target.value))
        }), null, 16, ["id", "value", "disabled"])) : e.attribute.form === "quantity" ? (l(), u("div", Yi, [
          y(c(Pe), Me(ie.value, {
            id: S.value,
            type: "text",
            inputmode: "decimal",
            value: Ne.value.amount,
            disabled: e.disabled,
            onInput: v[3] || (v[3] = (a) => fe(a.target.value, Ne.value.unit))
          }), null, 16, ["id", "value", "disabled"]),
          y(c(ot), {
            "model-value": Ne.value.unit,
            disabled: e.disabled,
            "onUpdate:modelValue": v[4] || (v[4] = (a) => fe(Ne.value.amount, a)),
            class: "unit",
            "aria-label": e.label && e.label + " unit",
            options: [...$e.value.map((a) => ({ value: a, label: String(a) }))],
            "option-label": "label",
            "option-value": "value",
            appendTo: "self"
          }, null, 8, ["model-value", "disabled", "aria-label", "options"])
        ])) : e.attribute.form === "time" ? (l(), P(c(Pe), Me({ key: 7 }, ie.value, {
          id: S.value,
          type: c($t)(e.attribute) ? "date" : "datetime-local",
          value: We.value,
          disabled: e.disabled,
          onInput: v[5] || (v[5] = (a) => Re(a.target.value))
        }), null, 16, ["id", "type", "value", "disabled"])) : e.attribute.form === "ref" && m.value === "term" ? (l(), P(Bi, {
          key: 8,
          readonly: e.readonly,
          "catalog-id": e.catalogId,
          attribute: e.attribute,
          "model-value": e.modelValue,
          disabled: e.disabled,
          revision: e.revision,
          "input-id": S.value,
          label: e.label,
          "onUpdate:modelValue": j
        }, null, 8, ["readonly", "catalog-id", "attribute", "model-value", "disabled", "revision", "input-id", "label"])) : e.attribute.form === "ref" && m.value === "asset" ? (l(), u("div", Gi, [
          re.value ? (l(), u("div", Qi, $(re.value), 1)) : E("", !0),
          W.value.length ? (l(), u("div", Xi, [
            (l(!0), u(N, null, Y(W.value, (a) => (l(), u("div", {
              key: a.ref[1],
              class: "pim-asset-item"
            }, [
              x("a", {
                href: c(Ht)(e.catalogId, a.ref[1]),
                target: "_blank",
                rel: "noopener noreferrer",
                class: "pim-asset-link"
              }, [
                c(qo)(se.value[a.ref[1]]?.media_type) ? (l(), u("img", {
                  key: 0,
                  class: "pim-asset-thumb",
                  src: c(Ht)(e.catalogId, a.ref[1]),
                  alt: se.value[a.ref[1]]?.filename || "Image preview"
                }, null, 8, en)) : (l(), P(c(q), {
                  key: 1,
                  icon: "tabler:file",
                  class: "pim-asset-icon",
                  "aria-hidden": "true"
                })),
                x("span", tn, [
                  x("span", rn, $(se.value[a.ref[1]]?.filename || "Attached file"), 1),
                  se.value[a.ref[1]]?.size != null ? (l(), u("span", an, $(c(yr)(se.value[a.ref[1]].size)), 1)) : E("", !0)
                ])
              ], 8, Zi),
              !e.disabled && !e.readonly ? (l(), P(c(H), {
                key: 0,
                type: "button",
                "aria-label": "Remove " + (se.value[a.ref[1]]?.filename || "file"),
                onClick: (o) => He(a.ref[1]),
                size: "small",
                text: "",
                severity: "secondary"
              }, {
                default: R(() => [
                  y(c(q), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["aria-label", "onClick"])) : E("", !0)
            ]))), 128))
          ])) : E("", !0),
          e.readonly && !W.value.length ? (l(), u("p", on, "Not set")) : E("", !0),
          !e.disabled && !e.readonly && (w.value || !W.value.length) ? (l(), u("div", nn, [
            y(c(_a), {
              mode: "basic",
              "custom-upload": "",
              auto: "",
              accept: _e.value,
              multiple: w.value,
              disabled: e.disabled || ve.value,
              "choose-label": ve.value ? "Uploading…" : w.value ? "Upload files" : "Upload file",
              "choose-button-props": { severity: "secondary", outlined: !0, size: "small" },
              onUploader: lt
            }, null, 8, ["accept", "multiple", "disabled", "choose-label"])
          ])) : E("", !0)
        ])) : e.attribute.form === "ref" && m.value === "product" ? (l(), u("div", sn, [
          Ee.value ? (l(), u("div", ln, $(Ee.value), 1)) : E("", !0),
          W.value.length ? (l(), u("div", cn, [
            (l(!0), u(N, null, Y(W.value, (a) => (l(), P(c(Ye), {
              key: a.ref[1],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: R(() => [
                y(c(H), {
                  unstyled: "",
                  type: "button",
                  class: "pim-chip-link kx-focus-outline mono",
                  onClick: (o) => st(a.ref[1])
                }, {
                  default: R(() => [
                    B($(c(Dr)(ke.value[a.ref[1]]) || "…"), 1)
                  ]),
                  _: 2
                }, 1032, ["onClick"]),
                !e.disabled && !e.readonly ? (l(), P(c(H), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove " + (ke.value[a.ref[1]]?.sku ?? a.ref[1]),
                  onClick: (o) => He(a.ref[1]),
                  size: "small",
                  text: "",
                  severity: "secondary"
                }, {
                  default: R(() => [
                    y(c(q), {
                      icon: "tabler:x",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])) : E("", !0)
              ]),
              _: 2
            }, 1024))), 128))
          ])) : E("", !0),
          e.readonly && !W.value.length ? (l(), u("p", pn, "Not set")) : E("", !0),
          !e.disabled && !e.readonly ? Sr((l(), P(c(ka), {
            key: 3,
            "input-id": S.value,
            modelValue: ze.value,
            "onUpdate:modelValue": v[6] || (v[6] = (a) => ze.value = a),
            suggestions: ye.value,
            "option-label": "sku",
            appendTo: "self",
            placeholder: "Search products by SKU or text",
            delay: 200,
            onComplete: Be,
            onItemSelect: v[7] || (v[7] = (a) => De(a.value))
          }, null, 8, ["input-id", "modelValue", "suggestions"])), [
            [$r, w.value || !W.value.length]
          ]) : E("", !0)
        ])) : e.readonly && e.attribute.form === "ref" && m.value === "component" && !e.linkTag ? (l(), u("div", {
          key: 11,
          class: ge(["pim-read", { muted: !W.value.length }])
        }, [
          W.value.length ? e.detailTag ? (l(!0), u(N, { key: 1 }, Y(W.value, (a) => (l(), P(he(e.detailTag), {
            key: a.ref[1],
            "catalog-id": e.catalogId,
            kind: m.value,
            target: a.ref[1]
          }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : (l(), u("div", dn, [
            (l(!0), u(N, null, Y(W.value, (a) => (l(), P(c(Ye), {
              key: a.ref[1],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: R(() => [
                me(a.ref[1]) ? (l(), P(c(q), {
                  key: 0,
                  icon: me(a.ref[1]),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : E("", !0),
                te(a.ref[1]) ? (l(), P(c(H), {
                  key: 1,
                  unstyled: "",
                  type: "button",
                  class: "pim-chip-link kx-focus-outline",
                  onClick: (o) => Ve(a.ref[1])
                }, {
                  default: R(() => [
                    B($(ue(a.ref[1])), 1)
                  ]),
                  _: 2
                }, 1032, ["onClick"])) : (l(), u("span", un, $(ue(a.ref[1])), 1))
              ]),
              _: 2
            }, 1024))), 128))
          ])) : (l(), u(N, { key: 0 }, [
            B("Not set")
          ], 64))
        ], 2)) : e.readonly && e.attribute.form === "ref" && e.linkTag ? (l(), u("p", {
          key: 12,
          class: ge(["pim-read", { muted: !W.value.length }])
        }, [
          W.value.length ? e.detailTag ? (l(!0), u(N, { key: 1 }, Y(W.value, (a) => (l(), P(he(e.detailTag), {
            key: a.ref[1],
            "catalog-id": e.catalogId,
            kind: m.value,
            target: a.ref[1]
          }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : (l(), u(N, { key: 2 }, [
            B($(C.value), 1)
          ], 64)) : (l(), u(N, { key: 0 }, [
            B("Not set")
          ], 64))
        ], 2)) : e.attribute.form === "ref" && m.value === "component" && !e.linkTag ? (l(), u("div", {
          key: 13,
          class: "pim-stack",
          inert: e.disabled || void 0
        }, [
          W.value.length ? (l(), u("div", fn, [
            (l(!0), u(N, null, Y(W.value, (a) => (l(), P(c(Ye), {
              key: a.ref[1],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: R(() => [
                me(a.ref[1]) ? (l(), P(c(q), {
                  key: 0,
                  icon: me(a.ref[1]),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : E("", !0),
                te(a.ref[1]) ? (l(), P(c(H), {
                  key: 1,
                  unstyled: "",
                  type: "button",
                  class: "pim-chip-link kx-focus-outline",
                  onClick: (o) => Ve(a.ref[1])
                }, {
                  default: R(() => [
                    B($(ue(a.ref[1])), 1)
                  ]),
                  _: 2
                }, 1032, ["onClick"])) : (l(), u("span", vn, $(ue(a.ref[1])), 1)),
                e.disabled ? E("", !0) : (l(), P(c(H), {
                  key: 3,
                  type: "button",
                  "aria-label": de.value[a.ref[1]]?.title ? "Remove " + de.value[a.ref[1]].title : "Remove component",
                  onClick: (o) => He(a.ref[1]),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: R(() => [
                    y(c(q), {
                      icon: "tabler:x",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"]))
              ]),
              _: 2
            }, 1024))), 128))
          ])) : E("", !0),
          s.value ? (l(), u("wc-component-picker", {
            key: 1,
            value: JSON.stringify({ thread_id: w.value ? "" : W.value[0]?.ref[1] ?? "" }),
            onChange: p
          }, null, 40, hn)) : (l(), u("span", gn, "Component picker is loading."))
        ], 8, mn)) : e.attribute.form === "ref" && e.linkTag ? (l(), P(he(e.linkTag), {
          key: 14,
          "catalog-id": e.catalogId,
          kind: m.value,
          value: Ze.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: Ie
        }, null, 40, ["catalog-id", "kind", "value", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "ref" ? (l(), P(c(Pe), Me({ key: 15 }, ie.value, {
          id: S.value,
          value: h.value.join(", "),
          disabled: e.disabled,
          placeholder: m.value + " id",
          onInput: v[8] || (v[8] = (a) => Xe(a.target.value)),
          class: "mono"
        }), null, 16, ["id", "value", "disabled", "placeholder"])) : e.attribute.form === "record" ? (l(), P(c(or), Me({ key: 16 }, ie.value, {
          id: S.value,
          rows: "3",
          value: xe.value,
          disabled: e.disabled,
          onInput: v[9] || (v[9] = (a) => Fe(a.target.value)),
          class: "mono"
        }), null, 16, ["id", "value", "disabled"])) : e.attribute.type.endsWith(":rich_text") || e.attribute.type.endsWith(":text") && be.value.length > 80 ? (l(), P(c(or), Me({ key: 17 }, ie.value, {
          id: S.value,
          rows: "3",
          value: be.value,
          disabled: e.disabled,
          onInput: v[10] || (v[10] = (a) => j(a.target.value))
        }), null, 16, ["id", "value", "disabled"])) : (l(), P(c(Pe), Me({ key: 18 }, ie.value, {
          id: S.value,
          class: { mono: e.attribute.type.endsWith(":identifier") },
          type: "text",
          value: be.value,
          disabled: e.disabled,
          onInput: v[11] || (v[11] = (a) => j(a.target.value))
        }), null, 16, ["id", "class", "value", "disabled"])),
        L.value ? (l(), u("span", {
          key: 19,
          id: S.value + "-problem",
          class: "kx-err inline",
          role: "alert"
        }, $(L.value), 9, xn)) : E("", !0),
        e.attribute.form === "ref" && e.detailTag && !e.linkTag && !e.readonly ? (l(!0), u(N, { key: 20 }, Y(c(dt)(e.attribute, e.modelValue), (a) => (l(), P(he(e.detailTag), {
          key: a.ref[1],
          "catalog-id": e.catalogId,
          kind: m.value,
          target: a.ref[1]
        }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : E("", !0)
      ], 64);
    };
  }
});
function yn(e, t, r) {
  if (r) return e.length - 1;
  let i = 0;
  return e.forEach((s, p) => {
    s <= t && (i = p);
  }), i;
}
function kn(e, t) {
  const r = b(""), i = b(!1);
  let s = !1, p = null;
  const d = () => Array.from(e.value?.querySelectorAll("[data-aspect]") ?? []);
  function m() {
    if (!p || s) return;
    const _ = d();
    if (!_.length) return;
    const z = p.getBoundingClientRect().top + (t.value?.offsetHeight ?? 0) + 24, I = p.scrollTop > 0 && p.scrollTop + p.clientHeight >= p.scrollHeight - 2;
    r.value = _[yn(_.map((V) => V.getBoundingClientRect().top), z, I)].dataset.aspect ?? "";
  }
  function h() {
    if (!p) return;
    const _ = i.value ? t.value?.offsetHeight ?? 0 : 0;
    i.value = p.scrollHeight - _ > p.clientHeight + 1, m();
  }
  function w(_) {
    const z = d().find((V) => V.dataset.aspect === _);
    if (!z) return;
    s = !0, r.value = _;
    const I = z.ownerDocument.defaultView?.matchMedia("(prefers-reduced-motion: reduce)").matches;
    z.scrollIntoView({ behavior: I ? "auto" : "smooth", block: "start" });
  }
  const T = () => {
    s = !1;
  };
  let C;
  const S = ["wheel", "touchmove", "keydown", "pointerdown"];
  function k() {
    C?.disconnect(), p?.removeEventListener("scroll", m);
    for (const _ of S) p?.removeEventListener(_, T);
    p = null;
  }
  return ce(e, (_) => {
    if (k(), p = _?.closest(".pim-page") ?? null, !(!_ || !p)) {
      p.addEventListener("scroll", m, { passive: !0 });
      for (const z of S) p.addEventListener(z, T, { passive: !0 });
      C = new ResizeObserver(h), C.observe(p), C.observe(_);
    }
  }, { flush: "post" }), oa(k), { current: r, scrolls: i, jump: w };
}
const wn = { class: "kx-head pim-head" }, _n = { class: "kx-head-icon" }, Cn = { class: "kx-head-text" }, Sn = { class: "pim-title-line" }, $n = ["title"], zn = { class: "mono" }, En = { class: "kx-head-sub" }, Vn = { class: "kx-head-actions" }, Tn = {
  key: 1,
  class: "muted small",
  role: "status"
}, In = { class: "pim-status-value" }, An = ["data-status"], Pn = { class: "small muted" }, On = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Nn = {
  key: 2,
  class: "kx-loading"
}, Rn = {
  key: 0,
  class: "pim-lineage small muted"
}, Ln = { key: 0 }, jn = { class: "form pim-product-form" }, Mn = ["data-aspect"], Un = { class: "pim-aspect-head" }, Fn = { class: "pim-fields" }, Bn = { class: "pim-f-label" }, Dn = ["for"], Hn = ["title", "aria-label"], qn = {
  key: 0,
  class: "pim-f-note on"
}, Wn = {
  key: 1,
  class: "pim-f-note"
}, Jn = {
  key: 0,
  class: "pim-extension-panel"
}, Kn = { class: "pim-stack" }, Yn = { class: "pim-table" }, Gn = { class: "pim-group-head" }, Qn = { class: "pim-card-body pad pim-stack history" }, Xn = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Zn = {
  key: 1,
  class: "muted small"
}, es = {
  key: 2,
  class: "muted small",
  role: "status"
}, ts = ["title"], rs = {
  key: 0,
  class: "muted small"
}, as = { class: "muted small pim-history-by" }, os = ["datetime"], is = { class: "pim-table" }, ns = { class: "pim-group-head" }, ss = { class: "pim-card-body pad pim-stack" }, ls = {
  key: 0,
  class: "muted small"
}, cs = {
  key: 1,
  class: "muted small"
}, ps = { class: "muted small" }, ds = {
  key: 2,
  class: "small muted pim-findings"
}, us = /* @__PURE__ */ Oe({
  __name: "ProductEditor",
  props: {
    catalogId: {},
    productId: {}
  },
  setup(e) {
    const t = e, r = b(null), i = b(null), s = b(er()), p = b([]), d = b(0), m = b({}), h = b(/* @__PURE__ */ new Map()), w = b(/* @__PURE__ */ new Map()), T = b(""), C = b(!1), S = b(!1), k = b(""), _ = b(""), z = b(null), I = b(null), V = nt(), A = b(/* @__PURE__ */ new Set());
    let J;
    function oe() {
      return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    }
    function ee(a) {
      if (!a || typeof a != "object") return !1;
      const o = a;
      if (o.status === 400 || o.status === 403 || o.status === 404) return !0;
      const n = typeof o.details?.code == "string" ? o.details.code : "";
      return ["idempotency_conflict", "schema_generation_conflict", "version_conflict", "invalid_request"].includes(n);
    }
    function Q(a, o) {
      o ? A.value.delete(j(a)) : A.value.add(j(a));
    }
    const L = M(() => i.value?.product), ie = M(() => {
      const a = i.value?.values["core.name"]?.value;
      return typeof a == "string" && a.trim() ? a : L.value?.sku || "Untitled product";
    }), xe = M(() => r.value && L.value ? r.value.families[L.value.family] : void 0), pe = M(() => {
      if (!r.value || !L.value || !i.value) return [];
      const a = L.value.product_id, o = i.value.values, n = /* @__PURE__ */ new Map();
      for (const [O, F] of Object.entries(r.value.attributes)) {
        if (o[O]?.owner !== a) continue;
        const ae = O.split(".")[0];
        n.has(ae) || n.set(ae, []), n.get(ae).push([O, F]);
      }
      const f = Wr(r.value);
      return [...n.entries()].sort(([O], [F]) => f(O, F)).map(([O, F]) => ({ aspect: O, attributes: F.sort(([ae], [K]) => f(ae, K)) }));
    }), Fe = M(() => r.value?.dimensions ?? []);
    function j(a) {
      return Di(a, r.value?.attributes[a]?.scope ?? [], m.value);
    }
    function be(a) {
      const o = h.value.get(j(a));
      return o ? o.clear ? void 0 : o.value : i.value?.values[a]?.value;
    }
    function Qe(a) {
      const o = i.value?.values[a];
      return !o || h.value.has(j(a)) ? "" : o.state === "inherited" ? "inherited" : o.state === "fallback" ? "falls back" : o.state === "default" ? "default" : o.state === "cleared" ? "intentionally empty" : o.source ? "from " + o.source : "";
    }
    function $e(a) {
      const o = i.value?.values[a];
      return !r.value?.access.write || !!o && o.state === "inherited";
    }
    function Ne(a, o) {
      w.value.delete(j(a)), I.value = null, h.value.size || (z.value = L.value?.version ?? null), o === void 0 || o === "" ? h.value.set(j(a), { clear: !0 }) : h.value.set(j(a), { value: o }), h.value = new Map(h.value);
    }
    function fe(a) {
      h.value.delete(j(a)), w.value.delete(j(a)), I.value = null, h.value = new Map(h.value), A.value.delete(j(a)), h.value.size || (z.value = null);
    }
    function ze() {
      h.value = /* @__PURE__ */ new Map(), w.value.clear(), A.value.clear(), z.value = null, I.value = null, ne();
    }
    function ye(a) {
      if (!r.value) return [];
      const o = Qo(xe.value, a), n = Xo(r.value, o);
      return n.length ? n : o;
    }
    function Ee(a, o) {
      const n = [], f = Qe(a);
      return f && n.push(f), o.cardinality !== "one" && !$e(a) && n.push(o.cardinality === "set" ? "several" : "in order"), o.scope.length && n.push("per " + o.scope.join(" and ")), n.join(" · ");
    }
    const W = ["active", "draft", "archived"].map((a) => ({ value: a, label: rt(a) })), ke = {
      product_has_variants: "This product has variants. Delete them first.",
      product_referenced: "Other products refer to this one. Remove those references first."
    };
    async function Be(a) {
      if (!L.value || C.value || h.value.size) return !1;
      C.value = !0, T.value = "";
      try {
        const n = (await D.apply(t.catalogId, [{ product: { id: L.value.product_id }, expect_version: L.value.version, ...a }])).outcomes[0];
        if (n?.outcome === "updated" || n?.outcome === "unchanged") return !0;
        if (n?.outcome === "conflict")
          return await ne(), T.value = "Someone else changed this product. It is reloaded; try again.", !1;
        const f = n?.findings?.[0];
        return T.value = f?.code && ke[f.code] || f?.message || "The catalog did not accept the change.", !1;
      } catch (o) {
        return T.value = o instanceof Error ? o.message : "Could not change the product.", !1;
      } finally {
        C.value = !1;
      }
    }
    async function De(a) {
      a !== L.value?.status && await Be({ status: a }) && await ne();
    }
    async function He() {
      if (!L.value) return;
      await Pt.confirm({
        header: "Delete product",
        message: `${L.value.sku} “${ie.value}” goes to the trash with its values and history, and leaves every channel it is published to. An agent can restore it until the catalog empties its trash.`,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await Be({ delete: !0 }) && Se({ name: "catalog", id: t.catalogId });
    }
    async function st() {
      if (!L.value || !r.value || A.value.size) return;
      C.value = !0, T.value = "", k.value = "", w.value.clear(), clearTimeout(J);
      const a = I.value ?? oe();
      I.value = a;
      try {
        const o = [], n = [];
        for (const [ae, K] of h.value) {
          const [Le, vt] = ae.split("|"), ht = r.value.attributes[Le], G = { attr: Le }, ct = JSON.parse(vt), Je = {};
          for (const je of ht.scope) ct[je] && (Je[je] = ct[je]);
          Object.keys(Je).length && (G.ctx = Je), K.clear ? n.push(G) : o.push({ ...G, value: K.value });
        }
        const f = { product: { id: L.value.product_id }, expect_version: z.value ?? L.value.version };
        o.length && (f.set = o), n.length && (f.clear = n);
        const O = await D.apply(t.catalogId, [f], a), F = O.outcomes[0];
        if (F?.outcome === "conflict")
          throw I.value = null, new Error("Someone else changed this product. Your edits keep their original version; discard them to reload or reconcile them before saving.");
        if (!F || F.outcome !== "updated" && F.outcome !== "unchanged") {
          I.value = null;
          const ae = (F?.findings ?? []).filter((K) => !K.attribute || !h.value.has(j(K.attribute)) ? !0 : (w.value.set(j(K.attribute), wr(K, r.value?.attributes[K.attribute], be(K.attribute))), !1));
          if (w.value.size && !ae.length) return;
          throw new Error(ae.map((K) => (K.attribute ? Z(K.attribute) + ": " : "") + wr(K)).join("; ") || "The catalog did not accept the changes.");
        }
        if (I.value = null, h.value = /* @__PURE__ */ new Map(), z.value = null, O.projection_pending) {
          k.value = F.outcome === "unchanged" ? "Nothing changed" : `Saved as version ${F.version} (syncing…)`, await ne(O.token, !0) ? (k.value = F.outcome === "unchanged" ? "Nothing changed" : `Saved as version ${F.version}`, setTimeout(() => {
            h.value.size === 0 && (k.value = "");
          }, 4e3)) : J = setTimeout(() => {
            h.value.size === 0 && ne(O.token, !0);
          }, 1500);
          return;
        }
        k.value = F.outcome === "unchanged" ? "Nothing changed" : `Saved as version ${F.version}`, setTimeout(() => {
          h.value.size === 0 && (k.value = "");
        }, 4e3), await ne(O.token);
      } catch (o) {
        ee(o) && (I.value = null), T.value = o instanceof Error ? o.message : "Could not save.";
      } finally {
        C.value = !1;
      }
    }
    async function ne(a, o = !1) {
      const n = V();
      S.value = !0;
      const f = { ...m.value };
      o || (T.value = "");
      try {
        const O = await D.schema(t.catalogId);
        if (!n()) return !1;
        for (const K of O.dimensions) f[K.name] || (f[K.name] = K.members[0]);
        const F = await D.product(t.catalogId, { id: t.productId }, Object.keys(f).length ? f : void 0, a);
        if (!n()) return !1;
        m.value = f, r.value = O, i.value = F, s.value = Br(O), g(), Ze(), _.value || (_.value = (await D.catalogSummary(t.catalogId)).title);
        const ae = await Promise.all(Mo(s.value).map(async (K) => await ft(K) ? K : null));
        return n() ? (p.value = ae.filter((K) => K !== null), !0) : !1;
      } catch (O) {
        return n() && (o || (T.value = O instanceof Error ? O.message : "Could not load the product.")), !1;
      } finally {
        n() && (S.value = !1);
      }
    }
    function se(a) {
      const o = s.value.editors[a.type];
      return o && p.value.includes(o) ? o : void 0;
    }
    function re(a) {
      const o = s.value.links[Tt(a)]?.picker;
      return o && p.value.includes(o) ? o : void 0;
    }
    function ve(a) {
      const o = s.value.links[Tt(a)]?.detail;
      return o && p.value.includes(o) ? o : void 0;
    }
    function we(a, o) {
      m.value = { ...m.value, [a]: o }, ne();
    }
    const _e = b(null), le = b(null), { current: lt, scrolls: de, jump: qe } = kn(_e, le), ue = M(() => Object.entries(i.value?.readiness ?? {})), me = b([]), te = b({}), Ve = b(""), Xe = b({});
    async function We() {
      const a = new Set(me.value.flatMap((n) => n.attribute && r.value?.attributes[n.attribute]?.vocabulary || [])), o = await Promise.all([...a].map(async (n) => [n, (await D.termsPage(t.catalogId, n)).terms]));
      Xe.value = Object.fromEntries(o);
    }
    const Re = b("");
    async function Ze() {
      Ve.value = "", Re.value = "";
      try {
        me.value = (await D.history(t.catalogId, { id: t.productId, limit: 12 })).entries;
      } catch (a) {
        Ve.value = a instanceof Error ? a.message : "Could not load history.";
        return;
      }
      try {
        await We();
      } catch {
      }
      try {
        te.value = await D.principalLabels(me.value.map((a) => a.actor));
      } catch (a) {
        Re.value = a instanceof Error ? a.message : "Could not load names.";
      }
    }
    function Te(a) {
      if (a.kind === "value" || a.attribute)
        return Zo(a.attribute ? Z(a.attribute) : "value", a.before, a.after, a.attribute ? r.value?.attributes[a.attribute] : void 0, Xe.value);
      switch (a.kind) {
        case "created":
          return "Created";
        case "released":
          return `Released v${String(a.after?.version ?? "")}`;
        case "withdrawn":
          return "Withdrawn";
        case "status":
          return `Status: ${rt(String(a.before ?? ""))} → ${rt(String(a.after ?? ""))}`;
        case "moved":
          return "Moved under another parent";
        default:
          return Z(a.kind);
      }
    }
    const Ie = b([]);
    async function g() {
      const a = [];
      let o = L.value?.parent_id;
      for (; o; )
        try {
          const n = await D.product(t.catalogId, { id: o });
          a.unshift({ product_id: n.product.product_id, sku: n.product.sku }), o = n.product.parent_id;
        } catch {
          break;
        }
      Ie.value = a;
    }
    function v(a) {
      const o = a.context ? ` for ${a.context.replace(/;/g, ", ").replace(/=/g, " ")}` : "", n = a.attribute ? Z(a.attribute) : "";
      return a.code === "missing" ? `${n} is missing${o}` : a.code === "not_authored" ? `${n} needs its own value${o}, not a fallback` : a.code === "check_unavailable" ? "A check could not run" : a.message ?? `${a.code ?? "finding"} ${n}${o}`;
    }
    const U = At(`component.${t.catalogId}`, () => {
      D.invalidateTerms(t.catalogId), d.value++, h.value.size === 0 && ne();
    });
    return Xt(() => ne().then(() => {
    })), Ge(() => {
      clearTimeout(J), U(), V();
    }), (a, o) => (l(), u(N, null, [
      x("header", wn, [
        y(c(H), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to " + (_.value || "catalog"),
          onClick: o[0] || (o[0] = (n) => c(Se)({ name: "catalog", id: e.catalogId }))
        }, {
          default: R(() => [
            y(c(q), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["aria-label"]),
        x("div", _n, [
          y(c(q), {
            icon: "tabler:package",
            "aria-hidden": "true"
          })
        ]),
        x("div", Cn, [
          x("div", Sn, [
            x("h1", {
              class: "kx-title pim-one-line",
              title: ie.value
            }, $(ie.value), 9, $n),
            L.value ? (l(), u(N, { key: 0 }, [
              x("code", zn, $(L.value.sku), 1),
              y(c(Ye), {
                class: "kx-tag-sm",
                severity: "secondary",
                value: c(Z)(L.value.family)
              }, null, 8, ["value"]),
              r.value?.access.write ? E("", !0) : (l(), P(c(Ye), {
                key: 0,
                class: "kx-tag-sm",
                severity: c(qr)(L.value.status),
                value: c(rt)(L.value.status)
              }, null, 8, ["severity", "value"]))
            ], 64)) : E("", !0)
          ]),
          x("p", En, $([_.value || "Catalog", L.value ? "Version " + L.value.version : ""].filter(Boolean).join(" · ")), 1)
        ]),
        x("div", Vn, [
          h.value.size ? (l(), P(c(Ye), {
            key: 0,
            class: "kx-tag-sm pim-unsaved",
            severity: "warn",
            value: "Unsaved changes"
          })) : k.value ? (l(), u("span", Tn, $(k.value), 1)) : E("", !0),
          (l(!0), u(N, null, Y(s.value.actions.filter((n) => n.target === "product"), (n) => (l(), u(N, {
            key: n.tag
          }, [
            L.value && p.value.includes(n.tag) ? (l(), P(he(n.tag), {
              key: 0,
              "catalog-id": e.catalogId,
              "product-ids": JSON.stringify([L.value.product_id]),
              target: "product",
              onNavigate: c(Wt)
            }, null, 40, ["catalog-id", "product-ids", "onNavigate"])) : E("", !0)
          ], 64))), 128)),
          L.value && r.value?.access.write ? (l(), u(N, { key: 2 }, [
            y(c(ot), {
              class: "pim-status",
              "aria-label": "Status",
              "model-value": L.value.status,
              options: c(W),
              "option-label": "label",
              "option-value": "value",
              "append-to": "self",
              disabled: C.value || S.value || h.value.size > 0,
              title: h.value.size ? "Save or discard your changes first" : "Status",
              "onUpdate:modelValue": De
            }, {
              value: R(({ value: n }) => [
                x("span", In, [
                  x("span", {
                    class: "pim-dot",
                    "data-status": n,
                    "aria-hidden": "true"
                  }, null, 8, An),
                  B($(c(rt)(n)), 1)
                ])
              ]),
              _: 1
            }, 8, ["model-value", "options", "disabled", "title"]),
            y(c(H), {
              type: "button",
              severity: "secondary",
              text: "",
              "aria-label": "Delete product",
              title: h.value.size ? "Save or discard your changes first" : "Delete product",
              disabled: C.value || S.value || h.value.size > 0,
              onClick: He
            }, {
              default: R(() => [
                y(c(q), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["title", "disabled"])
          ], 64)) : E("", !0),
          r.value?.access.write ? (l(), P(c(H), {
            key: 3,
            type: "button",
            disabled: !h.value.size || C.value,
            class: "pim-discard",
            onClick: ze,
            severity: "secondary",
            outlined: ""
          }, {
            default: R(() => [
              y(c(q), {
                icon: "tabler:restore",
                "aria-hidden": "true"
              }),
              o[2] || (o[2] = B(" Discard", -1))
            ]),
            _: 1
          }, 8, ["disabled"])) : E("", !0),
          r.value?.access.write ? (l(), P(c(H), {
            key: 4,
            type: "button",
            disabled: !h.value.size || C.value || S.value || A.value.size > 0,
            class: "pim-primary",
            onClick: st
          }, {
            default: R(() => [...o[3] || (o[3] = [
              B("Save", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])) : E("", !0)
        ])
      ]),
      L.value && r.value && (c(de) && pe.value.length > 1 || Fe.value.length) ? (l(), u("div", {
        key: 0,
        ref_key: "barEl",
        ref: le,
        class: ge(["pim-toolbar", { "pim-sections": c(de) }])
      }, [
        c(de) && pe.value.length > 1 ? (l(), P(c(ga), {
          key: 0,
          value: c(lt),
          "onUpdate:value": o[1] || (o[1] = (n) => c(qe)(String(n)))
        }, {
          default: R(() => [
            y(c(xa), { pt: { tabList: { "aria-label": "Product sections" } } }, {
              default: R(() => [
                (l(!0), u(N, null, Y(pe.value, (n) => (l(), P(c(ba), {
                  key: n.aspect,
                  value: n.aspect
                }, {
                  default: R(() => [
                    B($(c(Z)(n.aspect)), 1)
                  ]),
                  _: 2
                }, 1032, ["value"]))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"])) : E("", !0),
        (l(!0), u(N, null, Y(Fe.value, (n) => (l(), u("label", {
          key: n.name,
          class: "row"
        }, [
          x("span", Pn, $(c(Z)(n.name)), 1),
          y(c(ya), {
            "model-value": m.value[n.name],
            options: n.members,
            "allow-empty": !1,
            "aria-label": n.name,
            "onUpdate:modelValue": (f) => we(n.name, f)
          }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])
        ]))), 128))
      ], 2)) : E("", !0),
      T.value ? (l(), u("div", On, $(T.value), 1)) : E("", !0),
      !L.value || !r.value ? (l(), u("div", Nn, "Loading…")) : (l(), u(N, { key: 3 }, [
        Ie.value.length ? (l(), u("div", Rn, [
          o[4] || (o[4] = B(" Belongs to ", -1)),
          (l(!0), u(N, null, Y(Ie.value, (n, f) => (l(), u(N, {
            key: n.product_id
          }, [
            y(c(H), {
              link: "",
              size: "small",
              class: "pim-sku mono",
              label: n.sku,
              onClick: (O) => c(Se)({ name: "product", id: e.catalogId, product: n.product_id })
            }, null, 8, ["label", "onClick"]),
            f < Ie.value.length - 1 ? (l(), u("span", Ln, " › ")) : E("", !0)
          ], 64))), 128))
        ])) : E("", !0),
        x("div", {
          ref_key: "editorEl",
          ref: _e,
          class: "pim-editor"
        }, [
          x("section", jn, [
            pe.value.length === 0 ? (l(), P(ut, {
              key: 0,
              icon: "tabler:forms",
              title: "No fields at this level",
              hint: "The family sets these fields on another level of the product."
            })) : E("", !0),
            (l(!0), u(N, null, Y(pe.value, (n) => (l(), u("section", {
              key: n.aspect,
              class: "pim-aspect",
              "data-aspect": n.aspect
            }, [
              x("header", Un, [
                x("h3", null, $(c(Z)(n.aspect)), 1)
              ]),
              x("div", Fn, [
                (l(!0), u(N, null, Y(n.attributes, ([f, O]) => (l(), u("div", {
                  key: f,
                  class: ge(["pim-f", ["pim-w-" + O.width, { dirty: h.value.has(j(f)), locked: $e(f), refused: w.value.has(j(f)) }]])
                }, [
                  x("div", Bn, [
                    x("label", {
                      for: "f-" + O.id
                    }, [
                      B($(c(Z)(f)), 1),
                      ye(f).length && r.value.access.write ? (l(), u("span", {
                        key: 0,
                        class: "pim-req",
                        title: "Required for " + ye(f).join(", "),
                        "aria-label": "required for " + ye(f).join(", ")
                      }, "*", 8, Hn)) : E("", !0)
                    ], 8, Dn),
                    h.value.has(j(f)) ? (l(), u("span", qn, "edited")) : Ee(f, O) ? (l(), u("span", Wn, $(Ee(f, O)), 1)) : E("", !0),
                    h.value.has(j(f)) ? (l(), P(c(H), {
                      key: 2,
                      type: "button",
                      "aria-label": "Revert " + c(Z)(f),
                      title: "Revert",
                      disabled: C.value,
                      onClick: (F) => fe(f),
                      class: "revert",
                      text: "",
                      severity: "secondary",
                      size: "small"
                    }, {
                      default: R(() => [
                        y(c(q), { icon: "tabler:arrow-back-up" })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])) : E("", !0)
                  ]),
                  y(bn, {
                    "catalog-id": e.catalogId,
                    "attribute-code": f,
                    revision: d.value,
                    attribute: O,
                    "model-value": be(f),
                    "editor-tag": se(O),
                    "link-tag": re(O),
                    disabled: C.value || S.value,
                    readonly: $e(f),
                    context: m.value,
                    "detail-tag": ve(O),
                    label: c(Z)(f),
                    problem: w.value.get(j(f)),
                    onValidity: (F) => Q(f, F),
                    "onUpdate:modelValue": (F) => Ne(f, F)
                  }, null, 8, ["catalog-id", "attribute-code", "revision", "attribute", "model-value", "editor-tag", "link-tag", "disabled", "readonly", "context", "detail-tag", "label", "problem", "onValidity", "onUpdate:modelValue"])
                ], 2))), 128))
              ])
            ], 8, Mn))), 128)),
            (l(!0), u(N, null, Y(s.value.panels, (n) => (l(), u(N, {
              key: n.tag
            }, [
              p.value.includes(n.tag) ? (l(), u("section", Jn, [
                (l(), P(he(n.tag), {
                  "catalog-id": e.catalogId,
                  "product-id": L.value.product_id,
                  family: L.value.family,
                  readonly: !r.value.access.write || void 0,
                  onNavigate: c(Wt)
                }, null, 40, ["catalog-id", "product-id", "family", "readonly", "onNavigate"]))
              ])) : E("", !0)
            ], 64))), 128))
          ]),
          x("aside", Kn, [
            x("div", Yn, [
              x("div", Gn, [
                y(c(q), { icon: "tabler:history" }),
                o[5] || (o[5] = x("h3", null, "History", -1))
              ]),
              x("div", Qn, [
                Ve.value ? (l(), u("div", Xn, $(Ve.value), 1)) : me.value.length === 0 ? (l(), u("div", Zn, "No changes recorded yet.")) : E("", !0),
                Re.value ? (l(), u("div", es, "Names unavailable: " + $(Re.value), 1)) : E("", !0),
                (l(!0), u(N, null, Y(me.value, (n) => (l(), u("div", {
                  key: n.seq + ":" + n.n,
                  class: "pim-history-row"
                }, [
                  x("div", {
                    title: Te(n) + (n.ctx ? " · " + n.ctx : "")
                  }, [
                    B($(Te(n)), 1),
                    n.ctx ? (l(), u("span", rs, " · " + $(n.ctx), 1)) : E("", !0)
                  ], 8, ts),
                  x("div", as, [
                    x("span", null, [
                      B($(te.value[n.actor] ?? c(tr)(n.actor, "Person")), 1),
                      n.source ? (l(), u(N, { key: 0 }, [
                        B(" via " + $(n.source), 1)
                      ], 64)) : E("", !0)
                    ]),
                    x("time", {
                      datetime: n.at
                    }, $(c(Hr)(n.at)), 9, os)
                  ])
                ]))), 128))
              ])
            ]),
            x("div", is, [
              x("div", ns, [
                y(c(q), { icon: "tabler:circle-check" }),
                o[6] || (o[6] = x("h3", null, "Readiness", -1))
              ]),
              x("div", ss, [
                L.value.is_item ? ue.value.length === 0 ? (l(), u("div", cs, "No requirement sets.")) : E("", !0) : (l(), u("div", ls, "Readiness is evaluated on items.")),
                (l(!0), u(N, null, Y(ue.value, ([n, f]) => (l(), u("div", {
                  key: n,
                  class: "row"
                }, [
                  x("span", {
                    class: ge(["pim-dot", f.length ? "bad" : "ok"])
                  }, null, 2),
                  x("span", null, $(c(Z)(n)), 1),
                  x("span", ps, $(f.length ? f.length + " to fix" : "Ready"), 1)
                ]))), 128)),
                ue.value.some(([, n]) => n.length) ? (l(), u("ul", ds, [
                  (l(!0), u(N, null, Y(ue.value, ([n, f]) => (l(), u(N, { key: n }, [
                    (l(!0), u(N, null, Y(f, (O, F) => (l(), u("li", {
                      key: n + F
                    }, $(v(O)), 1))), 128))
                  ], 64))), 128))
                ])) : E("", !0)
              ])
            ])
          ])
        ], 512)
      ], 64))
    ], 64));
  }
}), ms = { class: "pim-page" }, fs = /* @__PURE__ */ Oe({
  __name: "PimApp",
  setup(e) {
    const t = uo(), r = mo();
    function i(d) {
      return String(d ?? "").replace(/^\/+|\/+$/g, "");
    }
    ce(() => t.value?.route, (d) => {
      const m = i(d);
      qt.view = Ur(m);
    }, { immediate: !0 });
    const s = xo((d) => {
      r("navigate", { route: d });
    });
    Ge(s);
    const p = M(() => qt.view);
    return (d, m) => (l(), u("div", ms, [
      p.value.name === "catalogs" ? (l(), P(Ro, { key: 0 })) : p.value.name === "catalog" ? (l(), P(Mi, {
        key: p.value.id,
        "catalog-id": p.value.id
      }, null, 8, ["catalog-id"])) : (l(), P(us, {
        key: p.value.id + p.value.product,
        "catalog-id": p.value.id,
        "product-id": p.value.product
      }, null, 8, ["catalog-id", "product-id"]))
    ]));
  }
}), vs = `:root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-ink-end: black;--kx-ink-darkest: 0;--kx-ink-lightest: .43;--kx-ink-danger: color-mix(in srgb, var(--p-danger-500) 40%, var(--kx-ink-end));--kx-ink-warn: color-mix(in srgb, var(--p-warn-500) 40%, var(--kx-ink-end));--kx-ink-success: color-mix(in srgb, var(--p-success-500) 40%, var(--kx-ink-end));--kx-ink-info: color-mix(in srgb, var(--p-info-500) 40%, var(--kx-ink-end));--kx-ink-help: color-mix(in srgb, var(--p-help-500) 40%, var(--kx-ink-end));--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@supports (color: oklch(from red clamp(0,l,1) c h)){:host,:root{--kx-ink-danger: oklch(from var(--p-danger-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-warn: oklch(from var(--p-warn-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-success: oklch(from var(--p-success-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-info: oklch(from var(--p-info-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-help: oklch(from var(--p-help-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h)}}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1}.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset);box-shadow:none}.p-button.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color)!important;outline:none!important;box-shadow:var(--p-focus-ring-shadow)!important}.p-button.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color)!important;outline-offset:var(--p-focus-ring-offset)!important;box-shadow:none!important}.kx-head{display:flex;align-items:center;gap:12px;padding:20px 24px 14px;flex-wrap:wrap}.kx-head-icon{width:40px;height:40px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-head-icon svg{width:22px;height:22px}.kx-head-text{flex:1 1 12rem;min-width:0}.kx-title{font-size:17px;font-weight:700;color:var(--p-text-color);margin:0}.kx-head-sub{font-size:13px;color:var(--p-text-muted-color);margin:2px 0 0}.kx-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}@media(max-width:767px){.kx-head{padding:12px 16px;gap:8px}.kx-head-icon,.kx-head-text{display:none}.kx-head-actions{flex:1 1 100%;margin-left:0}.kx-head-actions .kx-search{flex:1 1 140px;min-width:0;width:auto;max-width:none}.kx-head-actions .kx-count-muted{display:none}}.kx-shell{flex:1;min-height:0;display:grid;grid-template-columns:var(--kx-rail-width) minmax(0,1fr);background:var(--p-content-background)}.kx-rail{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--p-content-border-color);background:color-mix(in srgb,var(--p-text-color) 2.5%,var(--p-content-background))}.kx-rail-body{flex:1;min-height:0;overflow-y:auto;padding:4px 8px 12px}.kx-main{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}.kx-main-scroll{flex:1;min-height:0;overflow-y:auto;padding:18px 28px 80px 24px;display:flex;flex-direction:column;gap:16px}@media(max-width:760px){.kx-shell{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto minmax(0,1fr)}.kx-rail{max-height:40vh;border-right:none;border-bottom:1px solid var(--p-content-border-color)}.kx-main-scroll{padding:20px 22px 64px}}.kx-railhead{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 12px 10px;border-bottom:1px solid var(--p-content-border-color)}.kx-railhead-title{font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railhead-title b{color:var(--p-text-muted-color);margin-left:4px;font-variant-numeric:tabular-nums}.kx-railhead-acts{display:flex;align-items:center;gap:2px}.kx-railsec+.kx-railsec{border-top:1px solid var(--p-content-border-color)}.kx-railsec-h{display:flex;align-items:center;gap:6px;width:100%;padding:9px 12px 7px;background:none;border:none;cursor:pointer;font:inherit;font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railsec-h:hover{color:var(--p-text-muted-color)}.kx-railsec-chev{width:13px;height:13px;flex:none;transition:transform .15s ease}.kx-railsec:not(.closed) .kx-railsec-chev{transform:rotate(90deg)}.kx-railsec-ic{width:14px;height:14px;flex:none}.kx-railsec-t{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-railsec-h .count{margin-left:auto;color:var(--p-text-muted-color);font-variant-numeric:tabular-nums}.kx-railsec-b{padding:2px 0 8px}.kx-system-tabs.p-tabs{margin-bottom:0;flex:none;min-width:0;border-bottom:1px solid var(--p-content-border-color)}.kx-system-tabs .p-tablist-tab-list{padding-inline:var(--kickside-system-surface-gutter, 24px)}.kx-system-tab-count{padding-inline:6px;border-radius:999px;font-size:inherit;line-height:inherit;color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 8%,transparent);font-variant-numeric:tabular-nums}.kx-system-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;min-height:58px;padding:12px var(--kickside-system-surface-gutter, 24px);color:var(--p-text-muted-color);font-size:12.5px}.kx-system-pane{flex:1;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);overflow:auto}.kx-system-tools{grid-row:1;min-width:0}.kx-system-body{grid-row:2;min-width:0;min-height:0;overflow:auto}.kx-system-pane:has(>.kx-system-body>.kx-empty){grid-template-rows:minmax(120px,auto) minmax(0,1fr)}.kx-rail-nav{display:grid;grid-template-columns:minmax(0,1fr);gap:2px}.kx-rail-item{display:flex;align-items:center;gap:9px;width:100%;min-width:0;height:36px;padding:0 10px;border:1px solid transparent;border-radius:var(--kx-radius-8);cursor:pointer;color:var(--p-text-muted-color);background:transparent;font:inherit;font-size:13px;font-weight:550;text-align:left}.kx-rail-item svg{flex:none;width:17px;height:17px}.kx-rail-item>span{flex:1}.kx-rail-item:hover{color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 5%,transparent)}.kx-rail-item:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-rail-item.on{color:var(--p-text-color);border-color:var(--p-content-border-color);background:var(--p-content-background);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 8%,transparent);font-weight:650}.kx-rail-item.on svg{color:var(--p-primary-color)}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--kx-ink-danger)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 18%,transparent)}.kx-btn-danger{background:var(--p-danger-600);color:var(--p-danger-contrast-color);border-color:var(--p-danger-600)}.kx-btn-danger:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-600) 88%,var(--p-surface-950));border-color:color-mix(in srgb,var(--p-danger-600) 88%,var(--p-surface-950))}.p-button:not(.p-button-icon-only):not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height)}.p-button.p-button-icon-only:not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height);width:var(--kx-control-height);padding:0}.p-button.p-button-sm:not(.p-button-icon-only){height:var(--kx-control-height-sm)}.p-button.p-button-icon-only.p-button-sm{height:var(--kx-control-height-sm);width:var(--kx-control-height-sm);padding:0}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input::-webkit-search-cancel-button{display:none}.kx-search-bar{width:220px;max-width:40vw}@media(max-width:640px){.kx-search-bar{flex:1 1 156px;width:auto;min-width:min(156px,100%);max-width:none}}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:color-mix(in srgb,var(--p-primary-color) 75%,var(--p-text-color))}.kx-btn-quiet{background:transparent;color:var(--kx-ink-danger);border-color:transparent}.kx-btn-quiet:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);border-color:color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-tabs{display:flex;align-items:stretch;gap:2px;flex-wrap:wrap;width:100%;border-bottom:1px solid var(--p-content-border-color)}.kx-tab{position:relative;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 13px;margin-bottom:-1px;border:none;border-bottom:2px solid transparent;cursor:pointer;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:13px;font-weight:600;transition:color .14s,border-color .14s}.kx-tab:hover{color:var(--p-text-color)}.kx-tab.on{color:var(--p-primary-color);border-bottom-color:var(--p-primary-color)}.kx-tab:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow);border-radius:var(--kx-radius-8)}.kx-tab svg{width:15px;height:15px}.kx-formfield{min-width:0;display:flex;flex-direction:column;gap:5px}.kx-formfield-label{color:var(--p-text-muted-color);font-size:11.5px;font-weight:680}.kx-formfield-help{color:var(--p-text-muted-color);font-size:11.5px;line-height:1.35}.kx-textinput{width:100%;min-width:0;height:var(--kx-control-height);padding:0 10px;border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background);color:var(--p-text-color);font:inherit;font-size:13px}.kx-textinput:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-textinput:read-only{color:var(--p-text-muted-color);background:var(--kx-overlay-subtle)}.kx-textinput:disabled{opacity:.6}.kx-textinput.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}textarea.kx-textinput{height:auto;min-height:120px;padding:9px 10px;line-height:1.45;resize:vertical}.kx-ctx-overlay{position:fixed;inset:0;z-index:1200}.kx-ctx{position:absolute;min-width:168px;padding:4px;display:flex;flex-direction:column;background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-10);box-shadow:0 10px 30px color-mix(in srgb,var(--p-text-color) 20%,transparent)}.kx-ctx-item{height:var(--kx-control-height-sm);padding:0 10px;border:0;border-radius:var(--kx-radius-6);text-align:start;background:transparent;color:var(--p-text-color);font:inherit;font-size:13px;cursor:pointer}.kx-ctx-item:hover:not(:disabled),.kx-ctx-item:focus-visible{background:var(--kx-surface-2);outline:none}.kx-ctx-item:disabled{color:var(--p-text-muted-color);cursor:default}.kx-ctx-item.danger{color:var(--kx-ink-danger)}.kx-seg{display:inline-flex;padding:2px;gap:2px;border-radius:var(--kx-radius-8);background:var(--kx-surface-2);border:1px solid var(--p-content-border-color)}.kx-seg-opt{display:inline-flex;align-items:center;gap:6px;height:calc(var(--kx-control-height) - 8px);padding:0 12px;border:0;border-radius:var(--kx-radius-6);background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;cursor:pointer}.kx-seg-opt:hover{color:var(--p-text-color)}.kx-seg-opt.on{background:var(--p-content-background);color:var(--p-text-color);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 14%,transparent)}.kx-seg-opt:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-seg-opt svg{width:15px;height:15px}.kx-seg-count{min-width:17px;height:17px;padding:0 4px;border-radius:var(--kx-radius-6);display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700;color:color-mix(in srgb,var(--p-primary-color) 75%,var(--p-text-color));background:color-mix(in srgb,var(--p-primary-color) 16%,transparent)}.kx-nativeselect{appearance:none;height:var(--kx-control-height);padding:0 30px 0 10px;font:inherit;font-size:13px;color:var(--p-text-color);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background) url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%239aa0a6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6 -6'/></svg>") no-repeat right 8px center / 16px}.kx-nativeselect:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-nativeselect:disabled{opacity:.6}.kx-switch{display:inline-flex;align-items:center;gap:9px;cursor:pointer;user-select:none}.kx-switch.disabled{opacity:.5;cursor:default}.kx-switch-track{position:relative;width:34px;height:20px;padding:0;border:0;border-radius:999px;cursor:inherit;background:color-mix(in srgb,var(--p-text-color) 22%,transparent);transition:background .14s}.kx-switch-track[aria-checked=true]{background:var(--p-primary-color)}.kx-switch-track:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-switch-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--p-content-background);transition:transform .14s}.kx-switch-track[aria-checked=true] .kx-switch-thumb{transform:translate(14px)}.kx-switch-label{font-size:13px;color:var(--p-text-color)}.kx-card{position:relative;display:flex;flex-direction:column;gap:9px;padding:13px;cursor:pointer;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background);transition:border-color .15s,box-shadow .15s,transform .15s}.kx-card:hover{border-color:color-mix(in srgb,var(--p-primary-color) 40%,var(--p-content-border-color));box-shadow:0 6px 20px color-mix(in srgb,var(--p-text-color) 8%,transparent);transform:translateY(-1px)}.kx-card-head{display:flex;align-items:center;gap:10px;min-width:0}.kx-card-id{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}.kx-card-name{font-size:14px;font-weight:700;letter-spacing:-.01em;color:var(--p-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-card-meta{display:flex;gap:6px}.kx-card-desc{font-size:12px;color:var(--p-text-muted-color);line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:17px}.kx-card-actions{position:absolute;top:9px;right:9px;display:flex;gap:3px;opacity:0;transition:opacity .12s;background:var(--p-content-background);border-radius:8px}.kx-card:hover .kx-card-actions,.kx-card:focus-within .kx-card-actions{opacity:1}.kx-card .p-button:not(:disabled):hover{transform:none}.kx-card:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-panel{display:flex;flex-direction:column;min-width:0;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background)}.kx-panel-head{display:flex;align-items:center;gap:14px;min-height:54px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.kx-panel-id{min-width:0;flex:1}.kx-panel-title{margin:0;color:var(--p-text-color);font-size:13.5px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-hint{margin:2px 0 0;color:var(--p-text-muted-color);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-acts{display:flex;align-items:center;gap:6px;flex:none}.kx-panel-body{padding:12px 16px 14px;min-width:0}.kx-modal-head-icon{width:38px;height:38px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-modal-head-icon svg{width:20px;height:20px}.kx-modal-head-text{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.kx-modal-head-title{font-size:15.5px;font-weight:700;color:var(--p-text-color);line-height:1.2}.kx-modal-head-sub{font-size:12.5px;font-weight:400;color:var(--p-text-muted-color);line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-notice{display:flex;align-items:flex-start;gap:9px;padding:11px 14px;border-radius:var(--kx-radius-14);font-size:13px;line-height:1.5;background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-notice svg{width:16px;height:16px;flex:none;margin-top:1px}.kx-notice.info svg{color:var(--p-primary-color)}.kx-notice.warn{background:color-mix(in srgb,var(--p-warn-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-warn-500) 30%,transparent)}.kx-notice.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-notice.help{background:color-mix(in srgb,var(--p-help-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-help-500) 30%,transparent)}.kx-notice.success{background:color-mix(in srgb,var(--p-success-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-success-500) 30%,transparent)}.kx-notice.success svg{color:var(--p-success-500)}.kx-notice-text{flex:1;min-width:0}.kx-notice.warn svg{color:var(--p-warn-500)}.kx-notice.error svg{color:var(--p-danger-500)}.kx-notice.help svg{color:var(--p-help-500)}.kx-notice-action{margin-left:8px;padding:2px 10px;border-radius:var(--kx-radius-8);font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:inherit;border:1px solid currentColor}.kx-notice-action:hover:not(:disabled){background:color-mix(in srgb,currentColor 10%,transparent)}.kx-notice-action:disabled{opacity:.6;cursor:default}:is(.kx-drawer-mask,.kx-modal-mask):focus{outline:none;box-shadow:none}.kx-drawer-mask{position:fixed;inset:0;z-index:1000;display:flex;justify-content:flex-end;overflow:clip;background:color-mix(in srgb,var(--p-text-color) 32%,transparent);backdrop-filter:blur(2px)}.kx-drawer{width:min(560px,100%);min-width:0;box-sizing:border-box;height:100%;display:flex;flex-direction:column;background:var(--p-content-background);border-left:1px solid var(--p-content-border-color);box-shadow:-16px 0 50px -12px color-mix(in srgb,var(--p-text-color) 40%,transparent)}.kx-drawer-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid var(--p-content-border-color);flex:none}.kx-drawer-title{display:inline-flex;align-items:center;gap:9px;font-size:15px;font-weight:700;color:var(--p-text-color)}.kx-drawer-title svg{width:18px;height:18px;color:var(--p-primary-color)}.kx-drawer-b{flex:1;min-height:0;overflow-y:auto;padding:20px 20px 36px}.kx-drawer-enter-active,.kx-drawer-leave-active{transition:opacity .22s ease}.kx-drawer-enter-active .kx-drawer,.kx-drawer-leave-active .kx-drawer{transition:transform .26s cubic-bezier(.4,0,.2,1)}.kx-drawer-enter-from,.kx-drawer-leave-to{opacity:0}.kx-drawer-enter-from .kx-drawer,.kx-drawer-leave-to .kx-drawer{transform:translate(100%)}.kx-modal-mask{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;padding:20px;background:color-mix(in srgb,var(--p-text-color) 45%,transparent)}.kx-modal{width:min(460px,100%);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-14);overflow:hidden;box-shadow:0 20px 60px color-mix(in srgb,var(--p-text-color) 28%,transparent)}.kx-modal-h{display:flex;align-items:center;gap:11px;padding:14px 16px 4px}.kx-modal-h-ico{width:34px;height:34px;flex:none;display:grid;place-items:center;border-radius:var(--kx-radius-14);background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-modal.danger .kx-modal-h-ico{background:color-mix(in srgb,var(--p-danger-500) 14%,transparent);color:var(--p-danger-500)}.kx-modal-h-ico svg{width:17px;height:17px}.kx-modal-h-text{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}.kx-modal-h-title{font-size:14px;font-weight:700;color:var(--p-text-color)}.kx-modal-h-sub{font-size:12px;color:var(--p-text-muted-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-modal-body{padding:8px 16px 14px;font-size:13px;line-height:1.55;color:var(--p-text-muted-color)}.kx-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-modal-enter-active,.kx-modal-leave-active{transition:opacity .18s ease}.kx-modal-enter-from,.kx-modal-leave-to{opacity:0}.kx-drawer.wide{width:min(720px,100%)}.kx-drawer-f{flex:none;display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-empty{text-align:center;padding:44px 24px;display:flex;flex-direction:column;align-items:center;gap:8px}.kx-empty-ico{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);color:var(--p-primary-color);margin-bottom:4px}.kx-empty-ico svg{width:28px;height:28px}.kx-empty-title{font-size:15px;font-weight:700;color:var(--p-text-color);margin:0}.kx-empty-sub{font-size:13px;color:var(--p-text-muted-color);max-width:380px;margin:0}.kx-empty>.p-button{margin-top:6px}.kx-empty-actions{display:flex;gap:8px;margin-top:6px}.kx-loading{display:flex;align-items:center;gap:8px;color:var(--p-text-muted-color);font-size:13px;padding:24px}.kx-err{margin:0 20px 8px;padding:9px 12px;border-radius:10px;font-size:13px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color)}.kx-err.inline{margin:12px 0 0}.kx-empty.kx-empty-spacious{padding:60px 24px;gap:9px}.kx-empty-spacious .kx-empty-ico{width:58px;height:58px;margin-bottom:5px}.kx-empty-spacious .kx-empty-ico svg{width:27px;height:27px}.kx-empty-spacious .kx-empty-title{font-size:14.5px}.kx-empty-spacious .kx-empty-sub{font-size:12.5px;max-width:360px;line-height:1.55}.kx-empty-ico.primary{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);border:1px solid color-mix(in srgb,var(--p-primary-color) 28%,transparent)}.kx-empty-ico.muted{background:var(--kx-surface-2);color:color-mix(in srgb,var(--p-text-color) 45%,transparent);border:1px solid var(--p-content-border-color)}.kx-empty>.kx-empty-cta{margin-top:8px;padding-inline:16px}.kx-loading.kx-loading-centered{flex:1;display:grid;place-items:center;padding:64px 20px}.kx-loading-inner{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:13px}.kx-loading-inner svg{width:24px;height:24px}.kx-empty-ico.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-note{padding:10px 12px;color:var(--p-text-muted-color);font-size:12.5px;line-height:1.4}.kx-note.error{color:var(--kx-ink-danger)}.kx-count-muted{font-size:12.5px;color:var(--p-text-muted-color);display:inline-flex;align-items:center;gap:5px;white-space:nowrap}.kx-tag-sm,.kx-tag-sm.kx-tag-sm{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:var(--kx-radius-tag, 6px);font-size:10.5px;font-weight:600;line-height:1.5;white-space:nowrap}.kx-tag-sm svg,.kx-tag-sm.kx-tag-sm svg{width:12px;height:12px}.kx-tag-caps,.kx-tag-caps.kx-tag-caps{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:var(--kx-radius-tag, 6px);font-size:9px;font-weight:700;line-height:1.5;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.kx-tag-caps svg,.kx-tag-caps.kx-tag-caps svg{width:11px;height:11px}.kx-pill{max-width:190px}.kx-pill-dot{width:6px;height:6px;border-radius:50%;background:currentColor}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;height:100%;min-height:0;container:pim-host / inline-size;color:var(--p-text-color);font-family:var(--kx-font-body);font-size:13px;line-height:1.45;--pim-gutter: var(--kickside-system-surface-gutter, 24px)}*,*:before,*:after{box-sizing:border-box}:host>div{height:100%;min-height:0}.muted{color:var(--p-text-muted-color)}.small{font-size:12px}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px}code.mono{padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--p-text-color) 7%,transparent)}.pim-one-line{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.row{display:flex;align-items:center;gap:10px;min-width:0}.pim-stack{display:grid;gap:14px;min-width:0}.pim-stack.tight{gap:6px}.pim-interactive{appearance:none;border:0;border-radius:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer;padding:0}.pim-sku.p-button{max-width:100%;padding:0;--p-button-sm-padding-x: 0;--p-button-sm-padding-y: 0}.pim-sku.mono .p-button-label{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px}.pim-sku .p-button-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-page{height:100%;overflow-y:auto;padding-bottom:32px}.kx-head-text{flex:1;min-width:0}.kx-head-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-head-actions .search{width:200px}.pim-title-line{display:flex;align-items:center;gap:8px;min-width:0}.pim-title-line>.kx-title{flex:0 1 auto}.pim-title-line>code,.pim-title-line>.p-tag{flex:none}.pim-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-toolbar .p-select{min-width:150px}.pim-toolbar.pim-sections{position:sticky;top:0;z-index:2;background:var(--p-content-background)}.pim-aspect{scroll-margin-top:56px}.pim-toolbar-end{display:flex;gap:4px;margin-left:auto}.pim-page>.pim-table,.pim-page>.pim-editor,.pim-page>.kx-err,.pim-page>.kx-loading{margin:0 var(--pim-gutter) 20px}.pim-more{display:flex;justify-content:center;padding:0 var(--pim-gutter) 20px}.pim-entity-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;padding:4px var(--pim-gutter) 24px}.pim-entity-card{position:relative;padding:0;min-width:0}.pim-card-open{display:grid;gap:8px;width:100%;min-width:0;padding:16px}.pim-entity-card>.pim-card-settings{position:absolute;right:10px;top:12px}.pim-card-heading{display:flex;align-items:center;gap:12px;padding-right:32px;min-width:0}.pim-card-icon{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:10px;color:var(--p-primary-color);background:var(--kx-wash-primary)}.pim-card-desc,.pim-card-meta{font-size:12px;color:var(--p-text-muted-color)}.pim-grid-empty{grid-column:1 / -1}.pim-table{border:1px solid var(--p-content-border-color);border-radius:14px;overflow:auto;min-width:0}.pim-grid{width:100%;border-collapse:collapse}.pim-grid th{text-align:left;font-size:12px;font-weight:600;color:var(--p-text-muted-color);white-space:nowrap}.pim-grid th,.pim-grid td{height:44px;max-width:280px;padding:0 12px;border-bottom:1px solid var(--p-content-border-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}.pim-grid td{line-height:20px}.pim-grid td>*{vertical-align:middle}.pim-grid td>.p-tag{box-sizing:border-box;height:20px;vertical-align:top}.pim-grid tbody tr:hover{background:var(--kx-overlay-hover)}.pim-grid tr:last-child td{border-bottom:0}.pim-grid .num{text-align:right;font-variant-numeric:tabular-nums}.pim-grid .pim-select-col{width:44px}.pim-table-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 12px 6px 16px;border-top:1px solid var(--p-content-border-color);color:var(--p-text-muted-color);font-size:12px}.pim-foot-count{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-foot-pages{flex:none}.pim-foot-pages .p-button{gap:4px;white-space:nowrap}.pim-selection{display:flex;align-items:center;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-column-group h3{margin:12px 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-column-option{display:flex;align-items:center;gap:8px;padding:6px 0}.pim-scope-filters-row{padding:0 var(--pim-gutter) 12px}.pim-scope-filters{padding:16px;margin-bottom:12px}.pim-scope-filters h2{margin:0 0 12px}.pim-filter-clear{justify-self:start}.pim-dialog{width:min(480px,calc(100vw - 32px))}.pim-dialog-actions{display:flex;justify-content:flex-end;gap:8px}.pim-dialog-open>.p-dialog-content{overflow:visible}.kx-err.inline{margin:0}.pim-editor{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}.pim-product-form{border:1px solid var(--p-content-border-color);border-radius:14px;min-width:0}.pim-aspect{padding:14px 20px 18px;border-top:1px solid var(--p-content-border-color)}.pim-aspect:first-child{border-top:0}.pim-aspect-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}.pim-aspect-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-fields{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px 16px}.pim-f{grid-column:span 6;display:grid;gap:4px;align-content:start;min-width:0;position:relative}.pim-f.pim-w-full{grid-column:1 / -1}.pim-f.pim-w-half{grid-column:span 6}.pim-f.pim-w-third{grid-column:span 4}.pim-f.pim-w-quarter{grid-column:span 3}.pim-f-label{display:flex;align-items:center;gap:8px;min-width:0;min-height:22px;font-size:11.5px;line-height:17px}.pim-f-label label{font-weight:680;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pim-f-label .pim-req{margin-left:2px;color:var(--kx-ink-warn);font-weight:600;cursor:help}.pim-f-note{margin-left:auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:color-mix(in srgb,var(--p-text-muted-color) 80%,transparent)}.pim-f-note.on{color:var(--p-primary-color)}.pim-f .revert.p-button{height:22px;padding-block:0}.pim-f .kx-err.inline{padding:0;border:0;background:none;font-size:12px;line-height:17px;color:var(--kx-ink-danger)}.pim-page .pim-f.refused :is(.p-inputtext,.p-textarea):is(input,textarea){border-color:var(--p-danger-500)}.pim-f.dirty:before{content:"";position:absolute;left:-10px;top:22px;bottom:0;width:2px;border-radius:2px;background:var(--p-primary-color)}.pim-f .p-inputtext,.pim-f .p-textarea,.pim-f .p-select,.pim-f .p-inputnumber,.pim-f .p-autocomplete{width:100%;min-width:0}.pim-quantity{display:grid;grid-template-columns:minmax(0,1fr) 96px;gap:8px}.pim-money{position:relative}.pim-money .p-inputtext{padding-inline-end:52px}.pim-currency{position:absolute;inset-block:0;inset-inline-end:12px;display:grid;place-items:center;font-size:12px;color:var(--p-text-muted-color);pointer-events:none}.pim-read{display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px;min-height:34px;margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.pim-media{display:flex;align-items:center;gap:8px;min-height:34px;margin:0}.pim-media svg{flex:none;width:16px;height:16px}.pim-assets{display:grid;gap:8px}.pim-asset-list{display:flex;flex-wrap:wrap;gap:8px}.pim-asset-item{display:inline-flex;align-items:center;gap:6px;max-width:100%;padding:4px 6px 4px 8px;border:1px solid var(--p-content-border-color);border-radius:8px;background:var(--p-content-background)}.pim-asset-link{display:inline-flex;align-items:center;gap:8px;min-width:0;color:inherit;text-decoration:none}.pim-asset-link:hover .pim-asset-name{text-decoration:underline}.pim-asset-thumb{flex:none;width:40px;height:40px;border-radius:6px;object-fit:cover;border:1px solid var(--p-content-border-color)}.pim-asset-icon{flex:none;width:18px;height:18px;color:var(--p-text-muted-color)}.pim-asset-meta{display:grid;min-width:0}.pim-asset-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.5px}.pim-asset-upload{display:flex;align-items:center;gap:8px}.pim-chip-link{appearance:none;border:0;padding:0;margin:0;background:transparent;color:inherit;font:inherit;cursor:pointer;text-decoration:underline;text-underline-offset:2px}.pim-chip-link:hover{color:var(--p-primary-color)}.pim-picker{display:grid;gap:8px}.pim-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.pim-extension-panel{border-top:1px solid var(--p-content-border-color)}.pim-lineage{display:flex;align-items:center;gap:6px;padding:0 var(--pim-gutter) 12px}.pim-card-body{padding:10px 16px}.pim-card-body.pad{padding:14px 16px}.pim-group-head{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.pim-group-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-group-head svg{width:16px;height:16px;color:var(--p-text-muted-color)}.pim-findings{margin:0;padding-left:16px}.pim-history-row{display:grid;gap:2px;padding:6px 0;border-bottom:1px solid var(--p-content-border-color);min-width:0}.pim-history-row>div{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-history-row>.pim-history-by{display:flex;gap:.3em}.pim-history-by>span{min-width:0;overflow:hidden;text-overflow:ellipsis}.pim-history-by>time{flex:none}.pim-history-by>time:before{content:"· "}.pim-history-row:last-child{border-bottom:0}.pim-dot{flex:none;width:10px;height:10px;border-radius:999px;background:color-mix(in srgb,var(--p-text-color) 16%,transparent)}.pim-dot[data-status=active]{background:var(--p-success-500)}.pim-dot[data-status=draft]{background:var(--p-warn-500)}.pim-status{min-width:128px}.pim-status-value{display:inline-flex;align-items:center;gap:8px}.pim-sort{display:inline-flex;align-items:center;vertical-align:top;gap:4px;padding:0;border:0;border-radius:4px;background:transparent;color:inherit;font:inherit;cursor:pointer}.pim-sort svg{width:14px;height:14px;opacity:0}.pim-sort:is(:hover,:focus-visible) svg{opacity:.55}@media(hover:none){.pim-sort svg{opacity:.55}}.pim-sort:hover,[aria-sort]>.pim-sort{color:var(--p-text-color)}[aria-sort]>.pim-sort svg{opacity:1}.pim-grid .num>.pim-sort{flex-direction:row-reverse}.pim-dot.ok{background:var(--p-success-500)}.pim-dot.bad{background:var(--p-danger-500)}@media(max-width:767px){:host{--pim-gutter: var(--kickside-system-surface-gutter, 16px)}.pim-head .kx-head-icon{display:none}.pim-head .kx-head-text{display:block;flex:1 1 0}.pim-head .kx-head-actions{display:contents}.pim-head:after{content:"";flex-basis:100%}.pim-head:after,.pim-head .pim-primary{order:1}.pim-head .kx-head-actions>:not(.pim-primary){order:2}.pim-head .pim-discard:disabled,.pim-head .pim-unsaved{display:none}.pim-head .kx-head-actions>.search{flex:1 1 0}.pim-toolbar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-inline:0}.pim-toolbar>*{flex:none}.pim-toolbar .p-select{min-width:124px}}@container pim-host (max-width: 1100px){.pim-editor{grid-template-columns:minmax(0,1fr)}.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:span 6}}@container pim-host (max-width: 720px){.pim-f,.pim-f.pim-w-half,.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:1 / -1}.kx-head-actions .search{flex:1 1 140px;width:auto;min-width:0}.pim-toolbar-end{margin-left:0}.pim-entity-grid{grid-template-columns:minmax(0,1fr)}.pim-foot-label{display:none}.pim-title-line{flex-wrap:wrap;row-gap:4px}.pim-title-line>.kx-title{flex:1 0 100%}.pim-aspect{padding-inline:14px}}.p-togglebutton:not(:disabled){color:var(--p-text-color)}`, hs = { props: { type: "object", properties: { route: { type: "string", default: "", description: "Address inside the pages: empty for the catalogs, a catalog id, or <catalog>/p/<product> for a product." } } } }, gs = {
  wippy: hs
};
class Kr extends vo {
  static get wippyConfig() {
    return {
      propsSchema: gs.wippy.props,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: vs
    };
  }
  static get vueConfig() {
    return { rootComponent: fs, plugins: [ja] };
  }
}
async function Ds() {
  return Kr;
}
pa(import.meta.url, Kr);
export {
  Ds as webComponent
};
