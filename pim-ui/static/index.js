import Er from "primevue/config";
import zr from "primevue/contextmenu";
import Tr from "primevue/menu";
import Or from "primevue/portal";
import { renderSlot as lt, createCommentVNode as O, h as Ir, Teleport as Ar, ref as y, inject as Ot, onMounted as Ge, onUnmounted as Le, watch as he, createApp as Pr, reactive as Nr, defineComponent as Ve, openBlock as s, createElementBlock as p, createElementVNode as v, normalizeClass as $e, createVNode as b, unref as c, toDisplayString as $, createTextVNode as U, createBlock as L, createSlots as ir, withCtx as R, computed as j, Fragment as N, renderList as J, withDirectives as Lr, vShow as Rr, resolveDynamicComponent as ge, withModifiers as nr, resolveComponent as jr, mergeProps as Te } from "vue";
import { addCollection as Ur, Icon as M } from "@iconify/vue";
import { config as Ut, addIcons as Mr, on as Xe, applyThemeMode as tt, host as It, hostCss as Fr, loadCss as Dr, api as vt, loadByTagName as Br, define as qr } from "@wippy-fe/proxy";
import { getActivePinia as Hr, createPinia as Wr, setActivePinia as Jr } from "pinia";
import _e from "primevue/inputtext";
import D from "primevue/button";
import Kr from "primevue/drawer";
import Yr from "primevue/dialog";
import qe from "primevue/tag";
import Mt from "primevue/checkbox";
import He from "primevue/select";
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
      const n = e.style;
      (n.top !== "auto" || n.left !== "auto" || n.margin !== "0px" || n.getPropertyPriority("top") !== "important" || n.getPropertyPriority("left") !== "important" || n.getPropertyPriority("margin") !== "important" || n.getPropertyPriority("min-width") !== "important" || n.maxWidth !== "stretch" || n.getPropertyPriority("max-width") !== "important") && Dt(e, t);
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
  const i = [...pa(t), r.host], n = () => {
    let u;
    for (const m of i) {
      if (qt.some((f) => m.classList.contains(f))) {
        u = m;
        break;
      }
      if (m.hasAttribute(rt))
        break;
    }
    for (const m of qt)
      e.classList.toggle(m, !!(u && u.classList.contains(m)));
    u ? e.setAttribute(rt, "") : e.removeAttribute(rt);
  };
  n();
  const d = new MutationObserver(n);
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
  const i = new MutationObserver((n) => {
    const d = t.__wippyAnchorName;
    for (const u of n) {
      if (d)
        for (const m of Array.from(u.addedNodes))
          m instanceof HTMLElement && la(m, d);
      for (const m of Array.from(u.removedNodes))
        m instanceof HTMLElement && At(m);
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
      const r = t.composedPath(), i = this.container && !r.includes(this.container), n = !(this.target && r.includes(this.target));
      this.overlayVisible && i && n ? this.hide() : !this.popup && i && n && (this.focusedOptionIndex = -1);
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
      const r = t.composedPath(), i = this.container && !r.includes(this.container), n = this.visible ? !(this.target && r.includes(this.target)) : !0;
      i && n && this.hide();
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
    ]) : O("", !0);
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
}, ba = (e, t, r) => t in e ? xa(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, G = (e, t, r) => ba(e, typeof t != "symbol" ? t + "" : t, r), dr = (e, t, r) => t.has(e) || pr("Cannot " + r), ya = (e, t, r) => (dr(e, t, "read from private field"), r ? r.call(e) : t.get(e)), ka = (e, t, r) => t.has(e) ? pr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), wa = (e, t, r, i) => (dr(e, t, "write to private field"), t.set(e, r), r), Ca = [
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
      for (const [i, n] of Object.entries(r)) {
        if ((i === "@light" || i === "@dark") && n && typeof n == "object") {
          for (const [u, m] of Object.entries(n)) {
            const f = typeof m == "string" ? Zt(u) : null;
            f && t.add(f);
          }
          continue;
        }
        const d = typeof n == "string" ? Zt(i) : null;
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
  const i = (t ?? Ca).map(async (n) => {
    const d = Fr[n];
    if (!d)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${n}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await Dr(d);
    } catch (u) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${n}" (${d}):`, u), null;
    }
  });
  return Promise.all(i).then((n) => {
    for (const d of n) {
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
    const n = new CSSStyleSheet();
    n.replaceSync(t), e.adoptedStyleSheets = [...e.adoptedStyleSheets, n];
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
  for (const [n, d] of Object.entries(t.properties)) {
    const u = e.getAttribute(n), m = Oa(n);
    if (u === null) {
      d.default !== void 0 && (r[m] = d.default);
      continue;
    }
    const f = Ia(n, u, d);
    f.error ? i.push(f.error) : r[m] = f.value;
  }
  return { props: r, errors: i };
}
var Aa = class {
  constructor(e, t) {
    G(this, "_props"), G(this, "_errors"), G(this, "_content"), G(this, "_hostVisibility"), G(this, "_propsListeners", /* @__PURE__ */ new Set()), G(this, "_contentListeners", /* @__PURE__ */ new Set()), G(this, "_hostVisibilityListeners", /* @__PURE__ */ new Set()), G(this, "_disposed", !1), G(this, "_emitToDom"), G(this, "props"), G(this, "events"), G(this, "content"), G(this, "hostVisibility"), this._props = e.props, this._errors = e.errors, this._content = e.content, this._hostVisibility = e.hostVisibility, this._emitToDom = t;
    const r = this;
    this.props = {
      get value() {
        return r._props;
      },
      get errors() {
        return r._errors;
      },
      subscribe(i, n) {
        return r._subscribeProps(i, n);
      }
    }, this.events = {
      emit(i, n) {
        r._disposed || r._emitToDom(i, n);
      }
    }, this.content = e.hasContent ? {
      get value() {
        return r._content;
      },
      subscribe(i, n) {
        return r._subscribeContent(i, n);
      }
    } : null, this.hostVisibility = {
      get value() {
        return r._hostVisibility;
      },
      subscribe(i, n) {
        return r._subscribeHostVisibility(i, n);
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
}, it, Pa = class extends HTMLElement {
  constructor() {
    super(), G(this, "_internals"), G(this, "_contentObserver", null), G(this, "_initialized", !1), G(this, "_container", null), ka(this, it, null), G(this, "_attachment", 0), G(this, "_reactive", null), G(this, "_lastProps", null), G(this, "_lastErrors", []), G(this, "_lastContent", null), G(this, "_themeUnsub", null), G(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = Qt(this);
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
      const n = t ? this._lastContent ?? this._extractContent(e.contentTemplate) : null;
      t && this._lastContent === null && (this._lastContent = n), this._reactive = new Aa(
        { props: r, errors: i, content: n, hasContent: t, hostVisibility: this._hostVisible },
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
      const t = this.constructor.wippyConfig, r = this._initialized, i = ya(this, it) ?? wa(this, it, this.shadowRoot ?? this.attachShadow({ mode: t.shadowMode ?? "open" }));
      let n;
      if (this._container)
        n = this._container;
      else {
        if (this.onInit(i), e !== this._attachment)
          return;
        t.inlineCss && za(i, t.inlineCss);
        try {
          const P = Ut?.theming, _ = Sa(
            P?.global?.cssVariables,
            P?.children?.cssVariables
          );
          Va(i, _);
        } catch {
        }
        if (t.customCss !== !1)
          try {
            const P = Ut?.theming, _ = [P?.global?.customCSS, P?.children?.customCSS].filter(Boolean).join(`
`);
            _ && Ta(i, _);
          } catch {
          }
        (t.hostCssKeys === void 0 || t.hostCssKeys.length > 0) && Ea(i, t.hostCssKeys), n = document.createElement("div"), n.setAttribute("data-wippy-theme-root", "");
        const C = t.containerClasses ?? [];
        C.length > 0 && n.classList.add(...C), i.appendChild(n), this._container = n, Mr(Ur);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = Xe("@theme", (C) => this._applyTheme(C)));
      const { props: d, errors: u } = kt(this, t.propsSchema);
      t.validateProps && u.push(...t.validateProps(d));
      const m = d;
      this._lastProps = m, this._lastErrors = u;
      let f = null;
      if (t.contentTemplate && (f = this._extractContent(t.contentTemplate), this._lastContent = f, this._contentObserver = new MutationObserver(() => {
        const C = this._extractContent(t.contentTemplate);
        this._lastContent = C, this._reactive?.notifyContent(C), this.onContentChanged(C);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(i, n, m, u, f, r), e !== this._attachment)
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
      const m = this._hostVisible, f = Qt(this);
      if (f === m)
        return;
      this._hostVisible = f, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(f, m), this.onHostVisibilityChanged(f, m));
      return;
    }
    const i = this.constructor.wippyConfig, { props: n, errors: d } = kt(this, i.propsSchema);
    i.validateProps && d.push(...i.validateProps(n));
    const u = n;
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
it = /* @__PURE__ */ new WeakMap();
function Na(e) {
  return e.__wippyHostBus ?? null;
}
function La(e) {
  return e.dataset.wippyPanelId ?? null;
}
var Ra = Object.defineProperty, ja = (e, t, r) => t in e ? Ra(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, Ce = (e, t, r) => ja(e, typeof t != "symbol" ? t + "" : t, r);
function Xt(e, t, r) {
  const i = e.createElement("div"), n = r ? t.failed : t.loading;
  i.dataset.lazyState = r ? "failed" : "loading", i.setAttribute("role", r ? "alert" : "status"), i.setAttribute("aria-label", n), i.style.cssText = "display:grid;place-items:center;text-align:center;";
  const d = t.surface === "page";
  if (i.style.cssText += d ? "block-size:100%;min-block-size:0;" : "min-block-size:2rem;font-size:.875rem;", r)
    i.style.color = "var(--p-danger-500, currentColor)", i.textContent = !d && t.iconOnly ? "⚠" : n, !d && t.iconOnly && (i.title = n);
  else {
    const u = e.createElement("style");
    u.textContent = '@media (prefers-reduced-motion: no-preference) { [data-lazy-state="loading"] > [data-wippy-spinner] { animation: wippy-lazy-spin 1s linear infinite; } } @keyframes wippy-lazy-spin { to { transform: rotate(1turn); } }';
    const m = e.createElement("span");
    m.dataset.wippySpinner = "", m.setAttribute("aria-hidden", "true"), m.style.cssText = "display:block;box-sizing:border-box;inline-size:1em;block-size:1em;border:2px solid var(--p-surface-300, currentColor);border-top-color:var(--p-primary-color, currentColor);border-radius:50%;", m.style.fontSize = d ? "2rem" : "1em", i.append(u, m);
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
function ft(e) {
  const t = Wa();
  let r = !1, i = null, n = !1;
  function d() {
    if (i)
      return n = !0, i;
    let u;
    try {
      u = Promise.resolve(e());
    } catch (f) {
      u = Promise.reject(f);
    }
    const m = u.finally(() => {
      if (i === m && (i = null, r && n))
        return n = !1, d();
    });
    return i = m, m;
  }
  return Ge(() => (r = !0, d())), Le(() => {
    r = !1, n = !1;
  }), he(t, (u, m) => {
    if (r && m === !1 && u === !0)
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
    super(...arguments), Ce(this, "_vueApp", null), Ce(this, "_mountingApp", !1), Ce(this, "_mountState", "idle"), Ce(this, "_feedback", null), Ce(this, "_propsRef", y({})), Ce(this, "_errorsRef", y([])), Ce(this, "_contentRef", y(null)), Ce(this, "_hostVisibilityRef", y(null)), Ce(this, "_bridgeAbort", null);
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
  onMount(e, t, r, i, n, d) {
    const u = this.constructor, m = u.vueConfig, f = new AbortController();
    this._bridgeAbort = f;
    const C = () => !f.signal.aborted && this._bridgeAbort === f;
    this._mountState = "mounting", this._propsRef.value = r, this._errorsRef.value = i, this._contentRef.value = n ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const _ of i)
      if (this.emitEvent("invalid", { message: _ }), !C())
        return;
    this.reactive.props.subscribe((_, I) => {
      this._propsRef.value = _, this._errorsRef.value = [...I];
      for (const g of I)
        this.emitEvent("invalid", { message: g });
    }, { signal: f.signal }), this.reactive.content && this.reactive.content.subscribe((_) => {
      this._contentRef.value = _;
    }, { signal: f.signal }), this.reactive.hostVisibility.subscribe((_) => {
      this._hostVisibilityRef.value = _;
    }, { signal: f.signal });
    const P = (_) => {
      if (!C())
        return;
      const I = Hr(), g = Pr(_.rootComponent);
      let z = !1, k = !1, V, E;
      this._mountingApp = !0;
      try {
        const Y = Wr();
        if (_.piniaPlugins)
          for (const re of _.piniaPlugins)
            Y.use(re);
        g.use(Y);
        for (const re of _.plugins ?? [])
          g.use(re);
        if (g.provide(fr, this._propsRef), g.provide(Ua, this._errorsRef), g.provide(vr, this.emitEvent.bind(this)), g.provide(Ma, this._contentRef), g.provide(hr, this._hostVisibilityRef), g.provide(Fa, La(this)), g.provide(Da, Na(this)), g.provide(Ba, mr(this)), _.providers?.(g, this), !C())
          return;
        if (E = g.config.errorHandler, m.mountLifecycle && (g.config.errorHandler = (re, A, X) => {
          k || (V = re), k = !0, E?.(re, A, X);
        }), g.mount(t), z = !0, k)
          throw V;
        C() && (this._vueApp = g);
      } finally {
        m.mountLifecycle && z && (g.config.errorHandler = E);
        try {
          z && (k || !C()) && g.unmount();
        } finally {
          Jr(I), this._mountingApp = !1;
        }
      }
      m.mountLifecycle && queueMicrotask(() => {
        C() && this.isConnected && (this._mountState = "mounted", this.dispatchEvent(new Event("wippy-mounted")));
      });
    };
    if (m.rootComponent) {
      if (this._mountingApp && m.mountLifecycle) {
        queueMicrotask(() => {
          try {
            P(m);
          } catch (_) {
            C() && (this._mountState = "failed", this.emitEvent("error", { message: _ instanceof Error ? _.message : String(_), error: _ }));
          }
        });
        return;
      }
      try {
        P(m);
      } catch (_) {
        if (C())
          throw this._mountState = "failed", _;
      }
    } else if (m.lazyConfig) {
      const _ = t.ownerDocument, I = m.lazyUi;
      I?.surface === "page" && (t.style.blockSize = "100%", t.style.minBlockSize = "0");
      let g = !1, z, k;
      const V = () => {
        clearTimeout(z), clearTimeout(k), this._feedback?.remove(), this._feedback = null;
      };
      f.signal.addEventListener("abort", V, { once: !0 });
      const E = () => {
        if (!C() || g)
          return;
        const X = I ? Xt(_, I, !1) : _.createElement("wippy-loading");
        X.setAttribute("no-bg", ""), this._feedback = X, t.appendChild(X);
      }, Y = (X) => {
        if (!C())
          return;
        g = !0, V(), this._mountState = "failed";
        const ie = I?.failed ?? (X instanceof Error ? X.message : String(X)), ae = I ? Xt(_, I, !0) : _.createElement("wippy-error");
        I || (ae.setAttribute("title", "Failed to load"), ae.setAttribute("message", ie)), this._feedback = ae, t.appendChild(ae), this.emitEvent("error", I ? { message: ie, error: X } : { message: ie });
      }, re = I?.delay ?? (I?.surface === "compact" ? 200 : 0);
      re > 0 ? z = setTimeout(E, re) : E(), I && (k = setTimeout(() => Y(new Error("The component did not load in time.")), I.timeout ?? 3e4)), (m.mountLifecycle ? er(u, m.lazyConfig) : m.lazyConfig()).then((X) => {
        !C() || g || (g = !0, V(), P(X));
      }, (X) => {
        g || Y(X);
      }).catch(Y);
    } else
      throw this._mountState = "failed", new Error("WippyVueElement vueConfig must provide rootComponent or lazyConfig");
  }
  onUnmount() {
    this._bridgeAbort?.abort(), this._bridgeAbort = null, this._mountState = "idle", this._feedback?.remove(), this._feedback = null;
    const e = this._vueApp;
    this._vueApp = null, e?.unmount();
  }
};
class Qe extends Error {
  constructor(t, r, i) {
    super(t.message ?? t.error ?? `${r} failed`), this.name = "ApiError", this.kind = t.kind, this.details = t.details, this.retryable = t.retryable, this.status = i;
  }
}
function nt(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function gr(e, t, r) {
  return new Qe({
    message: typeof e.message == "string" ? e.message : void 0,
    error: typeof e.error == "string" ? e.error : void 0,
    kind: typeof e.kind == "string" ? e.kind : void 0,
    details: nt(e.details) ? e.details : void 0,
    retryable: typeof e.retryable == "boolean" ? e.retryable : void 0
  }, t, r);
}
function xr(e, t) {
  if (e instanceof Qe) return e;
  if (nt(e) && nt(e.response) && nt(e.response.data)) {
    const { data: r, status: i } = e.response;
    return gr(r, t, typeof i == "number" ? i : void 0);
  }
  return e instanceof Error ? e : new Qe({ kind: "UNAVAILABLE" }, t);
}
async function br(e, t) {
  let r;
  try {
    r = (await e()).data;
  } catch (i) {
    throw xr(i, t);
  }
  if (r?.success === !0 && r.data !== void 0) return r.data;
  throw r?.success === !1 ? gr(r, t) : new Qe({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
}
const yr = "/api/v1/pim/catalogs", Fe = /* @__PURE__ */ new Map();
function Ne(e, t, r) {
  return br(() => vt.get(e, { params: r }), t);
}
function tr(e, t, r) {
  return br(() => vt.post(e, t), r);
}
function Oe(e) {
  return `${yr}/${encodeURIComponent(e)}`;
}
let rr;
function Ka() {
  const e = rr ?? vt.get("/api/v1/settings/tabs").then(
    ({ data: t }) => t?.success === !0 && Array.isArray(t.tabs) && t.tabs.some((r) => r.key === "pim"),
    () => !1
  );
  return rr = e, e;
}
const Z = {
  administration: Ka,
  catalogSummary: (e) => Ne(`${Oe(e)}/summary`, "catalog summary"),
  listCatalogs: (e, t) => Ne(yr, "catalog list", {
    ...e == null ? {} : { after: String(e) },
    ...t ? { text: t } : {}
  }),
  schema: (e) => Ne(`${Oe(e)}/schema`, "schema"),
  schemaOptions: (e) => Ne(`${Oe(e)}/schema/options`, "schema options"),
  query: (e, t) => tr(`${Oe(e)}/query`, t, "query"),
  product: (e, t, r) => Ne(`${Oe(e)}/product`, "product", { ...t.id ? { id: t.id } : { sku: t.sku ?? "" }, ...r ? { context: JSON.stringify(r) } : {} }),
  apply: (e, t) => tr(`${Oe(e)}/apply`, { items: t }, "apply"),
  termsPage: (e, t, r) => {
    const i = JSON.stringify([e, t, r]);
    let n = Fe.get(i);
    return n || (n = Ne(`${Oe(e)}/terms`, "terms", { vocabulary: t, limit: "50", ...r ? { after: r } : {} }), Fe.set(i, n), n.catch(() => {
      Fe.get(i) === n && Fe.delete(i);
    })), n;
  },
  invalidateTerms: (e) => {
    for (const t of Fe.keys()) JSON.parse(t)[0] === e && Fe.delete(t);
  },
  history: (e, t) => Ne(`${Oe(e)}/history`, "history", Object.fromEntries(Object.entries(t).filter(([, r]) => r !== void 0).map(([r, i]) => [r, String(i)]))),
  // The directory answers { success, principals } outside the data envelope.
  principalLabels: async (e) => {
    const t = [...new Set(e)].map((i) => ({ type: "user", id: i }));
    if (!t.length) return {};
    let r;
    try {
      r = (await vt.post("/api/v1/principals/resolve", { refs: t })).data;
    } catch (i) {
      throw xr(i, "People");
    }
    if (r?.success !== !0 || !Array.isArray(r.principals)) throw new Qe({ error: r?.error }, "People");
    return Object.fromEntries(r.principals.filter((i) => i.label && i.label !== i.id).map((i) => [i.id, i.label]));
  }
}, Vt = Nr({ view: { name: "catalogs" } }), st = [];
function Ya(e) {
  const t = { navigate: e };
  return st.push(t), () => {
    const r = st.indexOf(t);
    r >= 0 && st.splice(r, 1);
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
function Se(e) {
  Vt.view = e, st.at(-1)?.navigate(Ga(e));
}
function Et(e) {
  const t = e.detail?.route;
  typeof t == "string" && Se(kr(t));
}
function zt(e, t = "overview") {
  It.navigate(`/system/pim/${encodeURIComponent(e)}/${t}`);
}
function wr() {
  const e = y(!1);
  return Z.administration().then((t) => {
    e.value = t;
  }), e;
}
const Qa = ["role"], Za = { class: "kx-empty-title" }, Xa = {
  key: 0,
  class: "kx-empty-sub"
}, dt = /* @__PURE__ */ Ve({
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
    return (t, r) => (s(), p("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      v("div", {
        class: $e(["kx-empty-ico", e.tone])
      }, [
        b(c(M), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      v("div", Za, $(e.title), 1),
      e.hint || t.$slots.hint ? (s(), p("p", Xa, [
        lt(t.$slots, "hint", {}, () => [
          U($(e.hint), 1)
        ])
      ])) : O("", !0),
      e.cta ? (s(), L(c(D), {
        key: 1,
        label: e.cta,
        onClick: r[0] || (r[0] = (i) => t.$emit("cta"))
      }, ir({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: R(({ class: i }) => [
            b(c(M), {
              icon: e.ctaIcon,
              class: $e(i),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : O("", !0)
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
}, vo = /* @__PURE__ */ Ve({
  __name: "Catalogs",
  setup(e) {
    const t = wr(), r = y(""), i = y([]), n = y({}), d = y(!0), u = y(""), m = y(), f = et(), C = j(() => i.value.filter((k) => k.title.toLocaleLowerCase().includes(r.value.trim().toLocaleLowerCase())));
    function P(k, V, E = V + "s") {
      return `${k.toLocaleString()} ${k === 1 ? V : E}`;
    }
    function _(k) {
      const V = n.value[k.catalog_id];
      if (V && "error" in V) return "Counts unavailable: " + V.error;
      const E = k.product_count ?? V?.products;
      return [
        E === void 0 ? "" : P(E, "product"),
        V ? P(V.attributes, "field") : "",
        V ? P(V.families, "family", "families") : ""
      ].filter(Boolean).join(" · ");
    }
    async function I(k) {
      try {
        const [V, E] = await Promise.all([
          Z.schema(k.catalog_id),
          k.product_count === void 0 ? Z.query(k.catalog_id, { limit: 1, count: !0, columns: [] }) : void 0
        ]);
        return [k.catalog_id, { attributes: Object.keys(V.attributes).length, families: Object.keys(V.families).filter((Y) => Y !== "generic").length, products: k.product_count ?? E?.total }];
      } catch (V) {
        return [k.catalog_id, { error: V instanceof Error ? V.message : "the catalog could not be read" }];
      }
    }
    async function g(k) {
      const V = f();
      d.value = !0, u.value = "";
      try {
        const E = await Z.listCatalogs(k), Y = await Promise.all(E.catalogs.map(I));
        if (!V()) return;
        i.value = k == null ? E.catalogs : [...i.value, ...E.catalogs], m.value = E.after, n.value = { ...k == null ? {} : n.value, ...Object.fromEntries(Y) };
      } catch (E) {
        V() && (u.value = E instanceof Error ? E.message : "Could not load catalogs.");
      } finally {
        V() && (d.value = !1);
      }
    }
    const z = Xe("component.meta.changed", () => {
      g();
    });
    return ft(g), Le(() => {
      z(), f();
    }), (k, V) => (s(), p(N, null, [
      v("header", eo, [
        v("div", to, [
          b(c(M), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        V[3] || (V[3] = v("div", { class: "kx-head-text" }, [
          v("h1", { class: "kx-title" }, "Products"),
          v("p", {
            class: "kx-head-sub",
            title: "Browse each catalog's products and edit their values."
          }, "Browse each catalog's products and edit their values.")
        ], -1)),
        v("div", ro, [
          v("span", ao, $(P(i.value.length, "catalog")), 1),
          b(c(_e), {
            modelValue: r.value,
            "onUpdate:modelValue": V[0] || (V[0] = (E) => r.value = E),
            class: "search",
            type: "search",
            "aria-label": "Search catalogs",
            placeholder: "Search catalogs"
          }, null, 8, ["modelValue"])
        ])
      ]),
      d.value && !i.value.length ? (s(), p("div", oo, "Loading…")) : u.value ? (s(), p("div", io, [
        U($(u.value) + " ", 1),
        b(c(D), {
          type: "button",
          onClick: V[1] || (V[1] = (E) => g()),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: R(() => [
            b(c(M), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            V[4] || (V[4] = U(" Retry", -1))
          ]),
          _: 1
        })
      ])) : i.value.length === 0 ? (s(), L(dt, {
        key: 2,
        icon: "tabler:packages",
        title: "No catalogs yet",
        hint: "An administrator creates catalogs in System → Catalogs."
      })) : (s(), p("div", no, [
        (s(!0), p(N, null, J(C.value, (E) => (s(), p("article", {
          key: E.catalog_id,
          class: "kx-card pim-entity-card"
        }, [
          b(c(D), {
            unstyled: "",
            type: "button",
            class: "pim-interactive pim-card-open",
            "aria-label": "Open " + (E.title || "Untitled catalog"),
            onClick: (Y) => c(Se)({ name: "catalog", id: E.catalog_id })
          }, {
            default: R(() => [
              v("span", so, [
                v("span", lo, [
                  b(c(M), {
                    icon: "tabler:packages",
                    "aria-hidden": "true"
                  })
                ]),
                v("span", {
                  class: "kx-card-name pim-one-line",
                  title: E.title
                }, $(E.title || "Untitled catalog"), 9, co)
              ]),
              E.description ? (s(), p("span", {
                key: 0,
                class: "pim-card-desc pim-one-line",
                title: E.description
              }, $(E.description), 9, po)) : O("", !0),
              v("span", {
                class: "pim-card-meta pim-one-line",
                title: _(E)
              }, $(_(E) || "Counting…"), 9, uo)
            ]),
            _: 2
          }, 1032, ["aria-label", "onClick"]),
          E.access.admin && c(t) ? (s(), L(c(D), {
            key: 0,
            text: "",
            severity: "secondary",
            size: "small",
            class: "pim-card-settings",
            "aria-label": "Settings for " + (E.title || "Untitled catalog"),
            title: "Catalog settings",
            onClick: (Y) => c(zt)(E.catalog_id)
          }, {
            default: R(() => [
              b(c(M), {
                icon: "tabler:settings",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])) : O("", !0)
        ]))), 128)),
        C.value.length ? O("", !0) : (s(), L(dt, {
          key: 0,
          class: "pim-grid-empty",
          icon: "tabler:search",
          title: "No catalogs match your search"
        }))
      ])),
      m.value != null ? (s(), p("div", mo, [
        b(c(D), {
          type: "button",
          disabled: d.value,
          onClick: V[2] || (V[2] = (E) => g(m.value)),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: R(() => [
            b(c(M), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            }),
            V[5] || (V[5] = U(" Load more catalogs", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ])) : O("", !0)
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
  const t = fo(e), r = e.plugins.filter((n) => n.active && !n.problem).flatMap((n) => n.placements ?? []).filter((n) => e.access[n.access] === !0).filter((n) => !n.aspects?.length || n.aspects.some((d) => t.has(d))).sort(ho), i = Nt();
  for (const n of r)
    switch (n.slot) {
      case "panel":
        i.panels.push(n);
        break;
      case "column":
        i.columns.push(n);
        break;
      case "action":
        i.actions.push(n);
        break;
      case "editor":
        n.type_ref && !(n.type_ref in i.editors) && (i.editors[n.type_ref] = n.tag);
        break;
      case "link":
        if (n.kind && (n.target === "picker" || n.target === "detail")) {
          const d = i.links[n.kind] ??= {};
          d[n.target] ??= n.tag;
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
function We(e) {
  let t = wt.get(e);
  return t || (t = Promise.resolve().then(() => Br(e)).then(() => !0, () => (wt.delete(e), !1)), wt.set(e, t)), t;
}
const xo = { class: "pim-stack tight" }, bo = ["schema", "config"], yo = {
  key: 1,
  class: "muted small",
  role: "status"
}, ko = /* @__PURE__ */ Ve({
  __name: "ScopeFilterForm",
  props: {
    schema: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, i = t, n = y("pending");
    async function d() {
      n.value = "pending", n.value = await We("wc-schema-form") ? "ready" : "failed";
    }
    Ge(d);
    function u(m) {
      const f = m.detail;
      f && typeof f == "object" && !Array.isArray(f) && i("update:modelValue", f);
    }
    return (m, f) => (s(), p("div", xo, [
      n.value === "ready" ? (s(), p("wc-schema-form", {
        key: 0,
        schema: JSON.stringify(r.schema),
        config: JSON.stringify(e.modelValue),
        onConfigChanged: u
      }, null, 40, bo)) : n.value === "pending" ? (s(), p("span", yo, "Filters are loading.")) : (s(), L(c(Gr), {
        key: 2,
        role: "alert",
        severity: "error"
      }, {
        default: R(() => [
          f[2] || (f[2] = U("Filters could not be loaded. ", -1)),
          b(c(D), {
            type: "button",
            onClick: d,
            severity: "secondary",
            outlined: "",
            size: "small"
          }, {
            default: R(() => [...f[1] || (f[1] = [
              U("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })),
      b(c(D), {
        type: "button",
        class: "pim-filter-clear",
        disabled: !Object.keys(e.modelValue).length,
        onClick: f[0] || (f[0] = (C) => i("update:modelValue", {})),
        severity: "secondary",
        text: "",
        size: "small"
      }, {
        default: R(() => [
          b(c(M), {
            icon: "tabler:filter-off",
            "aria-hidden": "true"
          }),
          f[3] || (f[3] = U(" Clear filters", -1))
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
  const i = -e.e, n = t.padStart(i + 1, "0");
  return r + n.slice(0, n.length - i) + "." + n.slice(n.length - i);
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
  const n = Math.max(0, -e.e), d = { ...r === void 0 ? {} : { minimumFractionDigits: r }, ...r === void 0 && !n ? {} : { maximumFractionDigits: Math.max(r ?? 0, n) } }, u = Number(Ze(e)), m = Tt(t);
  return m ? /^[A-Za-z]{3}$/.test(m) ? new Intl.NumberFormat(void 0, { style: "currency", currency: m, ...d }).format(u) : new Intl.NumberFormat(void 0, d).format(u) + " " + m : new Intl.NumberFormat(void 0, { ...d, useGrouping: i }).format(u);
}
const _o = { active: "Active", draft: "Draft", archived: "Archived" };
function De(e) {
  return _o[e] ?? Q(e);
}
function Sr(e) {
  return e === "active" ? "success" : e === "draft" ? "warn" : "secondary";
}
function Q(e) {
  const r = (e.includes(".") ? e.slice(e.indexOf(".") + 1) : e).replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return r ? r[0].toUpperCase() + r.slice(1) : e;
}
function or(e) {
  const t = e.message ?? e.code ?? "The catalog did not accept this value.", r = e.attribute && t.startsWith(e.attribute + ": ") ? t.slice(e.attribute.length + 2) : t;
  return r[0].toUpperCase() + r.slice(1);
}
function Rt(e) {
  const [t, r] = e.ref;
  return t === "term" ? r.slice(r.indexOf(":") + 1) : r;
}
function ut(e) {
  const t = e.config?.target;
  return typeof t == "string" ? t : e.form === "ref" ? e.vocabulary ? "term" : "product" : "";
}
function So(e) {
  const t = e.config?.units ?? {}, r = e.config?.canonical, i = Object.keys(t);
  return typeof r == "string" && i.includes(r) ? [r, ...i.filter((n) => n !== r)] : i;
}
function $o(e, t) {
  return (e?.requirements ?? []).filter((r) => r.require.includes(t) || r.authored.includes(t)).map((r) => r.id);
}
function Vo(e, t) {
  return Object.values(e.channels).filter((r) => r.requirements.some((i) => t.includes(i))).map((r) => r.id);
}
function ot(e) {
  return e.type.endsWith(":date");
}
function Be(e, t) {
  return t == null ? [] : e.cardinality === "one" ? [t] : Array.isArray(t) ? t : [];
}
function mt(e, t, r) {
  if (e == null) return "";
  const i = (n) => {
    if (n == null) return "";
    if (typeof n == "object" && "ref" in n) {
      const d = n;
      if (d.ref[0] === "term") {
        const u = Rt(d), m = d.ref[1].slice(0, d.ref[1].indexOf(":")), f = t?.[m]?.find((C) => C.code === u);
        return f ? $r(f) : u;
      }
      return "Linked " + Q(d.ref[0]).toLocaleLowerCase();
    }
    if (typeof n == "object" && "v" in n) {
      const d = n;
      return Ze(d.v) + " " + d.u;
    }
    return typeof n == "object" && "m" in n ? Co(n, r) : typeof n == "boolean" ? n ? "Yes" : "No" : typeof n == "object" ? JSON.stringify(n) : Lt(String(n), "Linked record");
  };
  return Array.isArray(e) ? e.map(i).join(", ") : i(e);
}
function $r(e) {
  return e.labels.en ?? Object.values(e.labels)[0] ?? e.code;
}
function Eo(e, t, r, i, n) {
  const d = mt(t, n, i), u = mt(r, n, i);
  return !u && d ? `${e} cleared (was ${d})` : d ? `${e}: ${d} → ${u}` : `${e} set to ${u}`;
}
const zo = { class: "kx-head pim-head" }, To = { class: "kx-head-icon" }, Oo = { class: "kx-head-text" }, Io = ["title"], Ao = ["title"], Po = { class: "kx-head-actions" }, No = {
  class: "pim-toolbar",
  "aria-label": "Product filters"
}, Lo = { class: "pim-toolbar-end" }, Ro = {
  id: "scope-filters",
  class: "pim-scope-filters-row"
}, jo = { class: "small muted" }, Uo = {
  key: 0,
  class: "pim-selection"
}, Mo = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Fo = {
  key: 2,
  class: "kx-loading",
  role: "status"
}, Do = {
  key: 3,
  class: "pim-table"
}, Bo = {
  key: 4,
  class: "pim-table"
}, qo = { class: "pim-grid" }, Ho = {
  key: 0,
  class: "pim-select-col"
}, Wo = ["aria-sort"], Jo = {
  key: 0,
  class: "pim-select-col"
}, Ko = ["title"], Yo = ["title"], Go = { class: "num muted" }, Qo = { class: "pim-table-foot" }, Zo = ["title"], Xo = { class: "row pim-foot-pages" }, ei = { class: "pim-stack tight" }, ti = { class: "pim-stack tight" }, ri = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, ai = { class: "pim-dialog-actions" }, oi = /* @__PURE__ */ Ve({
  __name: "ProductsGrid",
  props: {
    catalogId: {},
    schema: {},
    slots: {},
    title: {}
  },
  setup(e) {
    const t = e, r = wr();
    function i(w, a, o = a + "s") {
      return w + " " + (w === 1 ? a : o);
    }
    const n = j(() => [i(Object.keys(t.schema.attributes).length, "field"), i(Object.keys(t.schema.families).filter((w) => w !== "generic").length, "family", "families"), t.schema.rebuilding ? "Search is catching up" : ""].filter(Boolean).join(" · ")), d = y([]), u = y(), m = j(() => u.value === void 0 ? d.value.length + " on this page" : i(u.value, "product") + " · " + d.value.length + " on this page"), f = y(!0), C = y(""), P = y(""), _ = y(""), I = y(""), g = y(!1), z = y(!1), k = y(""), V = y(""), E = y(!1), Y = y([]), re = y(), A = y(), X = y(0), ie = y([]), ae = y([]), Ee = y([]), B = y({}), xe = et(), ze = j(() => d.value.map((w) => w.product_id)), ue = j(() => t.slots.actions.filter((w) => w.target === "selection")), K = j(() => Ee.value.filter((w) => t.schema.declaration.scopes?.includes(w.id)));
    function Ie(w) {
      return { type: "object", properties: Object.fromEntries(Object.entries(w.filters).flatMap(([a, o]) => o.ops.map((l) => [a + "." + l, {
        title: Q(a) + " " + l,
        ...l === "in" ? { type: "array", items: { type: o.type === "integer" ? "integer" : "string" } } : { type: o.type === "integer" ? "integer" : "string" }
      }]))) };
    }
    function Re() {
      return K.value.flatMap((w) => {
        const a = {};
        for (const [o, l] of Object.entries(B.value[w.id] ?? {})) {
          if (l === void 0 || l === "") continue;
          const [T, q] = o.split("."), W = w.filters[T];
          if (!W || !W.ops.includes(q)) throw new Error("Unsupported scope filter: " + o);
          const F = q === "in" ? l : [l];
          if (!Array.isArray(F) || !F.length || F.some((ne) => W.type === "integer" ? !Number.isSafeInteger(ne) : typeof ne != "string")) throw new Error("Invalid scope filter: " + o);
          (a[T] ??= {})[q] = l;
        }
        return Object.keys(a).length ? [{ id: w.id, where: a }] : [];
      });
    }
    function be(w, a) {
      B.value = { ...B.value, [w]: a }, se();
    }
    function se() {
      re.value = void 0, A.value = void 0, ie.value = [], oe();
    }
    function je() {
      re.value = A.value, ie.value = [], oe();
    }
    function ye(w, a) {
      ie.value = a ? [...ie.value, w] : ie.value.filter((o) => o !== w);
    }
    const me = j(() => Object.keys(t.schema.families).filter((w) => w !== "generic").sort()), Ae = [{ value: "", label: "Any status" }, { value: "active", label: "Active" }, { value: "draft", label: "Draft" }, { value: "archived", label: "Archived" }], te = `pim.columns.${t.catalogId}`, ce = j(() => Object.keys(t.schema.attributes).sort()), pe = j(() => {
      const w = /* @__PURE__ */ new Map();
      for (const a of ce.value) {
        const o = a.slice(0, a.indexOf("."));
        w.set(o, [...w.get(o) ?? [], a]);
      }
      return [...w.entries()].map(([a, o]) => ({ aspect: a, codes: o }));
    });
    function Je() {
      return ce.value.filter((w) => t.schema.attributes[w].index !== "none").slice(0, 4);
    }
    function Ue() {
      try {
        const w = localStorage.getItem(te), a = w ? JSON.parse(w) : null;
        return Array.isArray(a) ? a.filter((o) => typeof o == "string" && o in t.schema.attributes) : null;
      } catch {
        return null;
      }
    }
    const le = y(Ue() ?? Je()), ke = y(!1), ve = y({});
    function Ke(w, a) {
      const o = le.value.filter((l) => l !== w);
      a && o.push(w), le.value = ce.value.filter((l) => o.includes(l)).slice(0, 12), ee.value && !le.value.includes(ee.value.field) && (ee.value = void 0);
      try {
        localStorage.setItem(te, JSON.stringify(le.value));
      } catch {
      }
      se();
    }
    const de = j(() => Object.fromEntries(t.schema.dimensions.map((w) => [w.name, w.members[0]])));
    function fe(w) {
      const a = t.schema.attributes[w];
      if (!a || a.cardinality !== "one" || !["key", "number"].includes(a.index)) return !1;
      if (!a.scope.length) return !0;
      const o = t.schema.dimensions.filter((l) => a.scope.includes(l.name)).map((l) => l.name + "=" + de.value[l.name]).join(";");
      return a.index_contexts.includes(o);
    }
    const ee = y();
    function h(w) {
      ee.value = ee.value?.field !== w ? { field: w, dir: "asc" } : ee.value.dir === "asc" ? { field: w, dir: "desc" } : void 0, se();
    }
    function x(w) {
      const a = t.schema.attributes[w].scope;
      return a.length ? { ctx: Object.fromEntries(a.map((o) => [o, de.value[o]])) } : {};
    }
    function H(w, a) {
      return mt(w.values?.[a], ve.value, t.schema.attributes[a]);
    }
    async function S() {
      const w = /* @__PURE__ */ new Set();
      for (const o of le.value) {
        const l = t.schema.attributes[o]?.vocabulary;
        l && w.add(l);
      }
      const a = await Promise.all([...w].filter((o) => !ve.value[o]).map(async (o) => [o, (await Z.termsPage(t.catalogId, o)).terms]));
      a.length && (ve.value = { ...ve.value, ...Object.fromEntries(a) });
    }
    async function oe() {
      const w = xe();
      f.value = !0, C.value = "";
      try {
        const a = { limit: 100, count: !0, columns: le.value, context: de.value, ...re.value == null ? {} : { after: re.value } };
        P.value.trim() && (a.text = P.value.trim()), _.value && (a.family = _.value), I.value && (a.status = I.value), ee.value && (a.sort = { ...ee.value, ...x(ee.value.field) });
        const o = Re();
        o.length && (a.scopes = o);
        const [l] = await Promise.all([Z.query(t.catalogId, a), S()]);
        if (!w()) return;
        d.value = l.items, A.value = l.after, X.value++, u.value = l.total;
      } catch (a) {
        w() && (C.value = a instanceof Error ? a.message : "Could not load products.");
      } finally {
        w() && (f.value = !1);
      }
    }
    async function we() {
      const w = k.value.trim();
      if (w) {
        E.value = !0, C.value = "";
        try {
          const o = (await Z.apply(t.catalogId, [{ product: { sku: w }, create: V.value ? { family: V.value } : {} }])).outcomes[0];
          if (o?.outcome === "conflict") throw new Error("Another product has this SKU.");
          if (!o || o.outcome !== "created") throw new Error(o?.findings?.[0]?.message || `product ${o?.outcome ?? "not created"}`);
          z.value = !1, k.value = "", Se({ name: "product", id: t.catalogId, product: o.product_id });
        } catch (a) {
          C.value = a instanceof Error ? a.message : "Could not create the product.";
        } finally {
          E.value = !1;
        }
      }
    }
    async function Me() {
      const w = await Promise.all(t.slots.columns.map(async (a) => await We(a.tag) ? a.tag : null));
      Y.value = w.filter((a) => a !== null), ae.value = (await Promise.all(ue.value.map(async (a) => await We(a.tag) ? a.tag : null))).filter((a) => a !== null);
    }
    let Ye;
    he(P, () => {
      xe(), clearTimeout(Ye), Ye = setTimeout(se, 250);
    }), he([_, I], se), he(() => t.schema.schema_generation, () => {
      ee.value && !fe(ee.value.field) && (ee.value = void 0), se();
    }), he(() => t.schema.access.write, (w) => {
      w || (z.value = !1);
    }), Ge(async () => {
      try {
        Ee.value = (await Z.schemaOptions(t.catalogId)).scopes;
      } catch (w) {
        C.value = w instanceof Error ? w.message : "Could not load scope filters.";
      }
      Me();
    });
    const ht = Xe(`component.${t.catalogId}`, () => {
      Z.invalidateTerms(t.catalogId), ve.value = {}, oe();
    });
    return ft(oe), Le(() => {
      ht(), clearTimeout(Ye), xe();
    }), (w, a) => (s(), p(N, null, [
      v("header", zo, [
        b(c(D), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: a[0] || (a[0] = (o) => c(Se)({ name: "catalogs" }))
        }, {
          default: R(() => [
            b(c(M), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        v("div", To, [
          b(c(M), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        v("div", Oo, [
          v("h1", {
            class: "kx-title pim-one-line",
            title: e.title
          }, $(e.title || "Untitled catalog"), 9, Io),
          v("p", {
            class: "kx-head-sub",
            title: n.value
          }, $(n.value), 9, Ao)
        ]),
        v("div", Po, [
          b(c(_e), {
            modelValue: P.value,
            "onUpdate:modelValue": a[1] || (a[1] = (o) => P.value = o),
            type: "search",
            placeholder: "Search",
            "aria-label": "Search products",
            class: "search"
          }, null, 8, ["modelValue"]),
          lt(w.$slots, "default"),
          e.schema.access.write ? (s(), L(c(D), {
            key: 0,
            type: "button",
            class: "pim-primary",
            onClick: a[2] || (a[2] = (o) => z.value = !0)
          }, {
            default: R(() => [
              b(c(M), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              a[14] || (a[14] = U(" New product", -1))
            ]),
            _: 1
          })) : O("", !0)
        ])
      ]),
      v("div", No, [
        b(c(He), {
          modelValue: _.value,
          "onUpdate:modelValue": a[3] || (a[3] = (o) => _.value = o),
          "aria-label": "Family",
          placeholder: "Any family",
          options: [{ value: "", label: "Any family" }, ...me.value.map((o) => ({ value: o, label: c(Q)(o) }))],
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue", "options"]),
        b(c(He), {
          modelValue: I.value,
          "onUpdate:modelValue": a[4] || (a[4] = (o) => I.value = o),
          "aria-label": "Status",
          placeholder: "Any status",
          options: Ae,
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue"]),
        b(c(D), {
          severity: "secondary",
          outlined: "",
          "aria-expanded": ke.value,
          onClick: a[5] || (a[5] = (o) => ke.value = !ke.value)
        }, {
          default: R(() => [
            b(c(M), {
              icon: "tabler:columns-3",
              "aria-hidden": "true"
            }),
            a[15] || (a[15] = U(" Columns", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"]),
        K.value.length ? (s(), L(c(D), {
          key: 0,
          type: "button",
          "aria-expanded": g.value,
          "aria-controls": "scope-filters",
          onClick: a[6] || (a[6] = (o) => g.value = !g.value),
          severity: "secondary",
          outlined: ""
        }, {
          default: R(() => [
            b(c(M), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            a[16] || (a[16] = U(" Filters", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : O("", !0),
        v("span", Lo, [
          e.schema.access.admin && c(r) ? (s(), p(N, { key: 0 }, [
            b(c(D), {
              severity: "secondary",
              text: "",
              onClick: a[7] || (a[7] = (o) => c(zt)(e.catalogId))
            }, {
              default: R(() => [
                b(c(M), {
                  icon: "tabler:settings",
                  "aria-hidden": "true"
                }),
                a[17] || (a[17] = U(" Settings", -1))
              ]),
              _: 1
            }),
            b(c(D), {
              severity: "secondary",
              text: "",
              onClick: a[8] || (a[8] = (o) => c(zt)(e.catalogId, "form-layout"))
            }, {
              default: R(() => [
                b(c(M), {
                  icon: "tabler:layout",
                  "aria-hidden": "true"
                }),
                a[18] || (a[18] = U(" Form layout", -1))
              ]),
              _: 1
            })
          ], 64)) : O("", !0)
        ])
      ]),
      b(c(Kr), {
        visible: ke.value,
        "onUpdate:visible": a[9] || (a[9] = (o) => ke.value = o),
        header: "Columns",
        position: "right"
      }, {
        default: R(() => [
          (s(!0), p(N, null, J(pe.value, (o) => (s(), p("section", {
            key: o.aspect,
            class: "pim-column-group"
          }, [
            v("h3", null, $(c(Q)(o.aspect)), 1),
            (s(!0), p(N, null, J(o.codes, (l) => (s(), p("label", {
              key: l,
              class: "pim-column-option"
            }, [
              b(c(Mt), {
                binary: "",
                "model-value": le.value.includes(l),
                "onUpdate:modelValue": (T) => Ke(l, T)
              }, null, 8, ["model-value", "onUpdate:modelValue"]),
              U(" " + $(c(Q)(l)), 1)
            ]))), 128))
          ]))), 128))
        ]),
        _: 1
      }, 8, ["visible"]),
      Lr(v("div", Ro, [
        (s(!0), p(N, null, J(K.value, (o) => (s(), p("section", {
          key: o.id,
          class: "pim-table pim-scope-filters"
        }, [
          v("h2", jo, $(c(Lt)(o.title, "Scope")) + " filters", 1),
          b(ko, {
            schema: Ie(o),
            "model-value": B.value[o.id] ?? {},
            "onUpdate:modelValue": (l) => be(o.id, l)
          }, null, 8, ["schema", "model-value", "onUpdate:modelValue"])
        ]))), 128))
      ], 512), [
        [Rr, g.value]
      ]),
      ie.value.length ? (s(), p("div", Uo, [
        v("span", null, $(ie.value.length) + " selected", 1),
        (s(!0), p(N, null, J(ue.value.filter((o) => ae.value.includes(o.tag)), (o) => (s(), L(ge(o.tag), {
          key: o.tag,
          "catalog-id": e.catalogId,
          "product-ids": JSON.stringify(ie.value.filter((l) => ze.value.includes(l))),
          target: "selection",
          onDone: oe
        }, null, 40, ["catalog-id", "product-ids"]))), 128))
      ])) : O("", !0),
      C.value && !z.value ? (s(), p("div", Mo, $(C.value), 1)) : O("", !0),
      f.value ? (s(), p("div", Fo, "Loading…")) : d.value.length === 0 ? (s(), p("div", Do, [
        b(dt, {
          icon: "tabler:package-off",
          title: "No products match",
          hint: e.schema.access.write ? "Change the filters or create a product." : "Change the filters to see more products."
        }, null, 8, ["hint"])
      ])) : (s(), p("div", Bo, [
        v("table", qo, [
          v("thead", null, [
            v("tr", null, [
              ue.value.length ? (s(), p("th", Ho, [...a[19] || (a[19] = [
                v("span", { class: "pim-visually-hidden" }, "Select", -1)
              ])])) : O("", !0),
              a[20] || (a[20] = v("th", null, "SKU", -1)),
              (s(!0), p(N, null, J(le.value, (o) => (s(), p("th", {
                key: o,
                class: $e({ num: c(ar)(e.schema.attributes[o]) }),
                "aria-sort": ee.value?.field === o ? ee.value.dir === "asc" ? "ascending" : "descending" : void 0
              }, [
                fe(o) ? (s(), L(c(D), {
                  key: 0,
                  unstyled: "",
                  type: "button",
                  class: "pim-sort kx-focus-outline",
                  title: "Sort by " + c(Q)(o),
                  onClick: (l) => h(o)
                }, {
                  default: R(() => [
                    v("span", null, $(c(Q)(o)), 1),
                    b(c(M), {
                      icon: ee.value?.field !== o ? "tabler:arrows-sort" : ee.value.dir === "asc" ? "tabler:sort-ascending" : "tabler:sort-descending",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  _: 2
                }, 1032, ["title", "onClick"])) : (s(), p(N, { key: 1 }, [
                  U($(c(Q)(o)), 1)
                ], 64))
              ], 10, Wo))), 128)),
              a[21] || (a[21] = v("th", null, "Family", -1)),
              a[22] || (a[22] = v("th", null, "Status", -1)),
              a[23] || (a[23] = v("th", { class: "num" }, "Version", -1)),
              (s(!0), p(N, null, J(e.slots.columns, (o) => (s(), p("th", {
                key: o.tag,
                class: "num"
              }, $(o.title), 1))), 128))
            ])
          ]),
          v("tbody", null, [
            (s(!0), p(N, null, J(d.value, (o) => (s(), p("tr", {
              key: o.product_id
            }, [
              ue.value.length ? (s(), p("td", Jo, [
                b(c(Mt), {
                  "aria-label": "Select " + o.sku,
                  "model-value": ie.value.includes(o.product_id),
                  "onUpdate:modelValue": (l) => ye(o.product_id, l),
                  binary: ""
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ])) : O("", !0),
              v("td", null, [
                b(c(D), {
                  link: "",
                  size: "small",
                  class: "pim-sku mono",
                  label: o.sku,
                  title: o.sku,
                  onClick: (l) => c(Se)({ name: "product", id: e.catalogId, product: o.product_id })
                }, null, 8, ["label", "title", "onClick"])
              ]),
              (s(!0), p(N, null, J(le.value, (l) => (s(), p("td", {
                key: l,
                class: $e({ muted: !H(o, l), num: c(ar)(e.schema.attributes[l]) }),
                title: H(o, l)
              }, $(H(o, l) || "—"), 11, Ko))), 128)),
              v("td", {
                title: c(Q)(o.family)
              }, $(c(Q)(o.family)), 9, Yo),
              v("td", null, [
                b(c(qe), {
                  class: "kx-tag-sm",
                  severity: c(Sr)(o.status)
                }, {
                  default: R(() => [
                    U($(c(De)(o.status)), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ]),
              v("td", Go, "v" + $(o.version), 1),
              (s(!0), p(N, null, J(e.slots.columns, (l) => (s(), p("td", {
                key: l.tag,
                class: "num"
              }, [
                Y.value.includes(l.tag) ? (s(), L(ge(l.tag), {
                  key: 0,
                  "catalog-id": e.catalogId,
                  "product-ids": JSON.stringify(ze.value),
                  "product-id": o.product_id,
                  revision: X.value
                }, null, 8, ["catalog-id", "product-ids", "product-id", "revision"])) : O("", !0)
              ]))), 128))
            ]))), 128))
          ])
        ]),
        v("div", Qo, [
          v("span", {
            class: "pim-foot-count",
            title: m.value
          }, $(m.value), 9, Zo),
          v("span", Xo, [
            b(c(D), {
              type: "button",
              disabled: f.value || re.value === void 0,
              onClick: se,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "First page"
            }, {
              default: R(() => [
                b(c(M), {
                  icon: "tabler:chevrons-left",
                  "aria-hidden": "true"
                }),
                a[24] || (a[24] = v("span", { class: "pim-foot-label" }, "First page", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            b(c(D), {
              type: "button",
              disabled: f.value || A.value == null,
              onClick: je,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "Next page"
            }, {
              default: R(() => [
                a[25] || (a[25] = v("span", { class: "pim-foot-label" }, "Next page", -1)),
                b(c(M), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ])
      ])),
      b(c(Yr), {
        visible: z.value,
        modal: "",
        draggable: !1,
        closable: !E.value,
        "close-on-escape": !E.value,
        header: "New product",
        class: "pim-dialog",
        "append-to": "self",
        "onUpdate:visible": a[13] || (a[13] = (o) => z.value = o)
      }, {
        default: R(() => [
          v("form", {
            class: "pim-stack",
            onSubmit: nr(we, ["prevent"])
          }, [
            v("label", ei, [
              a[26] || (a[26] = v("span", { class: "small muted" }, "SKU", -1)),
              b(c(_e), {
                modelValue: k.value,
                "onUpdate:modelValue": a[10] || (a[10] = (o) => k.value = o),
                autofocus: "",
                placeholder: "SKU-001"
              }, null, 8, ["modelValue"])
            ]),
            v("label", ti, [
              a[27] || (a[27] = v("span", { class: "small muted" }, "Family", -1)),
              b(c(He), {
                modelValue: V.value,
                "onUpdate:modelValue": a[11] || (a[11] = (o) => V.value = o),
                placeholder: "Generic",
                options: [{ value: "", label: "Generic" }, ...me.value.map((o) => ({ value: o, label: c(Q)(o) }))],
                "option-label": "label",
                "option-value": "value",
                appendTo: "self"
              }, null, 8, ["modelValue", "options"])
            ]),
            C.value ? (s(), p("div", ri, $(C.value), 1)) : O("", !0),
            v("div", ai, [
              b(c(D), {
                type: "button",
                disabled: E.value,
                onClick: a[12] || (a[12] = (o) => z.value = !1),
                severity: "secondary",
                outlined: ""
              }, {
                default: R(() => [...a[28] || (a[28] = [
                  U("Cancel", -1)
                ])]),
                _: 1
              }, 8, ["disabled"]),
              b(c(D), {
                type: "submit",
                disabled: E.value || !k.value.trim()
              }, {
                default: R(() => [...a[29] || (a[29] = [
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
}), ii = { class: "kx-head" }, ni = { class: "kx-head-icon" }, si = { class: "kx-head-text" }, li = { class: "kx-title" }, ci = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, pi = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, di = /* @__PURE__ */ Ve({
  __name: "CatalogShell",
  props: {
    catalogId: {}
  },
  setup(e) {
    const t = e, r = y(null), i = y(Nt()), n = y(""), d = y(""), u = y([]), m = et(), f = j(() => i.value.actions.filter((I) => I.target === "catalog"));
    async function C(I) {
      const g = await Promise.all(f.value.map(async (z) => await We(z.tag) ? z.tag : null));
      I() && (u.value = g.filter((z) => z !== null));
    }
    async function P() {
      const I = m();
      d.value = "";
      try {
        const [g, z] = await Promise.all([Z.schema(t.catalogId), Z.catalogSummary(t.catalogId)]);
        if (!I()) return;
        r.value = g, i.value = Cr(g), n.value = z.title || "Untitled catalog", C(I);
      } catch (g) {
        I() && (d.value = g instanceof Error ? g.message : "Could not load the catalog.");
      }
    }
    const _ = Xe(`component.${t.catalogId}`, () => {
      P();
    });
    return ft(P), Le(() => {
      _(), m();
    }), (I, g) => r.value ? (s(), L(oi, {
      key: 0,
      "catalog-id": e.catalogId,
      schema: r.value,
      slots: i.value,
      title: n.value
    }, {
      default: R(() => [
        (s(!0), p(N, null, J(f.value, (z) => (s(), p(N, {
          key: z.tag
        }, [
          u.value.includes(z.tag) ? (s(), L(ge(z.tag), {
            key: 0,
            "catalog-id": e.catalogId,
            "product-ids": "[]",
            target: "catalog",
            onDone: P,
            onNavigate: c(Et)
          }, null, 40, ["catalog-id", "onNavigate"])) : O("", !0)
        ], 64))), 128))
      ]),
      _: 1
    }, 8, ["catalog-id", "schema", "slots", "title"])) : (s(), p(N, { key: 1 }, [
      v("header", ii, [
        b(c(D), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: g[0] || (g[0] = (z) => c(Se)({ name: "catalogs" }))
        }, {
          default: R(() => [
            b(c(M), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        v("div", ni, [
          b(c(M), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        v("div", si, [
          v("h1", li, $(n.value || "Catalog"), 1),
          g[1] || (g[1] = v("p", { class: "kx-head-sub" }, "Products", -1))
        ])
      ]),
      d.value ? (s(), p("div", ci, [
        U($(d.value) + " ", 1),
        b(c(D), {
          type: "button",
          onClick: P,
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: R(() => [
            b(c(M), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            g[2] || (g[2] = U(" Retry", -1))
          ]),
          _: 1
        })
      ])) : (s(), p("div", pi, "Loading…"))
    ], 64));
  }
}), ui = { class: "pim-stack tight" }, mi = {
  key: 2,
  class: "kx-err inline",
  role: "alert"
}, vi = /* @__PURE__ */ Ve({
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
    const r = e, i = t, n = y([]), d = y(), u = y(""), m = y(!1), f = et(), C = j(() => r.attribute.cardinality !== "one"), P = j(() => Be(r.attribute, r.modelValue).map((g) => typeof g == "string" ? g : Rt(g))), _ = j(() => {
      const g = n.value.filter((k) => !k.retired || P.value.includes(k.code)).map((k) => ({ value: k.code, label: $r(k) })), z = new Set(g.map((k) => k.value));
      return [...P.value.filter((k) => !z.has(k)).map((k) => ({ value: k, label: k })), ...g];
    });
    async function I(g) {
      const z = f();
      u.value = "", m.value = !0;
      try {
        const k = await Z.termsPage(r.catalogId, r.attribute.vocabulary, g);
        if (!z()) return;
        n.value = g ? [...n.value, ...k.terms] : k.terms, d.value = k.next;
      } catch (k) {
        z() && (u.value = k instanceof Error ? k.message : "Could not load the choices.");
      } finally {
        z() && (m.value = !1);
      }
    }
    return he(() => [r.catalogId, r.attribute.vocabulary, r.revision], () => {
      I();
    }, { immediate: !0 }), Le(() => {
      f();
    }), (g, z) => (s(), p("div", ui, [
      e.readonly ? (s(), p("p", {
        key: 0,
        class: $e(["pim-read", { muted: !P.value.length }])
      }, $(_.value.filter((k) => P.value.includes(k.value)).map((k) => k.label).join(", ") || "Not set"), 3)) : (s(), L(ge(C.value ? c(aa) : c(He)), {
        key: 1,
        "input-id": e.inputId,
        "aria-label": e.label,
        "model-value": C.value ? P.value : P.value[0],
        options: _.value,
        "option-label": "label",
        "option-value": "value",
        filter: "",
        "reset-filter-on-hide": "",
        "show-clear": "",
        "append-to": "self",
        display: C.value ? "chip" : void 0,
        placeholder: C.value ? "Choose" : "Not set",
        disabled: e.disabled,
        loading: m.value,
        "empty-message": "No choices yet",
        "empty-filter-message": "No match in the loaded choices",
        "onUpdate:modelValue": z[1] || (z[1] = (k) => i("update:modelValue", C.value ? k ?? [] : k ?? void 0))
      }, ir({ _: 2 }, [
        d.value ? {
          name: "footer",
          fn: R(() => [
            b(c(D), {
              type: "button",
              class: "pim-more-terms",
              label: "Load more choices",
              text: "",
              size: "small",
              loading: m.value,
              onClick: z[0] || (z[0] = nr((k) => I(d.value), ["stop"]))
            }, null, 8, ["loading"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["input-id", "aria-label", "model-value", "options", "display", "placeholder", "disabled", "loading"])),
      u.value ? (s(), p("div", mi, $(u.value), 1)) : O("", !0)
    ]));
  }
});
function fi(e, t, r) {
  return e + "|" + JSON.stringify(Object.fromEntries([...t].sort().map((i) => [i, r[i] ?? "*"])));
}
function hi(e) {
  const t = JSON.parse(e);
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("Enter a JSON object.");
  return t;
}
const gi = {
  key: 1,
  class: "pim-stack"
}, xi = {
  key: 3,
  class: "row"
}, bi = {
  key: 4,
  class: "pim-money"
}, yi = {
  class: "pim-currency",
  "aria-hidden": "true"
}, ki = {
  key: 6,
  class: "pim-quantity"
}, wi = {
  key: 9,
  class: "pim-media muted"
}, Ci = {
  key: 10,
  class: "pim-picker"
}, _i = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Si = {
  key: 1,
  class: "pim-chips"
}, $i = {
  key: 2,
  class: "pim-read muted"
}, Vi = ["inert"], Ei = {
  key: 0,
  class: "pim-chips"
}, zi = ["value"], Ti = {
  key: 2,
  class: "muted small"
}, Oi = ["id"], Ii = /* @__PURE__ */ Ve({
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
    const r = e, i = t, n = y(!1);
    Ge(async () => {
      ut(r.attribute) === "component" && (n.value = await We("wc-component-picker"));
    });
    function d(h) {
      const H = h.detail?.thread_id;
      if (!H) {
        K(C.value ? te.value : void 0);
        return;
      }
      const S = { ref: ["component", H] };
      K(C.value ? [...te.value.filter((oe) => oe.ref[1] !== H), S] : S);
    }
    const u = j(() => r.attribute), m = j(() => ut(u.value)), f = j(() => Be(u.value, r.modelValue).map((h) => typeof h == "string" ? h : Rt(h))), C = j(() => u.value.cardinality !== "one"), P = j(() => r.readonly && !r.editorTag && u.value.form !== "ref"), _ = j(() => {
      const h = r.modelValue;
      return u.value.form === "time" ? Be(u.value, h).map((x) => wo(String(x), ot(u.value))).join(", ") : mt(h, void 0, u.value);
    }), I = j(() => {
      const h = Be(u.value, r.modelValue).length;
      return (h ? h + (h === 1 ? " file." : " files.") : "No file.") + " Agents and imports set it; it cannot be changed here.";
    }), g = j(() => r.inputId ?? "f-" + u.value.id), z = j(() => Array.isArray(r.modelValue) ? r.modelValue : []), k = y([]);
    let V = 0, E = null;
    he(() => r.modelValue, () => {
      k.value = E?.length === z.value.length ? E : z.value.map((h, x) => k.value[x] ?? V++), E = null;
    }, { immediate: !0 });
    function Y(h, x) {
      const H = [...z.value];
      H[h] = x, K(H);
    }
    function re() {
      const h = u.value.form === "record" ? {} : u.value.form === "bool" ? !1 : u.value.form === "int" || u.value.form === "dec" ? 0 : "";
      E = [...k.value, V++], K([...z.value, h]);
    }
    const A = /* @__PURE__ */ new Set();
    function X(h, x) {
      x ? A.delete(h) : A.add(h), i("validity", A.size === 0);
    }
    function ie(h) {
      A.delete(k.value[h]), i("validity", A.size === 0), E = k.value.filter((x, H) => H !== h), K(z.value.filter((x, H) => H !== h));
    }
    const ae = y(""), Ee = j(() => ae.value || r.problem || ""), B = j(() => Ee.value ? { "aria-invalid": !0, "aria-describedby": g.value + "-problem" } : {}), xe = y("");
    let ze = "";
    he(() => r.modelValue, (h) => {
      const x = JSON.stringify(h ?? {}, null, 1);
      x !== ze && (ze = x, xe.value = x, ae.value = "", u.value.form === "record" && !C.value && i("validity", !0));
    }, { immediate: !0 });
    function ue(h) {
      xe.value = h;
      try {
        const x = hi(h);
        ze = JSON.stringify(x, null, 1), ae.value = "", i("validity", !0), K(x);
      } catch (x) {
        ae.value = x instanceof Error ? x.message : "Enter a JSON object.", i("validity", !1);
      }
    }
    function K(h) {
      i("update:modelValue", h);
    }
    const Ie = j(() => typeof r.modelValue == "string" ? r.modelValue : r.modelValue == null ? "" : String(r.modelValue)), Re = j(() => {
      const h = r.modelValue;
      return h == null ? "" : typeof h == "string" || typeof h == "number" ? String(h) : Ze(h);
    }), be = j(() => So(u.value)), se = j(() => {
      const h = r.modelValue;
      if (h && typeof h == "object" && "v" in h) {
        const x = h;
        return { amount: Ze(x.v), unit: x.u };
      }
      if (typeof h == "string") {
        const [x, H] = h.split(/\s+/);
        return { amount: x ?? "", unit: H ?? be.value[0] ?? "" };
      }
      return { amount: "", unit: be.value[0] ?? "" };
    });
    function je(h, x) {
      K(h.trim() === "" ? void 0 : `${h.trim()} ${x}`);
    }
    const ye = y(""), me = y([]), Ae = y(""), te = j(() => Be(u.value, r.modelValue).filter((h) => !!h && typeof h == "object" && "ref" in h)), ce = y({});
    async function pe() {
      const h = typeof ye.value == "string" ? ye.value.trim() : "";
      if (!h) {
        me.value = [];
        return;
      }
      try {
        me.value = (await Z.query(r.catalogId, { text: h, limit: 8 })).items;
      } catch (x) {
        Ae.value = x instanceof Error ? x.message : "Could not search products.";
      }
    }
    function Je(h) {
      ce.value[h.product_id] = h.sku;
      const x = { ref: ["product", h.product_id] };
      K(C.value ? [...te.value.filter((H) => H.ref[1] !== h.product_id), x] : x), ye.value = "", me.value = [];
    }
    function Ue(h) {
      const x = te.value.filter((H) => H.ref[1] !== h);
      K(C.value ? x : void 0);
    }
    async function le() {
      for (const h of te.value)
        if (!ce.value[h.ref[1]])
          try {
            ce.value[h.ref[1]] = (await Z.product(r.catalogId, { id: h.ref[1] })).product.sku;
          } catch {
            ce.value[h.ref[1]] = h.ref[1];
          }
    }
    Ge(le), he(te, le);
    function ke(h) {
      const x = h.split(",").map((S) => S.trim()).filter(Boolean);
      if (!x.length) return K(void 0);
      const H = x.map((S) => ({ ref: [m.value, S] }));
      K(C.value ? H : H[0]);
    }
    const ve = j(() => typeof r.modelValue == "string" ? r.modelValue.slice(0, ot(u.value) ? 10 : 16) : "");
    function Ke(h) {
      if (!h) return K(void 0);
      K(ot(u.value) ? h : h + ":00Z");
    }
    const de = j(() => JSON.stringify(r.modelValue ?? null)), fe = j(() => JSON.stringify(r.attribute.config ?? {}));
    function ee(h) {
      const x = h.detail;
      K(x && typeof x == "object" && "value" in x ? x.value : x);
    }
    return (h, x) => {
      const H = jr("FieldControl", !0);
      return s(), p(N, null, [
        P.value ? (s(), p("p", {
          key: 0,
          class: $e(["pim-read", { muted: !_.value }])
        }, $(_.value || "Not set"), 3)) : C.value && e.attribute.form !== "ref" && !e.editorTag ? (s(), p("div", gi, [
          (s(!0), p(N, null, J(z.value, (S, oe) => (s(), p("div", {
            key: k.value[oe],
            class: "row"
          }, [
            b(H, {
              "catalog-id": e.catalogId,
              attribute: { ...e.attribute, cardinality: "one" },
              "input-id": g.value + "-" + oe,
              revision: e.revision,
              "model-value": S,
              disabled: e.disabled,
              context: e.context,
              "onUpdate:modelValue": (we) => Y(oe, we),
              onValidity: (we) => X(k.value[oe], we)
            }, null, 8, ["catalog-id", "attribute", "input-id", "revision", "model-value", "disabled", "context", "onUpdate:modelValue", "onValidity"]),
            b(c(D), {
              type: "button",
              disabled: e.disabled,
              "aria-label": "Remove value " + (oe + 1),
              onClick: (we) => ie(oe),
              severity: "secondary",
              outlined: ""
            }, {
              default: R(() => [
                b(c(M), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                }),
                x[12] || (x[12] = U(" Remove", -1))
              ]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])
          ]))), 128)),
          b(c(D), {
            type: "button",
            disabled: e.disabled,
            onClick: re,
            severity: "secondary",
            outlined: ""
          }, {
            default: R(() => [
              b(c(M), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              x[13] || (x[13] = U(" Add value", -1))
            ]),
            _: 1
          }, 8, ["disabled"])
        ])) : e.editorTag ? (s(), L(ge(e.editorTag), {
          key: 2,
          "catalog-id": e.catalogId,
          value: de.value,
          config: fe.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: ee
        }, null, 40, ["catalog-id", "value", "config", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "bool" ? (s(), p("label", xi, [
          b(c(ra), {
            "input-id": g.value,
            "model-value": e.modelValue === !0,
            disabled: e.disabled,
            "onUpdate:modelValue": x[0] || (x[0] = (S) => K(S))
          }, null, 8, ["input-id", "model-value", "disabled"]),
          v("span", null, $(e.modelValue === !0 ? "Yes" : e.modelValue === !1 ? "No" : "Not set"), 1)
        ])) : c(Tt)(e.attribute) ? (s(), p("div", bi, [
          b(c(_e), Te(B.value, {
            id: g.value,
            type: "text",
            inputmode: "decimal",
            value: Re.value,
            disabled: e.disabled,
            onInput: x[1] || (x[1] = (S) => K(S.target.value === "" ? void 0 : S.target.value))
          }), null, 16, ["id", "value", "disabled"]),
          v("span", yi, $(c(Tt)(e.attribute)), 1)
        ])) : e.attribute.form === "int" || e.attribute.form === "dec" ? (s(), L(c(_e), Te({ key: 5 }, B.value, {
          id: g.value,
          type: "text",
          inputmode: "decimal",
          value: Re.value,
          disabled: e.disabled,
          onInput: x[2] || (x[2] = (S) => K(S.target.value === "" ? void 0 : S.target.value))
        }), null, 16, ["id", "value", "disabled"])) : e.attribute.form === "quantity" ? (s(), p("div", ki, [
          b(c(_e), Te(B.value, {
            id: g.value,
            type: "text",
            inputmode: "decimal",
            value: se.value.amount,
            disabled: e.disabled,
            onInput: x[3] || (x[3] = (S) => je(S.target.value, se.value.unit))
          }), null, 16, ["id", "value", "disabled"]),
          b(c(He), {
            "model-value": se.value.unit,
            disabled: e.disabled,
            "onUpdate:modelValue": x[4] || (x[4] = (S) => je(se.value.amount, S)),
            class: "unit",
            "aria-label": e.label && e.label + " unit",
            options: [...be.value.map((S) => ({ value: S, label: String(S) }))],
            "option-label": "label",
            "option-value": "value",
            appendTo: "self"
          }, null, 8, ["model-value", "disabled", "aria-label", "options"])
        ])) : e.attribute.form === "time" ? (s(), L(c(_e), Te({ key: 7 }, B.value, {
          id: g.value,
          type: c(ot)(e.attribute) ? "date" : "datetime-local",
          value: ve.value,
          disabled: e.disabled,
          onInput: x[5] || (x[5] = (S) => Ke(S.target.value))
        }), null, 16, ["id", "type", "value", "disabled"])) : e.attribute.form === "ref" && m.value === "term" ? (s(), L(vi, {
          key: 8,
          readonly: e.readonly,
          "catalog-id": e.catalogId,
          attribute: e.attribute,
          "model-value": e.modelValue,
          disabled: e.disabled,
          revision: e.revision,
          "input-id": g.value,
          label: e.label,
          "onUpdate:modelValue": K
        }, null, 8, ["readonly", "catalog-id", "attribute", "model-value", "disabled", "revision", "input-id", "label"])) : e.attribute.form === "ref" && m.value === "asset" ? (s(), p("p", wi, [
          b(c(M), {
            icon: "tabler:photo",
            "aria-hidden": "true"
          }),
          v("span", null, $(I.value), 1)
        ])) : e.attribute.form === "ref" && m.value === "product" ? (s(), p("div", Ci, [
          Ae.value ? (s(), p("div", _i, $(Ae.value), 1)) : O("", !0),
          te.value.length ? (s(), p("div", Si, [
            (s(!0), p(N, null, J(te.value, (S) => (s(), L(c(qe), {
              key: S.ref[1],
              class: "kx-tag-sm mono",
              severity: "secondary"
            }, {
              default: R(() => [
                U($(ce.value[S.ref[1]] ?? "…"), 1),
                !e.disabled && !e.readonly ? (s(), L(c(D), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove " + (ce.value[S.ref[1]] ?? S.ref[1]),
                  onClick: (oe) => Ue(S.ref[1]),
                  size: "small",
                  text: "",
                  severity: "secondary"
                }, {
                  default: R(() => [
                    b(c(M), { icon: "tabler:x" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])) : O("", !0)
              ]),
              _: 2
            }, 1024))), 128))
          ])) : O("", !0),
          e.readonly && !te.value.length ? (s(), p("p", $i, "Not set")) : O("", !0),
          !e.disabled && !e.readonly && (C.value || !te.value.length) ? (s(), L(c(ta), {
            key: 3,
            "input-id": g.value,
            modelValue: ye.value,
            "onUpdate:modelValue": x[6] || (x[6] = (S) => ye.value = S),
            suggestions: me.value,
            "option-label": "sku",
            appendTo: "self",
            placeholder: "Search products by SKU or text",
            delay: 200,
            onComplete: pe,
            onItemSelect: x[7] || (x[7] = (S) => Je(S.value))
          }, null, 8, ["input-id", "modelValue", "suggestions"])) : O("", !0)
        ])) : e.readonly && e.attribute.form === "ref" && (m.value === "component" || e.linkTag) ? (s(), p("p", {
          key: 11,
          class: $e(["pim-read", { muted: !te.value.length }])
        }, [
          te.value.length ? e.detailTag ? (s(!0), p(N, { key: 1 }, J(te.value, (S) => (s(), L(ge(e.detailTag), {
            key: S.ref[1],
            "catalog-id": e.catalogId,
            kind: m.value,
            target: S.ref[1]
          }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : (s(), p(N, { key: 2 }, [
            U($(_.value), 1)
          ], 64)) : (s(), p(N, { key: 0 }, [
            U("Not set")
          ], 64))
        ], 2)) : e.attribute.form === "ref" && m.value === "component" && !e.linkTag ? (s(), p("div", {
          key: 12,
          class: "pim-stack",
          inert: e.disabled || void 0
        }, [
          C.value ? (s(), p("div", Ei, [
            (s(!0), p(N, null, J(te.value, (S) => (s(), L(c(qe), {
              key: S.ref[1],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: R(() => [
                x[14] || (x[14] = U("Linked component", -1)),
                e.disabled ? O("", !0) : (s(), L(c(D), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove component",
                  onClick: (oe) => Ue(S.ref[1]),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: R(() => [
                    b(c(M), {
                      icon: "tabler:x",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["onClick"]))
              ]),
              _: 2
            }, 1024))), 128))
          ])) : O("", !0),
          n.value ? (s(), p("wc-component-picker", {
            key: 1,
            value: JSON.stringify({ thread_id: C.value ? "" : te.value[0]?.ref[1] ?? "" }),
            onChange: d
          }, null, 40, zi)) : (s(), p("span", Ti, "Component picker is loading."))
        ], 8, Vi)) : e.attribute.form === "ref" && e.linkTag ? (s(), L(ge(e.linkTag), {
          key: 13,
          "catalog-id": e.catalogId,
          kind: m.value,
          value: de.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: ee
        }, null, 40, ["catalog-id", "kind", "value", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "ref" ? (s(), L(c(_e), Te({ key: 14 }, B.value, {
          id: g.value,
          value: f.value.join(", "),
          disabled: e.disabled,
          placeholder: m.value + " id",
          onInput: x[8] || (x[8] = (S) => ke(S.target.value)),
          class: "mono"
        }), null, 16, ["id", "value", "disabled", "placeholder"])) : e.attribute.form === "record" ? (s(), L(c(Ft), Te({ key: 15 }, B.value, {
          id: g.value,
          rows: "3",
          value: xe.value,
          disabled: e.disabled,
          onInput: x[9] || (x[9] = (S) => ue(S.target.value)),
          class: "mono"
        }), null, 16, ["id", "value", "disabled"])) : e.attribute.type.endsWith(":rich_text") || e.attribute.type.endsWith(":text") && Ie.value.length > 80 ? (s(), L(c(Ft), Te({ key: 16 }, B.value, {
          id: g.value,
          rows: "3",
          value: Ie.value,
          disabled: e.disabled,
          onInput: x[10] || (x[10] = (S) => K(S.target.value))
        }), null, 16, ["id", "value", "disabled"])) : (s(), L(c(_e), Te({ key: 17 }, B.value, {
          id: g.value,
          class: { mono: e.attribute.type.endsWith(":identifier") },
          type: "text",
          value: Ie.value,
          disabled: e.disabled,
          onInput: x[11] || (x[11] = (S) => K(S.target.value))
        }), null, 16, ["id", "class", "value", "disabled"])),
        Ee.value ? (s(), p("span", {
          key: 18,
          id: g.value + "-problem",
          class: "kx-err inline",
          role: "alert"
        }, $(Ee.value), 9, Oi)) : O("", !0),
        e.attribute.form === "ref" && e.detailTag && !e.linkTag && !e.readonly ? (s(!0), p(N, { key: 19 }, J(c(Be)(e.attribute, e.modelValue), (S) => (s(), L(ge(e.detailTag), {
          key: S.ref[1],
          "catalog-id": e.catalogId,
          kind: m.value,
          target: S.ref[1]
        }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : O("", !0)
      ], 64);
    };
  }
}), Ai = { class: "kx-head pim-head" }, Pi = { class: "kx-head-icon" }, Ni = { class: "kx-head-text" }, Li = { class: "pim-title-line" }, Ri = ["title"], ji = { class: "mono" }, Ui = { class: "kx-head-sub" }, Mi = { class: "kx-head-actions" }, Fi = {
  key: 1,
  class: "muted small",
  role: "status"
}, Di = { class: "pim-status-value" }, Bi = ["data-status"], qi = {
  key: 0,
  class: "pim-toolbar",
  "aria-label": "Product sections"
}, Hi = { class: "small muted" }, Wi = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Ji = {
  key: 2,
  class: "kx-loading"
}, Ki = {
  key: 0,
  class: "pim-lineage small muted"
}, Yi = { key: 0 }, Gi = { class: "form pim-product-form" }, Qi = ["data-aspect"], Zi = { class: "pim-aspect-head" }, Xi = { class: "pim-fields" }, en = { class: "pim-f-label" }, tn = ["for"], rn = ["title", "aria-label"], an = {
  key: 0,
  class: "pim-f-note on"
}, on = {
  key: 1,
  class: "pim-f-note"
}, nn = {
  key: 0,
  class: "pim-extension-panel"
}, sn = { class: "pim-stack" }, ln = { class: "pim-table" }, cn = { class: "pim-group-head" }, pn = { class: "pim-card-body pad pim-stack history" }, dn = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, un = {
  key: 1,
  class: "muted small"
}, mn = {
  key: 2,
  class: "muted small",
  role: "status"
}, vn = ["title"], fn = {
  key: 0,
  class: "muted small"
}, hn = { class: "muted small pim-history-by" }, gn = ["datetime"], xn = { class: "pim-table" }, bn = { class: "pim-group-head" }, yn = { class: "pim-card-body pad pim-stack" }, kn = {
  key: 0,
  class: "muted small"
}, wn = {
  key: 1,
  class: "muted small"
}, Cn = { class: "muted small" }, _n = {
  key: 2,
  class: "small muted pim-findings"
}, Sn = /* @__PURE__ */ Ve({
  __name: "ProductEditor",
  props: {
    catalogId: {},
    productId: {}
  },
  setup(e) {
    const t = e, r = y(null), i = y(null), n = y(Nt()), d = y([]), u = y(0), m = y({}), f = y(/* @__PURE__ */ new Map()), C = y(/* @__PURE__ */ new Map()), P = y(""), _ = y(!1), I = y(!1), g = y(""), z = y(""), k = y(""), V = y(null), E = et(), Y = y(/* @__PURE__ */ new Set());
    function re(a, o) {
      o ? Y.value.delete(B(a)) : Y.value.add(B(a));
    }
    const A = j(() => i.value?.product), X = j(() => {
      const a = i.value?.values["core.name"]?.value;
      return typeof a == "string" && a.trim() ? a : A.value?.sku || "Untitled product";
    }), ie = j(() => r.value && A.value ? r.value.families[A.value.family] : void 0), ae = j(() => {
      if (!r.value || !A.value || !i.value) return [];
      const a = A.value.product_id, o = i.value.values, l = /* @__PURE__ */ new Map();
      for (const [F, ne] of Object.entries(r.value.attributes)) {
        if (o[F]?.owner !== a) continue;
        const Pe = F.split(".")[0];
        l.has(Pe) || l.set(Pe, []), l.get(Pe).push([F, ne]);
      }
      const T = /* @__PURE__ */ new Map();
      for (const F of r.value.declaration.aspects ?? []) {
        T.set(F.namespace, T.size);
        for (const ne of F.attributes ?? []) T.set(F.namespace + "." + ne.code, T.size);
      }
      const q = (F) => T.get(F) ?? Number.MAX_SAFE_INTEGER, W = (F, ne) => q(F) - q(ne) || F.localeCompare(ne);
      return [...l.entries()].sort(([F], [ne]) => W(F, ne)).map(([F, ne]) => ({ aspect: F, attributes: ne.sort(([Pe], [gt]) => W(Pe, gt)) }));
    }), Ee = j(() => r.value?.dimensions ?? []);
    function B(a) {
      return fi(a, r.value?.attributes[a]?.scope ?? [], m.value);
    }
    function xe(a) {
      const o = f.value.get(B(a));
      return o ? o.clear ? void 0 : o.value : i.value?.values[a]?.value;
    }
    function ze(a) {
      const o = i.value?.values[a];
      return !o || f.value.has(B(a)) ? "" : o.state === "inherited" ? "inherited" : o.state === "fallback" ? "falls back" : o.state === "default" ? "default" : o.state === "cleared" ? "intentionally empty" : o.source ? "from " + o.source : "";
    }
    function ue(a) {
      const o = i.value?.values[a];
      return !r.value?.access.write || !!o && o.state === "inherited";
    }
    function K(a, o) {
      C.value.delete(B(a)), f.value.size || (V.value = A.value?.version ?? null), o === void 0 || o === "" ? f.value.set(B(a), { clear: !0 }) : f.value.set(B(a), { value: o }), f.value = new Map(f.value);
    }
    function Ie(a) {
      f.value.delete(B(a)), C.value.delete(B(a)), f.value = new Map(f.value), Y.value.delete(B(a)), f.value.size || (V.value = null);
    }
    function Re() {
      f.value = /* @__PURE__ */ new Map(), C.value.clear(), Y.value.clear(), V.value = null, pe();
    }
    function be(a) {
      if (!r.value) return [];
      const o = $o(ie.value, a), l = Vo(r.value, o);
      return l.length ? l : o;
    }
    function se(a, o) {
      const l = [], T = ze(a);
      return T && l.push(T), o.cardinality !== "one" && !ue(a) && l.push(o.cardinality === "set" ? "several" : "in order"), o.scope.length && l.push("per " + o.scope.join(" and ")), l.join(" · ");
    }
    const je = ["active", "draft", "archived"].map((a) => ({ value: a, label: De(a) })), ye = {
      product_has_variants: "This product has variants. Delete them first.",
      product_referenced: "Other products refer to this one. Remove those references first."
    };
    async function me(a) {
      if (!A.value || _.value || f.value.size) return !1;
      _.value = !0, P.value = "";
      try {
        const l = (await Z.apply(t.catalogId, [{ product: { id: A.value.product_id }, expect_version: A.value.version, ...a }])).outcomes[0];
        if (l?.outcome === "updated" || l?.outcome === "unchanged") return !0;
        if (l?.outcome === "conflict")
          return await pe(), P.value = "Someone else changed this product. It is reloaded; try again.", !1;
        const T = l?.findings?.[0];
        return P.value = T?.code && ye[T.code] || T?.message || "The catalog did not accept the change.", !1;
      } catch (o) {
        return P.value = o instanceof Error ? o.message : "Could not change the product.", !1;
      } finally {
        _.value = !1;
      }
    }
    async function Ae(a) {
      a !== A.value?.status && await me({ status: a }) && await pe();
    }
    async function te() {
      if (!A.value) return;
      await It.confirm({
        header: "Delete product",
        message: `${A.value.sku} “${X.value}” goes to the trash with its values and history, and leaves every channel it is published to. An agent can restore it until the catalog empties its trash.`,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await me({ delete: !0 }) && Se({ name: "catalog", id: t.catalogId });
    }
    async function ce() {
      if (!(!A.value || !r.value || Y.value.size)) {
        _.value = !0, P.value = "", g.value = "", C.value.clear();
        try {
          const a = [], o = [];
          for (const [W, F] of f.value) {
            const [ne, Pe] = W.split("|"), gt = r.value.attributes[ne], xt = { attr: ne }, jt = JSON.parse(Pe), bt = {};
            for (const yt of gt.scope) jt[yt] && (bt[yt] = jt[yt]);
            Object.keys(bt).length && (xt.ctx = bt), F.clear ? o.push(xt) : a.push({ ...xt, value: F.value });
          }
          const l = { product: { id: A.value.product_id }, expect_version: V.value ?? A.value.version };
          a.length && (l.set = a), o.length && (l.clear = o);
          const q = (await Z.apply(t.catalogId, [l])).outcomes[0];
          if (q?.outcome === "conflict")
            throw new Error("Someone else changed this product. Your edits keep their original version; discard them to reload or reconcile them before saving.");
          if (!q || q.outcome !== "updated" && q.outcome !== "unchanged") {
            const W = (q?.findings ?? []).filter((F) => !F.attribute || !f.value.has(B(F.attribute)) ? !0 : (C.value.set(B(F.attribute), or(F)), !1));
            if (C.value.size && !W.length) return;
            throw new Error(W.map((F) => (F.attribute ? Q(F.attribute) + ": " : "") + or(F)).join("; ") || "The catalog did not accept the changes.");
          }
          f.value = /* @__PURE__ */ new Map(), V.value = null, g.value = q.outcome === "unchanged" ? "Nothing changed" : `Saved as version ${q.version}`, setTimeout(() => {
            f.value.size === 0 && (g.value = "");
          }, 4e3), await pe();
        } catch (a) {
          P.value = a instanceof Error ? a.message : "Could not save.";
        } finally {
          _.value = !1;
        }
      }
    }
    async function pe() {
      const a = E();
      I.value = !0;
      const o = { ...m.value };
      P.value = "";
      try {
        const l = await Z.schema(t.catalogId);
        if (!a()) return;
        for (const W of l.dimensions) o[W.name] || (o[W.name] = W.members[0]);
        const T = await Z.product(t.catalogId, { id: t.productId }, Object.keys(o).length ? o : void 0);
        if (!a()) return;
        m.value = o, r.value = l, i.value = T, n.value = Cr(l), Ye(), oe(), k.value || (k.value = (await Z.catalogSummary(t.catalogId)).title), !z.value && ae.value.length && (z.value = ae.value[0].aspect);
        const q = await Promise.all(go(n.value).map(async (W) => await We(W) ? W : null));
        if (!a()) return;
        d.value = q.filter((W) => W !== null);
      } catch (l) {
        if (!a()) return;
        P.value = l instanceof Error ? l.message : "Could not load the product.";
      } finally {
        a() && (I.value = !1);
      }
    }
    function Je(a) {
      const o = n.value.editors[a.type];
      return o && d.value.includes(o) ? o : void 0;
    }
    function Ue(a) {
      const o = n.value.links[ut(a)]?.picker;
      return o && d.value.includes(o) ? o : void 0;
    }
    function le(a) {
      const o = n.value.links[ut(a)]?.detail;
      return o && d.value.includes(o) ? o : void 0;
    }
    function ke(a, o) {
      m.value = { ...m.value, [a]: o }, pe();
    }
    const ve = y(null);
    function Ke(a) {
      z.value = a, ve.value?.querySelector(`[data-aspect="${a}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const de = j(() => Object.entries(i.value?.readiness ?? {})), fe = y([]), ee = y({}), h = y(""), x = y({});
    async function H() {
      const a = new Set(fe.value.flatMap((l) => l.attribute && r.value?.attributes[l.attribute]?.vocabulary || [])), o = await Promise.all([...a].map(async (l) => [l, (await Z.termsPage(t.catalogId, l)).terms]));
      x.value = Object.fromEntries(o);
    }
    const S = y("");
    async function oe() {
      h.value = "", S.value = "";
      try {
        fe.value = (await Z.history(t.catalogId, { id: t.productId, limit: 12 })).entries;
      } catch (a) {
        h.value = a instanceof Error ? a.message : "Could not load history.";
        return;
      }
      try {
        await H();
      } catch {
      }
      try {
        ee.value = await Z.principalLabels(fe.value.map((a) => a.actor));
      } catch (a) {
        S.value = a instanceof Error ? a.message : "Could not load names.";
      }
    }
    function we(a) {
      if (a.kind === "value" || a.attribute)
        return Eo(a.attribute ? Q(a.attribute) : "value", a.before, a.after, a.attribute ? r.value?.attributes[a.attribute] : void 0, x.value);
      switch (a.kind) {
        case "created":
          return "Created";
        case "released":
          return `Released v${String(a.after?.version ?? "")}`;
        case "withdrawn":
          return "Withdrawn";
        case "status":
          return `Status: ${De(String(a.before ?? ""))} → ${De(String(a.after ?? ""))}`;
        case "moved":
          return "Moved under another parent";
        default:
          return Q(a.kind);
      }
    }
    const Me = y([]);
    async function Ye() {
      const a = [];
      let o = A.value?.parent_id;
      for (; o; )
        try {
          const l = await Z.product(t.catalogId, { id: o });
          a.unshift({ product_id: l.product.product_id, sku: l.product.sku }), o = l.product.parent_id;
        } catch {
          break;
        }
      Me.value = a;
    }
    function ht(a) {
      const o = a.context ? ` for ${a.context.replace(/;/g, ", ").replace(/=/g, " ")}` : "", l = a.attribute ? Q(a.attribute) : "";
      return a.code === "missing" ? `${l} is missing${o}` : a.code === "not_authored" ? `${l} needs its own value${o}, not a fallback` : a.code === "check_unavailable" ? "A check could not run" : a.message ?? `${a.code ?? "finding"} ${l}${o}`;
    }
    const w = Xe(`component.${t.catalogId}`, () => {
      Z.invalidateTerms(t.catalogId), u.value++, f.value.size === 0 && pe();
    });
    return ft(pe), Le(() => {
      w(), E();
    }), (a, o) => (s(), p(N, null, [
      v("header", Ai, [
        b(c(D), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to " + (k.value || "catalog"),
          onClick: o[0] || (o[0] = (l) => c(Se)({ name: "catalog", id: e.catalogId }))
        }, {
          default: R(() => [
            b(c(M), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["aria-label"]),
        v("div", Pi, [
          b(c(M), {
            icon: "tabler:package",
            "aria-hidden": "true"
          })
        ]),
        v("div", Ni, [
          v("div", Li, [
            v("h1", {
              class: "kx-title pim-one-line",
              title: X.value
            }, $(X.value), 9, Ri),
            A.value ? (s(), p(N, { key: 0 }, [
              v("code", ji, $(A.value.sku), 1),
              b(c(qe), {
                class: "kx-tag-sm",
                severity: "secondary",
                value: c(Q)(A.value.family)
              }, null, 8, ["value"]),
              r.value?.access.write ? O("", !0) : (s(), L(c(qe), {
                key: 0,
                class: "kx-tag-sm",
                severity: c(Sr)(A.value.status),
                value: c(De)(A.value.status)
              }, null, 8, ["severity", "value"]))
            ], 64)) : O("", !0)
          ]),
          v("p", Ui, $([k.value || "Catalog", A.value ? "Version " + A.value.version : ""].filter(Boolean).join(" · ")), 1)
        ]),
        v("div", Mi, [
          f.value.size ? (s(), L(c(qe), {
            key: 0,
            class: "kx-tag-sm",
            severity: "warn",
            value: "Unsaved changes"
          })) : g.value ? (s(), p("span", Fi, $(g.value), 1)) : O("", !0),
          (s(!0), p(N, null, J(n.value.actions.filter((l) => l.target === "product"), (l) => (s(), p(N, {
            key: l.tag
          }, [
            A.value && d.value.includes(l.tag) ? (s(), L(ge(l.tag), {
              key: 0,
              "catalog-id": e.catalogId,
              "product-ids": JSON.stringify([A.value.product_id]),
              target: "product",
              onNavigate: c(Et)
            }, null, 40, ["catalog-id", "product-ids", "onNavigate"])) : O("", !0)
          ], 64))), 128)),
          A.value && r.value?.access.write ? (s(), p(N, { key: 2 }, [
            b(c(He), {
              class: "pim-status",
              "aria-label": "Status",
              "model-value": A.value.status,
              options: c(je),
              "option-label": "label",
              "option-value": "value",
              "append-to": "self",
              disabled: _.value || I.value || f.value.size > 0,
              title: f.value.size ? "Save or discard your changes first" : "Status",
              "onUpdate:modelValue": Ae
            }, {
              value: R(({ value: l }) => [
                v("span", Di, [
                  v("span", {
                    class: "pim-dot",
                    "data-status": l,
                    "aria-hidden": "true"
                  }, null, 8, Bi),
                  U($(c(De)(l)), 1)
                ])
              ]),
              _: 1
            }, 8, ["model-value", "options", "disabled", "title"]),
            b(c(D), {
              type: "button",
              severity: "secondary",
              text: "",
              "aria-label": "Delete product",
              title: f.value.size ? "Save or discard your changes first" : "Delete product",
              disabled: _.value || I.value || f.value.size > 0,
              onClick: te
            }, {
              default: R(() => [
                b(c(M), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["title", "disabled"])
          ], 64)) : O("", !0),
          r.value?.access.write ? (s(), L(c(D), {
            key: 3,
            type: "button",
            disabled: !f.value.size || _.value,
            class: "pim-discard",
            onClick: Re,
            severity: "secondary",
            outlined: ""
          }, {
            default: R(() => [
              b(c(M), {
                icon: "tabler:restore",
                "aria-hidden": "true"
              }),
              o[2] || (o[2] = U(" Discard", -1))
            ]),
            _: 1
          }, 8, ["disabled"])) : O("", !0),
          r.value?.access.write ? (s(), L(c(D), {
            key: 4,
            type: "button",
            disabled: !f.value.size || _.value || I.value || Y.value.size > 0,
            class: "pim-primary",
            onClick: ce
          }, {
            default: R(() => [...o[3] || (o[3] = [
              U("Save", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])) : O("", !0)
        ])
      ]),
      A.value && r.value ? (s(), p("div", qi, [
        b(c(Qr), {
          value: z.value,
          "onUpdate:value": o[1] || (o[1] = (l) => Ke(String(l)))
        }, {
          default: R(() => [
            b(c(Zr), null, {
              default: R(() => [
                (s(!0), p(N, null, J(ae.value, (l) => (s(), L(c(Xr), {
                  key: l.aspect,
                  value: l.aspect
                }, {
                  default: R(() => [
                    U($(c(Q)(l.aspect)), 1)
                  ]),
                  _: 2
                }, 1032, ["value"]))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"]),
        (s(!0), p(N, null, J(Ee.value, (l) => (s(), p("label", {
          key: l.name,
          class: "row"
        }, [
          v("span", Hi, $(c(Q)(l.name)), 1),
          b(c(ea), {
            "model-value": m.value[l.name],
            options: l.members,
            "allow-empty": !1,
            "aria-label": l.name,
            "onUpdate:modelValue": (T) => ke(l.name, T)
          }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])
        ]))), 128))
      ])) : O("", !0),
      P.value ? (s(), p("div", Wi, $(P.value), 1)) : O("", !0),
      !A.value || !r.value ? (s(), p("div", Ji, "Loading…")) : (s(), p(N, { key: 3 }, [
        Me.value.length ? (s(), p("div", Ki, [
          o[4] || (o[4] = U(" Belongs to ", -1)),
          (s(!0), p(N, null, J(Me.value, (l, T) => (s(), p(N, {
            key: l.product_id
          }, [
            b(c(D), {
              link: "",
              size: "small",
              class: "pim-sku mono",
              label: l.sku,
              onClick: (q) => c(Se)({ name: "product", id: e.catalogId, product: l.product_id })
            }, null, 8, ["label", "onClick"]),
            T < Me.value.length - 1 ? (s(), p("span", Yi, " › ")) : O("", !0)
          ], 64))), 128))
        ])) : O("", !0),
        v("div", {
          ref_key: "editorEl",
          ref: ve,
          class: "pim-editor"
        }, [
          v("section", Gi, [
            ae.value.length === 0 ? (s(), L(dt, {
              key: 0,
              icon: "tabler:forms",
              title: "No fields at this level",
              hint: "The family sets these fields on another level of the product."
            })) : O("", !0),
            (s(!0), p(N, null, J(ae.value, (l) => (s(), p("section", {
              key: l.aspect,
              class: "pim-aspect",
              "data-aspect": l.aspect
            }, [
              v("header", Zi, [
                v("h3", null, $(c(Q)(l.aspect)), 1)
              ]),
              v("div", Xi, [
                (s(!0), p(N, null, J(l.attributes, ([T, q]) => (s(), p("div", {
                  key: T,
                  class: $e(["pim-f", ["pim-w-" + q.width, { dirty: f.value.has(B(T)), locked: ue(T) }]])
                }, [
                  v("div", en, [
                    v("label", {
                      for: "f-" + q.id
                    }, [
                      U($(c(Q)(T)), 1),
                      be(T).length && r.value.access.write ? (s(), p("span", {
                        key: 0,
                        class: "pim-req",
                        title: "Required for " + be(T).join(", "),
                        "aria-label": "required for " + be(T).join(", ")
                      }, "*", 8, rn)) : O("", !0)
                    ], 8, tn),
                    f.value.has(B(T)) ? (s(), p("span", an, "edited")) : se(T, q) ? (s(), p("span", on, $(se(T, q)), 1)) : O("", !0),
                    f.value.has(B(T)) ? (s(), L(c(D), {
                      key: 2,
                      type: "button",
                      "aria-label": "Revert " + c(Q)(T),
                      title: "Revert",
                      disabled: _.value,
                      onClick: (W) => Ie(T),
                      class: "revert",
                      text: "",
                      severity: "secondary",
                      size: "small"
                    }, {
                      default: R(() => [
                        b(c(M), { icon: "tabler:arrow-back-up" })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])) : O("", !0)
                  ]),
                  b(Ii, {
                    "catalog-id": e.catalogId,
                    revision: u.value,
                    attribute: q,
                    "model-value": xe(T),
                    "editor-tag": Je(q),
                    "link-tag": Ue(q),
                    disabled: _.value || I.value,
                    readonly: ue(T),
                    context: m.value,
                    "detail-tag": le(q),
                    label: c(Q)(T),
                    problem: C.value.get(B(T)),
                    onValidity: (W) => re(T, W),
                    "onUpdate:modelValue": (W) => K(T, W)
                  }, null, 8, ["catalog-id", "revision", "attribute", "model-value", "editor-tag", "link-tag", "disabled", "readonly", "context", "detail-tag", "label", "problem", "onValidity", "onUpdate:modelValue"])
                ], 2))), 128))
              ])
            ], 8, Qi))), 128)),
            (s(!0), p(N, null, J(n.value.panels, (l) => (s(), p(N, {
              key: l.tag
            }, [
              d.value.includes(l.tag) ? (s(), p("section", nn, [
                (s(), L(ge(l.tag), {
                  "catalog-id": e.catalogId,
                  "product-id": A.value.product_id,
                  family: A.value.family,
                  readonly: !r.value.access.write || void 0,
                  onNavigate: c(Et)
                }, null, 40, ["catalog-id", "product-id", "family", "readonly", "onNavigate"]))
              ])) : O("", !0)
            ], 64))), 128))
          ]),
          v("aside", sn, [
            v("div", ln, [
              v("div", cn, [
                b(c(M), { icon: "tabler:history" }),
                o[5] || (o[5] = v("h3", null, "History", -1))
              ]),
              v("div", pn, [
                h.value ? (s(), p("div", dn, $(h.value), 1)) : fe.value.length === 0 ? (s(), p("div", un, "No changes recorded yet.")) : O("", !0),
                S.value ? (s(), p("div", mn, "Names unavailable: " + $(S.value), 1)) : O("", !0),
                (s(!0), p(N, null, J(fe.value, (l) => (s(), p("div", {
                  key: l.seq + ":" + l.n,
                  class: "pim-history-row"
                }, [
                  v("div", {
                    title: we(l) + (l.ctx ? " · " + l.ctx : "")
                  }, [
                    U($(we(l)), 1),
                    l.ctx ? (s(), p("span", fn, " · " + $(l.ctx), 1)) : O("", !0)
                  ], 8, vn),
                  v("div", hn, [
                    v("span", null, [
                      U($(ee.value[l.actor] ?? c(Lt)(l.actor, "Person")), 1),
                      l.source ? (s(), p(N, { key: 0 }, [
                        U(" via " + $(l.source), 1)
                      ], 64)) : O("", !0)
                    ]),
                    v("time", {
                      datetime: l.at
                    }, $(c(_r)(l.at)), 9, gn)
                  ])
                ]))), 128))
              ])
            ]),
            v("div", xn, [
              v("div", bn, [
                b(c(M), { icon: "tabler:circle-check" }),
                o[6] || (o[6] = v("h3", null, "Readiness", -1))
              ]),
              v("div", yn, [
                A.value.is_item ? de.value.length === 0 ? (s(), p("div", wn, "No requirement sets.")) : O("", !0) : (s(), p("div", kn, "Readiness is evaluated on items.")),
                (s(!0), p(N, null, J(de.value, ([l, T]) => (s(), p("div", {
                  key: l,
                  class: "row"
                }, [
                  v("span", {
                    class: $e(["pim-dot", T.length ? "bad" : "ok"])
                  }, null, 2),
                  v("span", null, $(c(Q)(l)), 1),
                  v("span", Cn, $(T.length ? T.length + " to fix" : "Ready"), 1)
                ]))), 128)),
                de.value.some(([, l]) => l.length) ? (s(), p("ul", _n, [
                  (s(!0), p(N, null, J(de.value, ([l, T]) => (s(), p(N, { key: l }, [
                    (s(!0), p(N, null, J(T, (q, W) => (s(), p("li", {
                      key: l + W
                    }, $(ht(q)), 1))), 128))
                  ], 64))), 128))
                ])) : O("", !0)
              ])
            ])
          ])
        ], 512)
      ], 64))
    ], 64));
  }
}), $n = { class: "pim-page" }, Vn = /* @__PURE__ */ Ve({
  __name: "PimApp",
  setup(e) {
    const t = qa(), r = Ha();
    function i(u) {
      return String(u ?? "").replace(/^\/+|\/+$/g, "");
    }
    he(() => t.value?.route, (u) => {
      const m = i(u);
      Vt.view = kr(m);
    }, { immediate: !0 });
    const n = Ya((u) => {
      r("navigate", { route: u });
    });
    Le(n);
    const d = j(() => Vt.view);
    return (u, m) => (s(), p("div", $n, [
      d.value.name === "catalogs" ? (s(), L(vo, { key: 0 })) : d.value.name === "catalog" ? (s(), L(di, {
        key: d.value.id,
        "catalog-id": d.value.id
      }, null, 8, ["catalog-id"])) : (s(), L(Sn, {
        key: d.value.id + d.value.product,
        "catalog-id": d.value.id,
        "product-id": d.value.product
      }, null, 8, ["catalog-id", "product-id"]))
    ]));
  }
}), En = `:root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset);box-shadow:none}.p-button.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color)!important;outline:none!important;box-shadow:var(--p-focus-ring-shadow)!important}.p-button.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color)!important;outline-offset:var(--p-focus-ring-offset)!important;box-shadow:none!important}.kx-head{display:flex;align-items:center;gap:12px;padding:20px 24px 14px;flex-wrap:wrap}.kx-head-icon{width:40px;height:40px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-head-icon svg{width:22px;height:22px}.kx-head-text{flex:1 1 12rem;min-width:0}.kx-title{font-size:17px;font-weight:700;color:var(--p-text-color);margin:0}.kx-head-sub{font-size:13px;color:var(--p-text-muted-color);margin:2px 0 0}.kx-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}@media(max-width:767px){.kx-head{padding:12px 16px;gap:8px}.kx-head-icon,.kx-head-text{display:none}.kx-head-actions{flex:1 1 100%;margin-left:0}.kx-head-actions .kx-search{flex:1 1 140px;min-width:0;width:auto;max-width:none}.kx-head-actions .kx-count-muted{display:none}}.kx-shell{flex:1;min-height:0;display:grid;grid-template-columns:var(--kx-rail-width) minmax(0,1fr);background:var(--p-content-background)}.kx-rail{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--p-content-border-color);background:color-mix(in srgb,var(--p-text-color) 2.5%,var(--p-content-background))}.kx-rail-body{flex:1;min-height:0;overflow-y:auto;padding:4px 8px 12px}.kx-main{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}.kx-main-scroll{flex:1;min-height:0;overflow-y:auto;padding:18px 28px 80px 24px;display:flex;flex-direction:column;gap:16px}@media(max-width:760px){.kx-shell{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto minmax(0,1fr)}.kx-rail{max-height:40vh;border-right:none;border-bottom:1px solid var(--p-content-border-color)}.kx-main-scroll{padding:20px 22px 64px}}.kx-railhead{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 12px 10px;border-bottom:1px solid var(--p-content-border-color)}.kx-railhead-title{font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railhead-title b{color:var(--p-text-muted-color);margin-left:4px;font-variant-numeric:tabular-nums}.kx-railhead-acts{display:flex;align-items:center;gap:2px}.kx-railsec+.kx-railsec{border-top:1px solid var(--p-content-border-color)}.kx-railsec-h{display:flex;align-items:center;gap:6px;width:100%;padding:9px 12px 7px;background:none;border:none;cursor:pointer;font:inherit;font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railsec-h:hover{color:var(--p-text-muted-color)}.kx-railsec-chev{width:13px;height:13px;flex:none;transition:transform .15s ease}.kx-railsec:not(.closed) .kx-railsec-chev{transform:rotate(90deg)}.kx-railsec-ic{width:14px;height:14px;flex:none}.kx-railsec-t{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-railsec-h .count{margin-left:auto;color:var(--p-text-muted-color);font-variant-numeric:tabular-nums}.kx-railsec-b{padding:2px 0 8px}.kx-system-tabs.p-tabs{margin-bottom:0;flex:none;min-width:0;border-bottom:1px solid var(--p-content-border-color)}.kx-system-tabs .p-tablist-tab-list{padding-inline:var(--kickside-system-surface-gutter, 24px)}.kx-system-tab-count{padding-inline:6px;border-radius:999px;font-size:inherit;line-height:inherit;color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 8%,transparent);font-variant-numeric:tabular-nums}.kx-system-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;min-height:58px;padding:12px var(--kickside-system-surface-gutter, 24px);color:var(--p-text-muted-color);font-size:12.5px}.kx-system-pane{flex:1;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);overflow:auto}.kx-system-tools{grid-row:1;min-width:0}.kx-system-body{grid-row:2;min-width:0;min-height:0;overflow:auto}.kx-system-pane:has(>.kx-system-body>.kx-empty){grid-template-rows:minmax(120px,auto) minmax(0,1fr)}.kx-rail-nav{display:grid;grid-template-columns:minmax(0,1fr);gap:2px}.kx-rail-item{display:flex;align-items:center;gap:9px;width:100%;min-width:0;height:36px;padding:0 10px;border:1px solid transparent;border-radius:var(--kx-radius-8);cursor:pointer;color:var(--p-text-muted-color);background:transparent;font:inherit;font-size:13px;font-weight:550;text-align:left}.kx-rail-item svg{flex:none;width:17px;height:17px}.kx-rail-item>span{flex:1}.kx-rail-item:hover{color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 5%,transparent)}.kx-rail-item:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-rail-item.on{color:var(--p-text-color);border-color:var(--p-content-border-color);background:var(--p-content-background);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 8%,transparent);font-weight:650}.kx-rail-item.on svg{color:var(--p-primary-color)}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 18%,transparent)}.kx-btn-danger{background:var(--p-danger-600);color:var(--p-danger-contrast-color);border-color:var(--p-danger-600)}.kx-btn-danger:hover:not(:disabled){background:var(--p-danger-700);border-color:var(--p-danger-700)}.p-button:not(.p-button-icon-only):not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height)}.p-button.p-button-icon-only:not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height);width:var(--kx-control-height);padding:0}.p-button.p-button-sm:not(.p-button-icon-only){height:var(--kx-control-height-sm)}.p-button.p-button-icon-only.p-button-sm{height:var(--kx-control-height-sm);width:var(--kx-control-height-sm);padding:0}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input::-webkit-search-cancel-button{display:none}.kx-search-bar{width:220px;max-width:40vw}@media(max-width:640px){.kx-search-bar{flex:1 1 156px;width:auto;min-width:min(156px,100%);max-width:none}}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:color-mix(in srgb,var(--p-primary-color) 75%,var(--p-text-color))}.kx-btn-quiet{background:transparent;color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color));border-color:transparent}.kx-btn-quiet:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);border-color:color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-tabs{display:flex;align-items:stretch;gap:2px;flex-wrap:wrap;width:100%;border-bottom:1px solid var(--p-content-border-color)}.kx-tab{position:relative;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 13px;margin-bottom:-1px;border:none;border-bottom:2px solid transparent;cursor:pointer;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:13px;font-weight:600;transition:color .14s,border-color .14s}.kx-tab:hover{color:var(--p-text-color)}.kx-tab.on{color:var(--p-primary-color);border-bottom-color:var(--p-primary-color)}.kx-tab:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow);border-radius:var(--kx-radius-8)}.kx-tab svg{width:15px;height:15px}.kx-formfield{min-width:0;display:flex;flex-direction:column;gap:5px}.kx-formfield-label{color:var(--p-text-muted-color);font-size:11.5px;font-weight:680}.kx-formfield-help{color:var(--p-text-muted-color);font-size:11.5px;line-height:1.35}.kx-textinput{width:100%;min-width:0;height:var(--kx-control-height);padding:0 10px;border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background);color:var(--p-text-color);font:inherit;font-size:13px}.kx-textinput:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-textinput:read-only{color:var(--p-text-muted-color);background:var(--kx-overlay-subtle)}.kx-textinput:disabled{opacity:.6}.kx-textinput.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}textarea.kx-textinput{height:auto;min-height:120px;padding:9px 10px;line-height:1.45;resize:vertical}.kx-ctx-overlay{position:fixed;inset:0;z-index:1200}.kx-ctx{position:absolute;min-width:168px;padding:4px;display:flex;flex-direction:column;background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-10);box-shadow:0 10px 30px color-mix(in srgb,var(--p-text-color) 20%,transparent)}.kx-ctx-item{height:var(--kx-control-height-sm);padding:0 10px;border:0;border-radius:var(--kx-radius-6);text-align:start;background:transparent;color:var(--p-text-color);font:inherit;font-size:13px;cursor:pointer}.kx-ctx-item:hover:not(:disabled),.kx-ctx-item:focus-visible{background:var(--kx-surface-2);outline:none}.kx-ctx-item:disabled{color:var(--p-text-muted-color);cursor:default}.kx-ctx-item.danger{color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color))}.kx-seg{display:inline-flex;padding:2px;gap:2px;border-radius:var(--kx-radius-8);background:var(--kx-surface-2);border:1px solid var(--p-content-border-color)}.kx-seg-opt{display:inline-flex;align-items:center;gap:6px;height:calc(var(--kx-control-height) - 8px);padding:0 12px;border:0;border-radius:var(--kx-radius-6);background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;cursor:pointer}.kx-seg-opt:hover{color:var(--p-text-color)}.kx-seg-opt.on{background:var(--p-content-background);color:var(--p-text-color);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 14%,transparent)}.kx-seg-opt:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-seg-opt svg{width:15px;height:15px}.kx-seg-count{min-width:17px;height:17px;padding:0 4px;border-radius:var(--kx-radius-6);display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700;color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 16%,transparent)}.kx-nativeselect{appearance:none;height:var(--kx-control-height);padding:0 30px 0 10px;font:inherit;font-size:13px;color:var(--p-text-color);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background) url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%239aa0a6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6 -6'/></svg>") no-repeat right 8px center / 16px}.kx-nativeselect:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-nativeselect:disabled{opacity:.6}.kx-switch{display:inline-flex;align-items:center;gap:9px;cursor:pointer;user-select:none}.kx-switch.disabled{opacity:.5;cursor:default}.kx-switch-track{position:relative;width:34px;height:20px;padding:0;border:0;border-radius:999px;cursor:inherit;background:color-mix(in srgb,var(--p-text-color) 22%,transparent);transition:background .14s}.kx-switch-track[aria-checked=true]{background:var(--p-primary-color)}.kx-switch-track:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-switch-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--p-content-background);transition:transform .14s}.kx-switch-track[aria-checked=true] .kx-switch-thumb{transform:translate(14px)}.kx-switch-label{font-size:13px;color:var(--p-text-color)}.kx-card{position:relative;display:flex;flex-direction:column;gap:9px;padding:13px;cursor:pointer;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background);transition:border-color .15s,box-shadow .15s,transform .15s}.kx-card:hover{border-color:color-mix(in srgb,var(--p-primary-color) 40%,var(--p-content-border-color));box-shadow:0 6px 20px color-mix(in srgb,var(--p-text-color) 8%,transparent);transform:translateY(-1px)}.kx-card-head{display:flex;align-items:center;gap:10px;min-width:0}.kx-card-id{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}.kx-card-name{font-size:14px;font-weight:700;letter-spacing:-.01em;color:var(--p-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-card-meta{display:flex;gap:6px}.kx-card-desc{font-size:12px;color:var(--p-text-muted-color);line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:17px}.kx-card-actions{position:absolute;top:9px;right:9px;display:flex;gap:3px;opacity:0;transition:opacity .12s;background:var(--p-content-background);border-radius:8px}.kx-card:hover .kx-card-actions,.kx-card:focus-within .kx-card-actions{opacity:1}.kx-card .p-button:not(:disabled):hover{transform:none}.kx-card:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-panel{display:flex;flex-direction:column;min-width:0;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background)}.kx-panel-head{display:flex;align-items:center;gap:14px;min-height:54px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.kx-panel-id{min-width:0;flex:1}.kx-panel-title{margin:0;color:var(--p-text-color);font-size:13.5px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-hint{margin:2px 0 0;color:var(--p-text-muted-color);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-acts{display:flex;align-items:center;gap:6px;flex:none}.kx-panel-body{padding:12px 16px 14px;min-width:0}.kx-modal-head-icon{width:38px;height:38px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-modal-head-icon svg{width:20px;height:20px}.kx-modal-head-text{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.kx-modal-head-title{font-size:15.5px;font-weight:700;color:var(--p-text-color);line-height:1.2}.kx-modal-head-sub{font-size:12.5px;font-weight:400;color:var(--p-text-muted-color);line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-notice{display:flex;align-items:flex-start;gap:9px;padding:11px 14px;border-radius:var(--kx-radius-14);font-size:13px;line-height:1.5;background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-notice svg{width:16px;height:16px;flex:none;margin-top:1px}.kx-notice.info svg{color:var(--p-primary-color)}.kx-notice.warn{background:color-mix(in srgb,var(--p-warn-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-warn-500) 30%,transparent)}.kx-notice.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-notice.help{background:color-mix(in srgb,var(--p-help-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-help-500) 30%,transparent)}.kx-notice.success{background:color-mix(in srgb,var(--p-success-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-success-500) 30%,transparent)}.kx-notice.success svg{color:var(--p-success-500)}.kx-notice-text{flex:1;min-width:0}.kx-notice.warn svg{color:var(--p-warn-500)}.kx-notice.error svg{color:var(--p-danger-500)}.kx-notice.help svg{color:var(--p-help-500)}.kx-notice-action{margin-left:8px;padding:2px 10px;border-radius:var(--kx-radius-8);font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:inherit;border:1px solid currentColor}.kx-notice-action:hover:not(:disabled){background:color-mix(in srgb,currentColor 10%,transparent)}.kx-notice-action:disabled{opacity:.6;cursor:default}.kx-drawer-mask{position:fixed;inset:0;z-index:1000;display:flex;justify-content:flex-end;overflow:clip;background:color-mix(in srgb,var(--p-text-color) 32%,transparent);backdrop-filter:blur(2px)}.kx-drawer{width:min(560px,100%);min-width:0;box-sizing:border-box;height:100%;display:flex;flex-direction:column;background:var(--p-content-background);border-left:1px solid var(--p-content-border-color);box-shadow:-16px 0 50px -12px color-mix(in srgb,var(--p-text-color) 40%,transparent)}.kx-drawer-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid var(--p-content-border-color);flex:none}.kx-drawer-title{display:inline-flex;align-items:center;gap:9px;font-size:15px;font-weight:700;color:var(--p-text-color)}.kx-drawer-title svg{width:18px;height:18px;color:var(--p-primary-color)}.kx-drawer-b{flex:1;min-height:0;overflow-y:auto;padding:20px 20px 36px}.kx-drawer-enter-active,.kx-drawer-leave-active{transition:opacity .22s ease}.kx-drawer-enter-active .kx-drawer,.kx-drawer-leave-active .kx-drawer{transition:transform .26s cubic-bezier(.4,0,.2,1)}.kx-drawer-enter-from,.kx-drawer-leave-to{opacity:0}.kx-drawer-enter-from .kx-drawer,.kx-drawer-leave-to .kx-drawer{transform:translate(100%)}.kx-modal-mask{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;padding:20px;background:color-mix(in srgb,var(--p-text-color) 45%,transparent)}.kx-modal{width:min(460px,100%);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-14);overflow:hidden;box-shadow:0 20px 60px color-mix(in srgb,var(--p-text-color) 28%,transparent)}.kx-modal-h{display:flex;align-items:center;gap:11px;padding:14px 16px 4px}.kx-modal-h-ico{width:34px;height:34px;flex:none;display:grid;place-items:center;border-radius:var(--kx-radius-14);background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-modal.danger .kx-modal-h-ico{background:color-mix(in srgb,var(--p-danger-500) 14%,transparent);color:var(--p-danger-500)}.kx-modal-h-ico svg{width:17px;height:17px}.kx-modal-h-text{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}.kx-modal-h-title{font-size:14px;font-weight:700;color:var(--p-text-color)}.kx-modal-h-sub{font-size:12px;color:var(--p-text-muted-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-modal-body{padding:8px 16px 14px;font-size:13px;line-height:1.55;color:var(--p-text-muted-color)}.kx-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-modal-enter-active,.kx-modal-leave-active{transition:opacity .18s ease}.kx-modal-enter-from,.kx-modal-leave-to{opacity:0}.kx-drawer.wide{width:min(720px,100%)}.kx-drawer-f{flex:none;display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-empty{text-align:center;padding:44px 24px;display:flex;flex-direction:column;align-items:center;gap:8px}.kx-empty-ico{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);color:var(--p-primary-color);margin-bottom:4px}.kx-empty-ico svg{width:28px;height:28px}.kx-empty-title{font-size:15px;font-weight:700;color:var(--p-text-color);margin:0}.kx-empty-sub{font-size:13px;color:var(--p-text-muted-color);max-width:380px;margin:0}.kx-empty>.p-button{margin-top:6px}.kx-empty-actions{display:flex;gap:8px;margin-top:6px}.kx-loading{display:flex;align-items:center;gap:8px;color:var(--p-text-muted-color);font-size:13px;padding:24px}.kx-err{margin:0 20px 8px;padding:9px 12px;border-radius:10px;font-size:13px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color)}.kx-err.inline{margin:12px 0 0}.kx-empty.kx-empty-spacious{padding:60px 24px;gap:9px}.kx-empty-spacious .kx-empty-ico{width:58px;height:58px;margin-bottom:5px}.kx-empty-spacious .kx-empty-ico svg{width:27px;height:27px}.kx-empty-spacious .kx-empty-title{font-size:14.5px}.kx-empty-spacious .kx-empty-sub{font-size:12.5px;max-width:360px;line-height:1.55}.kx-empty-ico.primary{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);border:1px solid color-mix(in srgb,var(--p-primary-color) 28%,transparent)}.kx-empty-ico.muted{background:var(--kx-surface-2);color:color-mix(in srgb,var(--p-text-color) 45%,transparent);border:1px solid var(--p-content-border-color)}.kx-empty>.kx-empty-cta{margin-top:8px;padding-inline:16px}.kx-loading.kx-loading-centered{flex:1;display:grid;place-items:center;padding:64px 20px}.kx-loading-inner{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:13px}.kx-loading-inner svg{width:24px;height:24px}.kx-empty-ico.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-note{padding:10px 12px;color:var(--p-text-muted-color);font-size:12.5px;line-height:1.4}.kx-note.error{color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color))}.kx-count-muted{font-size:12.5px;color:var(--p-text-muted-color);display:inline-flex;align-items:center;gap:5px;white-space:nowrap}.kx-tag-sm,.kx-tag-sm.kx-tag-sm{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:var(--kx-radius-tag, 6px);font-size:10.5px;font-weight:600;line-height:1.5;white-space:nowrap}.kx-tag-sm svg,.kx-tag-sm.kx-tag-sm svg{width:12px;height:12px}.kx-tag-caps,.kx-tag-caps.kx-tag-caps{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:var(--kx-radius-tag, 6px);font-size:9px;font-weight:700;line-height:1.5;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.kx-tag-caps svg,.kx-tag-caps.kx-tag-caps svg{width:11px;height:11px}.kx-pill{max-width:190px}.kx-pill-dot{width:6px;height:6px;border-radius:50%;background:currentColor}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;height:100%;min-height:0;container:pim-host / inline-size;color:var(--p-text-color);font-family:var(--kx-font-body);font-size:13px;line-height:1.45;--pim-gutter: var(--kickside-system-surface-gutter, 24px)}*,*:before,*:after{box-sizing:border-box}:host>div{height:100%;min-height:0}.muted{color:var(--p-text-muted-color)}.small{font-size:12px}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px}code.mono{padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--p-text-color) 7%,transparent)}.pim-one-line{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.row{display:flex;align-items:center;gap:10px;min-width:0}.pim-stack{display:grid;gap:14px;min-width:0}.pim-stack.tight{gap:6px}.pim-interactive{appearance:none;border:0;border-radius:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer;padding:0}.pim-sku.p-button{max-width:100%;padding:0;--p-button-sm-padding-x: 0;--p-button-sm-padding-y: 0}.pim-sku .p-button-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-page{height:100%;overflow-y:auto;padding-bottom:32px}.kx-head-text{flex:1;min-width:0}.kx-head-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-head-actions .search{width:200px}.pim-title-line{display:flex;align-items:center;gap:8px;min-width:0}.pim-title-line>.kx-title{flex:0 1 auto}.pim-title-line>code,.pim-title-line>.p-tag{flex:none}.pim-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-toolbar .p-select{min-width:150px}.pim-toolbar-end{display:flex;gap:4px;margin-left:auto}.pim-page>.pim-table,.pim-page>.pim-editor,.pim-page>.kx-err,.pim-page>.kx-loading{margin:0 var(--pim-gutter) 20px}.pim-more{display:flex;justify-content:center;padding:0 var(--pim-gutter) 20px}.pim-entity-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;padding:4px var(--pim-gutter) 24px}.pim-entity-card{position:relative;padding:0;min-width:0}.pim-card-open{display:grid;gap:8px;width:100%;min-width:0;padding:16px}.pim-entity-card>.pim-card-settings{position:absolute;right:10px;top:12px}.pim-card-heading{display:flex;align-items:center;gap:12px;padding-right:32px;min-width:0}.pim-card-icon{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:10px;color:var(--p-primary-color);background:var(--kx-wash-primary)}.pim-card-desc,.pim-card-meta{font-size:12px;color:var(--p-text-muted-color)}.pim-grid-empty{grid-column:1 / -1}.pim-table{border:1px solid var(--p-content-border-color);border-radius:14px;overflow:auto;min-width:0}.pim-grid{width:100%;border-collapse:collapse}.pim-grid th{text-align:left;font-size:12px;font-weight:600;color:var(--p-text-muted-color);white-space:nowrap}.pim-grid th,.pim-grid td{height:44px;max-width:280px;padding:0 12px;border-bottom:1px solid var(--p-content-border-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}.pim-grid td{line-height:20px}.pim-grid td>*{vertical-align:middle}.pim-grid td>.p-tag{box-sizing:border-box;height:20px;vertical-align:top}.pim-grid tbody tr:hover{background:var(--kx-overlay-hover)}.pim-grid tr:last-child td{border-bottom:0}.pim-grid .num{text-align:right;font-variant-numeric:tabular-nums}.pim-grid .pim-select-col{width:44px}.pim-table-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 12px 6px 16px;border-top:1px solid var(--p-content-border-color);color:var(--p-text-muted-color);font-size:12px}.pim-foot-count{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-foot-pages{flex:none}.pim-foot-pages .p-button{gap:4px;white-space:nowrap}.pim-selection{display:flex;align-items:center;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-column-group h3{margin:12px 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-column-option{display:flex;align-items:center;gap:8px;padding:6px 0}.pim-scope-filters-row{padding:0 var(--pim-gutter) 12px}.pim-scope-filters{padding:16px;margin-bottom:12px}.pim-scope-filters h2{margin:0 0 12px}.pim-filter-clear{justify-self:start}.pim-dialog{width:min(480px,calc(100vw - 32px))}.pim-dialog-actions{display:flex;justify-content:flex-end;gap:8px}.kx-err.inline{margin:0}.pim-editor{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}.pim-product-form{border:1px solid var(--p-content-border-color);border-radius:14px;min-width:0}.pim-aspect{padding:14px 20px 18px;border-top:1px solid var(--p-content-border-color)}.pim-aspect:first-child{border-top:0}.pim-aspect-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}.pim-aspect-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-fields{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px 16px}.pim-f{grid-column:span 6;display:grid;gap:4px;align-content:start;min-width:0;position:relative}.pim-f.pim-w-full{grid-column:1 / -1}.pim-f.pim-w-half{grid-column:span 6}.pim-f.pim-w-third{grid-column:span 4}.pim-f.pim-w-quarter{grid-column:span 3}.pim-f-label{display:flex;align-items:center;gap:8px;min-width:0;min-height:22px;font-size:11.5px;line-height:17px}.pim-f-label label{font-weight:680;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pim-f-label .pim-req{margin-left:2px;color:var(--p-warn-700);font-weight:600;cursor:help}.pim-f-note{margin-left:auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:color-mix(in srgb,var(--p-text-muted-color) 80%,transparent)}.pim-f-note.on{color:var(--p-primary-color)}.pim-f.dirty:before{content:"";position:absolute;left:-10px;top:22px;bottom:0;width:2px;border-radius:2px;background:var(--p-primary-color)}.pim-f .p-inputtext,.pim-f .p-textarea,.pim-f .p-select,.pim-f .p-inputnumber,.pim-f .p-autocomplete{width:100%;min-width:0}.pim-quantity{display:grid;grid-template-columns:minmax(0,1fr) 96px;gap:8px}.pim-money{position:relative}.pim-money .p-inputtext{padding-inline-end:52px}.pim-currency{position:absolute;inset-block:0;inset-inline-end:12px;display:grid;place-items:center;font-size:12px;color:var(--p-text-muted-color);pointer-events:none}.pim-read{display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px;min-height:34px;margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.pim-media{display:flex;align-items:center;gap:8px;min-height:34px;margin:0}.pim-media svg{flex:none;width:16px;height:16px}.pim-picker{display:grid;gap:8px}.pim-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.pim-extension-panel{border-top:1px solid var(--p-content-border-color)}.pim-lineage{display:flex;align-items:center;gap:6px;padding:0 var(--pim-gutter) 12px}.pim-card-body{padding:10px 16px}.pim-card-body.pad{padding:14px 16px}.pim-group-head{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.pim-group-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-group-head svg{width:16px;height:16px;color:var(--p-text-muted-color)}.pim-findings{margin:0;padding-left:16px}.pim-history-row{display:grid;gap:2px;padding:6px 0;border-bottom:1px solid var(--p-content-border-color);min-width:0}.pim-history-row>div{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-history-row>.pim-history-by{display:flex;gap:6px}.pim-history-by>span{min-width:0;overflow:hidden;text-overflow:ellipsis}.pim-history-by>time{flex:none}.pim-history-by>time:before{content:"· "}.pim-history-row:last-child{border-bottom:0}.pim-dot{flex:none;width:10px;height:10px;border-radius:999px;background:color-mix(in srgb,var(--p-text-color) 16%,transparent)}.pim-dot[data-status=active]{background:var(--p-success-500)}.pim-dot[data-status=draft]{background:var(--p-warn-500)}.pim-status{min-width:128px}.pim-status-value{display:inline-flex;align-items:center;gap:8px}.pim-sort{display:inline-flex;align-items:center;gap:4px;padding:0;border:0;border-radius:4px;background:transparent;color:inherit;font:inherit;cursor:pointer}.pim-sort svg{width:14px;height:14px;opacity:.55}.pim-sort:hover,[aria-sort]>.pim-sort{color:var(--p-text-color)}[aria-sort]>.pim-sort svg{opacity:1}.pim-grid .num>.pim-sort{flex-direction:row-reverse}.pim-dot.ok{background:var(--p-success-500)}.pim-dot.bad{background:var(--p-danger-500)}@media(max-width:767px){.pim-head .kx-head-icon{display:none}.pim-head .kx-head-text{display:block;flex:1 1 0}.pim-head .kx-head-actions{display:contents}.pim-head:after{content:"";flex-basis:100%}.pim-head:after,.pim-head .pim-primary{order:1}.pim-head .kx-head-actions>:not(.pim-primary){order:2}.pim-head .pim-discard:disabled{display:none}.pim-head .kx-head-actions>.search{flex:1 1 0}.pim-toolbar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-inline:0}.pim-toolbar>*{flex:none}.pim-toolbar .p-select{min-width:124px}}@container pim-host (max-width: 1100px){.pim-editor{grid-template-columns:minmax(0,1fr)}.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:span 6}}@container pim-host (max-width: 720px){.pim-f,.pim-f.pim-w-half,.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:1 / -1}.kx-head-actions .search{flex:1 1 140px;width:auto;min-width:0}.pim-toolbar-end{margin-left:0}.pim-entity-grid{grid-template-columns:minmax(0,1fr)}.pim-foot-label{display:none}.pim-title-line{flex-wrap:wrap;row-gap:4px}.pim-title-line>.kx-title{flex:1 0 100%}.pim-aspect{padding-inline:14px}}`, zn = { props: { type: "object", properties: { route: { type: "string", default: "", description: "Address inside the pages: empty for the catalogs, a catalog id, or <catalog>/p/<product> for a product." } } } }, Tn = {
  wippy: zn
};
class Vr extends Ja {
  static get wippyConfig() {
    return {
      propsSchema: Tn.wippy.props,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: En
    };
  }
  static get vueConfig() {
    return { rootComponent: Vn, plugins: [ga] };
  }
}
async function ts() {
  return Vr;
}
qr(import.meta.url, Vr);
export {
  ts as webComponent
};
