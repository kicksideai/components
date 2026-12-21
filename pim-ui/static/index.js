import Er from "primevue/config";
import zr from "primevue/contextmenu";
import Tr from "primevue/menu";
import Or from "primevue/portal";
import { renderSlot as lt, createCommentVNode as T, h as Ir, Teleport as Ar, ref as k, inject as Ot, onMounted as Ye, onUnmounted as Ne, watch as he, createApp as Pr, reactive as Nr, defineComponent as $e, openBlock as l, createElementBlock as p, createElementVNode as h, normalizeClass as Se, createVNode as y, unref as c, toDisplayString as $, createTextVNode as U, createBlock as N, createSlots as ir, withCtx as L, computed as R, Fragment as P, renderList as H, withDirectives as Lr, vShow as Rr, resolveDynamicComponent as ge, withModifiers as nr, resolveComponent as jr, mergeProps as Oe } from "vue";
import { addCollection as Ur, Icon as F } from "@iconify/vue";
import { config as Ut, addIcons as Mr, on as Xe, applyThemeMode as tt, host as It, hostCss as Fr, loadCss as Dr, api as mt, loadByTagName as Br, define as qr } from "@wippy-fe/proxy";
import { getActivePinia as Hr, createPinia as Wr, setActivePinia as Jr } from "pinia";
import Ce from "primevue/inputtext";
import D from "primevue/button";
import Kr from "primevue/drawer";
import Yr from "primevue/dialog";
import Be from "primevue/tag";
import Mt from "primevue/checkbox";
import qe from "primevue/select";
import Gr from "primevue/message";
import Qr from "primevue/tabs";
import Zr from "primevue/tablist";
import Xr from "primevue/tab";
import ea from "primevue/selectbutton";
import ta from "primevue/autocomplete";
import Ft from "primevue/textarea";
import ra from "primevue/toggleswitch";
import aa from "primevue/multiselect";
const oa = "data-wippy-overlay-layer";
function sr() {
  return typeof window < "u" && typeof window.document < "u";
}
function lr() {
  return sr() && typeof HTMLElement < "u" && "popover" in HTMLElement.prototype;
}
function ia() {
  return lr() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("anchor-name: --a") && CSS.supports("position-area", "bottom span-right") && CSS.supports("position-try-fallbacks", "flip-block") && CSS.supports("min-width", "min(anchor-size(width), 100vw)") && CSS.supports("max-width", "stretch");
}
const na = /\bp-(?:select|multiselect|treeselect|cascadeselect)-overlay\b/;
let sa = 0;
const ct = /* @__PURE__ */ new WeakMap();
function Dt(e, t) {
  const r = e.style;
  r.setProperty("position", "fixed", "important"), r.setProperty("inset", "auto", "important"), r.setProperty("margin", "0", "important"), r.setProperty("position-anchor", t), r.setProperty("position-area", "bottom span-right"), r.setProperty("position-try-fallbacks", "flip-block, flip-inline, flip-block flip-inline"), r.setProperty("min-width", "min(anchor-size(width), 100vw)", "important"), r.setProperty("max-width", "stretch", "important");
}
function la(e, t) {
  if (!na.test(e.className))
    return;
  const r = e.style.cssText;
  Dt(e, t), e.getAttribute("popover") !== "manual" && e.setAttribute("popover", "manual");
  try {
    e.matches(":popover-open") || e.showPopover();
  } catch {
  }
  if (!e.matches(":popover-open")) {
    e.removeAttribute("popover"), e.style.cssText = r;
    return;
  }
  if (!ct.has(e)) {
    const i = new MutationObserver(() => {
      const s = e.style;
      (s.top !== "auto" || s.left !== "auto" || s.margin !== "0px" || s.getPropertyPriority("top") !== "important" || s.getPropertyPriority("left") !== "important" || s.getPropertyPriority("margin") !== "important" || s.getPropertyPriority("min-width") !== "important" || s.maxWidth !== "stretch" || s.getPropertyPriority("max-width") !== "important") && Dt(e, t);
    });
    i.observe(e, { attributes: !0, attributeFilter: ["style"] }), ct.set(e, i);
  }
}
function At(e) {
  const t = ct.get(e);
  t && (t.disconnect(), ct.delete(e));
}
function ca(e) {
  const t = e && typeof e.getRootNode == "function" ? e.getRootNode() : null;
  return t instanceof ShadowRoot ? t : null;
}
function Ct(e) {
  e.style.top = "0px", e.style.left = "0px";
  const t = e.getBoundingClientRect();
  e.style.top = `${-window.scrollY - t.top}px`, e.style.left = `${-window.scrollX - t.left}px`;
}
const pt = /* @__PURE__ */ new Set(), Pt = /* @__PURE__ */ new WeakMap();
let Bt = !1, _t = !1;
const qt = ["w-theme-dark", "w-theme-light"], rt = "data-wippy-theme-root", St = /* @__PURE__ */ new WeakMap();
function pa(e) {
  const t = [];
  let r = e ? e.parentNode : null;
  for (; r && r.nodeType === 1; )
    t.push(r), r = r.parentNode;
  return t;
}
function da(e, t, r) {
  const i = [...pa(t), r.host], s = () => {
    let u;
    for (const v of i) {
      if (qt.some((g) => v.classList.contains(g))) {
        u = v;
        break;
      }
      if (v.hasAttribute(rt))
        break;
    }
    for (const v of qt)
      e.classList.toggle(v, !!(u && u.classList.contains(v)));
    u ? e.setAttribute(rt, "") : e.removeAttribute(rt);
  };
  s();
  const d = new MutationObserver(s);
  for (const u of i)
    d.observe(u, { attributes: !0, attributeFilter: ["class", rt] });
  St.set(e, d);
}
function cr(e) {
  St.get(e)?.disconnect(), St.delete(e);
}
function ua() {
  _t = !1;
  for (const e of pt) {
    if (!e.isConnected) {
      for (const t of Array.from(e.children))
        t instanceof HTMLElement && At(t);
      pt.delete(e), Pt.get(e)?.disconnect(), cr(e);
      continue;
    }
    e.childElementCount > 0 && Ct(e);
  }
}
function Ht() {
  _t || (_t = !0, requestAnimationFrame(ua));
}
function ma(e) {
  const t = document.createElement("div");
  t.setAttribute(oa, "");
  const r = lr();
  if (t.style.cssText = r ? "position:fixed;width:0 !important;height:0 !important;margin:0 !important;border:0 !important;padding:0 !important;background:transparent !important;color:inherit !important;overflow:visible !important;" : "position:fixed;top:0;left:0;width:0;height:0;", r && t.setAttribute("popover", "manual"), e.appendChild(t), r) {
    try {
      t.showPopover();
    } catch {
    }
    t.matches(":popover-open") || (t.removeAttribute("popover"), t.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;");
  }
  Ct(t);
  const i = new MutationObserver((s) => {
    const d = t.__wippyAnchorName;
    for (const u of s) {
      if (d)
        for (const v of Array.from(u.addedNodes))
          v instanceof HTMLElement && la(v, d);
      for (const v of Array.from(u.removedNodes))
        v instanceof HTMLElement && At(v);
    }
    t.isConnected && t.childElementCount > 0 && Ct(t);
  });
  return i.observe(t, { childList: !0 }), Pt.set(t, i), pt.add(t), Bt || (Bt = !0, window.addEventListener("scroll", Ht, { capture: !0, passive: !0 }), window.addEventListener("resize", Ht, { passive: !0 })), t;
}
function Wt(e) {
  if (!(!e.hostRoot || e.layer) && (e.layer = ma(e.hostRoot), da(e.layer, e.$el, e.hostRoot), ia())) {
    const t = e.$el ? e.$el.parentElement : null;
    t && (e.anchorName = `--wippy-a-${++sa}`, e.anchorTrigger = t, t.style.setProperty("anchor-name", e.anchorName), e.layer.__wippyAnchorName = e.anchorName);
  }
}
function Jt(e) {
  if (e.anchorTrigger && (e.anchorTrigger.style.removeProperty("anchor-name"), e.anchorTrigger = null), e.anchorName = null, e.layer) {
    for (const t of Array.from(e.layer.children))
      t instanceof HTMLElement && At(t);
    pt.delete(e.layer), Pt.get(e.layer)?.disconnect(), cr(e.layer), e.layer.remove(), e.layer = null;
  }
}
let Kt = !1;
function va() {
  if (Kt)
    return;
  const e = Tr;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), i = this.container && !r.includes(this.container), s = !(this.target && r.includes(this.target));
      this.overlayVisible && i && s ? this.hide() : !this.popup && i && s && (this.focusedOptionIndex = -1);
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, Kt = !0);
}
let Yt = !1;
function fa() {
  if (Yt)
    return;
  const e = zr;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), i = this.container && !r.includes(this.container), s = this.visible ? !(this.target && r.includes(this.target)) : !0;
      i && s && this.hide();
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, Yt = !0);
}
let Gt = !1;
function ha() {
  if (Gt)
    return;
  Gt = !0;
  const e = Or;
  e.computed = e.computed || {}, e.computed.inline = function() {
    return !!this.disabled || this.appendTo === "self";
  }, e.computed.resolvedTarget = function() {
    return this.appendTo == null || this.appendTo === "body" ? this.hostRoot ? this.layer : document.body : this.appendTo;
  }, e.data = function() {
    return { mounted: !1, hostRoot: null, layer: null, anchorName: null, anchorTrigger: null };
  }, e.mounted = function() {
    sr() && (this.hostRoot = ca(this.$el), this.mounted = !0, this.hostRoot && (this.inline || Wt(this), this.$watch("inline", (t) => {
      t ? Jt(this) : Wt(this);
    })));
  }, e.render = function() {
    return this.inline ? lt(this.$slots, "default", { key: 0 }) : this.mounted ? Ir(Ar, { key: 1, to: this.resolvedTarget || document.body }, [
      lt(this.$slots, "default")
    ]) : T("", !0);
  }, e.unmounted = function() {
    Jt(this);
  };
}
const ga = {
  install: (e) => {
    va(), fa(), ha(), e.use(Er, { theme: "none" });
  }
};
var $t = "data-wippy-visible";
function Qt(e) {
  const t = e.getAttribute($t);
  return t === "true" ? !0 : t === "false" ? !1 : null;
}
var xa = Object.defineProperty, pr = (e) => {
  throw TypeError(e);
}, ba = (e, t, r) => t in e ? xa(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, Y = (e, t, r) => ba(e, typeof t != "symbol" ? t + "" : t, r), dr = (e, t, r) => t.has(e) || pr("Cannot " + r), ya = (e, t, r) => (dr(e, t, "read from private field"), r ? r.call(e) : t.get(e)), ka = (e, t, r) => t.has(e) ? pr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), wa = (e, t, r, i) => (dr(e, t, "write to private field"), t.set(e, r), r), Ca = [
  "themeConfigUrl",
  "primeVueCssUrl",
  "markdownCssUrl",
  "iframeCssUrl"
], _a = [
  ":where([data-wippy-theme-root]).w-theme-light",
  ":where([data-wippy-theme-root]).w-theme-dark"
].join(`,
`);
function Zt(e) {
  const t = e.startsWith("--") ? e : `--${e}`;
  return /^--[-\w\u0080-\uFFFF]+$/.test(t) ? t : null;
}
function Sa(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (r)
      for (const [i, s] of Object.entries(r)) {
        if ((i === "@light" || i === "@dark") && s && typeof s == "object") {
          for (const [u, v] of Object.entries(s)) {
            const g = typeof v == "string" ? Zt(u) : null;
            g && t.add(g);
          }
          continue;
        }
        const d = typeof s == "string" ? Zt(i) : null;
        d && t.add(d);
      }
  return [...t].sort();
}
function $a(e) {
  if (e.length === 0)
    return "";
  const t = e.map((r) => `  ${r}: inherit;`).join(`
`);
  return `${_a} {
${t}
}`;
}
function Va(e, t) {
  const r = $a(t);
  r && ur(e, r, "@wippy-fe/css-variables-bridge");
}
function Ea(e, t) {
  const i = (t ?? Ca).map(async (s) => {
    const d = Fr[s];
    if (!d)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${s}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await Dr(d);
    } catch (u) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${s}" (${d}):`, u), null;
    }
  });
  return Promise.all(i).then((s) => {
    for (const d of s) {
      if (!d)
        continue;
      const u = document.createElement("style");
      u.textContent = d, u.setAttribute("role", "@wippy-fe/host-css"), e.appendChild(u);
    }
  });
}
function za(e, t) {
  const r = document.createElement("style");
  r.textContent = t, e.appendChild(r);
}
function ur(e, t, r) {
  if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype) {
    const s = new CSSStyleSheet();
    s.replaceSync(t), e.adoptedStyleSheets = [...e.adoptedStyleSheets, s];
    return;
  }
  const i = document.createElement("style");
  i.setAttribute("role", r), i.textContent = t, e.appendChild(i);
}
function Ta(e, t) {
  ur(e, t, "@wippy-fe/custom-css");
}
function mr(e) {
  return e.__wippyHost ?? null;
}
function Oa(e) {
  return e.replace(/-([a-z])/g, (t, r) => r.toUpperCase());
}
function Ia(e, t, r) {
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
function kt(e, t) {
  const r = {}, i = [];
  for (const [s, d] of Object.entries(t.properties)) {
    const u = e.getAttribute(s), v = Oa(s);
    if (u === null) {
      d.default !== void 0 && (r[v] = d.default);
      continue;
    }
    const g = Ia(s, u, d);
    g.error ? i.push(g.error) : r[v] = g.value;
  }
  return { props: r, errors: i };
}
var Aa = class {
  constructor(e, t) {
    Y(this, "_props"), Y(this, "_errors"), Y(this, "_content"), Y(this, "_hostVisibility"), Y(this, "_propsListeners", /* @__PURE__ */ new Set()), Y(this, "_contentListeners", /* @__PURE__ */ new Set()), Y(this, "_hostVisibilityListeners", /* @__PURE__ */ new Set()), Y(this, "_disposed", !1), Y(this, "_emitToDom"), Y(this, "props"), Y(this, "events"), Y(this, "content"), Y(this, "hostVisibility"), this._props = e.props, this._errors = e.errors, this._content = e.content, this._hostVisibility = e.hostVisibility, this._emitToDom = t;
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
}, ot, Pa = class extends HTMLElement {
  constructor() {
    super(), Y(this, "_internals"), Y(this, "_contentObserver", null), Y(this, "_initialized", !1), Y(this, "_container", null), ka(this, ot, null), Y(this, "_attachment", 0), Y(this, "_reactive", null), Y(this, "_lastProps", null), Y(this, "_lastErrors", []), Y(this, "_lastContent", null), Y(this, "_themeUnsub", null), Y(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = Qt(this);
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
    return [.../* @__PURE__ */ new Set([...t, ...r, $t])];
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
    return mr(this);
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
        const d = kt(this, e.propsSchema);
        e.validateProps && d.errors.push(...e.validateProps(d.props)), r = d.props, i = d.errors, this._lastProps = r, this._lastErrors = i;
      }
      const s = t ? this._lastContent ?? this._extractContent(e.contentTemplate) : null;
      t && this._lastContent === null && (this._lastContent = s), this._reactive = new Aa(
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
      const t = this.constructor.wippyConfig, r = this._initialized, i = ya(this, ot) ?? wa(this, ot, this.shadowRoot ?? this.attachShadow({ mode: t.shadowMode ?? "open" }));
      let s;
      if (this._container)
        s = this._container;
      else {
        if (this.onInit(i), e !== this._attachment)
          return;
        t.inlineCss && za(i, t.inlineCss);
        try {
          const A = Ut?.theming, S = Sa(
            A?.global?.cssVariables,
            A?.children?.cssVariables
          );
          Va(i, S);
        } catch {
        }
        if (t.customCss !== !1)
          try {
            const A = Ut?.theming, S = [A?.global?.customCSS, A?.children?.customCSS].filter(Boolean).join(`
`);
            S && Ta(i, S);
          } catch {
          }
        (t.hostCssKeys === void 0 || t.hostCssKeys.length > 0) && Ea(i, t.hostCssKeys), s = document.createElement("div"), s.setAttribute("data-wippy-theme-root", "");
        const C = t.containerClasses ?? [];
        C.length > 0 && s.classList.add(...C), i.appendChild(s), this._container = s, Mr(Ur);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = Xe("@theme", (C) => this._applyTheme(C)));
      const { props: d, errors: u } = kt(this, t.propsSchema);
      t.validateProps && u.push(...t.validateProps(d));
      const v = d;
      this._lastProps = v, this._lastErrors = u;
      let g = null;
      if (t.contentTemplate && (g = this._extractContent(t.contentTemplate), this._lastContent = g, this._contentObserver = new MutationObserver(() => {
        const C = this._extractContent(t.contentTemplate);
        this._lastContent = C, this._reactive?.notifyContent(C), this.onContentChanged(C);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(i, s, v, u, g, r), e !== this._attachment)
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
  _applyTheme(e = It.getThemeMode?.()) {
    tt(e, this), this._container && tt(e, this._container);
  }
  disconnectedCallback() {
    const e = ++this._attachment;
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), tt("auto", this), this._container && tt("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), e === this._attachment && (this.emitEvent("unload"), e === this._attachment && (this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus));
  }
  attributeChangedCallback(e, t, r) {
    if (t === r)
      return;
    if (e === $t) {
      const v = this._hostVisible, g = Qt(this);
      if (g === v)
        return;
      this._hostVisible = g, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(g, v), this.onHostVisibilityChanged(g, v));
      return;
    }
    const i = this.constructor.wippyConfig, { props: s, errors: d } = kt(this, i.propsSchema);
    i.validateProps && d.push(...i.validateProps(s));
    const u = s;
    this._lastProps = u, this._lastErrors = d, this._reactive?.notifyProps(u, d), this.onPropsChanged(u, d);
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
ot = /* @__PURE__ */ new WeakMap();
function Na(e) {
  return e.__wippyHostBus ?? null;
}
function La(e) {
  return e.dataset.wippyPanelId ?? null;
}
var Ra = Object.defineProperty, ja = (e, t, r) => t in e ? Ra(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, we = (e, t, r) => ja(e, typeof t != "symbol" ? t + "" : t, r);
function Xt(e, t, r) {
  const i = e.createElement("div"), s = r ? t.failed : t.loading;
  i.dataset.lazyState = r ? "failed" : "loading", i.setAttribute("role", r ? "alert" : "status"), i.setAttribute("aria-label", s), i.style.cssText = "display:grid;place-items:center;text-align:center;";
  const d = t.surface === "page";
  if (i.style.cssText += d ? "block-size:100%;min-block-size:0;" : "min-block-size:2rem;font-size:.875rem;", r)
    i.style.color = "var(--p-danger-500, currentColor)", i.textContent = !d && t.iconOnly ? "⚠" : s, !d && t.iconOnly && (i.title = s);
  else {
    const u = e.createElement("style");
    u.textContent = '@media (prefers-reduced-motion: no-preference) { [data-lazy-state="loading"] > [data-wippy-spinner] { animation: wippy-lazy-spin 1s linear infinite; } } @keyframes wippy-lazy-spin { to { transform: rotate(1turn); } }';
    const v = e.createElement("span");
    v.dataset.wippySpinner = "", v.setAttribute("aria-hidden", "true"), v.style.cssText = "display:block;box-sizing:border-box;inline-size:1em;block-size:1em;border:2px solid var(--p-surface-300, currentColor);border-top-color:var(--p-primary-color, currentColor);border-radius:50%;", v.style.fontSize = d ? "2rem" : "1em", i.append(u, v);
  }
  return i;
}
var vr = /* @__PURE__ */ Symbol("wippy:emit"), fr = /* @__PURE__ */ Symbol("wippy:props"), Ua = /* @__PURE__ */ Symbol("wippy:props_error"), Ma = /* @__PURE__ */ Symbol("wippy:content"), Fa = /* @__PURE__ */ Symbol("wippy:panel-id"), Da = /* @__PURE__ */ Symbol("wippy:layout-bus"), Ba = /* @__PURE__ */ Symbol("wippy:host"), hr = /* @__PURE__ */ Symbol("wippy:host-visibility");
function qa() {
  const e = Ot(fr);
  if (!e)
    throw new Error("useProps() must be called inside a WippyVueElement");
  return e;
}
function Ha() {
  const e = Ot(vr);
  if (!e)
    throw new Error("useEvents() must be called inside a WippyVueElement");
  return e;
}
function Wa() {
  const e = Ot(hr);
  if (!e)
    throw new Error("useHostVisibility() must be called inside a WippyVueElement");
  return e;
}
function vt(e) {
  const t = Wa();
  let r = !1, i = null, s = !1;
  function d() {
    if (i)
      return s = !0, i;
    let u;
    try {
      u = Promise.resolve(e());
    } catch (g) {
      u = Promise.reject(g);
    }
    const v = u.finally(() => {
      if (i === v && (i = null, r && s))
        return s = !1, d();
    });
    return i = v, v;
  }
  return Ye(() => (r = !0, d())), Ne(() => {
    r = !1, s = !1;
  }), he(t, (u, v) => {
    if (r && v === !1 && u === !0)
      return d();
  }), t;
}
var at = /* @__PURE__ */ new WeakMap();
function er(e, t) {
  const r = at.get(e);
  if (r)
    return r;
  const i = Promise.resolve().then(t);
  return at.set(e, i), i.catch(() => {
    at.get(e) === i && at.delete(e);
  }), i;
}
var Ja = class extends Pa {
  constructor() {
    super(...arguments), we(this, "_vueApp", null), we(this, "_mountingApp", !1), we(this, "_mountState", "idle"), we(this, "_feedback", null), we(this, "_propsRef", k({})), we(this, "_errorsRef", k([])), we(this, "_contentRef", k(null)), we(this, "_hostVisibilityRef", k(null)), we(this, "_bridgeAbort", null);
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
    e.mountLifecycle && !e.rootComponent && e.lazyConfig && await er(this, e.lazyConfig);
  }
  /** Undefined on configurations that use only the legacy load event. */
  get wippyMountState() {
    return this.constructor.vueConfig.mountLifecycle ? this._mountState : void 0;
  }
  onMount(e, t, r, i, s, d) {
    const u = this.constructor, v = u.vueConfig, g = new AbortController();
    this._bridgeAbort = g;
    const C = () => !g.signal.aborted && this._bridgeAbort === g;
    this._mountState = "mounting", this._propsRef.value = r, this._errorsRef.value = i, this._contentRef.value = s ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const S of i)
      if (this.emitEvent("invalid", { message: S }), !C())
        return;
    this.reactive.props.subscribe((S, O) => {
      this._propsRef.value = S, this._errorsRef.value = [...O];
      for (const x of O)
        this.emitEvent("invalid", { message: x });
    }, { signal: g.signal }), this.reactive.content && this.reactive.content.subscribe((S) => {
      this._contentRef.value = S;
    }, { signal: g.signal }), this.reactive.hostVisibility.subscribe((S) => {
      this._hostVisibilityRef.value = S;
    }, { signal: g.signal });
    const A = (S) => {
      if (!C())
        return;
      const O = Hr(), x = Pr(S.rootComponent);
      let z = !1, w = !1, V, E;
      this._mountingApp = !0;
      try {
        const K = Wr();
        if (S.piniaPlugins)
          for (const X of S.piniaPlugins)
            K.use(X);
        x.use(K);
        for (const X of S.plugins ?? [])
          x.use(X);
        if (x.provide(fr, this._propsRef), x.provide(Ua, this._errorsRef), x.provide(vr, this.emitEvent.bind(this)), x.provide(Ma, this._contentRef), x.provide(hr, this._hostVisibilityRef), x.provide(Fa, La(this)), x.provide(Da, Na(this)), x.provide(Ba, mr(this)), S.providers?.(x, this), !C())
          return;
        if (E = x.config.errorHandler, v.mountLifecycle && (x.config.errorHandler = (X, I, Z) => {
          w || (V = X), w = !0, E?.(X, I, Z);
        }), x.mount(t), z = !0, w)
          throw V;
        C() && (this._vueApp = x);
      } finally {
        v.mountLifecycle && z && (x.config.errorHandler = E);
        try {
          z && (w || !C()) && x.unmount();
        } finally {
          Jr(O), this._mountingApp = !1;
        }
      }
      v.mountLifecycle && queueMicrotask(() => {
        C() && this.isConnected && (this._mountState = "mounted", this.dispatchEvent(new Event("wippy-mounted")));
      });
    };
    if (v.rootComponent) {
      if (this._mountingApp && v.mountLifecycle) {
        queueMicrotask(() => {
          try {
            A(v);
          } catch (S) {
            C() && (this._mountState = "failed", this.emitEvent("error", { message: S instanceof Error ? S.message : String(S), error: S }));
          }
        });
        return;
      }
      try {
        A(v);
      } catch (S) {
        if (C())
          throw this._mountState = "failed", S;
      }
    } else if (v.lazyConfig) {
      const S = t.ownerDocument, O = v.lazyUi;
      O?.surface === "page" && (t.style.blockSize = "100%", t.style.minBlockSize = "0");
      let x = !1, z, w;
      const V = () => {
        clearTimeout(z), clearTimeout(w), this._feedback?.remove(), this._feedback = null;
      };
      g.signal.addEventListener("abort", V, { once: !0 });
      const E = () => {
        if (!C() || x)
          return;
        const Z = O ? Xt(S, O, !1) : S.createElement("wippy-loading");
        Z.setAttribute("no-bg", ""), this._feedback = Z, t.appendChild(Z);
      }, K = (Z) => {
        if (!C())
          return;
        x = !0, V(), this._mountState = "failed";
        const re = O?.failed ?? (Z instanceof Error ? Z.message : String(Z)), te = O ? Xt(S, O, !0) : S.createElement("wippy-error");
        O || (te.setAttribute("title", "Failed to load"), te.setAttribute("message", re)), this._feedback = te, t.appendChild(te), this.emitEvent("error", O ? { message: re, error: Z } : { message: re });
      }, X = O?.delay ?? (O?.surface === "compact" ? 200 : 0);
      X > 0 ? z = setTimeout(E, X) : E(), O && (w = setTimeout(() => K(new Error("The component did not load in time.")), O.timeout ?? 3e4)), (v.mountLifecycle ? er(u, v.lazyConfig) : v.lazyConfig()).then((Z) => {
        !C() || x || (x = !0, V(), A(Z));
      }, (Z) => {
        x || K(Z);
      }).catch(K);
    } else
      throw this._mountState = "failed", new Error("WippyVueElement vueConfig must provide rootComponent or lazyConfig");
  }
  onUnmount() {
    this._bridgeAbort?.abort(), this._bridgeAbort = null, this._mountState = "idle", this._feedback?.remove(), this._feedback = null;
    const e = this._vueApp;
    this._vueApp = null, e?.unmount();
  }
};
class Ge extends Error {
  constructor(t, r, i) {
    super(t.message ?? t.error ?? `${r} failed`), this.name = "ApiError", this.kind = t.kind, this.details = t.details, this.retryable = t.retryable, this.status = i;
  }
}
function it(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function gr(e, t, r) {
  return new Ge({
    message: typeof e.message == "string" ? e.message : void 0,
    error: typeof e.error == "string" ? e.error : void 0,
    kind: typeof e.kind == "string" ? e.kind : void 0,
    details: it(e.details) ? e.details : void 0,
    retryable: typeof e.retryable == "boolean" ? e.retryable : void 0
  }, t, r);
}
function xr(e, t) {
  if (e instanceof Ge) return e;
  if (it(e) && it(e.response) && it(e.response.data)) {
    const { data: r, status: i } = e.response;
    return gr(r, t, typeof i == "number" ? i : void 0);
  }
  return e instanceof Error ? e : new Ge({ kind: "UNAVAILABLE" }, t);
}
async function br(e, t) {
  let r;
  try {
    r = (await e()).data;
  } catch (i) {
    throw xr(i, t);
  }
  if (r?.success === !0 && r.data !== void 0) return r.data;
  throw r?.success === !1 ? gr(r, t) : new Ge({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
}
const yr = "/api/v1/pim/catalogs", Fe = /* @__PURE__ */ new Map();
function Pe(e, t, r) {
  return br(() => mt.get(e, { params: r }), t);
}
function tr(e, t, r) {
  return br(() => mt.post(e, t), r);
}
function Ie(e) {
  return `${yr}/${encodeURIComponent(e)}`;
}
let rr;
function Ka() {
  const e = rr ?? mt.get("/api/v1/settings/tabs").then(
    ({ data: t }) => t?.success === !0 && Array.isArray(t.tabs) && t.tabs.some((r) => r.key === "pim"),
    () => !1
  );
  return rr = e, e;
}
const Q = {
  administration: Ka,
  catalogSummary: (e) => Pe(`${Ie(e)}/summary`, "catalog summary"),
  listCatalogs: (e, t) => Pe(yr, "catalog list", {
    ...e == null ? {} : { after: String(e) },
    ...t ? { text: t } : {}
  }),
  schema: (e) => Pe(`${Ie(e)}/schema`, "schema"),
  schemaOptions: (e) => Pe(`${Ie(e)}/schema/options`, "schema options"),
  query: (e, t) => tr(`${Ie(e)}/query`, t, "query"),
  product: (e, t, r) => Pe(`${Ie(e)}/product`, "product", { ...t.id ? { id: t.id } : { sku: t.sku ?? "" }, ...r ? { context: JSON.stringify(r) } : {} }),
  apply: (e, t) => tr(`${Ie(e)}/apply`, { items: t }, "apply"),
  termsPage: (e, t, r) => {
    const i = JSON.stringify([e, t, r]);
    let s = Fe.get(i);
    return s || (s = Pe(`${Ie(e)}/terms`, "terms", { vocabulary: t, limit: "50", ...r ? { after: r } : {} }), Fe.set(i, s), s.catch(() => {
      Fe.get(i) === s && Fe.delete(i);
    })), s;
  },
  invalidateTerms: (e) => {
    for (const t of Fe.keys()) JSON.parse(t)[0] === e && Fe.delete(t);
  },
  history: (e, t) => Pe(`${Ie(e)}/history`, "history", Object.fromEntries(Object.entries(t).filter(([, r]) => r !== void 0).map(([r, i]) => [r, String(i)]))),
  // The directory answers { success, principals } outside the data envelope.
  principalLabels: async (e) => {
    const t = [...new Set(e)].map((i) => ({ type: "user", id: i }));
    if (!t.length) return {};
    let r;
    try {
      r = (await mt.post("/api/v1/principals/resolve", { refs: t })).data;
    } catch (i) {
      throw xr(i, "People");
    }
    if (r?.success !== !0 || !Array.isArray(r.principals)) throw new Ge({ error: r?.error }, "People");
    return Object.fromEntries(r.principals.filter((i) => i.label && i.label !== i.id).map((i) => [i.id, i.label]));
  }
}, Vt = Nr({ view: { name: "catalogs" } }), nt = [];
function Ya(e) {
  const t = { navigate: e };
  return nt.push(t), () => {
    const r = nt.indexOf(t);
    r >= 0 && nt.splice(r, 1);
  };
}
function Ga(e) {
  switch (e.name) {
    case "catalogs":
      return "";
    case "catalog":
      return e.id;
    case "product":
      return `${e.id}/p/${e.product}`;
  }
}
function kr(e) {
  const t = e.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  return t.length === 0 ? { name: "catalogs" } : t.length === 1 ? { name: "catalog", id: t[0] } : t.length === 3 && t[1] === "p" ? { name: "product", id: t[0], product: t[2] } : { name: "catalog", id: t[0] };
}
function _e(e) {
  Vt.view = e, nt.at(-1)?.navigate(Ga(e));
}
function Et(e) {
  const t = e.detail?.route;
  typeof t == "string" && _e(kr(t));
}
function zt(e, t = "overview") {
  It.navigate(`/system/pim/${encodeURIComponent(e)}/${t}`);
}
function wr() {
  const e = k(!1);
  return Q.administration().then((t) => {
    e.value = t;
  }), e;
}
const Qa = ["role"], Za = { class: "kx-empty-title" }, Xa = {
  key: 0,
  class: "kx-empty-sub"
}, Qe = /* @__PURE__ */ $e({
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
    return (t, r) => (l(), p("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      h("div", {
        class: Se(["kx-empty-ico", e.tone])
      }, [
        y(c(F), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      h("div", Za, $(e.title), 1),
      e.hint || t.$slots.hint ? (l(), p("p", Xa, [
        lt(t.$slots, "hint", {}, () => [
          U($(e.hint), 1)
        ])
      ])) : T("", !0),
      e.cta ? (l(), N(c(D), {
        key: 1,
        label: e.cta,
        onClick: r[0] || (r[0] = (i) => t.$emit("cta"))
      }, ir({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: L(({ class: i }) => [
            y(c(F), {
              icon: e.ctaIcon,
              class: Se(i),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : T("", !0)
    ], 8, Qa));
  }
});
function et() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
const eo = { class: "kx-head" }, to = { class: "kx-head-icon" }, ro = { class: "kx-head-actions" }, ao = { class: "muted small" }, oo = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, io = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, no = {
  key: 3,
  class: "pim-entity-grid"
}, so = { class: "pim-card-heading" }, lo = { class: "pim-card-icon" }, co = ["title"], po = ["title"], uo = ["title"], mo = {
  key: 4,
  class: "pim-more"
}, vo = /* @__PURE__ */ $e({
  __name: "Catalogs",
  setup(e) {
    const t = wr(), r = k(""), i = k([]), s = k({}), d = k(!0), u = k(""), v = k(), g = et(), C = R(() => i.value.filter((w) => w.title.toLocaleLowerCase().includes(r.value.trim().toLocaleLowerCase())));
    function A(w, V, E = V + "s") {
      return `${w.toLocaleString()} ${w === 1 ? V : E}`;
    }
    function S(w) {
      const V = s.value[w.catalog_id];
      if (V && "error" in V) return "Counts unavailable: " + V.error;
      const E = w.product_count ?? V?.products;
      return [
        E === void 0 ? "" : A(E, "product"),
        V ? A(V.attributes, "field") : "",
        V ? A(V.families, "family", "families") : ""
      ].filter(Boolean).join(" · ");
    }
    async function O(w) {
      try {
        const [V, E] = await Promise.all([
          Q.schema(w.catalog_id),
          w.product_count === void 0 ? Q.query(w.catalog_id, { limit: 1, count: !0, columns: [] }) : void 0
        ]);
        return [w.catalog_id, { attributes: Object.keys(V.attributes).length, families: Object.keys(V.families).filter((K) => K !== "generic").length, products: w.product_count ?? E?.total }];
      } catch (V) {
        return [w.catalog_id, { error: V instanceof Error ? V.message : "the catalog could not be read" }];
      }
    }
    async function x(w) {
      const V = g();
      d.value = !0, u.value = "";
      try {
        const E = await Q.listCatalogs(w), K = await Promise.all(E.catalogs.map(O));
        if (!V()) return;
        i.value = w == null ? E.catalogs : [...i.value, ...E.catalogs], v.value = E.after, s.value = { ...w == null ? {} : s.value, ...Object.fromEntries(K) };
      } catch (E) {
        V() && (u.value = E instanceof Error ? E.message : "Could not load catalogs.");
      } finally {
        V() && (d.value = !1);
      }
    }
    const z = Xe("component.meta.changed", () => {
      x();
    });
    return vt(x), Ne(() => {
      z(), g();
    }), (w, V) => (l(), p(P, null, [
      h("header", eo, [
        h("div", to, [
          y(c(F), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        V[3] || (V[3] = h("div", { class: "kx-head-text" }, [
          h("h1", { class: "kx-title" }, "Products"),
          h("p", {
            class: "kx-head-sub",
            title: "Browse each catalog's products and edit their values."
          }, "Browse each catalog's products and edit their values.")
        ], -1)),
        h("div", ro, [
          h("span", ao, $(A(i.value.length, "catalog")), 1),
          y(c(Ce), {
            modelValue: r.value,
            "onUpdate:modelValue": V[0] || (V[0] = (E) => r.value = E),
            class: "search",
            type: "search",
            "aria-label": "Search catalogs",
            placeholder: "Search catalogs"
          }, null, 8, ["modelValue"])
        ])
      ]),
      d.value && !i.value.length ? (l(), p("div", oo, "Loading…")) : u.value ? (l(), p("div", io, [
        U($(u.value) + " ", 1),
        y(c(D), {
          type: "button",
          onClick: V[1] || (V[1] = (E) => x()),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: L(() => [
            y(c(F), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            V[4] || (V[4] = U(" Retry", -1))
          ]),
          _: 1
        })
      ])) : i.value.length === 0 ? (l(), N(Qe, {
        key: 2,
        icon: "tabler:packages",
        title: "No catalogs yet",
        hint: "An administrator creates catalogs in System → Catalogs."
      })) : (l(), p("div", no, [
        (l(!0), p(P, null, H(C.value, (E) => (l(), p("article", {
          key: E.catalog_id,
          class: "kx-card pim-entity-card"
        }, [
          y(c(D), {
            unstyled: "",
            type: "button",
            class: "pim-interactive pim-card-open",
            "aria-label": "Open " + (E.title || "Untitled catalog"),
            onClick: (K) => c(_e)({ name: "catalog", id: E.catalog_id })
          }, {
            default: L(() => [
              h("span", so, [
                h("span", lo, [
                  y(c(F), {
                    icon: "tabler:packages",
                    "aria-hidden": "true"
                  })
                ]),
                h("span", {
                  class: "kx-card-name pim-one-line",
                  title: E.title
                }, $(E.title || "Untitled catalog"), 9, co)
              ]),
              E.description ? (l(), p("span", {
                key: 0,
                class: "pim-card-desc pim-one-line",
                title: E.description
              }, $(E.description), 9, po)) : T("", !0),
              h("span", {
                class: "pim-card-meta pim-one-line",
                title: S(E)
              }, $(S(E) || "Counting…"), 9, uo)
            ]),
            _: 2
          }, 1032, ["aria-label", "onClick"]),
          E.access.admin && c(t) ? (l(), N(c(D), {
            key: 0,
            text: "",
            severity: "secondary",
            size: "small",
            class: "pim-card-settings",
            "aria-label": "Settings for " + (E.title || "Untitled catalog"),
            title: "Catalog settings",
            onClick: (K) => c(zt)(E.catalog_id)
          }, {
            default: L(() => [
              y(c(F), {
                icon: "tabler:settings",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])) : T("", !0)
        ]))), 128)),
        C.value.length ? T("", !0) : (l(), N(Qe, {
          key: 0,
          class: "pim-grid-empty",
          icon: "tabler:search",
          title: "No catalogs match your search"
        }))
      ])),
      v.value != null ? (l(), p("div", mo, [
        y(c(D), {
          type: "button",
          disabled: d.value,
          onClick: V[2] || (V[2] = (E) => x(v.value)),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: L(() => [
            y(c(F), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            }),
            V[5] || (V[5] = U(" Load more catalogs", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ])) : T("", !0)
    ], 64));
  }
}), Nt = () => ({ panels: [], columns: [], actions: [], editors: {}, links: {} });
function fo(e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of Object.keys(e.attributes)) {
    const i = r.indexOf(".");
    i > 0 && t.add(r.slice(0, i));
  }
  return t;
}
function ho(e, t) {
  return (e.order ?? 100) - (t.order ?? 100) || e.tag.localeCompare(t.tag);
}
function Cr(e) {
  const t = fo(e), r = e.plugins.filter((s) => s.active && !s.problem).flatMap((s) => s.placements ?? []).filter((s) => e.access[s.access] === !0).filter((s) => !s.aspects?.length || s.aspects.some((d) => t.has(d))).sort(ho), i = Nt();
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
          const d = i.links[s.kind] ??= {};
          d[s.target] ??= s.tag;
        }
        break;
    }
  return i;
}
function go(e) {
  return [.../* @__PURE__ */ new Set([
    ...e.panels.map((t) => t.tag),
    ...e.columns.map((t) => t.tag),
    ...e.actions.map((t) => t.tag),
    ...Object.values(e.editors),
    ...Object.values(e.links).flatMap((t) => [t.picker, t.detail]).filter((t) => !!t)
  ])];
}
const wt = /* @__PURE__ */ new Map();
function He(e) {
  let t = wt.get(e);
  return t || (t = Promise.resolve().then(() => Br(e)).then(() => !0, () => (wt.delete(e), !1)), wt.set(e, t)), t;
}
const xo = { class: "pim-stack tight" }, bo = ["schema", "config"], yo = {
  key: 1,
  class: "muted small",
  role: "status"
}, ko = /* @__PURE__ */ $e({
  __name: "ScopeFilterForm",
  props: {
    schema: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, i = t, s = k("pending");
    async function d() {
      s.value = "pending", s.value = await He("wc-schema-form") ? "ready" : "failed";
    }
    Ye(d);
    function u(v) {
      const g = v.detail;
      g && typeof g == "object" && !Array.isArray(g) && i("update:modelValue", g);
    }
    return (v, g) => (l(), p("div", xo, [
      s.value === "ready" ? (l(), p("wc-schema-form", {
        key: 0,
        schema: JSON.stringify(r.schema),
        config: JSON.stringify(e.modelValue),
        onConfigChanged: u
      }, null, 40, bo)) : s.value === "pending" ? (l(), p("span", yo, "Filters are loading.")) : (l(), N(c(Gr), {
        key: 2,
        role: "alert",
        severity: "error"
      }, {
        default: L(() => [
          g[2] || (g[2] = U("Filters could not be loaded. ", -1)),
          y(c(D), {
            type: "button",
            onClick: d,
            severity: "secondary",
            outlined: "",
            size: "small"
          }, {
            default: L(() => [...g[1] || (g[1] = [
              U("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })),
      y(c(D), {
        type: "button",
        class: "pim-filter-clear",
        disabled: !Object.keys(e.modelValue).length,
        onClick: g[0] || (g[0] = (C) => i("update:modelValue", {})),
        severity: "secondary",
        text: "",
        size: "small"
      }, {
        default: L(() => [
          y(c(F), {
            icon: "tabler:filter-off",
            "aria-hidden": "true"
          }),
          g[3] || (g[3] = U(" Clear filters", -1))
        ]),
        _: 1
      }, 8, ["disabled"])
    ]));
  }
});
function _r(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? e : t.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
function wo(e, t) {
  if (!e) return "";
  if (!t) return _r(e);
  const r = /* @__PURE__ */ new Date(e.slice(0, 10) + "T00:00:00");
  return Number.isNaN(r.getTime()) ? e : r.toLocaleDateString(void 0, { dateStyle: "medium" });
}
function Lt(e, t) {
  return !e || /[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|\b[\w.]+:[\w.-]+/i.test(e) ? t : e;
}
function Ze(e) {
  const t = Math.abs(e.m).toString(), r = e.m < 0 ? "-" : "";
  if (e.e >= 0) return r + t + "0".repeat(e.e);
  const i = -e.e, s = t.padStart(i + 1, "0");
  return r + s.slice(0, s.length - i) + "." + s.slice(s.length - i);
}
function ar(e) {
  return !!e && e.cardinality === "one" && (e.form === "int" || e.form === "dec" || e.form === "quantity");
}
function Tt(e) {
  const t = e?.type.endsWith(":money") ? e.config?.currency : void 0;
  return typeof t == "string" ? t : "";
}
function Co(e, t) {
  const r = typeof t?.config?.scale == "number" ? t.config.scale : void 0, i = t?.type.endsWith(":money") ?? !1;
  if (!i && r === void 0) return Ze(e);
  const s = Math.max(0, -e.e), d = { ...r === void 0 ? {} : { minimumFractionDigits: r }, ...r === void 0 && !s ? {} : { maximumFractionDigits: Math.max(r ?? 0, s) } }, u = Number(Ze(e)), v = Tt(t);
  return v ? /^[A-Za-z]{3}$/.test(v) ? new Intl.NumberFormat(void 0, { style: "currency", currency: v, ...d }).format(u) : new Intl.NumberFormat(void 0, d).format(u) + " " + v : new Intl.NumberFormat(void 0, { ...d, useGrouping: i }).format(u);
}
const _o = { active: "Active", draft: "Draft", archived: "Archived" };
function De(e) {
  return _o[e] ?? G(e);
}
function Sr(e) {
  return e === "active" ? "success" : e === "draft" ? "warn" : "secondary";
}
function G(e) {
  const r = (e.includes(".") ? e.slice(e.indexOf(".") + 1) : e).replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return r ? r[0].toUpperCase() + r.slice(1) : e;
}
const So = /^\s*[-+]?(\d+(\.\d*)?|\.\d+)\s*$/;
function or(e, t, r) {
  if ((t?.form === "int" || t?.form === "dec") && typeof r == "string" && !So.test(r)) return "Enter a number.";
  const i = e.message ?? e.code ?? "The catalog did not accept this value.", s = e.attribute && i.startsWith(e.attribute + ": ") ? i.slice(e.attribute.length + 2) : i;
  return s[0].toUpperCase() + s.slice(1);
}
function Rt(e) {
  const [t, r] = e.ref;
  return t === "term" ? r.slice(r.indexOf(":") + 1) : r;
}
function dt(e) {
  const t = e.config?.target;
  return typeof t == "string" ? t : e.form === "ref" ? e.vocabulary ? "term" : "product" : "";
}
function $o(e) {
  const t = e.config?.units ?? {}, r = e.config?.canonical, i = Object.keys(t);
  return typeof r == "string" && i.includes(r) ? [r, ...i.filter((s) => s !== r)] : i;
}
function Vo(e, t) {
  return (e?.requirements ?? []).filter((r) => r.require.includes(t) || r.authored.includes(t)).map((r) => r.id);
}
function Eo(e, t) {
  return Object.values(e.channels).filter((r) => r.requirements.some((i) => t.includes(i))).map((r) => r.id);
}
function st(e) {
  return e.type.endsWith(":date");
}
function Ke(e, t) {
  return t == null ? [] : e.cardinality === "one" ? [t] : Array.isArray(t) ? t : [];
}
function ut(e, t, r) {
  if (e == null) return "";
  const i = (s) => {
    if (s == null) return "";
    if (typeof s == "object" && "ref" in s) {
      const d = s;
      if (d.ref[0] === "term") {
        const u = Rt(d), v = d.ref[1].slice(0, d.ref[1].indexOf(":")), g = t?.[v]?.find((C) => C.code === u);
        return g ? $r(g) : u;
      }
      return "Linked " + G(d.ref[0]).toLocaleLowerCase();
    }
    if (typeof s == "object" && "v" in s) {
      const d = s;
      return Ze(d.v) + " " + d.u;
    }
    return typeof s == "object" && "m" in s ? Co(s, r) : typeof s == "boolean" ? s ? "Yes" : "No" : typeof s == "object" ? JSON.stringify(s) : r?.form === "time" ? wo(String(s), st(r)) : Lt(String(s), "Linked record");
  };
  return Array.isArray(e) ? e.map(i).join(", ") : i(e);
}
function $r(e) {
  return e.labels.en ?? Object.values(e.labels)[0] ?? e.code;
}
function zo(e, t, r, i, s) {
  const d = ut(t, s, i), u = ut(r, s, i);
  return !u && d ? `${e} cleared (was ${d})` : d ? `${e}: ${d} → ${u}` : `${e} set to ${u}`;
}
const To = { class: "kx-head pim-head" }, Oo = { class: "kx-head-icon" }, Io = { class: "kx-head-text" }, Ao = ["title"], Po = ["title"], No = { class: "kx-head-actions" }, Lo = {
  class: "pim-toolbar",
  "aria-label": "Product filters"
}, Ro = { class: "pim-toolbar-end" }, jo = {
  id: "scope-filters",
  class: "pim-scope-filters-row"
}, Uo = { class: "small muted" }, Mo = {
  key: 0,
  class: "pim-selection"
}, Fo = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Do = {
  key: 2,
  class: "kx-loading",
  role: "status"
}, Bo = {
  key: 3,
  class: "pim-table"
}, qo = {
  key: 4,
  class: "pim-table"
}, Ho = { class: "pim-grid" }, Wo = {
  key: 0,
  class: "pim-select-col"
}, Jo = ["aria-sort"], Ko = {
  key: 0,
  class: "pim-select-col"
}, Yo = ["title"], Go = ["title"], Qo = { class: "num muted" }, Zo = { class: "pim-table-foot" }, Xo = ["title"], ei = { class: "row pim-foot-pages" }, ti = { class: "pim-stack tight" }, ri = { class: "pim-stack tight" }, ai = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, oi = { class: "pim-dialog-actions" }, ii = /* @__PURE__ */ $e({
  __name: "ProductsGrid",
  props: {
    catalogId: {},
    schema: {},
    slots: {},
    title: {}
  },
  setup(e) {
    const t = e, r = wr();
    function i(n, o, a = o + "s") {
      return n + " " + (n === 1 ? o : a);
    }
    const s = R(() => [i(Object.keys(t.schema.attributes).length, "field"), i(Object.keys(t.schema.families).filter((n) => n !== "generic").length, "family", "families"), t.schema.rebuilding ? "Search is catching up" : ""].filter(Boolean).join(" · ")), d = k([]), u = k(), v = R(() => u.value === void 0 ? d.value.length + " on this page" : i(u.value, "product") + " · " + d.value.length + " on this page"), g = k(!0), C = k(""), A = k(""), S = k(""), O = k(""), x = k(!1), z = k(!1), w = k(""), V = k(""), E = k(!1), K = k([]), X = k(), I = k(), Z = k(0), re = k([]), te = k([]), Ve = k([]), B = k({}), de = et(), Ee = R(() => d.value.map((n) => n.product_id)), ue = R(() => t.slots.actions.filter((n) => n.target === "selection")), W = R(() => Ve.value.filter((n) => t.schema.declaration.scopes?.includes(n.id)));
    function Ae(n) {
      return { type: "object", properties: Object.fromEntries(Object.entries(n.filters).flatMap(([o, a]) => a.ops.map((f) => [o + "." + f, {
        title: G(o) + " " + f,
        ...f === "in" ? { type: "array", items: { type: a.type === "integer" ? "integer" : "string" } } : { type: a.type === "integer" ? "integer" : "string" }
      }]))) };
    }
    function Le() {
      return W.value.flatMap((n) => {
        const o = {};
        for (const [a, f] of Object.entries(B.value[n.id] ?? {})) {
          if (f === void 0 || f === "") continue;
          const [M, q] = a.split("."), j = n.filters[M];
          if (!j || !j.ops.includes(q)) throw new Error("Unsupported scope filter: " + a);
          const ae = q === "in" ? f : [f];
          if (!Array.isArray(ae) || !ae.length || ae.some((fe) => j.type === "integer" ? !Number.isSafeInteger(fe) : typeof fe != "string")) throw new Error("Invalid scope filter: " + a);
          (o[M] ??= {})[q] = f;
        }
        return Object.keys(o).length ? [{ id: n.id, where: o }] : [];
      });
    }
    function xe(n, o) {
      B.value = { ...B.value, [n]: o }, oe();
    }
    function oe() {
      X.value = void 0, I.value = void 0, re.value = [], le();
    }
    function Re() {
      X.value = I.value, re.value = [], le();
    }
    function be(n, o) {
      re.value = o ? [...re.value, n] : re.value.filter((a) => a !== n);
    }
    const me = k(!1), ze = R(() => Object.keys(t.schema.families).filter((n) => n !== "generic").sort()), ee = [{ value: "", label: "Any status" }, { value: "active", label: "Active" }, { value: "draft", label: "Draft" }, { value: "archived", label: "Archived" }], ce = `pim.columns.${t.catalogId}`, ne = R(() => Object.keys(t.schema.attributes).sort()), We = R(() => {
      const n = /* @__PURE__ */ new Map();
      for (const o of ne.value) {
        const a = o.slice(0, o.indexOf("."));
        n.set(a, [...n.get(a) ?? [], o]);
      }
      return [...n.entries()].map(([o, a]) => ({ aspect: o, codes: a }));
    });
    function je() {
      return ne.value.filter((n) => t.schema.attributes[n].index !== "none").slice(0, 4);
    }
    function Ue() {
      try {
        const n = localStorage.getItem(ce), o = n ? JSON.parse(n) : null;
        return Array.isArray(o) ? o.filter((a) => typeof a == "string" && a in t.schema.attributes) : null;
      } catch {
        return null;
      }
    }
    const se = k(Ue() ?? je()), ve = k(!1), ye = k({});
    function ke(n, o) {
      const a = se.value.filter((f) => f !== n);
      o && a.push(n), se.value = ne.value.filter((f) => a.includes(f)).slice(0, 12), m.value && !se.value.includes(m.value.field) && (m.value = void 0);
      try {
        localStorage.setItem(ce, JSON.stringify(se.value));
      } catch {
      }
      oe();
    }
    const pe = R(() => Object.fromEntries(t.schema.dimensions.map((n) => [n.name, n.members[0]])));
    function Te(n) {
      const o = t.schema.attributes[n];
      if (!o || o.cardinality !== "one" || !["key", "number"].includes(o.index)) return !1;
      if (!o.scope.length) return !0;
      const a = t.schema.dimensions.filter((f) => o.scope.includes(f.name)).map((f) => f.name + "=" + pe.value[f.name]).join(";");
      return o.index_contexts.includes(a);
    }
    const m = k();
    function b(n) {
      m.value = m.value?.field !== n ? { field: n, dir: "asc" } : m.value.dir === "asc" ? { field: n, dir: "desc" } : void 0, oe();
    }
    function J(n) {
      const o = t.schema.attributes[n].scope;
      return o.length ? { ctx: Object.fromEntries(o.map((a) => [a, pe.value[a]])) } : {};
    }
    function _(n, o) {
      return ut(n.values?.[o], ye.value, t.schema.attributes[o]);
    }
    async function ie() {
      const n = /* @__PURE__ */ new Set();
      for (const a of se.value) {
        const f = t.schema.attributes[a]?.vocabulary;
        f && n.add(f);
      }
      const o = await Promise.all([...n].filter((a) => !ye.value[a]).map(async (a) => [a, (await Q.termsPage(t.catalogId, a)).terms]));
      o.length && (ye.value = { ...ye.value, ...Object.fromEntries(o) });
    }
    async function le() {
      const n = de();
      g.value = !0, C.value = "";
      try {
        const o = { limit: 100, count: !0, columns: se.value, context: pe.value, ...X.value == null ? {} : { after: X.value } };
        A.value.trim() && (o.text = A.value.trim()), S.value && (o.family = S.value), O.value && (o.status = O.value), m.value && (o.sort = { ...m.value, ...J(m.value.field) });
        const a = Le();
        a.length && (o.scopes = a);
        const f = !!(o.text || o.family || o.status || o.scopes || o.after), [M] = await Promise.all([Q.query(t.catalogId, o), ie()]);
        if (!n()) return;
        d.value = M.items, me.value = f, I.value = M.after, Z.value++, u.value = M.total;
      } catch (o) {
        n() && (C.value = o instanceof Error ? o.message : "Could not load products.");
      } finally {
        n() && (g.value = !1);
      }
    }
    async function Me() {
      const n = w.value.trim();
      if (n) {
        E.value = !0, C.value = "";
        try {
          const a = (await Q.apply(t.catalogId, [{ product: { sku: n }, create: V.value ? { family: V.value } : {} }])).outcomes[0];
          if (a?.outcome === "conflict") throw new Error("Another product has this SKU.");
          if (!a || a.outcome !== "created") throw new Error(a?.findings?.[0]?.message || `product ${a?.outcome ?? "not created"}`);
          z.value = !1, w.value = "", _e({ name: "product", id: t.catalogId, product: a.product_id });
        } catch (o) {
          C.value = o instanceof Error ? o.message : "Could not create the product.";
        } finally {
          E.value = !1;
        }
      }
    }
    async function ft() {
      const n = await Promise.all(t.slots.columns.map(async (o) => await He(o.tag) ? o.tag : null));
      K.value = n.filter((o) => o !== null), te.value = (await Promise.all(ue.value.map(async (o) => await He(o.tag) ? o.tag : null))).filter((o) => o !== null);
    }
    let Je;
    he(A, () => {
      de(), clearTimeout(Je), Je = setTimeout(oe, 250);
    }), he([S, O], oe), he(() => t.schema.schema_generation, () => {
      m.value && !Te(m.value.field) && (m.value = void 0), oe();
    }), he(() => t.schema.access.write, (n) => {
      n || (z.value = !1);
    }), Ye(async () => {
      try {
        Ve.value = (await Q.schemaOptions(t.catalogId)).scopes;
      } catch (n) {
        C.value = n instanceof Error ? n.message : "Could not load scope filters.";
      }
      ft();
    });
    const ht = Xe(`component.${t.catalogId}`, () => {
      Q.invalidateTerms(t.catalogId), ye.value = {}, le();
    });
    return vt(le), Ne(() => {
      ht(), clearTimeout(Je), de();
    }), (n, o) => (l(), p(P, null, [
      h("header", To, [
        y(c(D), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: o[0] || (o[0] = (a) => c(_e)({ name: "catalogs" }))
        }, {
          default: L(() => [
            y(c(F), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        h("div", Oo, [
          y(c(F), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        h("div", Io, [
          h("h1", {
            class: "kx-title pim-one-line",
            title: e.title
          }, $(e.title || "Untitled catalog"), 9, Ao),
          h("p", {
            class: "kx-head-sub",
            title: s.value
          }, $(s.value), 9, Po)
        ]),
        h("div", No, [
          y(c(Ce), {
            modelValue: A.value,
            "onUpdate:modelValue": o[1] || (o[1] = (a) => A.value = a),
            type: "search",
            placeholder: "Search",
            "aria-label": "Search products",
            class: "search"
          }, null, 8, ["modelValue"]),
          lt(n.$slots, "default"),
          e.schema.access.write ? (l(), N(c(D), {
            key: 0,
            type: "button",
            class: "pim-primary",
            onClick: o[2] || (o[2] = (a) => z.value = !0)
          }, {
            default: L(() => [
              y(c(F), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              o[14] || (o[14] = U(" New product", -1))
            ]),
            _: 1
          })) : T("", !0)
        ])
      ]),
      h("div", Lo, [
        y(c(qe), {
          modelValue: S.value,
          "onUpdate:modelValue": o[3] || (o[3] = (a) => S.value = a),
          "aria-label": "Family",
          placeholder: "Any family",
          options: [{ value: "", label: "Any family" }, ...ze.value.map((a) => ({ value: a, label: c(G)(a) }))],
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue", "options"]),
        y(c(qe), {
          modelValue: O.value,
          "onUpdate:modelValue": o[4] || (o[4] = (a) => O.value = a),
          "aria-label": "Status",
          placeholder: "Any status",
          options: ee,
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue"]),
        y(c(D), {
          severity: "secondary",
          outlined: "",
          "aria-expanded": ve.value,
          onClick: o[5] || (o[5] = (a) => ve.value = !ve.value)
        }, {
          default: L(() => [
            y(c(F), {
              icon: "tabler:columns-3",
              "aria-hidden": "true"
            }),
            o[15] || (o[15] = U(" Columns", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"]),
        W.value.length ? (l(), N(c(D), {
          key: 0,
          type: "button",
          "aria-expanded": x.value,
          "aria-controls": "scope-filters",
          onClick: o[6] || (o[6] = (a) => x.value = !x.value),
          severity: "secondary",
          outlined: ""
        }, {
          default: L(() => [
            y(c(F), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            o[16] || (o[16] = U(" Filters", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : T("", !0),
        h("span", Ro, [
          e.schema.access.admin && c(r) ? (l(), p(P, { key: 0 }, [
            y(c(D), {
              severity: "secondary",
              text: "",
              onClick: o[7] || (o[7] = (a) => c(zt)(e.catalogId))
            }, {
              default: L(() => [
                y(c(F), {
                  icon: "tabler:settings",
                  "aria-hidden": "true"
                }),
                o[17] || (o[17] = U(" Settings", -1))
              ]),
              _: 1
            }),
            y(c(D), {
              severity: "secondary",
              text: "",
              onClick: o[8] || (o[8] = (a) => c(zt)(e.catalogId, "form-layout"))
            }, {
              default: L(() => [
                y(c(F), {
                  icon: "tabler:layout",
                  "aria-hidden": "true"
                }),
                o[18] || (o[18] = U(" Form layout", -1))
              ]),
              _: 1
            })
          ], 64)) : T("", !0)
        ])
      ]),
      y(c(Kr), {
        visible: ve.value,
        "onUpdate:visible": o[9] || (o[9] = (a) => ve.value = a),
        header: "Columns",
        position: "right"
      }, {
        default: L(() => [
          (l(!0), p(P, null, H(We.value, (a) => (l(), p("section", {
            key: a.aspect,
            class: "pim-column-group"
          }, [
            h("h3", null, $(c(G)(a.aspect)), 1),
            (l(!0), p(P, null, H(a.codes, (f) => (l(), p("label", {
              key: f,
              class: "pim-column-option"
            }, [
              y(c(Mt), {
                binary: "",
                "model-value": se.value.includes(f),
                "onUpdate:modelValue": (M) => ke(f, M)
              }, null, 8, ["model-value", "onUpdate:modelValue"]),
              U(" " + $(c(G)(f)), 1)
            ]))), 128))
          ]))), 128))
        ]),
        _: 1
      }, 8, ["visible"]),
      Lr(h("div", jo, [
        (l(!0), p(P, null, H(W.value, (a) => (l(), p("section", {
          key: a.id,
          class: "pim-table pim-scope-filters"
        }, [
          h("h2", Uo, $(c(Lt)(a.title, "Scope")) + " filters", 1),
          y(ko, {
            schema: Ae(a),
            "model-value": B.value[a.id] ?? {},
            "onUpdate:modelValue": (f) => xe(a.id, f)
          }, null, 8, ["schema", "model-value", "onUpdate:modelValue"])
        ]))), 128))
      ], 512), [
        [Rr, x.value]
      ]),
      re.value.length ? (l(), p("div", Mo, [
        h("span", null, $(re.value.length) + " selected", 1),
        (l(!0), p(P, null, H(ue.value.filter((a) => te.value.includes(a.tag)), (a) => (l(), N(ge(a.tag), {
          key: a.tag,
          "catalog-id": e.catalogId,
          "product-ids": JSON.stringify(re.value.filter((f) => Ee.value.includes(f))),
          target: "selection",
          onDone: le
        }, null, 40, ["catalog-id", "product-ids"]))), 128))
      ])) : T("", !0),
      C.value && !z.value ? (l(), p("div", Fo, $(C.value), 1)) : T("", !0),
      g.value ? (l(), p("div", Do, "Loading…")) : d.value.length === 0 ? (l(), p("div", Bo, [
        me.value ? (l(), N(Qe, {
          key: 0,
          icon: "tabler:package-off",
          title: "No products match",
          hint: "Change the search or the filters."
        })) : (l(), N(Qe, {
          key: 1,
          icon: "tabler:packages",
          title: "No products yet",
          hint: e.schema.access.write ? "Create the first one with New product." : "Products appear here once somebody adds them."
        }, null, 8, ["hint"]))
      ])) : (l(), p("div", qo, [
        h("table", Ho, [
          h("thead", null, [
            h("tr", null, [
              ue.value.length ? (l(), p("th", Wo, [...o[19] || (o[19] = [
                h("span", { class: "pim-visually-hidden" }, "Select", -1)
              ])])) : T("", !0),
              o[20] || (o[20] = h("th", null, "SKU", -1)),
              (l(!0), p(P, null, H(se.value, (a) => (l(), p("th", {
                key: a,
                class: Se({ num: c(ar)(e.schema.attributes[a]) }),
                "aria-sort": m.value?.field === a ? m.value.dir === "asc" ? "ascending" : "descending" : void 0
              }, [
                Te(a) ? (l(), N(c(D), {
                  key: 0,
                  unstyled: "",
                  type: "button",
                  class: "pim-sort kx-focus-outline",
                  title: "Sort by " + c(G)(a),
                  onClick: (f) => b(a)
                }, {
                  default: L(() => [
                    h("span", null, $(c(G)(a)), 1),
                    y(c(F), {
                      icon: m.value?.field !== a ? "tabler:arrows-sort" : m.value.dir === "asc" ? "tabler:sort-ascending" : "tabler:sort-descending",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  _: 2
                }, 1032, ["title", "onClick"])) : (l(), p(P, { key: 1 }, [
                  U($(c(G)(a)), 1)
                ], 64))
              ], 10, Jo))), 128)),
              o[21] || (o[21] = h("th", null, "Family", -1)),
              o[22] || (o[22] = h("th", null, "Status", -1)),
              o[23] || (o[23] = h("th", { class: "num" }, "Version", -1)),
              (l(!0), p(P, null, H(e.slots.columns, (a) => (l(), p("th", {
                key: a.tag,
                class: "num"
              }, $(a.title), 1))), 128))
            ])
          ]),
          h("tbody", null, [
            (l(!0), p(P, null, H(d.value, (a) => (l(), p("tr", {
              key: a.product_id
            }, [
              ue.value.length ? (l(), p("td", Ko, [
                y(c(Mt), {
                  "aria-label": "Select " + a.sku,
                  "model-value": re.value.includes(a.product_id),
                  "onUpdate:modelValue": (f) => be(a.product_id, f),
                  binary: ""
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ])) : T("", !0),
              h("td", null, [
                y(c(D), {
                  link: "",
                  size: "small",
                  class: "pim-sku mono",
                  label: a.sku,
                  title: a.sku,
                  onClick: (f) => c(_e)({ name: "product", id: e.catalogId, product: a.product_id })
                }, null, 8, ["label", "title", "onClick"])
              ]),
              (l(!0), p(P, null, H(se.value, (f) => (l(), p("td", {
                key: f,
                class: Se({ muted: !_(a, f), num: c(ar)(e.schema.attributes[f]) }),
                title: _(a, f)
              }, $(_(a, f) || "—"), 11, Yo))), 128)),
              h("td", {
                title: c(G)(a.family)
              }, $(c(G)(a.family)), 9, Go),
              h("td", null, [
                y(c(Be), {
                  class: "kx-tag-sm",
                  severity: c(Sr)(a.status)
                }, {
                  default: L(() => [
                    U($(c(De)(a.status)), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ]),
              h("td", Qo, "v" + $(a.version), 1),
              (l(!0), p(P, null, H(e.slots.columns, (f) => (l(), p("td", {
                key: f.tag,
                class: "num"
              }, [
                K.value.includes(f.tag) ? (l(), N(ge(f.tag), {
                  key: 0,
                  "catalog-id": e.catalogId,
                  "product-ids": JSON.stringify(Ee.value),
                  "product-id": a.product_id,
                  revision: Z.value
                }, null, 8, ["catalog-id", "product-ids", "product-id", "revision"])) : T("", !0)
              ]))), 128))
            ]))), 128))
          ])
        ]),
        h("div", Zo, [
          h("span", {
            class: "pim-foot-count",
            title: v.value
          }, $(v.value), 9, Xo),
          h("span", ei, [
            y(c(D), {
              type: "button",
              disabled: g.value || X.value === void 0,
              onClick: oe,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "First page"
            }, {
              default: L(() => [
                y(c(F), {
                  icon: "tabler:chevrons-left",
                  "aria-hidden": "true"
                }),
                o[24] || (o[24] = h("span", { class: "pim-foot-label" }, "First page", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            y(c(D), {
              type: "button",
              disabled: g.value || I.value == null,
              onClick: Re,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "Next page"
            }, {
              default: L(() => [
                o[25] || (o[25] = h("span", { class: "pim-foot-label" }, "Next page", -1)),
                y(c(F), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ])
      ])),
      y(c(Yr), {
        visible: z.value,
        modal: "",
        draggable: !1,
        closable: !E.value,
        "close-on-escape": !E.value,
        header: "New product",
        class: "pim-dialog",
        "append-to": "self",
        "onUpdate:visible": o[13] || (o[13] = (a) => z.value = a)
      }, {
        default: L(() => [
          h("form", {
            class: "pim-stack",
            onSubmit: nr(Me, ["prevent"])
          }, [
            h("label", ti, [
              o[26] || (o[26] = h("span", { class: "small muted" }, "SKU", -1)),
              y(c(Ce), {
                modelValue: w.value,
                "onUpdate:modelValue": o[10] || (o[10] = (a) => w.value = a),
                autofocus: "",
                placeholder: "SKU-001"
              }, null, 8, ["modelValue"])
            ]),
            h("label", ri, [
              o[27] || (o[27] = h("span", { class: "small muted" }, "Family", -1)),
              y(c(qe), {
                modelValue: V.value,
                "onUpdate:modelValue": o[11] || (o[11] = (a) => V.value = a),
                placeholder: "Generic",
                options: [{ value: "", label: "Generic" }, ...ze.value.map((a) => ({ value: a, label: c(G)(a) }))],
                "option-label": "label",
                "option-value": "value",
                appendTo: "self"
              }, null, 8, ["modelValue", "options"])
            ]),
            C.value ? (l(), p("div", ai, $(C.value), 1)) : T("", !0),
            h("div", oi, [
              y(c(D), {
                type: "button",
                disabled: E.value,
                onClick: o[12] || (o[12] = (a) => z.value = !1),
                severity: "secondary",
                outlined: ""
              }, {
                default: L(() => [...o[28] || (o[28] = [
                  U("Cancel", -1)
                ])]),
                _: 1
              }, 8, ["disabled"]),
              y(c(D), {
                type: "submit",
                disabled: E.value || !w.value.trim()
              }, {
                default: L(() => [...o[29] || (o[29] = [
                  U("Create", -1)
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
}), ni = { class: "kx-head" }, si = { class: "kx-head-icon" }, li = { class: "kx-head-text" }, ci = { class: "kx-title" }, pi = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, di = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, ui = /* @__PURE__ */ $e({
  __name: "CatalogShell",
  props: {
    catalogId: {}
  },
  setup(e) {
    const t = e, r = k(null), i = k(Nt()), s = k(""), d = k(""), u = k([]), v = et(), g = R(() => i.value.actions.filter((O) => O.target === "catalog"));
    async function C(O) {
      const x = await Promise.all(g.value.map(async (z) => await He(z.tag) ? z.tag : null));
      O() && (u.value = x.filter((z) => z !== null));
    }
    async function A() {
      const O = v();
      d.value = "";
      try {
        const [x, z] = await Promise.all([Q.schema(t.catalogId), Q.catalogSummary(t.catalogId)]);
        if (!O()) return;
        r.value = x, i.value = Cr(x), s.value = z.title || "Untitled catalog", C(O);
      } catch (x) {
        O() && (d.value = x instanceof Error ? x.message : "Could not load the catalog.");
      }
    }
    const S = Xe(`component.${t.catalogId}`, () => {
      A();
    });
    return vt(A), Ne(() => {
      S(), v();
    }), (O, x) => r.value ? (l(), N(ii, {
      key: 0,
      "catalog-id": e.catalogId,
      schema: r.value,
      slots: i.value,
      title: s.value
    }, {
      default: L(() => [
        (l(!0), p(P, null, H(g.value, (z) => (l(), p(P, {
          key: z.tag
        }, [
          u.value.includes(z.tag) ? (l(), N(ge(z.tag), {
            key: 0,
            "catalog-id": e.catalogId,
            "product-ids": "[]",
            target: "catalog",
            onDone: A,
            onNavigate: c(Et)
          }, null, 40, ["catalog-id", "onNavigate"])) : T("", !0)
        ], 64))), 128))
      ]),
      _: 1
    }, 8, ["catalog-id", "schema", "slots", "title"])) : (l(), p(P, { key: 1 }, [
      h("header", ni, [
        y(c(D), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: x[0] || (x[0] = (z) => c(_e)({ name: "catalogs" }))
        }, {
          default: L(() => [
            y(c(F), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        h("div", si, [
          y(c(F), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        h("div", li, [
          h("h1", ci, $(s.value || "Catalog"), 1),
          x[1] || (x[1] = h("p", { class: "kx-head-sub" }, "Products", -1))
        ])
      ]),
      d.value ? (l(), p("div", pi, [
        U($(d.value) + " ", 1),
        y(c(D), {
          type: "button",
          onClick: A,
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: L(() => [
            y(c(F), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            x[2] || (x[2] = U(" Retry", -1))
          ]),
          _: 1
        })
      ])) : (l(), p("div", di, "Loading…"))
    ], 64));
  }
}), mi = { class: "pim-stack tight" }, vi = {
  key: 2,
  class: "kx-err inline",
  role: "alert"
}, fi = /* @__PURE__ */ $e({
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
    const r = e, i = t, s = k([]), d = k(), u = k(""), v = k(!1), g = et(), C = R(() => r.attribute.cardinality !== "one"), A = R(() => Ke(r.attribute, r.modelValue).map((x) => typeof x == "string" ? x : Rt(x))), S = R(() => {
      const x = s.value.filter((w) => !w.retired || A.value.includes(w.code)).map((w) => ({ value: w.code, label: $r(w) })), z = new Set(x.map((w) => w.value));
      return [...A.value.filter((w) => !z.has(w)).map((w) => ({ value: w, label: w })), ...x];
    });
    async function O(x) {
      const z = g();
      u.value = "", v.value = !0;
      try {
        const w = await Q.termsPage(r.catalogId, r.attribute.vocabulary, x);
        if (!z()) return;
        s.value = x ? [...s.value, ...w.terms] : w.terms, d.value = w.next;
      } catch (w) {
        z() && (u.value = w instanceof Error ? w.message : "Could not load the choices.");
      } finally {
        z() && (v.value = !1);
      }
    }
    return he(() => [r.catalogId, r.attribute.vocabulary, r.revision], () => {
      O();
    }, { immediate: !0 }), Ne(() => {
      g();
    }), (x, z) => (l(), p("div", mi, [
      e.readonly ? (l(), p("p", {
        key: 0,
        class: Se(["pim-read", { muted: !A.value.length }])
      }, $(S.value.filter((w) => A.value.includes(w.value)).map((w) => w.label).join(", ") || "Not set"), 3)) : (l(), N(ge(C.value ? c(aa) : c(qe)), {
        key: 1,
        "input-id": e.inputId,
        "aria-label": e.label,
        "model-value": C.value ? A.value : A.value[0],
        options: S.value,
        "option-label": "label",
        "option-value": "value",
        filter: "",
        "reset-filter-on-hide": "",
        "show-clear": "",
        "append-to": "self",
        display: C.value ? "chip" : void 0,
        placeholder: C.value ? "Choose" : "Not set",
        disabled: e.disabled,
        loading: v.value,
        "empty-message": "No choices yet",
        "empty-filter-message": "No match in the loaded choices",
        "onUpdate:modelValue": z[1] || (z[1] = (w) => i("update:modelValue", C.value ? w ?? [] : w ?? void 0))
      }, ir({ _: 2 }, [
        d.value ? {
          name: "footer",
          fn: L(() => [
            y(c(D), {
              type: "button",
              class: "pim-more-terms",
              label: "Load more choices",
              text: "",
              size: "small",
              loading: v.value,
              onClick: z[0] || (z[0] = nr((w) => O(d.value), ["stop"]))
            }, null, 8, ["loading"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["input-id", "aria-label", "model-value", "options", "display", "placeholder", "disabled", "loading"])),
      u.value ? (l(), p("div", vi, $(u.value), 1)) : T("", !0)
    ]));
  }
});
function hi(e, t, r) {
  return e + "|" + JSON.stringify(Object.fromEntries([...t].sort().map((i) => [i, r[i] ?? "*"])));
}
function gi(e) {
  const t = JSON.parse(e);
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("Enter a JSON object.");
  return t;
}
const xi = {
  key: 1,
  class: "pim-stack"
}, bi = {
  key: 3,
  class: "row"
}, yi = {
  key: 4,
  class: "pim-money"
}, ki = {
  class: "pim-currency",
  "aria-hidden": "true"
}, wi = {
  key: 6,
  class: "pim-quantity"
}, Ci = {
  key: 9,
  class: "pim-media muted"
}, _i = {
  key: 10,
  class: "pim-picker"
}, Si = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, $i = {
  key: 1,
  class: "pim-chips"
}, Vi = {
  key: 2,
  class: "pim-read muted"
}, Ei = ["inert"], zi = {
  key: 0,
  class: "pim-chips"
}, Ti = ["value"], Oi = {
  key: 2,
  class: "muted small"
}, Ii = ["id"], Ai = /* @__PURE__ */ $e({
  __name: "FieldControl",
  props: {
    catalogId: {},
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
    const r = e, i = t, s = k(!1);
    Ye(async () => {
      dt(r.attribute) === "component" && (s.value = await He("wc-component-picker"));
    });
    function d(m) {
      const J = m.detail?.thread_id;
      if (!J) {
        W(C.value ? ee.value : void 0);
        return;
      }
      const _ = { ref: ["component", J] };
      W(C.value ? [...ee.value.filter((ie) => ie.ref[1] !== J), _] : _);
    }
    const u = R(() => r.attribute), v = R(() => dt(u.value)), g = R(() => Ke(u.value, r.modelValue).map((m) => typeof m == "string" ? m : Rt(m))), C = R(() => u.value.cardinality !== "one"), A = R(() => r.readonly && !r.editorTag && u.value.form !== "ref"), S = R(() => {
      const m = r.modelValue;
      return ut(m, void 0, u.value);
    }), O = R(() => {
      const m = Ke(u.value, r.modelValue).length;
      return (m ? m + (m === 1 ? " file." : " files.") : "No file.") + " Agents and imports set it; it cannot be changed here.";
    }), x = R(() => r.inputId ?? "f-" + u.value.id), z = R(() => Array.isArray(r.modelValue) ? r.modelValue : []), w = k([]);
    let V = 0, E = null;
    he(() => r.modelValue, () => {
      w.value = E?.length === z.value.length ? E : z.value.map((m, b) => w.value[b] ?? V++), E = null;
    }, { immediate: !0 });
    function K(m, b) {
      const J = [...z.value];
      J[m] = b, W(J);
    }
    function X() {
      const m = u.value.form === "record" ? {} : u.value.form === "bool" ? !1 : u.value.form === "int" || u.value.form === "dec" ? 0 : "";
      E = [...w.value, V++], W([...z.value, m]);
    }
    const I = /* @__PURE__ */ new Set();
    function Z(m, b) {
      b ? I.delete(m) : I.add(m), i("validity", I.size === 0);
    }
    function re(m) {
      I.delete(w.value[m]), i("validity", I.size === 0), E = w.value.filter((b, J) => J !== m), W(z.value.filter((b, J) => J !== m));
    }
    const te = k(""), Ve = R(() => te.value || r.problem || ""), B = R(() => Ve.value ? { "aria-invalid": !0, "aria-describedby": x.value + "-problem" } : {}), de = k("");
    let Ee = "";
    he(() => r.modelValue, (m) => {
      const b = JSON.stringify(m ?? {}, null, 1);
      b !== Ee && (Ee = b, de.value = b, te.value = "", u.value.form === "record" && !C.value && i("validity", !0));
    }, { immediate: !0 });
    function ue(m) {
      de.value = m;
      try {
        const b = gi(m);
        Ee = JSON.stringify(b, null, 1), te.value = "", i("validity", !0), W(b);
      } catch (b) {
        te.value = b instanceof Error ? b.message : "Enter a JSON object.", i("validity", !1);
      }
    }
    function W(m) {
      i("update:modelValue", m);
    }
    const Ae = R(() => typeof r.modelValue == "string" ? r.modelValue : r.modelValue == null ? "" : String(r.modelValue)), Le = R(() => {
      const m = r.modelValue;
      return m == null ? "" : typeof m == "string" || typeof m == "number" ? String(m) : Ze(m);
    }), xe = R(() => $o(u.value)), oe = R(() => {
      const m = r.modelValue;
      if (m && typeof m == "object" && "v" in m) {
        const b = m;
        return { amount: Ze(b.v), unit: b.u };
      }
      if (typeof m == "string") {
        const [b, J] = m.split(/\s+/);
        return { amount: b ?? "", unit: J ?? xe.value[0] ?? "" };
      }
      return { amount: "", unit: xe.value[0] ?? "" };
    });
    function Re(m, b) {
      W(m.trim() === "" ? void 0 : `${m.trim()} ${b}`);
    }
    const be = k(""), me = k([]), ze = k(""), ee = R(() => Ke(u.value, r.modelValue).filter((m) => !!m && typeof m == "object" && "ref" in m)), ce = k({});
    async function ne() {
      const m = typeof be.value == "string" ? be.value.trim() : "";
      if (!m) {
        me.value = [];
        return;
      }
      try {
        me.value = (await Q.query(r.catalogId, { text: m, limit: 8 })).items;
      } catch (b) {
        ze.value = b instanceof Error ? b.message : "Could not search products.";
      }
    }
    function We(m) {
      ce.value[m.product_id] = m.sku;
      const b = { ref: ["product", m.product_id] };
      W(C.value ? [...ee.value.filter((J) => J.ref[1] !== m.product_id), b] : b), be.value = "", me.value = [];
    }
    function je(m) {
      const b = ee.value.filter((J) => J.ref[1] !== m);
      W(C.value ? b : void 0);
    }
    async function Ue() {
      for (const m of ee.value)
        if (!ce.value[m.ref[1]])
          try {
            ce.value[m.ref[1]] = (await Q.product(r.catalogId, { id: m.ref[1] })).product.sku;
          } catch {
            ce.value[m.ref[1]] = m.ref[1];
          }
    }
    Ye(Ue), he(ee, Ue);
    function se(m) {
      const b = m.split(",").map((_) => _.trim()).filter(Boolean);
      if (!b.length) return W(void 0);
      const J = b.map((_) => ({ ref: [v.value, _] }));
      W(C.value ? J : J[0]);
    }
    const ve = R(() => typeof r.modelValue == "string" ? r.modelValue.slice(0, st(u.value) ? 10 : 16) : "");
    function ye(m) {
      if (!m) return W(void 0);
      W(st(u.value) ? m : m + ":00Z");
    }
    const ke = R(() => JSON.stringify(r.modelValue ?? null)), pe = R(() => JSON.stringify(r.attribute.config ?? {}));
    function Te(m) {
      const b = m.detail;
      W(b && typeof b == "object" && "value" in b ? b.value : b);
    }
    return (m, b) => {
      const J = jr("FieldControl", !0);
      return l(), p(P, null, [
        A.value ? (l(), p("p", {
          key: 0,
          class: Se(["pim-read", { muted: !S.value }])
        }, $(S.value || "Not set"), 3)) : C.value && e.attribute.form !== "ref" && !e.editorTag ? (l(), p("div", xi, [
          (l(!0), p(P, null, H(z.value, (_, ie) => (l(), p("div", {
            key: w.value[ie],
            class: "row"
          }, [
            y(J, {
              "catalog-id": e.catalogId,
              attribute: { ...e.attribute, cardinality: "one" },
              "input-id": x.value + "-" + ie,
              revision: e.revision,
              "model-value": _,
              disabled: e.disabled,
              context: e.context,
              "onUpdate:modelValue": (le) => K(ie, le),
              onValidity: (le) => Z(w.value[ie], le)
            }, null, 8, ["catalog-id", "attribute", "input-id", "revision", "model-value", "disabled", "context", "onUpdate:modelValue", "onValidity"]),
            y(c(D), {
              type: "button",
              disabled: e.disabled,
              "aria-label": "Remove value " + (ie + 1),
              onClick: (le) => re(ie),
              severity: "secondary",
              outlined: ""
            }, {
              default: L(() => [
                y(c(F), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                }),
                b[12] || (b[12] = U(" Remove", -1))
              ]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])
          ]))), 128)),
          y(c(D), {
            type: "button",
            disabled: e.disabled,
            onClick: X,
            severity: "secondary",
            outlined: ""
          }, {
            default: L(() => [
              y(c(F), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              b[13] || (b[13] = U(" Add value", -1))
            ]),
            _: 1
          }, 8, ["disabled"])
        ])) : e.editorTag ? (l(), N(ge(e.editorTag), {
          key: 2,
          "catalog-id": e.catalogId,
          value: ke.value,
          config: pe.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: Te
        }, null, 40, ["catalog-id", "value", "config", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "bool" ? (l(), p("label", bi, [
          y(c(ra), {
            "input-id": x.value,
            "model-value": e.modelValue === !0,
            disabled: e.disabled,
            "onUpdate:modelValue": b[0] || (b[0] = (_) => W(_))
          }, null, 8, ["input-id", "model-value", "disabled"]),
          h("span", null, $(e.modelValue === !0 ? "Yes" : e.modelValue === !1 ? "No" : "Not set"), 1)
        ])) : c(Tt)(e.attribute) ? (l(), p("div", yi, [
          y(c(Ce), Oe(B.value, {
            id: x.value,
            type: "text",
            inputmode: "decimal",
            value: Le.value,
            disabled: e.disabled,
            onInput: b[1] || (b[1] = (_) => W(_.target.value === "" ? void 0 : _.target.value))
          }), null, 16, ["id", "value", "disabled"]),
          h("span", ki, $(c(Tt)(e.attribute)), 1)
        ])) : e.attribute.form === "int" || e.attribute.form === "dec" ? (l(), N(c(Ce), Oe({ key: 5 }, B.value, {
          id: x.value,
          type: "text",
          inputmode: "decimal",
          value: Le.value,
          disabled: e.disabled,
          onInput: b[2] || (b[2] = (_) => W(_.target.value === "" ? void 0 : _.target.value))
        }), null, 16, ["id", "value", "disabled"])) : e.attribute.form === "quantity" ? (l(), p("div", wi, [
          y(c(Ce), Oe(B.value, {
            id: x.value,
            type: "text",
            inputmode: "decimal",
            value: oe.value.amount,
            disabled: e.disabled,
            onInput: b[3] || (b[3] = (_) => Re(_.target.value, oe.value.unit))
          }), null, 16, ["id", "value", "disabled"]),
          y(c(qe), {
            "model-value": oe.value.unit,
            disabled: e.disabled,
            "onUpdate:modelValue": b[4] || (b[4] = (_) => Re(oe.value.amount, _)),
            class: "unit",
            "aria-label": e.label && e.label + " unit",
            options: [...xe.value.map((_) => ({ value: _, label: String(_) }))],
            "option-label": "label",
            "option-value": "value",
            appendTo: "self"
          }, null, 8, ["model-value", "disabled", "aria-label", "options"])
        ])) : e.attribute.form === "time" ? (l(), N(c(Ce), Oe({ key: 7 }, B.value, {
          id: x.value,
          type: c(st)(e.attribute) ? "date" : "datetime-local",
          value: ve.value,
          disabled: e.disabled,
          onInput: b[5] || (b[5] = (_) => ye(_.target.value))
        }), null, 16, ["id", "type", "value", "disabled"])) : e.attribute.form === "ref" && v.value === "term" ? (l(), N(fi, {
          key: 8,
          readonly: e.readonly,
          "catalog-id": e.catalogId,
          attribute: e.attribute,
          "model-value": e.modelValue,
          disabled: e.disabled,
          revision: e.revision,
          "input-id": x.value,
          label: e.label,
          "onUpdate:modelValue": W
        }, null, 8, ["readonly", "catalog-id", "attribute", "model-value", "disabled", "revision", "input-id", "label"])) : e.attribute.form === "ref" && v.value === "asset" ? (l(), p("p", Ci, [
          y(c(F), {
            icon: "tabler:photo",
            "aria-hidden": "true"
          }),
          h("span", null, $(O.value), 1)
        ])) : e.attribute.form === "ref" && v.value === "product" ? (l(), p("div", _i, [
          ze.value ? (l(), p("div", Si, $(ze.value), 1)) : T("", !0),
          ee.value.length ? (l(), p("div", $i, [
            (l(!0), p(P, null, H(ee.value, (_) => (l(), N(c(Be), {
              key: _.ref[1],
              class: "kx-tag-sm mono",
              severity: "secondary"
            }, {
              default: L(() => [
                U($(ce.value[_.ref[1]] ?? "…"), 1),
                !e.disabled && !e.readonly ? (l(), N(c(D), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove " + (ce.value[_.ref[1]] ?? _.ref[1]),
                  onClick: (ie) => je(_.ref[1]),
                  size: "small",
                  text: "",
                  severity: "secondary"
                }, {
                  default: L(() => [
                    y(c(F), { icon: "tabler:x" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])) : T("", !0)
              ]),
              _: 2
            }, 1024))), 128))
          ])) : T("", !0),
          e.readonly && !ee.value.length ? (l(), p("p", Vi, "Not set")) : T("", !0),
          !e.disabled && !e.readonly && (C.value || !ee.value.length) ? (l(), N(c(ta), {
            key: 3,
            "input-id": x.value,
            modelValue: be.value,
            "onUpdate:modelValue": b[6] || (b[6] = (_) => be.value = _),
            suggestions: me.value,
            "option-label": "sku",
            appendTo: "self",
            placeholder: "Search products by SKU or text",
            delay: 200,
            onComplete: ne,
            onItemSelect: b[7] || (b[7] = (_) => We(_.value))
          }, null, 8, ["input-id", "modelValue", "suggestions"])) : T("", !0)
        ])) : e.readonly && e.attribute.form === "ref" && (v.value === "component" || e.linkTag) ? (l(), p("p", {
          key: 11,
          class: Se(["pim-read", { muted: !ee.value.length }])
        }, [
          ee.value.length ? e.detailTag ? (l(!0), p(P, { key: 1 }, H(ee.value, (_) => (l(), N(ge(e.detailTag), {
            key: _.ref[1],
            "catalog-id": e.catalogId,
            kind: v.value,
            target: _.ref[1]
          }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : (l(), p(P, { key: 2 }, [
            U($(S.value), 1)
          ], 64)) : (l(), p(P, { key: 0 }, [
            U("Not set")
          ], 64))
        ], 2)) : e.attribute.form === "ref" && v.value === "component" && !e.linkTag ? (l(), p("div", {
          key: 12,
          class: "pim-stack",
          inert: e.disabled || void 0
        }, [
          C.value ? (l(), p("div", zi, [
            (l(!0), p(P, null, H(ee.value, (_) => (l(), N(c(Be), {
              key: _.ref[1],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: L(() => [
                b[14] || (b[14] = U("Linked component", -1)),
                e.disabled ? T("", !0) : (l(), N(c(D), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove component",
                  onClick: (ie) => je(_.ref[1]),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: L(() => [
                    y(c(F), {
                      icon: "tabler:x",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["onClick"]))
              ]),
              _: 2
            }, 1024))), 128))
          ])) : T("", !0),
          s.value ? (l(), p("wc-component-picker", {
            key: 1,
            value: JSON.stringify({ thread_id: C.value ? "" : ee.value[0]?.ref[1] ?? "" }),
            onChange: d
          }, null, 40, Ti)) : (l(), p("span", Oi, "Component picker is loading."))
        ], 8, Ei)) : e.attribute.form === "ref" && e.linkTag ? (l(), N(ge(e.linkTag), {
          key: 13,
          "catalog-id": e.catalogId,
          kind: v.value,
          value: ke.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: Te
        }, null, 40, ["catalog-id", "kind", "value", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "ref" ? (l(), N(c(Ce), Oe({ key: 14 }, B.value, {
          id: x.value,
          value: g.value.join(", "),
          disabled: e.disabled,
          placeholder: v.value + " id",
          onInput: b[8] || (b[8] = (_) => se(_.target.value)),
          class: "mono"
        }), null, 16, ["id", "value", "disabled", "placeholder"])) : e.attribute.form === "record" ? (l(), N(c(Ft), Oe({ key: 15 }, B.value, {
          id: x.value,
          rows: "3",
          value: de.value,
          disabled: e.disabled,
          onInput: b[9] || (b[9] = (_) => ue(_.target.value)),
          class: "mono"
        }), null, 16, ["id", "value", "disabled"])) : e.attribute.type.endsWith(":rich_text") || e.attribute.type.endsWith(":text") && Ae.value.length > 80 ? (l(), N(c(Ft), Oe({ key: 16 }, B.value, {
          id: x.value,
          rows: "3",
          value: Ae.value,
          disabled: e.disabled,
          onInput: b[10] || (b[10] = (_) => W(_.target.value))
        }), null, 16, ["id", "value", "disabled"])) : (l(), N(c(Ce), Oe({ key: 17 }, B.value, {
          id: x.value,
          class: { mono: e.attribute.type.endsWith(":identifier") },
          type: "text",
          value: Ae.value,
          disabled: e.disabled,
          onInput: b[11] || (b[11] = (_) => W(_.target.value))
        }), null, 16, ["id", "class", "value", "disabled"])),
        Ve.value ? (l(), p("span", {
          key: 18,
          id: x.value + "-problem",
          class: "kx-err inline",
          role: "alert"
        }, $(Ve.value), 9, Ii)) : T("", !0),
        e.attribute.form === "ref" && e.detailTag && !e.linkTag && !e.readonly ? (l(!0), p(P, { key: 19 }, H(c(Ke)(e.attribute, e.modelValue), (_) => (l(), N(ge(e.detailTag), {
          key: _.ref[1],
          "catalog-id": e.catalogId,
          kind: v.value,
          target: _.ref[1]
        }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : T("", !0)
      ], 64);
    };
  }
}), Pi = { class: "kx-head pim-head" }, Ni = { class: "kx-head-icon" }, Li = { class: "kx-head-text" }, Ri = { class: "pim-title-line" }, ji = ["title"], Ui = { class: "mono" }, Mi = { class: "kx-head-sub" }, Fi = { class: "kx-head-actions" }, Di = {
  key: 1,
  class: "muted small",
  role: "status"
}, Bi = { class: "pim-status-value" }, qi = ["data-status"], Hi = {
  key: 0,
  class: "pim-toolbar",
  "aria-label": "Product sections"
}, Wi = { class: "small muted" }, Ji = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Ki = {
  key: 2,
  class: "kx-loading"
}, Yi = {
  key: 0,
  class: "pim-lineage small muted"
}, Gi = { key: 0 }, Qi = { class: "form pim-product-form" }, Zi = ["data-aspect"], Xi = { class: "pim-aspect-head" }, en = { class: "pim-fields" }, tn = { class: "pim-f-label" }, rn = ["for"], an = ["title", "aria-label"], on = {
  key: 0,
  class: "pim-f-note on"
}, nn = {
  key: 1,
  class: "pim-f-note"
}, sn = {
  key: 0,
  class: "pim-extension-panel"
}, ln = { class: "pim-stack" }, cn = { class: "pim-table" }, pn = { class: "pim-group-head" }, dn = { class: "pim-card-body pad pim-stack history" }, un = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, mn = {
  key: 1,
  class: "muted small"
}, vn = {
  key: 2,
  class: "muted small",
  role: "status"
}, fn = ["title"], hn = {
  key: 0,
  class: "muted small"
}, gn = { class: "muted small pim-history-by" }, xn = ["datetime"], bn = { class: "pim-table" }, yn = { class: "pim-group-head" }, kn = { class: "pim-card-body pad pim-stack" }, wn = {
  key: 0,
  class: "muted small"
}, Cn = {
  key: 1,
  class: "muted small"
}, _n = { class: "muted small" }, Sn = {
  key: 2,
  class: "small muted pim-findings"
}, $n = /* @__PURE__ */ $e({
  __name: "ProductEditor",
  props: {
    catalogId: {},
    productId: {}
  },
  setup(e) {
    const t = e, r = k(null), i = k(null), s = k(Nt()), d = k([]), u = k(0), v = k({}), g = k(/* @__PURE__ */ new Map()), C = k(/* @__PURE__ */ new Map()), A = k(""), S = k(!1), O = k(!1), x = k(""), z = k(""), w = k(""), V = k(null), E = et(), K = k(/* @__PURE__ */ new Set());
    function X(n, o) {
      o ? K.value.delete(B(n)) : K.value.add(B(n));
    }
    const I = R(() => i.value?.product), Z = R(() => {
      const n = i.value?.values["core.name"]?.value;
      return typeof n == "string" && n.trim() ? n : I.value?.sku || "Untitled product";
    }), re = R(() => r.value && I.value ? r.value.families[I.value.family] : void 0), te = R(() => {
      if (!r.value || !I.value || !i.value) return [];
      const n = I.value.product_id, o = i.value.values, a = /* @__PURE__ */ new Map();
      for (const [j, ae] of Object.entries(r.value.attributes)) {
        if (o[j]?.owner !== n) continue;
        const fe = j.split(".")[0];
        a.has(fe) || a.set(fe, []), a.get(fe).push([j, ae]);
      }
      const f = /* @__PURE__ */ new Map();
      for (const j of r.value.declaration.aspects ?? []) {
        f.set(j.namespace, f.size);
        for (const ae of j.attributes ?? []) f.set(j.namespace + "." + ae.code, f.size);
      }
      const M = (j) => f.get(j) ?? Number.MAX_SAFE_INTEGER, q = (j, ae) => M(j) - M(ae) || j.localeCompare(ae);
      return [...a.entries()].sort(([j], [ae]) => q(j, ae)).map(([j, ae]) => ({ aspect: j, attributes: ae.sort(([fe], [gt]) => q(fe, gt)) }));
    }), Ve = R(() => r.value?.dimensions ?? []);
    function B(n) {
      return hi(n, r.value?.attributes[n]?.scope ?? [], v.value);
    }
    function de(n) {
      const o = g.value.get(B(n));
      return o ? o.clear ? void 0 : o.value : i.value?.values[n]?.value;
    }
    function Ee(n) {
      const o = i.value?.values[n];
      return !o || g.value.has(B(n)) ? "" : o.state === "inherited" ? "inherited" : o.state === "fallback" ? "falls back" : o.state === "default" ? "default" : o.state === "cleared" ? "intentionally empty" : o.source ? "from " + o.source : "";
    }
    function ue(n) {
      const o = i.value?.values[n];
      return !r.value?.access.write || !!o && o.state === "inherited";
    }
    function W(n, o) {
      C.value.delete(B(n)), g.value.size || (V.value = I.value?.version ?? null), o === void 0 || o === "" ? g.value.set(B(n), { clear: !0 }) : g.value.set(B(n), { value: o }), g.value = new Map(g.value);
    }
    function Ae(n) {
      g.value.delete(B(n)), C.value.delete(B(n)), g.value = new Map(g.value), K.value.delete(B(n)), g.value.size || (V.value = null);
    }
    function Le() {
      g.value = /* @__PURE__ */ new Map(), C.value.clear(), K.value.clear(), V.value = null, ne();
    }
    function xe(n) {
      if (!r.value) return [];
      const o = Vo(re.value, n), a = Eo(r.value, o);
      return a.length ? a : o;
    }
    function oe(n, o) {
      const a = [], f = Ee(n);
      return f && a.push(f), o.cardinality !== "one" && !ue(n) && a.push(o.cardinality === "set" ? "several" : "in order"), o.scope.length && a.push("per " + o.scope.join(" and ")), a.join(" · ");
    }
    const Re = ["active", "draft", "archived"].map((n) => ({ value: n, label: De(n) })), be = {
      product_has_variants: "This product has variants. Delete them first.",
      product_referenced: "Other products refer to this one. Remove those references first."
    };
    async function me(n) {
      if (!I.value || S.value || g.value.size) return !1;
      S.value = !0, A.value = "";
      try {
        const a = (await Q.apply(t.catalogId, [{ product: { id: I.value.product_id }, expect_version: I.value.version, ...n }])).outcomes[0];
        if (a?.outcome === "updated" || a?.outcome === "unchanged") return !0;
        if (a?.outcome === "conflict")
          return await ne(), A.value = "Someone else changed this product. It is reloaded; try again.", !1;
        const f = a?.findings?.[0];
        return A.value = f?.code && be[f.code] || f?.message || "The catalog did not accept the change.", !1;
      } catch (o) {
        return A.value = o instanceof Error ? o.message : "Could not change the product.", !1;
      } finally {
        S.value = !1;
      }
    }
    async function ze(n) {
      n !== I.value?.status && await me({ status: n }) && await ne();
    }
    async function ee() {
      if (!I.value) return;
      await It.confirm({
        header: "Delete product",
        message: `${I.value.sku} “${Z.value}” goes to the trash with its values and history, and leaves every channel it is published to. An agent can restore it until the catalog empties its trash.`,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await me({ delete: !0 }) && _e({ name: "catalog", id: t.catalogId });
    }
    async function ce() {
      if (!(!I.value || !r.value || K.value.size)) {
        S.value = !0, A.value = "", x.value = "", C.value.clear();
        try {
          const n = [], o = [];
          for (const [q, j] of g.value) {
            const [ae, fe] = q.split("|"), gt = r.value.attributes[ae], xt = { attr: ae }, jt = JSON.parse(fe), bt = {};
            for (const yt of gt.scope) jt[yt] && (bt[yt] = jt[yt]);
            Object.keys(bt).length && (xt.ctx = bt), j.clear ? o.push(xt) : n.push({ ...xt, value: j.value });
          }
          const a = { product: { id: I.value.product_id }, expect_version: V.value ?? I.value.version };
          n.length && (a.set = n), o.length && (a.clear = o);
          const M = (await Q.apply(t.catalogId, [a])).outcomes[0];
          if (M?.outcome === "conflict")
            throw new Error("Someone else changed this product. Your edits keep their original version; discard them to reload or reconcile them before saving.");
          if (!M || M.outcome !== "updated" && M.outcome !== "unchanged") {
            const q = (M?.findings ?? []).filter((j) => !j.attribute || !g.value.has(B(j.attribute)) ? !0 : (C.value.set(B(j.attribute), or(j, r.value?.attributes[j.attribute], de(j.attribute))), !1));
            if (C.value.size && !q.length) return;
            throw new Error(q.map((j) => (j.attribute ? G(j.attribute) + ": " : "") + or(j)).join("; ") || "The catalog did not accept the changes.");
          }
          g.value = /* @__PURE__ */ new Map(), V.value = null, x.value = M.outcome === "unchanged" ? "Nothing changed" : `Saved as version ${M.version}`, setTimeout(() => {
            g.value.size === 0 && (x.value = "");
          }, 4e3), await ne();
        } catch (n) {
          A.value = n instanceof Error ? n.message : "Could not save.";
        } finally {
          S.value = !1;
        }
      }
    }
    async function ne() {
      const n = E();
      O.value = !0;
      const o = { ...v.value };
      A.value = "";
      try {
        const a = await Q.schema(t.catalogId);
        if (!n()) return;
        for (const q of a.dimensions) o[q.name] || (o[q.name] = q.members[0]);
        const f = await Q.product(t.catalogId, { id: t.productId }, Object.keys(o).length ? o : void 0);
        if (!n()) return;
        v.value = o, r.value = a, i.value = f, s.value = Cr(a), ft(), ie(), w.value || (w.value = (await Q.catalogSummary(t.catalogId)).title), !z.value && te.value.length && (z.value = te.value[0].aspect);
        const M = await Promise.all(go(s.value).map(async (q) => await He(q) ? q : null));
        if (!n()) return;
        d.value = M.filter((q) => q !== null);
      } catch (a) {
        if (!n()) return;
        A.value = a instanceof Error ? a.message : "Could not load the product.";
      } finally {
        n() && (O.value = !1);
      }
    }
    function We(n) {
      const o = s.value.editors[n.type];
      return o && d.value.includes(o) ? o : void 0;
    }
    function je(n) {
      const o = s.value.links[dt(n)]?.picker;
      return o && d.value.includes(o) ? o : void 0;
    }
    function Ue(n) {
      const o = s.value.links[dt(n)]?.detail;
      return o && d.value.includes(o) ? o : void 0;
    }
    function se(n, o) {
      v.value = { ...v.value, [n]: o }, ne();
    }
    const ve = k(null);
    function ye(n) {
      z.value = n, ve.value?.querySelector(`[data-aspect="${n}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const ke = R(() => Object.entries(i.value?.readiness ?? {})), pe = k([]), Te = k({}), m = k(""), b = k({});
    async function J() {
      const n = new Set(pe.value.flatMap((a) => a.attribute && r.value?.attributes[a.attribute]?.vocabulary || [])), o = await Promise.all([...n].map(async (a) => [a, (await Q.termsPage(t.catalogId, a)).terms]));
      b.value = Object.fromEntries(o);
    }
    const _ = k("");
    async function ie() {
      m.value = "", _.value = "";
      try {
        pe.value = (await Q.history(t.catalogId, { id: t.productId, limit: 12 })).entries;
      } catch (n) {
        m.value = n instanceof Error ? n.message : "Could not load history.";
        return;
      }
      try {
        await J();
      } catch {
      }
      try {
        Te.value = await Q.principalLabels(pe.value.map((n) => n.actor));
      } catch (n) {
        _.value = n instanceof Error ? n.message : "Could not load names.";
      }
    }
    function le(n) {
      if (n.kind === "value" || n.attribute)
        return zo(n.attribute ? G(n.attribute) : "value", n.before, n.after, n.attribute ? r.value?.attributes[n.attribute] : void 0, b.value);
      switch (n.kind) {
        case "created":
          return "Created";
        case "released":
          return `Released v${String(n.after?.version ?? "")}`;
        case "withdrawn":
          return "Withdrawn";
        case "status":
          return `Status: ${De(String(n.before ?? ""))} → ${De(String(n.after ?? ""))}`;
        case "moved":
          return "Moved under another parent";
        default:
          return G(n.kind);
      }
    }
    const Me = k([]);
    async function ft() {
      const n = [];
      let o = I.value?.parent_id;
      for (; o; )
        try {
          const a = await Q.product(t.catalogId, { id: o });
          n.unshift({ product_id: a.product.product_id, sku: a.product.sku }), o = a.product.parent_id;
        } catch {
          break;
        }
      Me.value = n;
    }
    function Je(n) {
      const o = n.context ? ` for ${n.context.replace(/;/g, ", ").replace(/=/g, " ")}` : "", a = n.attribute ? G(n.attribute) : "";
      return n.code === "missing" ? `${a} is missing${o}` : n.code === "not_authored" ? `${a} needs its own value${o}, not a fallback` : n.code === "check_unavailable" ? "A check could not run" : n.message ?? `${n.code ?? "finding"} ${a}${o}`;
    }
    const ht = Xe(`component.${t.catalogId}`, () => {
      Q.invalidateTerms(t.catalogId), u.value++, g.value.size === 0 && ne();
    });
    return vt(ne), Ne(() => {
      ht(), E();
    }), (n, o) => (l(), p(P, null, [
      h("header", Pi, [
        y(c(D), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to " + (w.value || "catalog"),
          onClick: o[0] || (o[0] = (a) => c(_e)({ name: "catalog", id: e.catalogId }))
        }, {
          default: L(() => [
            y(c(F), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["aria-label"]),
        h("div", Ni, [
          y(c(F), {
            icon: "tabler:package",
            "aria-hidden": "true"
          })
        ]),
        h("div", Li, [
          h("div", Ri, [
            h("h1", {
              class: "kx-title pim-one-line",
              title: Z.value
            }, $(Z.value), 9, ji),
            I.value ? (l(), p(P, { key: 0 }, [
              h("code", Ui, $(I.value.sku), 1),
              y(c(Be), {
                class: "kx-tag-sm",
                severity: "secondary",
                value: c(G)(I.value.family)
              }, null, 8, ["value"]),
              r.value?.access.write ? T("", !0) : (l(), N(c(Be), {
                key: 0,
                class: "kx-tag-sm",
                severity: c(Sr)(I.value.status),
                value: c(De)(I.value.status)
              }, null, 8, ["severity", "value"]))
            ], 64)) : T("", !0)
          ]),
          h("p", Mi, $([w.value || "Catalog", I.value ? "Version " + I.value.version : ""].filter(Boolean).join(" · ")), 1)
        ]),
        h("div", Fi, [
          g.value.size ? (l(), N(c(Be), {
            key: 0,
            class: "kx-tag-sm pim-unsaved",
            severity: "warn",
            value: "Unsaved changes"
          })) : x.value ? (l(), p("span", Di, $(x.value), 1)) : T("", !0),
          (l(!0), p(P, null, H(s.value.actions.filter((a) => a.target === "product"), (a) => (l(), p(P, {
            key: a.tag
          }, [
            I.value && d.value.includes(a.tag) ? (l(), N(ge(a.tag), {
              key: 0,
              "catalog-id": e.catalogId,
              "product-ids": JSON.stringify([I.value.product_id]),
              target: "product",
              onNavigate: c(Et)
            }, null, 40, ["catalog-id", "product-ids", "onNavigate"])) : T("", !0)
          ], 64))), 128)),
          I.value && r.value?.access.write ? (l(), p(P, { key: 2 }, [
            y(c(qe), {
              class: "pim-status",
              "aria-label": "Status",
              "model-value": I.value.status,
              options: c(Re),
              "option-label": "label",
              "option-value": "value",
              "append-to": "self",
              disabled: S.value || O.value || g.value.size > 0,
              title: g.value.size ? "Save or discard your changes first" : "Status",
              "onUpdate:modelValue": ze
            }, {
              value: L(({ value: a }) => [
                h("span", Bi, [
                  h("span", {
                    class: "pim-dot",
                    "data-status": a,
                    "aria-hidden": "true"
                  }, null, 8, qi),
                  U($(c(De)(a)), 1)
                ])
              ]),
              _: 1
            }, 8, ["model-value", "options", "disabled", "title"]),
            y(c(D), {
              type: "button",
              severity: "secondary",
              text: "",
              "aria-label": "Delete product",
              title: g.value.size ? "Save or discard your changes first" : "Delete product",
              disabled: S.value || O.value || g.value.size > 0,
              onClick: ee
            }, {
              default: L(() => [
                y(c(F), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["title", "disabled"])
          ], 64)) : T("", !0),
          r.value?.access.write ? (l(), N(c(D), {
            key: 3,
            type: "button",
            disabled: !g.value.size || S.value,
            class: "pim-discard",
            onClick: Le,
            severity: "secondary",
            outlined: ""
          }, {
            default: L(() => [
              y(c(F), {
                icon: "tabler:restore",
                "aria-hidden": "true"
              }),
              o[2] || (o[2] = U(" Discard", -1))
            ]),
            _: 1
          }, 8, ["disabled"])) : T("", !0),
          r.value?.access.write ? (l(), N(c(D), {
            key: 4,
            type: "button",
            disabled: !g.value.size || S.value || O.value || K.value.size > 0,
            class: "pim-primary",
            onClick: ce
          }, {
            default: L(() => [...o[3] || (o[3] = [
              U("Save", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])) : T("", !0)
        ])
      ]),
      I.value && r.value ? (l(), p("div", Hi, [
        y(c(Qr), {
          value: z.value,
          "onUpdate:value": o[1] || (o[1] = (a) => ye(String(a)))
        }, {
          default: L(() => [
            y(c(Zr), null, {
              default: L(() => [
                (l(!0), p(P, null, H(te.value, (a) => (l(), N(c(Xr), {
                  key: a.aspect,
                  value: a.aspect
                }, {
                  default: L(() => [
                    U($(c(G)(a.aspect)), 1)
                  ]),
                  _: 2
                }, 1032, ["value"]))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"]),
        (l(!0), p(P, null, H(Ve.value, (a) => (l(), p("label", {
          key: a.name,
          class: "row"
        }, [
          h("span", Wi, $(c(G)(a.name)), 1),
          y(c(ea), {
            "model-value": v.value[a.name],
            options: a.members,
            "allow-empty": !1,
            "aria-label": a.name,
            "onUpdate:modelValue": (f) => se(a.name, f)
          }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])
        ]))), 128))
      ])) : T("", !0),
      A.value ? (l(), p("div", Ji, $(A.value), 1)) : T("", !0),
      !I.value || !r.value ? (l(), p("div", Ki, "Loading…")) : (l(), p(P, { key: 3 }, [
        Me.value.length ? (l(), p("div", Yi, [
          o[4] || (o[4] = U(" Belongs to ", -1)),
          (l(!0), p(P, null, H(Me.value, (a, f) => (l(), p(P, {
            key: a.product_id
          }, [
            y(c(D), {
              link: "",
              size: "small",
              class: "pim-sku mono",
              label: a.sku,
              onClick: (M) => c(_e)({ name: "product", id: e.catalogId, product: a.product_id })
            }, null, 8, ["label", "onClick"]),
            f < Me.value.length - 1 ? (l(), p("span", Gi, " › ")) : T("", !0)
          ], 64))), 128))
        ])) : T("", !0),
        h("div", {
          ref_key: "editorEl",
          ref: ve,
          class: "pim-editor"
        }, [
          h("section", Qi, [
            te.value.length === 0 ? (l(), N(Qe, {
              key: 0,
              icon: "tabler:forms",
              title: "No fields at this level",
              hint: "The family sets these fields on another level of the product."
            })) : T("", !0),
            (l(!0), p(P, null, H(te.value, (a) => (l(), p("section", {
              key: a.aspect,
              class: "pim-aspect",
              "data-aspect": a.aspect
            }, [
              h("header", Xi, [
                h("h3", null, $(c(G)(a.aspect)), 1)
              ]),
              h("div", en, [
                (l(!0), p(P, null, H(a.attributes, ([f, M]) => (l(), p("div", {
                  key: f,
                  class: Se(["pim-f", ["pim-w-" + M.width, { dirty: g.value.has(B(f)), locked: ue(f), refused: C.value.has(B(f)) }]])
                }, [
                  h("div", tn, [
                    h("label", {
                      for: "f-" + M.id
                    }, [
                      U($(c(G)(f)), 1),
                      xe(f).length && r.value.access.write ? (l(), p("span", {
                        key: 0,
                        class: "pim-req",
                        title: "Required for " + xe(f).join(", "),
                        "aria-label": "required for " + xe(f).join(", ")
                      }, "*", 8, an)) : T("", !0)
                    ], 8, rn),
                    g.value.has(B(f)) ? (l(), p("span", on, "edited")) : oe(f, M) ? (l(), p("span", nn, $(oe(f, M)), 1)) : T("", !0),
                    g.value.has(B(f)) ? (l(), N(c(D), {
                      key: 2,
                      type: "button",
                      "aria-label": "Revert " + c(G)(f),
                      title: "Revert",
                      disabled: S.value,
                      onClick: (q) => Ae(f),
                      class: "revert",
                      text: "",
                      severity: "secondary",
                      size: "small"
                    }, {
                      default: L(() => [
                        y(c(F), { icon: "tabler:arrow-back-up" })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])) : T("", !0)
                  ]),
                  y(Ai, {
                    "catalog-id": e.catalogId,
                    revision: u.value,
                    attribute: M,
                    "model-value": de(f),
                    "editor-tag": We(M),
                    "link-tag": je(M),
                    disabled: S.value || O.value,
                    readonly: ue(f),
                    context: v.value,
                    "detail-tag": Ue(M),
                    label: c(G)(f),
                    problem: C.value.get(B(f)),
                    onValidity: (q) => X(f, q),
                    "onUpdate:modelValue": (q) => W(f, q)
                  }, null, 8, ["catalog-id", "revision", "attribute", "model-value", "editor-tag", "link-tag", "disabled", "readonly", "context", "detail-tag", "label", "problem", "onValidity", "onUpdate:modelValue"])
                ], 2))), 128))
              ])
            ], 8, Zi))), 128)),
            (l(!0), p(P, null, H(s.value.panels, (a) => (l(), p(P, {
              key: a.tag
            }, [
              d.value.includes(a.tag) ? (l(), p("section", sn, [
                (l(), N(ge(a.tag), {
                  "catalog-id": e.catalogId,
                  "product-id": I.value.product_id,
                  family: I.value.family,
                  readonly: !r.value.access.write || void 0,
                  onNavigate: c(Et)
                }, null, 40, ["catalog-id", "product-id", "family", "readonly", "onNavigate"]))
              ])) : T("", !0)
            ], 64))), 128))
          ]),
          h("aside", ln, [
            h("div", cn, [
              h("div", pn, [
                y(c(F), { icon: "tabler:history" }),
                o[5] || (o[5] = h("h3", null, "History", -1))
              ]),
              h("div", dn, [
                m.value ? (l(), p("div", un, $(m.value), 1)) : pe.value.length === 0 ? (l(), p("div", mn, "No changes recorded yet.")) : T("", !0),
                _.value ? (l(), p("div", vn, "Names unavailable: " + $(_.value), 1)) : T("", !0),
                (l(!0), p(P, null, H(pe.value, (a) => (l(), p("div", {
                  key: a.seq + ":" + a.n,
                  class: "pim-history-row"
                }, [
                  h("div", {
                    title: le(a) + (a.ctx ? " · " + a.ctx : "")
                  }, [
                    U($(le(a)), 1),
                    a.ctx ? (l(), p("span", hn, " · " + $(a.ctx), 1)) : T("", !0)
                  ], 8, fn),
                  h("div", gn, [
                    h("span", null, [
                      U($(Te.value[a.actor] ?? c(Lt)(a.actor, "Person")), 1),
                      a.source ? (l(), p(P, { key: 0 }, [
                        U(" via " + $(a.source), 1)
                      ], 64)) : T("", !0)
                    ]),
                    h("time", {
                      datetime: a.at
                    }, $(c(_r)(a.at)), 9, xn)
                  ])
                ]))), 128))
              ])
            ]),
            h("div", bn, [
              h("div", yn, [
                y(c(F), { icon: "tabler:circle-check" }),
                o[6] || (o[6] = h("h3", null, "Readiness", -1))
              ]),
              h("div", kn, [
                I.value.is_item ? ke.value.length === 0 ? (l(), p("div", Cn, "No requirement sets.")) : T("", !0) : (l(), p("div", wn, "Readiness is evaluated on items.")),
                (l(!0), p(P, null, H(ke.value, ([a, f]) => (l(), p("div", {
                  key: a,
                  class: "row"
                }, [
                  h("span", {
                    class: Se(["pim-dot", f.length ? "bad" : "ok"])
                  }, null, 2),
                  h("span", null, $(c(G)(a)), 1),
                  h("span", _n, $(f.length ? f.length + " to fix" : "Ready"), 1)
                ]))), 128)),
                ke.value.some(([, a]) => a.length) ? (l(), p("ul", Sn, [
                  (l(!0), p(P, null, H(ke.value, ([a, f]) => (l(), p(P, { key: a }, [
                    (l(!0), p(P, null, H(f, (M, q) => (l(), p("li", {
                      key: a + q
                    }, $(Je(M)), 1))), 128))
                  ], 64))), 128))
                ])) : T("", !0)
              ])
            ])
          ])
        ], 512)
      ], 64))
    ], 64));
  }
}), Vn = { class: "pim-page" }, En = /* @__PURE__ */ $e({
  __name: "PimApp",
  setup(e) {
    const t = qa(), r = Ha();
    function i(u) {
      return String(u ?? "").replace(/^\/+|\/+$/g, "");
    }
    he(() => t.value?.route, (u) => {
      const v = i(u);
      Vt.view = kr(v);
    }, { immediate: !0 });
    const s = Ya((u) => {
      r("navigate", { route: u });
    });
    Ne(s);
    const d = R(() => Vt.view);
    return (u, v) => (l(), p("div", Vn, [
      d.value.name === "catalogs" ? (l(), N(vo, { key: 0 })) : d.value.name === "catalog" ? (l(), N(ui, {
        key: d.value.id,
        "catalog-id": d.value.id
      }, null, 8, ["catalog-id"])) : (l(), N($n, {
        key: d.value.id + d.value.product,
        "catalog-id": d.value.id,
        "product-id": d.value.product
      }, null, 8, ["catalog-id", "product-id"]))
    ]));
  }
}), zn = `:root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset);box-shadow:none}.p-button.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color)!important;outline:none!important;box-shadow:var(--p-focus-ring-shadow)!important}.p-button.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color)!important;outline-offset:var(--p-focus-ring-offset)!important;box-shadow:none!important}.kx-head{display:flex;align-items:center;gap:12px;padding:20px 24px 14px;flex-wrap:wrap}.kx-head-icon{width:40px;height:40px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-head-icon svg{width:22px;height:22px}.kx-head-text{flex:1 1 12rem;min-width:0}.kx-title{font-size:17px;font-weight:700;color:var(--p-text-color);margin:0}.kx-head-sub{font-size:13px;color:var(--p-text-muted-color);margin:2px 0 0}.kx-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}@media(max-width:767px){.kx-head{padding:12px 16px;gap:8px}.kx-head-icon,.kx-head-text{display:none}.kx-head-actions{flex:1 1 100%;margin-left:0}.kx-head-actions .kx-search{flex:1 1 140px;min-width:0;width:auto;max-width:none}.kx-head-actions .kx-count-muted{display:none}}.kx-shell{flex:1;min-height:0;display:grid;grid-template-columns:var(--kx-rail-width) minmax(0,1fr);background:var(--p-content-background)}.kx-rail{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--p-content-border-color);background:color-mix(in srgb,var(--p-text-color) 2.5%,var(--p-content-background))}.kx-rail-body{flex:1;min-height:0;overflow-y:auto;padding:4px 8px 12px}.kx-main{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}.kx-main-scroll{flex:1;min-height:0;overflow-y:auto;padding:18px 28px 80px 24px;display:flex;flex-direction:column;gap:16px}@media(max-width:760px){.kx-shell{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto minmax(0,1fr)}.kx-rail{max-height:40vh;border-right:none;border-bottom:1px solid var(--p-content-border-color)}.kx-main-scroll{padding:20px 22px 64px}}.kx-railhead{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 12px 10px;border-bottom:1px solid var(--p-content-border-color)}.kx-railhead-title{font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railhead-title b{color:var(--p-text-muted-color);margin-left:4px;font-variant-numeric:tabular-nums}.kx-railhead-acts{display:flex;align-items:center;gap:2px}.kx-railsec+.kx-railsec{border-top:1px solid var(--p-content-border-color)}.kx-railsec-h{display:flex;align-items:center;gap:6px;width:100%;padding:9px 12px 7px;background:none;border:none;cursor:pointer;font:inherit;font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railsec-h:hover{color:var(--p-text-muted-color)}.kx-railsec-chev{width:13px;height:13px;flex:none;transition:transform .15s ease}.kx-railsec:not(.closed) .kx-railsec-chev{transform:rotate(90deg)}.kx-railsec-ic{width:14px;height:14px;flex:none}.kx-railsec-t{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-railsec-h .count{margin-left:auto;color:var(--p-text-muted-color);font-variant-numeric:tabular-nums}.kx-railsec-b{padding:2px 0 8px}.kx-system-tabs.p-tabs{margin-bottom:0;flex:none;min-width:0;border-bottom:1px solid var(--p-content-border-color)}.kx-system-tabs .p-tablist-tab-list{padding-inline:var(--kickside-system-surface-gutter, 24px)}.kx-system-tab-count{padding-inline:6px;border-radius:999px;font-size:inherit;line-height:inherit;color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 8%,transparent);font-variant-numeric:tabular-nums}.kx-system-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;min-height:58px;padding:12px var(--kickside-system-surface-gutter, 24px);color:var(--p-text-muted-color);font-size:12.5px}.kx-system-pane{flex:1;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);overflow:auto}.kx-system-tools{grid-row:1;min-width:0}.kx-system-body{grid-row:2;min-width:0;min-height:0;overflow:auto}.kx-system-pane:has(>.kx-system-body>.kx-empty){grid-template-rows:minmax(120px,auto) minmax(0,1fr)}.kx-rail-nav{display:grid;grid-template-columns:minmax(0,1fr);gap:2px}.kx-rail-item{display:flex;align-items:center;gap:9px;width:100%;min-width:0;height:36px;padding:0 10px;border:1px solid transparent;border-radius:var(--kx-radius-8);cursor:pointer;color:var(--p-text-muted-color);background:transparent;font:inherit;font-size:13px;font-weight:550;text-align:left}.kx-rail-item svg{flex:none;width:17px;height:17px}.kx-rail-item>span{flex:1}.kx-rail-item:hover{color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 5%,transparent)}.kx-rail-item:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-rail-item.on{color:var(--p-text-color);border-color:var(--p-content-border-color);background:var(--p-content-background);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 8%,transparent);font-weight:650}.kx-rail-item.on svg{color:var(--p-primary-color)}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 18%,transparent)}.kx-btn-danger{background:var(--p-danger-600);color:var(--p-danger-contrast-color);border-color:var(--p-danger-600)}.kx-btn-danger:hover:not(:disabled){background:var(--p-danger-700);border-color:var(--p-danger-700)}.p-button:not(.p-button-icon-only):not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height)}.p-button.p-button-icon-only:not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height);width:var(--kx-control-height);padding:0}.p-button.p-button-sm:not(.p-button-icon-only){height:var(--kx-control-height-sm)}.p-button.p-button-icon-only.p-button-sm{height:var(--kx-control-height-sm);width:var(--kx-control-height-sm);padding:0}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input::-webkit-search-cancel-button{display:none}.kx-search-bar{width:220px;max-width:40vw}@media(max-width:640px){.kx-search-bar{flex:1 1 156px;width:auto;min-width:min(156px,100%);max-width:none}}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:color-mix(in srgb,var(--p-primary-color) 75%,var(--p-text-color))}.kx-btn-quiet{background:transparent;color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color));border-color:transparent}.kx-btn-quiet:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);border-color:color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-tabs{display:flex;align-items:stretch;gap:2px;flex-wrap:wrap;width:100%;border-bottom:1px solid var(--p-content-border-color)}.kx-tab{position:relative;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 13px;margin-bottom:-1px;border:none;border-bottom:2px solid transparent;cursor:pointer;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:13px;font-weight:600;transition:color .14s,border-color .14s}.kx-tab:hover{color:var(--p-text-color)}.kx-tab.on{color:var(--p-primary-color);border-bottom-color:var(--p-primary-color)}.kx-tab:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow);border-radius:var(--kx-radius-8)}.kx-tab svg{width:15px;height:15px}.kx-formfield{min-width:0;display:flex;flex-direction:column;gap:5px}.kx-formfield-label{color:var(--p-text-muted-color);font-size:11.5px;font-weight:680}.kx-formfield-help{color:var(--p-text-muted-color);font-size:11.5px;line-height:1.35}.kx-textinput{width:100%;min-width:0;height:var(--kx-control-height);padding:0 10px;border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background);color:var(--p-text-color);font:inherit;font-size:13px}.kx-textinput:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-textinput:read-only{color:var(--p-text-muted-color);background:var(--kx-overlay-subtle)}.kx-textinput:disabled{opacity:.6}.kx-textinput.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}textarea.kx-textinput{height:auto;min-height:120px;padding:9px 10px;line-height:1.45;resize:vertical}.kx-ctx-overlay{position:fixed;inset:0;z-index:1200}.kx-ctx{position:absolute;min-width:168px;padding:4px;display:flex;flex-direction:column;background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-10);box-shadow:0 10px 30px color-mix(in srgb,var(--p-text-color) 20%,transparent)}.kx-ctx-item{height:var(--kx-control-height-sm);padding:0 10px;border:0;border-radius:var(--kx-radius-6);text-align:start;background:transparent;color:var(--p-text-color);font:inherit;font-size:13px;cursor:pointer}.kx-ctx-item:hover:not(:disabled),.kx-ctx-item:focus-visible{background:var(--kx-surface-2);outline:none}.kx-ctx-item:disabled{color:var(--p-text-muted-color);cursor:default}.kx-ctx-item.danger{color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color))}.kx-seg{display:inline-flex;padding:2px;gap:2px;border-radius:var(--kx-radius-8);background:var(--kx-surface-2);border:1px solid var(--p-content-border-color)}.kx-seg-opt{display:inline-flex;align-items:center;gap:6px;height:calc(var(--kx-control-height) - 8px);padding:0 12px;border:0;border-radius:var(--kx-radius-6);background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;cursor:pointer}.kx-seg-opt:hover{color:var(--p-text-color)}.kx-seg-opt.on{background:var(--p-content-background);color:var(--p-text-color);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 14%,transparent)}.kx-seg-opt:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-seg-opt svg{width:15px;height:15px}.kx-seg-count{min-width:17px;height:17px;padding:0 4px;border-radius:var(--kx-radius-6);display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700;color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 16%,transparent)}.kx-nativeselect{appearance:none;height:var(--kx-control-height);padding:0 30px 0 10px;font:inherit;font-size:13px;color:var(--p-text-color);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background) url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%239aa0a6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6 -6'/></svg>") no-repeat right 8px center / 16px}.kx-nativeselect:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-nativeselect:disabled{opacity:.6}.kx-switch{display:inline-flex;align-items:center;gap:9px;cursor:pointer;user-select:none}.kx-switch.disabled{opacity:.5;cursor:default}.kx-switch-track{position:relative;width:34px;height:20px;padding:0;border:0;border-radius:999px;cursor:inherit;background:color-mix(in srgb,var(--p-text-color) 22%,transparent);transition:background .14s}.kx-switch-track[aria-checked=true]{background:var(--p-primary-color)}.kx-switch-track:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-switch-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--p-content-background);transition:transform .14s}.kx-switch-track[aria-checked=true] .kx-switch-thumb{transform:translate(14px)}.kx-switch-label{font-size:13px;color:var(--p-text-color)}.kx-card{position:relative;display:flex;flex-direction:column;gap:9px;padding:13px;cursor:pointer;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background);transition:border-color .15s,box-shadow .15s,transform .15s}.kx-card:hover{border-color:color-mix(in srgb,var(--p-primary-color) 40%,var(--p-content-border-color));box-shadow:0 6px 20px color-mix(in srgb,var(--p-text-color) 8%,transparent);transform:translateY(-1px)}.kx-card-head{display:flex;align-items:center;gap:10px;min-width:0}.kx-card-id{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}.kx-card-name{font-size:14px;font-weight:700;letter-spacing:-.01em;color:var(--p-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-card-meta{display:flex;gap:6px}.kx-card-desc{font-size:12px;color:var(--p-text-muted-color);line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:17px}.kx-card-actions{position:absolute;top:9px;right:9px;display:flex;gap:3px;opacity:0;transition:opacity .12s;background:var(--p-content-background);border-radius:8px}.kx-card:hover .kx-card-actions,.kx-card:focus-within .kx-card-actions{opacity:1}.kx-card .p-button:not(:disabled):hover{transform:none}.kx-card:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-panel{display:flex;flex-direction:column;min-width:0;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background)}.kx-panel-head{display:flex;align-items:center;gap:14px;min-height:54px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.kx-panel-id{min-width:0;flex:1}.kx-panel-title{margin:0;color:var(--p-text-color);font-size:13.5px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-hint{margin:2px 0 0;color:var(--p-text-muted-color);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-acts{display:flex;align-items:center;gap:6px;flex:none}.kx-panel-body{padding:12px 16px 14px;min-width:0}.kx-modal-head-icon{width:38px;height:38px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-modal-head-icon svg{width:20px;height:20px}.kx-modal-head-text{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.kx-modal-head-title{font-size:15.5px;font-weight:700;color:var(--p-text-color);line-height:1.2}.kx-modal-head-sub{font-size:12.5px;font-weight:400;color:var(--p-text-muted-color);line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-notice{display:flex;align-items:flex-start;gap:9px;padding:11px 14px;border-radius:var(--kx-radius-14);font-size:13px;line-height:1.5;background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-notice svg{width:16px;height:16px;flex:none;margin-top:1px}.kx-notice.info svg{color:var(--p-primary-color)}.kx-notice.warn{background:color-mix(in srgb,var(--p-warn-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-warn-500) 30%,transparent)}.kx-notice.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-notice.help{background:color-mix(in srgb,var(--p-help-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-help-500) 30%,transparent)}.kx-notice.success{background:color-mix(in srgb,var(--p-success-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-success-500) 30%,transparent)}.kx-notice.success svg{color:var(--p-success-500)}.kx-notice-text{flex:1;min-width:0}.kx-notice.warn svg{color:var(--p-warn-500)}.kx-notice.error svg{color:var(--p-danger-500)}.kx-notice.help svg{color:var(--p-help-500)}.kx-notice-action{margin-left:8px;padding:2px 10px;border-radius:var(--kx-radius-8);font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:inherit;border:1px solid currentColor}.kx-notice-action:hover:not(:disabled){background:color-mix(in srgb,currentColor 10%,transparent)}.kx-notice-action:disabled{opacity:.6;cursor:default}.kx-drawer-mask{position:fixed;inset:0;z-index:1000;display:flex;justify-content:flex-end;overflow:clip;background:color-mix(in srgb,var(--p-text-color) 32%,transparent);backdrop-filter:blur(2px)}.kx-drawer{width:min(560px,100%);min-width:0;box-sizing:border-box;height:100%;display:flex;flex-direction:column;background:var(--p-content-background);border-left:1px solid var(--p-content-border-color);box-shadow:-16px 0 50px -12px color-mix(in srgb,var(--p-text-color) 40%,transparent)}.kx-drawer-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid var(--p-content-border-color);flex:none}.kx-drawer-title{display:inline-flex;align-items:center;gap:9px;font-size:15px;font-weight:700;color:var(--p-text-color)}.kx-drawer-title svg{width:18px;height:18px;color:var(--p-primary-color)}.kx-drawer-b{flex:1;min-height:0;overflow-y:auto;padding:20px 20px 36px}.kx-drawer-enter-active,.kx-drawer-leave-active{transition:opacity .22s ease}.kx-drawer-enter-active .kx-drawer,.kx-drawer-leave-active .kx-drawer{transition:transform .26s cubic-bezier(.4,0,.2,1)}.kx-drawer-enter-from,.kx-drawer-leave-to{opacity:0}.kx-drawer-enter-from .kx-drawer,.kx-drawer-leave-to .kx-drawer{transform:translate(100%)}.kx-modal-mask{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;padding:20px;background:color-mix(in srgb,var(--p-text-color) 45%,transparent)}.kx-modal{width:min(460px,100%);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-14);overflow:hidden;box-shadow:0 20px 60px color-mix(in srgb,var(--p-text-color) 28%,transparent)}.kx-modal-h{display:flex;align-items:center;gap:11px;padding:14px 16px 4px}.kx-modal-h-ico{width:34px;height:34px;flex:none;display:grid;place-items:center;border-radius:var(--kx-radius-14);background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-modal.danger .kx-modal-h-ico{background:color-mix(in srgb,var(--p-danger-500) 14%,transparent);color:var(--p-danger-500)}.kx-modal-h-ico svg{width:17px;height:17px}.kx-modal-h-text{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}.kx-modal-h-title{font-size:14px;font-weight:700;color:var(--p-text-color)}.kx-modal-h-sub{font-size:12px;color:var(--p-text-muted-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-modal-body{padding:8px 16px 14px;font-size:13px;line-height:1.55;color:var(--p-text-muted-color)}.kx-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-modal-enter-active,.kx-modal-leave-active{transition:opacity .18s ease}.kx-modal-enter-from,.kx-modal-leave-to{opacity:0}.kx-drawer.wide{width:min(720px,100%)}.kx-drawer-f{flex:none;display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-empty{text-align:center;padding:44px 24px;display:flex;flex-direction:column;align-items:center;gap:8px}.kx-empty-ico{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);color:var(--p-primary-color);margin-bottom:4px}.kx-empty-ico svg{width:28px;height:28px}.kx-empty-title{font-size:15px;font-weight:700;color:var(--p-text-color);margin:0}.kx-empty-sub{font-size:13px;color:var(--p-text-muted-color);max-width:380px;margin:0}.kx-empty>.p-button{margin-top:6px}.kx-empty-actions{display:flex;gap:8px;margin-top:6px}.kx-loading{display:flex;align-items:center;gap:8px;color:var(--p-text-muted-color);font-size:13px;padding:24px}.kx-err{margin:0 20px 8px;padding:9px 12px;border-radius:10px;font-size:13px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color)}.kx-err.inline{margin:12px 0 0}.kx-empty.kx-empty-spacious{padding:60px 24px;gap:9px}.kx-empty-spacious .kx-empty-ico{width:58px;height:58px;margin-bottom:5px}.kx-empty-spacious .kx-empty-ico svg{width:27px;height:27px}.kx-empty-spacious .kx-empty-title{font-size:14.5px}.kx-empty-spacious .kx-empty-sub{font-size:12.5px;max-width:360px;line-height:1.55}.kx-empty-ico.primary{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);border:1px solid color-mix(in srgb,var(--p-primary-color) 28%,transparent)}.kx-empty-ico.muted{background:var(--kx-surface-2);color:color-mix(in srgb,var(--p-text-color) 45%,transparent);border:1px solid var(--p-content-border-color)}.kx-empty>.kx-empty-cta{margin-top:8px;padding-inline:16px}.kx-loading.kx-loading-centered{flex:1;display:grid;place-items:center;padding:64px 20px}.kx-loading-inner{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:13px}.kx-loading-inner svg{width:24px;height:24px}.kx-empty-ico.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-note{padding:10px 12px;color:var(--p-text-muted-color);font-size:12.5px;line-height:1.4}.kx-note.error{color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color))}.kx-count-muted{font-size:12.5px;color:var(--p-text-muted-color);display:inline-flex;align-items:center;gap:5px;white-space:nowrap}.kx-tag-sm,.kx-tag-sm.kx-tag-sm{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:var(--kx-radius-tag, 6px);font-size:10.5px;font-weight:600;line-height:1.5;white-space:nowrap}.kx-tag-sm svg,.kx-tag-sm.kx-tag-sm svg{width:12px;height:12px}.kx-tag-caps,.kx-tag-caps.kx-tag-caps{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:var(--kx-radius-tag, 6px);font-size:9px;font-weight:700;line-height:1.5;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.kx-tag-caps svg,.kx-tag-caps.kx-tag-caps svg{width:11px;height:11px}.kx-pill{max-width:190px}.kx-pill-dot{width:6px;height:6px;border-radius:50%;background:currentColor}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;height:100%;min-height:0;container:pim-host / inline-size;color:var(--p-text-color);font-family:var(--kx-font-body);font-size:13px;line-height:1.45;--pim-gutter: var(--kickside-system-surface-gutter, 24px)}*,*:before,*:after{box-sizing:border-box}:host>div{height:100%;min-height:0}.muted{color:var(--p-text-muted-color)}.small{font-size:12px}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px}code.mono{padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--p-text-color) 7%,transparent)}.pim-one-line{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.row{display:flex;align-items:center;gap:10px;min-width:0}.pim-stack{display:grid;gap:14px;min-width:0}.pim-stack.tight{gap:6px}.pim-interactive{appearance:none;border:0;border-radius:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer;padding:0}.pim-sku.p-button{max-width:100%;padding:0;--p-button-sm-padding-x: 0;--p-button-sm-padding-y: 0}.pim-sku .p-button-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-page{height:100%;overflow-y:auto;padding-bottom:32px}.kx-head-text{flex:1;min-width:0}.kx-head-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-head-actions .search{width:200px}.pim-title-line{display:flex;align-items:center;gap:8px;min-width:0}.pim-title-line>.kx-title{flex:0 1 auto}.pim-title-line>code,.pim-title-line>.p-tag{flex:none}.pim-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-toolbar .p-select{min-width:150px}.pim-toolbar-end{display:flex;gap:4px;margin-left:auto}.pim-page>.pim-table,.pim-page>.pim-editor,.pim-page>.kx-err,.pim-page>.kx-loading{margin:0 var(--pim-gutter) 20px}.pim-more{display:flex;justify-content:center;padding:0 var(--pim-gutter) 20px}.pim-entity-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;padding:4px var(--pim-gutter) 24px}.pim-entity-card{position:relative;padding:0;min-width:0}.pim-card-open{display:grid;gap:8px;width:100%;min-width:0;padding:16px}.pim-entity-card>.pim-card-settings{position:absolute;right:10px;top:12px}.pim-card-heading{display:flex;align-items:center;gap:12px;padding-right:32px;min-width:0}.pim-card-icon{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:10px;color:var(--p-primary-color);background:var(--kx-wash-primary)}.pim-card-desc,.pim-card-meta{font-size:12px;color:var(--p-text-muted-color)}.pim-grid-empty{grid-column:1 / -1}.pim-table{border:1px solid var(--p-content-border-color);border-radius:14px;overflow:auto;min-width:0}.pim-grid{width:100%;border-collapse:collapse}.pim-grid th{text-align:left;font-size:12px;font-weight:600;color:var(--p-text-muted-color);white-space:nowrap}.pim-grid th,.pim-grid td{height:44px;max-width:280px;padding:0 12px;border-bottom:1px solid var(--p-content-border-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}.pim-grid td{line-height:20px}.pim-grid td>*{vertical-align:middle}.pim-grid td>.p-tag{box-sizing:border-box;height:20px;vertical-align:top}.pim-grid tbody tr:hover{background:var(--kx-overlay-hover)}.pim-grid tr:last-child td{border-bottom:0}.pim-grid .num{text-align:right;font-variant-numeric:tabular-nums}.pim-grid .pim-select-col{width:44px}.pim-table-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 12px 6px 16px;border-top:1px solid var(--p-content-border-color);color:var(--p-text-muted-color);font-size:12px}.pim-foot-count{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-foot-pages{flex:none}.pim-foot-pages .p-button{gap:4px;white-space:nowrap}.pim-selection{display:flex;align-items:center;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-column-group h3{margin:12px 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-column-option{display:flex;align-items:center;gap:8px;padding:6px 0}.pim-scope-filters-row{padding:0 var(--pim-gutter) 12px}.pim-scope-filters{padding:16px;margin-bottom:12px}.pim-scope-filters h2{margin:0 0 12px}.pim-filter-clear{justify-self:start}.pim-dialog{width:min(480px,calc(100vw - 32px))}.pim-dialog-actions{display:flex;justify-content:flex-end;gap:8px}.kx-err.inline{margin:0}.pim-editor{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}.pim-product-form{border:1px solid var(--p-content-border-color);border-radius:14px;min-width:0}.pim-aspect{padding:14px 20px 18px;border-top:1px solid var(--p-content-border-color)}.pim-aspect:first-child{border-top:0}.pim-aspect-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}.pim-aspect-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-fields{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px 16px}.pim-f{grid-column:span 6;display:grid;gap:4px;align-content:start;min-width:0;position:relative}.pim-f.pim-w-full{grid-column:1 / -1}.pim-f.pim-w-half{grid-column:span 6}.pim-f.pim-w-third{grid-column:span 4}.pim-f.pim-w-quarter{grid-column:span 3}.pim-f-label{display:flex;align-items:center;gap:8px;min-width:0;min-height:22px;font-size:11.5px;line-height:17px}.pim-f-label label{font-weight:680;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pim-f-label .pim-req{margin-left:2px;color:var(--p-warn-700);font-weight:600;cursor:help}.pim-f-note{margin-left:auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:color-mix(in srgb,var(--p-text-muted-color) 80%,transparent)}.pim-f-note.on{color:var(--p-primary-color)}.pim-f .revert.p-button{height:22px;padding-block:0}.pim-f .kx-err.inline{padding:0;border:0;background:none;font-size:12px;line-height:17px;color:color-mix(in srgb,var(--p-danger-500) 62%,var(--p-text-color))}.pim-page .pim-f.refused :is(.p-inputtext,.p-textarea):is(input,textarea){border-color:var(--p-danger-500)}.pim-f.dirty:before{content:"";position:absolute;left:-10px;top:22px;bottom:0;width:2px;border-radius:2px;background:var(--p-primary-color)}.pim-f .p-inputtext,.pim-f .p-textarea,.pim-f .p-select,.pim-f .p-inputnumber,.pim-f .p-autocomplete{width:100%;min-width:0}.pim-quantity{display:grid;grid-template-columns:minmax(0,1fr) 96px;gap:8px}.pim-money{position:relative}.pim-money .p-inputtext{padding-inline-end:52px}.pim-currency{position:absolute;inset-block:0;inset-inline-end:12px;display:grid;place-items:center;font-size:12px;color:var(--p-text-muted-color);pointer-events:none}.pim-read{display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px;min-height:34px;margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.pim-media{display:flex;align-items:center;gap:8px;min-height:34px;margin:0}.pim-media svg{flex:none;width:16px;height:16px}.pim-picker{display:grid;gap:8px}.pim-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.pim-extension-panel{border-top:1px solid var(--p-content-border-color)}.pim-lineage{display:flex;align-items:center;gap:6px;padding:0 var(--pim-gutter) 12px}.pim-card-body{padding:10px 16px}.pim-card-body.pad{padding:14px 16px}.pim-group-head{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.pim-group-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-group-head svg{width:16px;height:16px;color:var(--p-text-muted-color)}.pim-findings{margin:0;padding-left:16px}.pim-history-row{display:grid;gap:2px;padding:6px 0;border-bottom:1px solid var(--p-content-border-color);min-width:0}.pim-history-row>div{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-history-row>.pim-history-by{display:flex;gap:6px}.pim-history-by>span{min-width:0;overflow:hidden;text-overflow:ellipsis}.pim-history-by>time{flex:none}.pim-history-by>time:before{content:"· "}.pim-history-row:last-child{border-bottom:0}.pim-dot{flex:none;width:10px;height:10px;border-radius:999px;background:color-mix(in srgb,var(--p-text-color) 16%,transparent)}.pim-dot[data-status=active]{background:var(--p-success-500)}.pim-dot[data-status=draft]{background:var(--p-warn-500)}.pim-status{min-width:128px}.pim-status-value{display:inline-flex;align-items:center;gap:8px}.pim-sort{display:inline-flex;align-items:center;gap:4px;padding:0;border:0;border-radius:4px;background:transparent;color:inherit;font:inherit;cursor:pointer}.pim-sort svg{width:14px;height:14px;opacity:.55}.pim-sort:hover,[aria-sort]>.pim-sort{color:var(--p-text-color)}[aria-sort]>.pim-sort svg{opacity:1}.pim-grid .num>.pim-sort{flex-direction:row-reverse}.pim-dot.ok{background:var(--p-success-500)}.pim-dot.bad{background:var(--p-danger-500)}@media(max-width:767px){.pim-head .kx-head-icon{display:none}.pim-head .kx-head-text{display:block;flex:1 1 0}.pim-head .kx-head-actions{display:contents}.pim-head:after{content:"";flex-basis:100%}.pim-head:after,.pim-head .pim-primary{order:1}.pim-head .kx-head-actions>:not(.pim-primary){order:2}.pim-head .pim-discard:disabled,.pim-head .pim-unsaved{display:none}.pim-head .kx-head-actions>.search{flex:1 1 0}.pim-toolbar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-inline:0}.pim-toolbar>*{flex:none}.pim-toolbar .p-select{min-width:124px}}@container pim-host (max-width: 1100px){.pim-editor{grid-template-columns:minmax(0,1fr)}.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:span 6}}@container pim-host (max-width: 720px){.pim-f,.pim-f.pim-w-half,.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:1 / -1}.kx-head-actions .search{flex:1 1 140px;width:auto;min-width:0}.pim-toolbar-end{margin-left:0}.pim-entity-grid{grid-template-columns:minmax(0,1fr)}.pim-foot-label{display:none}.pim-title-line{flex-wrap:wrap;row-gap:4px}.pim-title-line>.kx-title{flex:1 0 100%}.pim-aspect{padding-inline:14px}}`, Tn = { props: { type: "object", properties: { route: { type: "string", default: "", description: "Address inside the pages: empty for the catalogs, a catalog id, or <catalog>/p/<product> for a product." } } } }, On = {
  wippy: Tn
};
class Vr extends Ja {
  static get wippyConfig() {
    return {
      propsSchema: On.wippy.props,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: zn
    };
  }
  static get vueConfig() {
    return { rootComponent: En, plugins: [ga] };
  }
}
async function rs() {
  return Vr;
}
qr(import.meta.url, Vr);
export {
  rs as webComponent
};
