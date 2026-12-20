import cr from "primevue/config";
import pr from "primevue/contextmenu";
import dr from "primevue/menu";
import ur from "primevue/portal";
import { renderSlot as Ze, createCommentVNode as I, h as mr, Teleport as vr, ref as y, inject as kt, onMounted as Me, onUnmounted as Ee, watch as de, createApp as fr, reactive as hr, defineComponent as he, openBlock as n, createElementBlock as p, createElementVNode as f, createVNode as g, unref as c, toDisplayString as O, createTextVNode as U, createBlock as j, createSlots as gr, withCtx as N, normalizeClass as Le, computed as F, Fragment as R, renderList as J, withDirectives as br, vShow as xr, resolveDynamicComponent as Se, withModifiers as yr, resolveComponent as kr } from "vue";
import { addCollection as wr, Icon as q } from "@iconify/vue";
import { config as zt, addIcons as _r, on as qe, applyThemeMode as He, host as Dt, hostCss as Cr, loadCss as Sr, api as wt, loadByTagName as $r, define as Vr } from "@wippy-fe/proxy";
import { getActivePinia as Er, createPinia as zr, setActivePinia as Or } from "pinia";
import fe from "primevue/inputtext";
import B from "primevue/button";
import Tr from "primevue/drawer";
import Ar from "primevue/dialog";
import Ce from "primevue/tag";
import ut from "primevue/checkbox";
import We from "primevue/select";
import Ir from "primevue/message";
import Pr from "primevue/tabs";
import Lr from "primevue/tablist";
import Rr from "primevue/tab";
import Nr from "primevue/selectbutton";
import jr from "primevue/autocomplete";
import Ot from "primevue/textarea";
import Ur from "primevue/toggleswitch";
const Mr = "data-wippy-overlay-layer";
function Jt() {
  return typeof window < "u" && typeof window.document < "u";
}
function Wt() {
  return Jt() && typeof HTMLElement < "u" && "popover" in HTMLElement.prototype;
}
function Fr() {
  return Wt() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("anchor-name: --a") && CSS.supports("position-area", "bottom span-right") && CSS.supports("position-try-fallbacks", "flip-block") && CSS.supports("min-width", "min(anchor-size(width), 100vw)") && CSS.supports("max-width", "stretch");
}
const qr = /\bp-(?:select|multiselect|treeselect|cascadeselect)-overlay\b/;
let Br = 0;
const et = /* @__PURE__ */ new WeakMap();
function Tt(e, t) {
  const r = e.style;
  r.setProperty("position", "fixed", "important"), r.setProperty("inset", "auto", "important"), r.setProperty("margin", "0", "important"), r.setProperty("position-anchor", t), r.setProperty("position-area", "bottom span-right"), r.setProperty("position-try-fallbacks", "flip-block, flip-inline, flip-block flip-inline"), r.setProperty("min-width", "min(anchor-size(width), 100vw)", "important"), r.setProperty("max-width", "stretch", "important");
}
function Hr(e, t) {
  if (!qr.test(e.className))
    return;
  const r = e.style.cssText;
  Tt(e, t), e.getAttribute("popover") !== "manual" && e.setAttribute("popover", "manual");
  try {
    e.matches(":popover-open") || e.showPopover();
  } catch {
  }
  if (!e.matches(":popover-open")) {
    e.removeAttribute("popover"), e.style.cssText = r;
    return;
  }
  if (!et.has(e)) {
    const o = new MutationObserver(() => {
      const i = e.style;
      (i.top !== "auto" || i.left !== "auto" || i.margin !== "0px" || i.getPropertyPriority("top") !== "important" || i.getPropertyPriority("left") !== "important" || i.getPropertyPriority("margin") !== "important" || i.getPropertyPriority("min-width") !== "important" || i.maxWidth !== "stretch" || i.getPropertyPriority("max-width") !== "important") && Tt(e, t);
    });
    o.observe(e, { attributes: !0, attributeFilter: ["style"] }), et.set(e, o);
  }
}
function _t(e) {
  const t = et.get(e);
  t && (t.disconnect(), et.delete(e));
}
function Dr(e) {
  const t = e && typeof e.getRootNode == "function" ? e.getRootNode() : null;
  return t instanceof ShadowRoot ? t : null;
}
function mt(e) {
  e.style.top = "0px", e.style.left = "0px";
  const t = e.getBoundingClientRect();
  e.style.top = `${-window.scrollY - t.top}px`, e.style.left = `${-window.scrollX - t.left}px`;
}
const tt = /* @__PURE__ */ new Set(), Ct = /* @__PURE__ */ new WeakMap();
let At = !1, vt = !1;
const It = ["w-theme-dark", "w-theme-light"], De = "data-wippy-theme-root", ft = /* @__PURE__ */ new WeakMap();
function Jr(e) {
  const t = [];
  let r = e ? e.parentNode : null;
  for (; r && r.nodeType === 1; )
    t.push(r), r = r.parentNode;
  return t;
}
function Wr(e, t, r) {
  const o = [...Jr(t), r.host], i = () => {
    let h;
    for (const d of o) {
      if (It.some((v) => d.classList.contains(v))) {
        h = d;
        break;
      }
      if (d.hasAttribute(De))
        break;
    }
    for (const d of It)
      e.classList.toggle(d, !!(h && h.classList.contains(d)));
    h ? e.setAttribute(De, "") : e.removeAttribute(De);
  };
  i();
  const m = new MutationObserver(i);
  for (const h of o)
    m.observe(h, { attributes: !0, attributeFilter: ["class", De] });
  ft.set(e, m);
}
function Kt(e) {
  ft.get(e)?.disconnect(), ft.delete(e);
}
function Kr() {
  vt = !1;
  for (const e of tt) {
    if (!e.isConnected) {
      for (const t of Array.from(e.children))
        t instanceof HTMLElement && _t(t);
      tt.delete(e), Ct.get(e)?.disconnect(), Kt(e);
      continue;
    }
    e.childElementCount > 0 && mt(e);
  }
}
function Pt() {
  vt || (vt = !0, requestAnimationFrame(Kr));
}
function Yr(e) {
  const t = document.createElement("div");
  t.setAttribute(Mr, "");
  const r = Wt();
  if (t.style.cssText = r ? "position:fixed;width:0 !important;height:0 !important;margin:0 !important;border:0 !important;padding:0 !important;background:transparent !important;color:inherit !important;overflow:visible !important;" : "position:fixed;top:0;left:0;width:0;height:0;", r && t.setAttribute("popover", "manual"), e.appendChild(t), r) {
    try {
      t.showPopover();
    } catch {
    }
    t.matches(":popover-open") || (t.removeAttribute("popover"), t.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;");
  }
  mt(t);
  const o = new MutationObserver((i) => {
    const m = t.__wippyAnchorName;
    for (const h of i) {
      if (m)
        for (const d of Array.from(h.addedNodes))
          d instanceof HTMLElement && Hr(d, m);
      for (const d of Array.from(h.removedNodes))
        d instanceof HTMLElement && _t(d);
    }
    t.isConnected && t.childElementCount > 0 && mt(t);
  });
  return o.observe(t, { childList: !0 }), Ct.set(t, o), tt.add(t), At || (At = !0, window.addEventListener("scroll", Pt, { capture: !0, passive: !0 }), window.addEventListener("resize", Pt, { passive: !0 })), t;
}
function Lt(e) {
  if (!(!e.hostRoot || e.layer) && (e.layer = Yr(e.hostRoot), Wr(e.layer, e.$el, e.hostRoot), Fr())) {
    const t = e.$el ? e.$el.parentElement : null;
    t && (e.anchorName = `--wippy-a-${++Br}`, e.anchorTrigger = t, t.style.setProperty("anchor-name", e.anchorName), e.layer.__wippyAnchorName = e.anchorName);
  }
}
function Rt(e) {
  if (e.anchorTrigger && (e.anchorTrigger.style.removeProperty("anchor-name"), e.anchorTrigger = null), e.anchorName = null, e.layer) {
    for (const t of Array.from(e.layer.children))
      t instanceof HTMLElement && _t(t);
    tt.delete(e.layer), Ct.get(e.layer)?.disconnect(), Kt(e.layer), e.layer.remove(), e.layer = null;
  }
}
let Nt = !1;
function Gr() {
  if (Nt)
    return;
  const e = dr;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), o = this.container && !r.includes(this.container), i = !(this.target && r.includes(this.target));
      this.overlayVisible && o && i ? this.hide() : !this.popup && o && i && (this.focusedOptionIndex = -1);
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, Nt = !0);
}
let jt = !1;
function Qr() {
  if (jt)
    return;
  const e = pr;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), o = this.container && !r.includes(this.container), i = this.visible ? !(this.target && r.includes(this.target)) : !0;
      o && i && this.hide();
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, jt = !0);
}
let Ut = !1;
function Xr() {
  if (Ut)
    return;
  Ut = !0;
  const e = ur;
  e.computed = e.computed || {}, e.computed.inline = function() {
    return !!this.disabled || this.appendTo === "self";
  }, e.computed.resolvedTarget = function() {
    return this.appendTo == null || this.appendTo === "body" ? this.hostRoot ? this.layer : document.body : this.appendTo;
  }, e.data = function() {
    return { mounted: !1, hostRoot: null, layer: null, anchorName: null, anchorTrigger: null };
  }, e.mounted = function() {
    Jt() && (this.hostRoot = Dr(this.$el), this.mounted = !0, this.hostRoot && (this.inline || Lt(this), this.$watch("inline", (t) => {
      t ? Rt(this) : Lt(this);
    })));
  }, e.render = function() {
    return this.inline ? Ze(this.$slots, "default", { key: 0 }) : this.mounted ? mr(vr, { key: 1, to: this.resolvedTarget || document.body }, [
      Ze(this.$slots, "default")
    ]) : I("", !0);
  }, e.unmounted = function() {
    Rt(this);
  };
}
const Zr = {
  install: (e) => {
    Gr(), Qr(), Xr(), e.use(cr, { theme: "none" });
  }
};
var ht = "data-wippy-visible";
function Mt(e) {
  const t = e.getAttribute(ht);
  return t === "true" ? !0 : t === "false" ? !1 : null;
}
var ea = Object.defineProperty, Yt = (e) => {
  throw TypeError(e);
}, ta = (e, t, r) => t in e ? ea(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, K = (e, t, r) => ta(e, typeof t != "symbol" ? t + "" : t, r), Gt = (e, t, r) => t.has(e) || Yt("Cannot " + r), ra = (e, t, r) => (Gt(e, t, "read from private field"), r ? r.call(e) : t.get(e)), aa = (e, t, r) => t.has(e) ? Yt("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), oa = (e, t, r, o) => (Gt(e, t, "write to private field"), t.set(e, r), r), ia = [
  "themeConfigUrl",
  "primeVueCssUrl",
  "markdownCssUrl",
  "iframeCssUrl"
], na = [
  ":where([data-wippy-theme-root]).w-theme-light",
  ":where([data-wippy-theme-root]).w-theme-dark"
].join(`,
`);
function Ft(e) {
  const t = e.startsWith("--") ? e : `--${e}`;
  return /^--[-\w\u0080-\uFFFF]+$/.test(t) ? t : null;
}
function sa(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (r)
      for (const [o, i] of Object.entries(r)) {
        if ((o === "@light" || o === "@dark") && i && typeof i == "object") {
          for (const [h, d] of Object.entries(i)) {
            const v = typeof d == "string" ? Ft(h) : null;
            v && t.add(v);
          }
          continue;
        }
        const m = typeof i == "string" ? Ft(o) : null;
        m && t.add(m);
      }
  return [...t].sort();
}
function la(e) {
  if (e.length === 0)
    return "";
  const t = e.map((r) => `  ${r}: inherit;`).join(`
`);
  return `${na} {
${t}
}`;
}
function ca(e, t) {
  const r = la(t);
  r && Qt(e, r, "@wippy-fe/css-variables-bridge");
}
function pa(e, t) {
  const o = (t ?? ia).map(async (i) => {
    const m = Cr[i];
    if (!m)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${i}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await Sr(m);
    } catch (h) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${i}" (${m}):`, h), null;
    }
  });
  return Promise.all(o).then((i) => {
    for (const m of i) {
      if (!m)
        continue;
      const h = document.createElement("style");
      h.textContent = m, h.setAttribute("role", "@wippy-fe/host-css"), e.appendChild(h);
    }
  });
}
function da(e, t) {
  const r = document.createElement("style");
  r.textContent = t, e.appendChild(r);
}
function Qt(e, t, r) {
  if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype) {
    const i = new CSSStyleSheet();
    i.replaceSync(t), e.adoptedStyleSheets = [...e.adoptedStyleSheets, i];
    return;
  }
  const o = document.createElement("style");
  o.setAttribute("role", r), o.textContent = t, e.appendChild(o);
}
function ua(e, t) {
  Qt(e, t, "@wippy-fe/custom-css");
}
function Xt(e) {
  return e.__wippyHost ?? null;
}
function ma(e) {
  return e.replace(/-([a-z])/g, (t, r) => r.toUpperCase());
}
function va(e, t, r) {
  switch (r.type) {
    case "string":
      return { value: t };
    case "number": {
      const o = Number.parseFloat(t);
      return Number.isNaN(o) ? { value: void 0, error: `Invalid ${e}: expected a number` } : { value: o };
    }
    case "integer": {
      const o = Number.parseInt(t, 10);
      return Number.isNaN(o) ? { value: void 0, error: `Invalid ${e}: expected an integer` } : { value: o };
    }
    case "boolean":
      return { value: t !== "false" };
    case "array":
    case "object":
      try {
        const o = JSON.parse(t);
        return r.type === "array" && !Array.isArray(o) ? { value: void 0, error: `Invalid ${e}: expected a JSON array` } : { value: o };
      } catch {
        return { value: void 0, error: `Invalid ${e}: must be valid JSON` };
      }
    default:
      return { value: t };
  }
}
function ct(e, t) {
  const r = {}, o = [];
  for (const [i, m] of Object.entries(t.properties)) {
    const h = e.getAttribute(i), d = ma(i);
    if (h === null) {
      m.default !== void 0 && (r[d] = m.default);
      continue;
    }
    const v = va(i, h, m);
    v.error ? o.push(v.error) : r[d] = v.value;
  }
  return { props: r, errors: o };
}
var fa = class {
  constructor(e, t) {
    K(this, "_props"), K(this, "_errors"), K(this, "_content"), K(this, "_hostVisibility"), K(this, "_propsListeners", /* @__PURE__ */ new Set()), K(this, "_contentListeners", /* @__PURE__ */ new Set()), K(this, "_hostVisibilityListeners", /* @__PURE__ */ new Set()), K(this, "_disposed", !1), K(this, "_emitToDom"), K(this, "props"), K(this, "events"), K(this, "content"), K(this, "hostVisibility"), this._props = e.props, this._errors = e.errors, this._content = e.content, this._hostVisibility = e.hostVisibility, this._emitToDom = t;
    const r = this;
    this.props = {
      get value() {
        return r._props;
      },
      get errors() {
        return r._errors;
      },
      subscribe(o, i) {
        return r._subscribeProps(o, i);
      }
    }, this.events = {
      emit(o, i) {
        r._disposed || r._emitToDom(o, i);
      }
    }, this.content = e.hasContent ? {
      get value() {
        return r._content;
      },
      subscribe(o, i) {
        return r._subscribeContent(o, i);
      }
    } : null, this.hostVisibility = {
      get value() {
        return r._hostVisibility;
      },
      subscribe(o, i) {
        return r._subscribeHostVisibility(o, i);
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
}, Ke, ha = class extends HTMLElement {
  constructor() {
    super(), K(this, "_internals"), K(this, "_contentObserver", null), K(this, "_initialized", !1), K(this, "_container", null), aa(this, Ke, null), K(this, "_attachment", 0), K(this, "_reactive", null), K(this, "_lastProps", null), K(this, "_lastErrors", []), K(this, "_lastContent", null), K(this, "_themeUnsub", null), K(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = Mt(this);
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
    return [.../* @__PURE__ */ new Set([...t, ...r, ht])];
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
    return Xt(this);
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
      let r, o;
      if (this._lastProps !== null)
        r = this._lastProps, o = this._lastErrors;
      else {
        const m = ct(this, e.propsSchema);
        e.validateProps && m.errors.push(...e.validateProps(m.props)), r = m.props, o = m.errors, this._lastProps = r, this._lastErrors = o;
      }
      const i = t ? this._lastContent ?? this._extractContent(e.contentTemplate) : null;
      t && this._lastContent === null && (this._lastContent = i), this._reactive = new fa(
        { props: r, errors: o, content: i, hasContent: t, hostVisibility: this._hostVisible },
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
      const t = this.constructor.wippyConfig, r = this._initialized, o = ra(this, Ke) ?? oa(this, Ke, this.shadowRoot ?? this.attachShadow({ mode: t.shadowMode ?? "open" }));
      let i;
      if (this._container)
        i = this._container;
      else {
        if (this.onInit(o), e !== this._attachment)
          return;
        t.inlineCss && da(o, t.inlineCss);
        try {
          const P = zt?.theming, z = sa(
            P?.global?.cssVariables,
            P?.children?.cssVariables
          );
          ca(o, z);
        } catch {
        }
        if (t.customCss !== !1)
          try {
            const P = zt?.theming, z = [P?.global?.customCSS, P?.children?.customCSS].filter(Boolean).join(`
`);
            z && ua(o, z);
          } catch {
          }
        (t.hostCssKeys === void 0 || t.hostCssKeys.length > 0) && pa(o, t.hostCssKeys), i = document.createElement("div"), i.setAttribute("data-wippy-theme-root", "");
        const C = t.containerClasses ?? [];
        C.length > 0 && i.classList.add(...C), o.appendChild(i), this._container = i, _r(wr);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = qe("@theme", (C) => this._applyTheme(C)));
      const { props: m, errors: h } = ct(this, t.propsSchema);
      t.validateProps && h.push(...t.validateProps(m));
      const d = m;
      this._lastProps = d, this._lastErrors = h;
      let v = null;
      if (t.contentTemplate && (v = this._extractContent(t.contentTemplate), this._lastContent = v, this._contentObserver = new MutationObserver(() => {
        const C = this._extractContent(t.contentTemplate);
        this._lastContent = C, this._reactive?.notifyContent(C), this.onContentChanged(C);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(o, i, d, h, v, r), e !== this._attachment)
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
  _applyTheme(e = Dt.getThemeMode?.()) {
    He(e, this), this._container && He(e, this._container);
  }
  disconnectedCallback() {
    const e = ++this._attachment;
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), He("auto", this), this._container && He("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), e === this._attachment && (this.emitEvent("unload"), e === this._attachment && (this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus));
  }
  attributeChangedCallback(e, t, r) {
    if (t === r)
      return;
    if (e === ht) {
      const d = this._hostVisible, v = Mt(this);
      if (v === d)
        return;
      this._hostVisible = v, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(v, d), this.onHostVisibilityChanged(v, d));
      return;
    }
    const o = this.constructor.wippyConfig, { props: i, errors: m } = ct(this, o.propsSchema);
    o.validateProps && m.push(...o.validateProps(i));
    const h = i;
    this._lastProps = h, this._lastErrors = m, this._reactive?.notifyProps(h, m), this.onPropsChanged(h, m);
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
Ke = /* @__PURE__ */ new WeakMap();
function ga(e) {
  return e.__wippyHostBus ?? null;
}
function ba(e) {
  return e.dataset.wippyPanelId ?? null;
}
var xa = Object.defineProperty, ya = (e, t, r) => t in e ? xa(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, ve = (e, t, r) => ya(e, typeof t != "symbol" ? t + "" : t, r);
function qt(e, t, r) {
  const o = e.createElement("div"), i = r ? t.failed : t.loading;
  o.dataset.lazyState = r ? "failed" : "loading", o.setAttribute("role", r ? "alert" : "status"), o.setAttribute("aria-label", i), o.style.cssText = "display:grid;place-items:center;text-align:center;";
  const m = t.surface === "page";
  if (o.style.cssText += m ? "block-size:100%;min-block-size:0;" : "min-block-size:2rem;font-size:.875rem;", r)
    o.style.color = "var(--p-danger-500, currentColor)", o.textContent = !m && t.iconOnly ? "⚠" : i, !m && t.iconOnly && (o.title = i);
  else {
    const h = e.createElement("style");
    h.textContent = '@media (prefers-reduced-motion: no-preference) { [data-lazy-state="loading"] > [data-wippy-spinner] { animation: wippy-lazy-spin 1s linear infinite; } } @keyframes wippy-lazy-spin { to { transform: rotate(1turn); } }';
    const d = e.createElement("span");
    d.dataset.wippySpinner = "", d.setAttribute("aria-hidden", "true"), d.style.cssText = "display:block;box-sizing:border-box;inline-size:1em;block-size:1em;border:2px solid var(--p-surface-300, currentColor);border-top-color:var(--p-primary-color, currentColor);border-radius:50%;", d.style.fontSize = m ? "2rem" : "1em", o.append(h, d);
  }
  return o;
}
var Zt = /* @__PURE__ */ Symbol("wippy:emit"), er = /* @__PURE__ */ Symbol("wippy:props"), ka = /* @__PURE__ */ Symbol("wippy:props_error"), wa = /* @__PURE__ */ Symbol("wippy:content"), _a = /* @__PURE__ */ Symbol("wippy:panel-id"), Ca = /* @__PURE__ */ Symbol("wippy:layout-bus"), Sa = /* @__PURE__ */ Symbol("wippy:host"), tr = /* @__PURE__ */ Symbol("wippy:host-visibility");
function $a() {
  const e = kt(er);
  if (!e)
    throw new Error("useProps() must be called inside a WippyVueElement");
  return e;
}
function Va() {
  const e = kt(Zt);
  if (!e)
    throw new Error("useEvents() must be called inside a WippyVueElement");
  return e;
}
function Ea() {
  const e = kt(tr);
  if (!e)
    throw new Error("useHostVisibility() must be called inside a WippyVueElement");
  return e;
}
function it(e) {
  const t = Ea();
  let r = !1, o = null, i = !1;
  function m() {
    if (o)
      return i = !0, o;
    let h;
    try {
      h = Promise.resolve(e());
    } catch (v) {
      h = Promise.reject(v);
    }
    const d = h.finally(() => {
      if (o === d && (o = null, r && i))
        return i = !1, m();
    });
    return o = d, d;
  }
  return Me(() => (r = !0, m())), Ee(() => {
    r = !1, i = !1;
  }), de(t, (h, d) => {
    if (r && d === !1 && h === !0)
      return m();
  }), t;
}
var Je = /* @__PURE__ */ new WeakMap();
function Bt(e, t) {
  const r = Je.get(e);
  if (r)
    return r;
  const o = Promise.resolve().then(t);
  return Je.set(e, o), o.catch(() => {
    Je.get(e) === o && Je.delete(e);
  }), o;
}
var za = class extends ha {
  constructor() {
    super(...arguments), ve(this, "_vueApp", null), ve(this, "_mountingApp", !1), ve(this, "_mountState", "idle"), ve(this, "_feedback", null), ve(this, "_propsRef", y({})), ve(this, "_errorsRef", y([])), ve(this, "_contentRef", y(null)), ve(this, "_hostVisibilityRef", y(null)), ve(this, "_bridgeAbort", null);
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
    e.mountLifecycle && !e.rootComponent && e.lazyConfig && await Bt(this, e.lazyConfig);
  }
  /** Undefined on configurations that use only the legacy load event. */
  get wippyMountState() {
    return this.constructor.vueConfig.mountLifecycle ? this._mountState : void 0;
  }
  onMount(e, t, r, o, i, m) {
    const h = this.constructor, d = h.vueConfig, v = new AbortController();
    this._bridgeAbort = v;
    const C = () => !v.signal.aborted && this._bridgeAbort === v;
    this._mountState = "mounting", this._propsRef.value = r, this._errorsRef.value = o, this._contentRef.value = i ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const z of o)
      if (this.emitEvent("invalid", { message: z }), !C())
        return;
    this.reactive.props.subscribe((z, S) => {
      this._propsRef.value = z, this._errorsRef.value = [...S];
      for (const $ of S)
        this.emitEvent("invalid", { message: $ });
    }, { signal: v.signal }), this.reactive.content && this.reactive.content.subscribe((z) => {
      this._contentRef.value = z;
    }, { signal: v.signal }), this.reactive.hostVisibility.subscribe((z) => {
      this._hostVisibilityRef.value = z;
    }, { signal: v.signal });
    const P = (z) => {
      if (!C())
        return;
      const S = Er(), $ = fr(z.rootComponent);
      let V = !1, _ = !1, w, T;
      this._mountingApp = !0;
      try {
        const L = zr();
        if (z.piniaPlugins)
          for (const A of z.piniaPlugins)
            L.use(A);
        $.use(L);
        for (const A of z.plugins ?? [])
          $.use(A);
        if ($.provide(er, this._propsRef), $.provide(ka, this._errorsRef), $.provide(Zt, this.emitEvent.bind(this)), $.provide(wa, this._contentRef), $.provide(tr, this._hostVisibilityRef), $.provide(_a, ba(this)), $.provide(Ca, ga(this)), $.provide(Sa, Xt(this)), z.providers?.($, this), !C())
          return;
        if (T = $.config.errorHandler, d.mountLifecycle && ($.config.errorHandler = (A, Q, H) => {
          _ || (w = A), _ = !0, T?.(A, Q, H);
        }), $.mount(t), V = !0, _)
          throw w;
        C() && (this._vueApp = $);
      } finally {
        d.mountLifecycle && V && ($.config.errorHandler = T);
        try {
          V && (_ || !C()) && $.unmount();
        } finally {
          Or(S), this._mountingApp = !1;
        }
      }
      d.mountLifecycle && queueMicrotask(() => {
        C() && this.isConnected && (this._mountState = "mounted", this.dispatchEvent(new Event("wippy-mounted")));
      });
    };
    if (d.rootComponent) {
      if (this._mountingApp && d.mountLifecycle) {
        queueMicrotask(() => {
          try {
            P(d);
          } catch (z) {
            C() && (this._mountState = "failed", this.emitEvent("error", { message: z instanceof Error ? z.message : String(z), error: z }));
          }
        });
        return;
      }
      try {
        P(d);
      } catch (z) {
        if (C())
          throw this._mountState = "failed", z;
      }
    } else if (d.lazyConfig) {
      const z = t.ownerDocument, S = d.lazyUi;
      S?.surface === "page" && (t.style.blockSize = "100%", t.style.minBlockSize = "0");
      let $ = !1, V, _;
      const w = () => {
        clearTimeout(V), clearTimeout(_), this._feedback?.remove(), this._feedback = null;
      };
      v.signal.addEventListener("abort", w, { once: !0 });
      const T = () => {
        if (!C() || $)
          return;
        const H = S ? qt(z, S, !1) : z.createElement("wippy-loading");
        H.setAttribute("no-bg", ""), this._feedback = H, t.appendChild(H);
      }, L = (H) => {
        if (!C())
          return;
        $ = !0, w(), this._mountState = "failed";
        const ee = S?.failed ?? (H instanceof Error ? H.message : String(H)), se = S ? qt(z, S, !0) : z.createElement("wippy-error");
        S || (se.setAttribute("title", "Failed to load"), se.setAttribute("message", ee)), this._feedback = se, t.appendChild(se), this.emitEvent("error", S ? { message: ee, error: H } : { message: ee });
      }, A = S?.delay ?? (S?.surface === "compact" ? 200 : 0);
      A > 0 ? V = setTimeout(T, A) : T(), S && (_ = setTimeout(() => L(new Error("The component did not load in time.")), S.timeout ?? 3e4)), (d.mountLifecycle ? Bt(h, d.lazyConfig) : d.lazyConfig()).then((H) => {
        !C() || $ || ($ = !0, w(), P(H));
      }, (H) => {
        $ || L(H);
      }).catch(L);
    } else
      throw this._mountState = "failed", new Error("WippyVueElement vueConfig must provide rootComponent or lazyConfig");
  }
  onUnmount() {
    this._bridgeAbort?.abort(), this._bridgeAbort = null, this._mountState = "idle", this._feedback?.remove(), this._feedback = null;
    const e = this._vueApp;
    this._vueApp = null, e?.unmount();
  }
};
const gt = hr({ view: { name: "catalogs" } }), Ye = [];
function Oa(e) {
  const t = { navigate: e };
  return Ye.push(t), () => {
    const r = Ye.indexOf(t);
    r >= 0 && Ye.splice(r, 1);
  };
}
function Ta(e) {
  switch (e.name) {
    case "catalogs":
      return "";
    case "catalog":
      return e.id;
    case "product":
      return `${e.id}/p/${e.product}`;
  }
}
function rr(e) {
  const t = e.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  return t.length === 0 ? { name: "catalogs" } : t.length === 1 ? { name: "catalog", id: t[0] } : t.length === 3 && t[1] === "p" ? { name: "product", id: t[0], product: t[2] } : { name: "catalog", id: t[0] };
}
function $e(e) {
  gt.view = e, Ye.at(-1)?.navigate(Ta(e));
}
function bt(e) {
  const t = e.detail?.route;
  typeof t == "string" && $e(rr(t));
}
function xt(e, t = "overview") {
  Dt.navigate(`/system/pim/${encodeURIComponent(e)}/${t}`);
}
const Aa = { class: "kx-empty" }, Ia = { class: "kx-empty-ico" }, Pa = { class: "kx-empty-title" }, La = {
  key: 0,
  class: "kx-empty-sub"
}, rt = /* @__PURE__ */ he({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {}
  },
  emits: ["cta"],
  setup(e) {
    return (t, r) => (n(), p("div", Aa, [
      f("div", Ia, [
        g(c(q), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      f("div", Pa, O(e.title), 1),
      e.hint || t.$slots.hint ? (n(), p("p", La, [
        Ze(t.$slots, "hint", {}, () => [
          U(O(e.hint), 1)
        ])
      ])) : I("", !0),
      e.cta ? (n(), j(c(B), {
        key: 1,
        label: e.cta,
        onClick: r[0] || (r[0] = (o) => t.$emit("cta"))
      }, gr({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: N(({ class: o }) => [
            g(c(q), {
              icon: e.ctaIcon,
              class: Le(o),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : I("", !0)
    ]));
  }
});
function Be() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
class Fe extends Error {
  constructor(t, r, o) {
    super(t.message ?? t.error ?? `${r} failed`), this.name = "ApiError", this.kind = t.kind, this.details = t.details, this.retryable = t.retryable, this.status = o;
  }
}
function Ge(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function ar(e, t, r) {
  return new Fe({
    message: typeof e.message == "string" ? e.message : void 0,
    error: typeof e.error == "string" ? e.error : void 0,
    kind: typeof e.kind == "string" ? e.kind : void 0,
    details: Ge(e.details) ? e.details : void 0,
    retryable: typeof e.retryable == "boolean" ? e.retryable : void 0
  }, t, r);
}
function or(e, t) {
  if (e instanceof Fe) return e;
  if (Ge(e) && Ge(e.response) && Ge(e.response.data)) {
    const { data: r, status: o } = e.response;
    return ar(r, t, typeof o == "number" ? o : void 0);
  }
  return e instanceof Error ? e : new Fe({ kind: "UNAVAILABLE" }, t);
}
async function ir(e, t) {
  let r;
  try {
    r = (await e()).data;
  } catch (o) {
    throw or(o, t);
  }
  if (r?.success === !0 && r.data !== void 0) return r.data;
  throw r?.success === !1 ? ar(r, t) : new Fe({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
}
const nr = "/api/v1/pim/catalogs", Pe = /* @__PURE__ */ new Map();
function Ve(e, t, r) {
  return ir(() => wt.get(e, { params: r }), t);
}
function Ht(e, t, r) {
  return ir(() => wt.post(e, t), r);
}
function _e(e) {
  return `${nr}/${encodeURIComponent(e)}`;
}
const G = {
  catalogSummary: (e) => Ve(`${_e(e)}/summary`, "catalog summary"),
  listCatalogs: (e, t) => Ve(nr, "catalog list", {
    ...e == null ? {} : { after: String(e) },
    ...t ? { text: t } : {}
  }),
  schema: (e) => Ve(`${_e(e)}/schema`, "schema"),
  schemaOptions: (e) => Ve(`${_e(e)}/schema/options`, "schema options"),
  query: (e, t) => Ht(`${_e(e)}/query`, t, "query"),
  product: (e, t, r) => Ve(`${_e(e)}/product`, "product", { ...t.id ? { id: t.id } : { sku: t.sku ?? "" }, ...r ? { context: JSON.stringify(r) } : {} }),
  apply: (e, t) => Ht(`${_e(e)}/apply`, { items: t }, "apply"),
  termsPage: (e, t, r) => {
    const o = JSON.stringify([e, t, r]);
    let i = Pe.get(o);
    return i || (i = Ve(`${_e(e)}/terms`, "terms", { vocabulary: t, limit: "50", ...r ? { after: r } : {} }), Pe.set(o, i), i.catch(() => {
      Pe.get(o) === i && Pe.delete(o);
    })), i;
  },
  invalidateTerms: (e) => {
    for (const t of Pe.keys()) JSON.parse(t)[0] === e && Pe.delete(t);
  },
  history: (e, t) => Ve(`${_e(e)}/history`, "history", Object.fromEntries(Object.entries(t).filter(([, r]) => r !== void 0).map(([r, o]) => [r, String(o)]))),
  // The directory answers { success, principals } outside the data envelope.
  principalLabels: async (e) => {
    const t = [...new Set(e)].map((o) => ({ type: "user", id: o }));
    if (!t.length) return {};
    let r;
    try {
      r = (await wt.post("/api/v1/principals/resolve", { refs: t })).data;
    } catch (o) {
      throw or(o, "People");
    }
    if (r?.success !== !0 || !Array.isArray(r.principals)) throw new Fe({ error: r?.error }, "People");
    return Object.fromEntries(r.principals.filter((o) => o.label && o.label !== o.id).map((o) => [o.id, o.label]));
  }
}, Ra = { class: "kx-head" }, Na = { class: "kx-head-icon" }, ja = { class: "kx-head-actions" }, Ua = { class: "muted small" }, Ma = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Fa = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, qa = {
  key: 3,
  class: "pim-entity-grid"
}, Ba = { class: "pim-card-heading" }, Ha = { class: "pim-card-icon" }, Da = ["title"], Ja = ["title"], Wa = ["title"], Ka = {
  key: 4,
  class: "pim-more"
}, Ya = /* @__PURE__ */ he({
  __name: "Catalogs",
  setup(e) {
    const t = y(""), r = y([]), o = y({}), i = y(!0), m = y(""), h = y(), d = Be(), v = F(() => r.value.filter((V) => V.title.toLocaleLowerCase().includes(t.value.trim().toLocaleLowerCase())));
    function C(V, _, w = _ + "s") {
      return `${V} ${V === 1 ? _ : w}`;
    }
    function P(V) {
      const _ = o.value[V.catalog_id];
      if (_ && "error" in _) return "Counts unavailable: " + _.error;
      const w = V.product_count ?? _?.products;
      return [
        w === void 0 ? "" : C(w, "product"),
        _ ? C(_.attributes, "field") : "",
        _ ? C(_.families, "family", "families") : ""
      ].filter(Boolean).join(" · ");
    }
    async function z(V) {
      try {
        const [_, w] = await Promise.all([
          G.schema(V.catalog_id),
          V.product_count === void 0 ? G.query(V.catalog_id, { limit: 1, count: !0, columns: [] }) : void 0
        ]);
        return [V.catalog_id, { attributes: Object.keys(_.attributes).length, families: Object.keys(_.families).filter((T) => T !== "generic").length, products: V.product_count ?? w?.total }];
      } catch (_) {
        return [V.catalog_id, { error: _ instanceof Error ? _.message : "the catalog could not be read" }];
      }
    }
    async function S(V) {
      const _ = d();
      i.value = !0, m.value = "";
      try {
        const w = await G.listCatalogs(V), T = await Promise.all(w.catalogs.map(z));
        if (!_()) return;
        r.value = V == null ? w.catalogs : [...r.value, ...w.catalogs], h.value = w.after, o.value = { ...V == null ? {} : o.value, ...Object.fromEntries(T) };
      } catch (w) {
        _() && (m.value = w instanceof Error ? w.message : "Could not load catalogs.");
      } finally {
        _() && (i.value = !1);
      }
    }
    const $ = qe("component.meta.changed", () => {
      S();
    });
    return it(S), Ee(() => {
      $(), d();
    }), (V, _) => (n(), p(R, null, [
      f("header", Ra, [
        f("div", Na, [
          g(c(q), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        _[3] || (_[3] = f("div", { class: "kx-head-text" }, [
          f("h1", { class: "kx-title" }, "Products"),
          f("p", { class: "kx-head-sub" }, "Browse each catalog's products and edit their values.")
        ], -1)),
        f("div", ja, [
          f("span", Ua, O(C(r.value.length, "catalog")), 1),
          g(c(fe), {
            modelValue: t.value,
            "onUpdate:modelValue": _[0] || (_[0] = (w) => t.value = w),
            class: "search",
            type: "search",
            "aria-label": "Search catalogs",
            placeholder: "Search catalogs"
          }, null, 8, ["modelValue"])
        ])
      ]),
      i.value && !r.value.length ? (n(), p("div", Ma, "Loading…")) : m.value ? (n(), p("div", Fa, [
        U(O(m.value) + " ", 1),
        g(c(B), {
          type: "button",
          onClick: _[1] || (_[1] = (w) => S()),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: N(() => [
            g(c(q), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            _[4] || (_[4] = U(" Retry", -1))
          ]),
          _: 1
        })
      ])) : r.value.length === 0 ? (n(), j(rt, {
        key: 2,
        icon: "tabler:packages",
        title: "No catalogs yet",
        hint: "An administrator creates catalogs in System → Catalogs."
      })) : (n(), p("div", qa, [
        (n(!0), p(R, null, J(v.value, (w) => (n(), p("article", {
          key: w.catalog_id,
          class: "kx-card pim-entity-card"
        }, [
          g(c(B), {
            unstyled: "",
            type: "button",
            class: "pim-interactive pim-card-open",
            "aria-label": "Open " + (w.title || "Untitled catalog"),
            onClick: (T) => c($e)({ name: "catalog", id: w.catalog_id })
          }, {
            default: N(() => [
              f("span", Ba, [
                f("span", Ha, [
                  g(c(q), {
                    icon: "tabler:packages",
                    "aria-hidden": "true"
                  })
                ]),
                f("span", {
                  class: "kx-card-name pim-one-line",
                  title: w.title
                }, O(w.title || "Untitled catalog"), 9, Da)
              ]),
              f("span", {
                class: "pim-card-desc pim-one-line",
                title: w.description
              }, O(w.description || "No description"), 9, Ja),
              f("span", {
                class: "pim-card-meta pim-one-line",
                title: P(w)
              }, O(P(w) || "Counting…"), 9, Wa)
            ]),
            _: 2
          }, 1032, ["aria-label", "onClick"]),
          w.access.admin ? (n(), j(c(B), {
            key: 0,
            text: "",
            severity: "secondary",
            size: "small",
            class: "pim-card-settings",
            "aria-label": "Settings for " + (w.title || "Untitled catalog"),
            title: "Catalog settings",
            onClick: (T) => c(xt)(w.catalog_id)
          }, {
            default: N(() => [
              g(c(q), {
                icon: "tabler:settings",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])) : I("", !0)
        ]))), 128)),
        v.value.length ? I("", !0) : (n(), j(rt, {
          key: 0,
          class: "pim-grid-empty",
          icon: "tabler:search",
          title: "No catalogs match your search"
        }))
      ])),
      h.value != null ? (n(), p("div", Ka, [
        g(c(B), {
          type: "button",
          disabled: i.value,
          onClick: _[2] || (_[2] = (w) => S(h.value)),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: N(() => [
            g(c(q), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            }),
            _[5] || (_[5] = U(" Load more catalogs", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ])) : I("", !0)
    ], 64));
  }
}), St = () => ({ panels: [], columns: [], actions: [], editors: {}, links: {} });
function Ga(e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of Object.keys(e.attributes)) {
    const o = r.indexOf(".");
    o > 0 && t.add(r.slice(0, o));
  }
  return t;
}
function Qa(e, t) {
  return (e.order ?? 100) - (t.order ?? 100) || e.tag.localeCompare(t.tag);
}
function sr(e) {
  const t = Ga(e), r = e.plugins.filter((i) => i.active && !i.problem).flatMap((i) => i.placements ?? []).filter((i) => e.access[i.access] === !0).filter((i) => !i.aspects?.length || i.aspects.some((m) => t.has(m))).sort(Qa), o = St();
  for (const i of r)
    switch (i.slot) {
      case "panel":
        o.panels.push(i);
        break;
      case "column":
        o.columns.push(i);
        break;
      case "action":
        o.actions.push(i);
        break;
      case "editor":
        i.type_ref && !(i.type_ref in o.editors) && (o.editors[i.type_ref] = i.tag);
        break;
      case "link":
        if (i.kind && (i.target === "picker" || i.target === "detail")) {
          const m = o.links[i.kind] ??= {};
          m[i.target] ??= i.tag;
        }
        break;
    }
  return o;
}
function Xa(e) {
  return [.../* @__PURE__ */ new Set([
    ...e.panels.map((t) => t.tag),
    ...e.columns.map((t) => t.tag),
    ...e.actions.map((t) => t.tag),
    ...Object.values(e.editors),
    ...Object.values(e.links).flatMap((t) => [t.picker, t.detail]).filter((t) => !!t)
  ])];
}
const pt = /* @__PURE__ */ new Map();
function Re(e) {
  let t = pt.get(e);
  return t || (t = Promise.resolve().then(() => $r(e)).then(() => !0, () => (pt.delete(e), !1)), pt.set(e, t)), t;
}
const Za = { class: "pim-stack tight" }, eo = ["schema", "config"], to = {
  key: 1,
  class: "muted small",
  role: "status"
}, ro = /* @__PURE__ */ he({
  __name: "ScopeFilterForm",
  props: {
    schema: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, o = t, i = y("pending");
    async function m() {
      i.value = "pending", i.value = await Re("wc-schema-form") ? "ready" : "failed";
    }
    Me(m);
    function h(d) {
      const v = d.detail;
      v && typeof v == "object" && !Array.isArray(v) && o("update:modelValue", v);
    }
    return (d, v) => (n(), p("div", Za, [
      i.value === "ready" ? (n(), p("wc-schema-form", {
        key: 0,
        schema: JSON.stringify(r.schema),
        config: JSON.stringify(e.modelValue),
        onConfigChanged: h
      }, null, 40, eo)) : i.value === "pending" ? (n(), p("span", to, "Filters are loading.")) : (n(), j(c(Ir), {
        key: 2,
        role: "alert",
        severity: "error"
      }, {
        default: N(() => [
          v[2] || (v[2] = U("Filters could not be loaded. ", -1)),
          g(c(B), {
            type: "button",
            onClick: m,
            severity: "secondary",
            outlined: "",
            size: "small"
          }, {
            default: N(() => [...v[1] || (v[1] = [
              U("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })),
      g(c(B), {
        type: "button",
        class: "pim-filter-clear",
        disabled: !Object.keys(e.modelValue).length,
        onClick: v[0] || (v[0] = (C) => o("update:modelValue", {})),
        severity: "secondary",
        text: "",
        size: "small"
      }, {
        default: N(() => [
          g(c(q), {
            icon: "tabler:filter-off",
            "aria-hidden": "true"
          }),
          v[3] || (v[3] = U(" Clear filters", -1))
        ]),
        _: 1
      }, 8, ["disabled"])
    ]));
  }
});
function ao(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? e : t.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
function $t(e, t) {
  return !e || /[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|\b[\w.]+:[\w.-]+/i.test(e) ? t : e;
}
function at(e) {
  const t = Math.abs(e.m).toString(), r = e.m < 0 ? "-" : "";
  if (e.e >= 0) return r + t + "0".repeat(e.e);
  const o = -e.e, i = t.padStart(o + 1, "0");
  return r + i.slice(0, i.length - o) + "." + i.slice(i.length - o);
}
function X(e) {
  const r = (e.includes(".") ? e.slice(e.indexOf(".") + 1) : e).replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return r ? r[0].toUpperCase() + r.slice(1) : e;
}
function Vt(e) {
  const [t, r] = e.ref;
  return t === "term" ? r.slice(r.indexOf(":") + 1) : r;
}
function ot(e) {
  const t = e.config?.target;
  return typeof t == "string" ? t : e.form === "ref" ? e.vocabulary ? "term" : "product" : "";
}
function oo(e) {
  const t = e.config?.units ?? {}, r = e.config?.canonical, o = Object.keys(t);
  return typeof r == "string" && o.includes(r) ? [r, ...o.filter((i) => i !== r)] : o;
}
function io(e, t) {
  return (e?.requirements ?? []).filter((r) => r.require.includes(t) || r.authored.includes(t)).map((r) => r.id);
}
function no(e, t) {
  return Object.values(e.channels).filter((r) => r.requirements.some((o) => t.includes(o))).map((r) => r.id);
}
function dt(e) {
  return e.type.endsWith(":date");
}
function Qe(e, t) {
  return t == null ? [] : e.cardinality === "one" ? [t] : Array.isArray(t) ? t : [];
}
function yt(e, t) {
  if (e == null) return "";
  const r = (o) => {
    if (o == null) return "";
    if (typeof o == "object" && "ref" in o) {
      const i = o;
      if (i.ref[0] === "term") {
        const m = Vt(i), h = i.ref[1].slice(0, i.ref[1].indexOf(":")), d = t?.[h]?.find((v) => v.code === m);
        return d ? Xe(d) : m;
      }
      return "Linked " + X(i.ref[0]).toLocaleLowerCase();
    }
    if (typeof o == "object" && "v" in o) {
      const i = o;
      return at(i.v) + " " + i.u;
    }
    return typeof o == "object" && "m" in o ? at(o) : typeof o == "boolean" ? o ? "Yes" : "No" : typeof o == "object" ? JSON.stringify(o) : $t(String(o), "Linked record");
  };
  return Array.isArray(e) ? e.map(r).join(", ") : r(e);
}
function Xe(e) {
  return e.labels.en ?? Object.values(e.labels)[0] ?? e.code;
}
function so(e, t, r) {
  const o = yt(t), i = yt(r);
  return !i && o ? `${e} cleared (was ${o})` : o ? `${e}: ${o} → ${i}` : `${e} set to ${i}`;
}
const lo = { class: "kx-head" }, co = { class: "kx-head-icon" }, po = { class: "kx-head-text" }, uo = ["title"], mo = ["title"], vo = { class: "kx-head-actions" }, fo = {
  class: "pim-toolbar",
  "aria-label": "Product filters"
}, ho = { class: "pim-toolbar-end" }, go = {
  id: "scope-filters",
  class: "pim-scope-filters-row"
}, bo = { class: "small muted" }, xo = {
  key: 0,
  class: "pim-selection"
}, yo = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, ko = {
  key: 2,
  class: "kx-loading",
  role: "status"
}, wo = {
  key: 3,
  class: "pim-table"
}, _o = {
  key: 4,
  class: "pim-table"
}, Co = { class: "pim-grid" }, So = {
  key: 0,
  class: "pim-select-col"
}, $o = {
  key: 0,
  class: "pim-select-col"
}, Vo = ["title"], Eo = ["title"], zo = { class: "num muted" }, Oo = { class: "pim-table-foot" }, To = { class: "row" }, Ao = { class: "pim-stack tight" }, Io = { class: "pim-stack tight" }, Po = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Lo = { class: "pim-dialog-actions" }, Ro = /* @__PURE__ */ he({
  __name: "ProductsGrid",
  props: {
    catalogId: {},
    schema: {},
    slots: {},
    title: {}
  },
  setup(e) {
    const t = e;
    function r(l, a, s = a + "s") {
      return l + " " + (l === 1 ? a : s);
    }
    const o = F(() => [r(Object.keys(t.schema.attributes).length, "field"), r(Object.keys(t.schema.families).filter((l) => l !== "generic").length, "family", "families"), t.schema.rebuilding ? "Search is catching up" : ""].filter(Boolean).join(" · ")), i = y([]), m = y(), h = y(!0), d = y(""), v = y(""), C = y(""), P = y(""), z = y(!1), S = y(!1), $ = y(""), V = y(""), _ = y(!1), w = y([]), T = y(), L = y(), A = y(0), Q = y([]), H = y([]), ee = y([]), se = y({}), M = Be(), ge = F(() => i.value.map((l) => l.product_id)), be = F(() => t.slots.actions.filter((l) => l.target === "selection")), ce = F(() => ee.value.filter((l) => t.schema.declaration.scopes?.includes(l.id)));
    function xe(l) {
      return { type: "object", properties: Object.fromEntries(Object.entries(l.filters).flatMap(([a, s]) => s.ops.map((k) => [a + "." + k, {
        title: X(a) + " " + k,
        ...k === "in" ? { type: "array", items: { type: s.type === "integer" ? "integer" : "string" } } : { type: s.type === "integer" ? "integer" : "string" }
      }]))) };
    }
    function ze() {
      return ce.value.flatMap((l) => {
        const a = {};
        for (const [s, k] of Object.entries(se.value[l.id] ?? {})) {
          if (k === void 0 || k === "") continue;
          const [D, Y] = s.split("."), Z = l.filters[D];
          if (!Z || !Z.ops.includes(Y)) throw new Error("Unsupported scope filter: " + s);
          const le = Y === "in" ? k : [k];
          if (!Array.isArray(le) || !le.length || le.some((Ie) => Z.type === "integer" ? !Number.isSafeInteger(Ie) : typeof Ie != "string")) throw new Error("Invalid scope filter: " + s);
          (a[D] ??= {})[Y] = k;
        }
        return Object.keys(a).length ? [{ id: l.id, where: a }] : [];
      });
    }
    function ue(l, a) {
      se.value = { ...se.value, [l]: a }, re();
    }
    function re() {
      T.value = void 0, L.value = void 0, Q.value = [], E();
    }
    function ye() {
      T.value = L.value, Q.value = [], E();
    }
    function ae(l, a) {
      Q.value = a ? [...Q.value, l] : Q.value.filter((s) => s !== l);
    }
    const oe = F(() => Object.keys(t.schema.families).filter((l) => l !== "generic").sort()), Ne = [{ value: "", label: "Any status" }, { value: "active", label: "Active" }, { value: "draft", label: "Draft" }, { value: "archived", label: "Archived" }], Oe = `pim.columns.${t.catalogId}`, ke = F(() => Object.keys(t.schema.attributes).sort()), Te = F(() => {
      const l = /* @__PURE__ */ new Map();
      for (const a of ke.value) {
        const s = a.slice(0, a.indexOf("."));
        l.set(s, [...l.get(s) ?? [], a]);
      }
      return [...l.entries()].map(([a, s]) => ({ aspect: a, codes: s }));
    });
    function Ae() {
      return ke.value.filter((l) => t.schema.attributes[l].index !== "none").slice(0, 4);
    }
    function je() {
      try {
        const l = localStorage.getItem(Oe), a = l ? JSON.parse(l) : null;
        return Array.isArray(a) ? a.filter((s) => typeof s == "string" && s in t.schema.attributes) : null;
      } catch {
        return null;
      }
    }
    const te = y(je() ?? Ae()), ie = y(!1), pe = y({});
    function me(l, a) {
      const s = te.value.filter((k) => k !== l);
      a && s.push(l), te.value = ke.value.filter((k) => s.includes(k)).slice(0, 12);
      try {
        localStorage.setItem(Oe, JSON.stringify(te.value));
      } catch {
      }
      re();
    }
    const x = F(() => Object.fromEntries(t.schema.dimensions.map((l) => [l.name, l.members[0]])));
    function b(l, a) {
      return yt(l.values?.[a], pe.value);
    }
    async function W() {
      const l = /* @__PURE__ */ new Set();
      for (const s of te.value) {
        const k = t.schema.attributes[s]?.vocabulary;
        k && l.add(k);
      }
      const a = await Promise.all([...l].filter((s) => !pe.value[s]).map(async (s) => [s, (await G.termsPage(t.catalogId, s)).terms]));
      a.length && (pe.value = { ...pe.value, ...Object.fromEntries(a) });
    }
    async function E() {
      const l = M();
      h.value = !0, d.value = "";
      try {
        const a = { limit: 100, count: !0, columns: te.value, context: x.value, ...T.value == null ? {} : { after: T.value } };
        v.value.trim() && (a.text = v.value.trim()), C.value && (a.family = C.value), P.value && (a.status = P.value);
        const s = ze();
        s.length && (a.scopes = s);
        const [k] = await Promise.all([G.query(t.catalogId, a), W()]);
        if (!l()) return;
        i.value = k.items, L.value = k.after, A.value++, m.value = k.total;
      } catch (a) {
        l() && (d.value = a instanceof Error ? a.message : "Could not load products.");
      } finally {
        l() && (h.value = !1);
      }
    }
    async function ne() {
      const l = $.value.trim();
      if (l) {
        _.value = !0, d.value = "";
        try {
          const s = (await G.apply(t.catalogId, [{ product: { sku: l }, create: V.value ? { family: V.value } : {} }])).outcomes[0];
          if (!s || s.outcome !== "created") throw new Error(s?.findings?.[0]?.message || `product ${s?.outcome ?? "not created"}`);
          S.value = !1, $.value = "", $e({ name: "product", id: t.catalogId, product: s.product_id });
        } catch (a) {
          d.value = a instanceof Error ? a.message : "Could not create the product.";
        } finally {
          _.value = !1;
        }
      }
    }
    async function we() {
      const l = await Promise.all(t.slots.columns.map(async (a) => await Re(a.tag) ? a.tag : null));
      w.value = l.filter((a) => a !== null), H.value = (await Promise.all(be.value.map(async (a) => await Re(a.tag) ? a.tag : null))).filter((a) => a !== null);
    }
    let Ue;
    de(v, () => {
      M(), clearTimeout(Ue), Ue = setTimeout(re, 250);
    }), de([C, P], re), de(() => t.schema.schema_generation, re), de(() => t.schema.access.write, (l) => {
      l || (S.value = !1);
    }), Me(async () => {
      try {
        ee.value = (await G.schemaOptions(t.catalogId)).scopes;
      } catch (l) {
        d.value = l instanceof Error ? l.message : "Could not load scope filters.";
      }
      we();
    });
    const u = qe(`component.${t.catalogId}`, () => {
      G.invalidateTerms(t.catalogId), pe.value = {}, E();
    });
    return it(E), Ee(() => {
      u(), clearTimeout(Ue), M();
    }), (l, a) => (n(), p(R, null, [
      f("header", lo, [
        g(c(B), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: a[0] || (a[0] = (s) => c($e)({ name: "catalogs" }))
        }, {
          default: N(() => [
            g(c(q), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        f("div", co, [
          g(c(q), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        f("div", po, [
          f("h1", {
            class: "kx-title pim-one-line",
            title: e.title
          }, O(e.title || "Untitled catalog"), 9, uo),
          f("p", {
            class: "kx-head-sub",
            title: o.value
          }, O(o.value), 9, mo)
        ]),
        f("div", vo, [
          g(c(fe), {
            modelValue: v.value,
            "onUpdate:modelValue": a[1] || (a[1] = (s) => v.value = s),
            type: "search",
            placeholder: "Search",
            "aria-label": "Search products",
            class: "search"
          }, null, 8, ["modelValue"]),
          Ze(l.$slots, "default"),
          e.schema.access.write ? (n(), j(c(B), {
            key: 0,
            type: "button",
            onClick: a[2] || (a[2] = (s) => S.value = !0)
          }, {
            default: N(() => [
              g(c(q), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              a[14] || (a[14] = U(" New product", -1))
            ]),
            _: 1
          })) : I("", !0)
        ])
      ]),
      f("div", fo, [
        g(c(We), {
          modelValue: C.value,
          "onUpdate:modelValue": a[3] || (a[3] = (s) => C.value = s),
          "aria-label": "Family",
          placeholder: "Any family",
          options: [{ value: "", label: "Any family" }, ...oe.value.map((s) => ({ value: s, label: c(X)(s) }))],
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue", "options"]),
        g(c(We), {
          modelValue: P.value,
          "onUpdate:modelValue": a[4] || (a[4] = (s) => P.value = s),
          "aria-label": "Status",
          placeholder: "Any status",
          options: Ne,
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue"]),
        g(c(B), {
          severity: "secondary",
          outlined: "",
          "aria-expanded": ie.value,
          onClick: a[5] || (a[5] = (s) => ie.value = !ie.value)
        }, {
          default: N(() => [
            g(c(q), {
              icon: "tabler:columns-3",
              "aria-hidden": "true"
            }),
            a[15] || (a[15] = U(" Columns", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"]),
        ce.value.length ? (n(), j(c(B), {
          key: 0,
          type: "button",
          "aria-expanded": z.value,
          "aria-controls": "scope-filters",
          onClick: a[6] || (a[6] = (s) => z.value = !z.value),
          severity: "secondary",
          outlined: ""
        }, {
          default: N(() => [
            g(c(q), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            a[16] || (a[16] = U(" Filters", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : I("", !0),
        f("span", ho, [
          e.schema.access.admin ? (n(), p(R, { key: 0 }, [
            g(c(B), {
              severity: "secondary",
              text: "",
              onClick: a[7] || (a[7] = (s) => c(xt)(e.catalogId))
            }, {
              default: N(() => [
                g(c(q), {
                  icon: "tabler:settings",
                  "aria-hidden": "true"
                }),
                a[17] || (a[17] = U(" Settings", -1))
              ]),
              _: 1
            }),
            g(c(B), {
              severity: "secondary",
              text: "",
              onClick: a[8] || (a[8] = (s) => c(xt)(e.catalogId, "form-layout"))
            }, {
              default: N(() => [
                g(c(q), {
                  icon: "tabler:layout",
                  "aria-hidden": "true"
                }),
                a[18] || (a[18] = U(" Form layout", -1))
              ]),
              _: 1
            })
          ], 64)) : I("", !0)
        ])
      ]),
      g(c(Tr), {
        visible: ie.value,
        "onUpdate:visible": a[9] || (a[9] = (s) => ie.value = s),
        header: "Columns",
        position: "right"
      }, {
        default: N(() => [
          (n(!0), p(R, null, J(Te.value, (s) => (n(), p("section", {
            key: s.aspect,
            class: "pim-column-group"
          }, [
            f("h3", null, O(c(X)(s.aspect)), 1),
            (n(!0), p(R, null, J(s.codes, (k) => (n(), p("label", {
              key: k,
              class: "pim-column-option"
            }, [
              g(c(ut), {
                binary: "",
                "model-value": te.value.includes(k),
                "onUpdate:modelValue": (D) => me(k, D)
              }, null, 8, ["model-value", "onUpdate:modelValue"]),
              U(" " + O(c(X)(k)), 1)
            ]))), 128))
          ]))), 128))
        ]),
        _: 1
      }, 8, ["visible"]),
      br(f("div", go, [
        (n(!0), p(R, null, J(ce.value, (s) => (n(), p("section", {
          key: s.id,
          class: "pim-table pim-scope-filters"
        }, [
          f("h2", bo, O(c($t)(s.title, "Scope")) + " filters", 1),
          g(ro, {
            schema: xe(s),
            "model-value": se.value[s.id] ?? {},
            "onUpdate:modelValue": (k) => ue(s.id, k)
          }, null, 8, ["schema", "model-value", "onUpdate:modelValue"])
        ]))), 128))
      ], 512), [
        [xr, z.value]
      ]),
      Q.value.length ? (n(), p("div", xo, [
        f("span", null, O(Q.value.length) + " selected", 1),
        (n(!0), p(R, null, J(be.value.filter((s) => H.value.includes(s.tag)), (s) => (n(), j(Se(s.tag), {
          key: s.tag,
          "catalog-id": e.catalogId,
          "product-ids": JSON.stringify(Q.value.filter((k) => ge.value.includes(k))),
          target: "selection",
          onDone: E
        }, null, 40, ["catalog-id", "product-ids"]))), 128))
      ])) : I("", !0),
      d.value && !S.value ? (n(), p("div", yo, O(d.value), 1)) : I("", !0),
      h.value ? (n(), p("div", ko, "Loading…")) : i.value.length === 0 ? (n(), p("div", wo, [
        g(rt, {
          icon: "tabler:package-off",
          title: "No products match",
          hint: e.schema.access.write ? "Change the filters or create a product." : "Change the filters to see more products."
        }, null, 8, ["hint"])
      ])) : (n(), p("div", _o, [
        f("table", Co, [
          f("thead", null, [
            f("tr", null, [
              be.value.length ? (n(), p("th", So, [...a[19] || (a[19] = [
                f("span", { class: "pim-visually-hidden" }, "Select", -1)
              ])])) : I("", !0),
              a[20] || (a[20] = f("th", null, "SKU", -1)),
              (n(!0), p(R, null, J(te.value, (s) => (n(), p("th", { key: s }, O(c(X)(s)), 1))), 128)),
              a[21] || (a[21] = f("th", null, "Family", -1)),
              a[22] || (a[22] = f("th", null, "Status", -1)),
              a[23] || (a[23] = f("th", { class: "num" }, "Version", -1)),
              (n(!0), p(R, null, J(e.slots.columns, (s) => (n(), p("th", {
                key: s.tag
              }, O(s.title), 1))), 128))
            ])
          ]),
          f("tbody", null, [
            (n(!0), p(R, null, J(i.value, (s) => (n(), p("tr", {
              key: s.product_id
            }, [
              be.value.length ? (n(), p("td", $o, [
                g(c(ut), {
                  "aria-label": "Select " + s.sku,
                  "model-value": Q.value.includes(s.product_id),
                  "onUpdate:modelValue": (k) => ae(s.product_id, k),
                  binary: ""
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ])) : I("", !0),
              f("td", null, [
                g(c(B), {
                  link: "",
                  size: "small",
                  class: "pim-sku mono",
                  label: s.sku,
                  title: s.sku,
                  onClick: (k) => c($e)({ name: "product", id: e.catalogId, product: s.product_id })
                }, null, 8, ["label", "title", "onClick"])
              ]),
              (n(!0), p(R, null, J(te.value, (k) => (n(), p("td", {
                key: k,
                class: Le({ muted: !b(s, k) }),
                title: b(s, k)
              }, O(b(s, k) || "—"), 11, Vo))), 128)),
              f("td", {
                title: c(X)(s.family)
              }, O(c(X)(s.family)), 9, Eo),
              f("td", null, [
                g(c(Ce), {
                  class: "kx-tag-sm",
                  severity: s.status === "active" ? "success" : s.status === "draft" ? "warn" : "secondary"
                }, {
                  default: N(() => [
                    U(O(s.status), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ]),
              f("td", zo, "v" + O(s.version), 1),
              (n(!0), p(R, null, J(e.slots.columns, (k) => (n(), p("td", {
                key: k.tag
              }, [
                w.value.includes(k.tag) ? (n(), j(Se(k.tag), {
                  key: 0,
                  "catalog-id": e.catalogId,
                  "product-ids": JSON.stringify(ge.value),
                  "product-id": s.product_id,
                  revision: A.value
                }, null, 8, ["catalog-id", "product-ids", "product-id", "revision"])) : I("", !0)
              ]))), 128))
            ]))), 128))
          ])
        ]),
        f("div", Oo, [
          f("span", null, O(m.value === void 0 ? i.value.length + " on this page" : r(m.value, "product") + " · " + i.value.length + " on this page"), 1),
          f("span", To, [
            g(c(B), {
              type: "button",
              disabled: h.value || T.value === void 0,
              onClick: re,
              severity: "secondary",
              text: "",
              size: "small"
            }, {
              default: N(() => [
                g(c(q), {
                  icon: "tabler:chevrons-left",
                  "aria-hidden": "true"
                }),
                a[24] || (a[24] = U(" First page", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            g(c(B), {
              type: "button",
              disabled: h.value || L.value == null,
              onClick: ye,
              severity: "secondary",
              text: "",
              size: "small"
            }, {
              default: N(() => [
                a[25] || (a[25] = U("Next page ", -1)),
                g(c(q), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ])
      ])),
      g(c(Ar), {
        visible: S.value,
        modal: "",
        draggable: !1,
        closable: !_.value,
        "close-on-escape": !_.value,
        header: "New product",
        class: "pim-dialog",
        "append-to": "self",
        "onUpdate:visible": a[13] || (a[13] = (s) => S.value = s)
      }, {
        default: N(() => [
          f("form", {
            class: "pim-stack",
            onSubmit: yr(ne, ["prevent"])
          }, [
            f("label", Ao, [
              a[26] || (a[26] = f("span", { class: "small muted" }, "SKU", -1)),
              g(c(fe), {
                modelValue: $.value,
                "onUpdate:modelValue": a[10] || (a[10] = (s) => $.value = s),
                autofocus: "",
                placeholder: "SKU-001"
              }, null, 8, ["modelValue"])
            ]),
            f("label", Io, [
              a[27] || (a[27] = f("span", { class: "small muted" }, "Family", -1)),
              g(c(We), {
                modelValue: V.value,
                "onUpdate:modelValue": a[11] || (a[11] = (s) => V.value = s),
                placeholder: "Generic",
                options: [{ value: "", label: "Generic" }, ...oe.value.map((s) => ({ value: s, label: c(X)(s) }))],
                "option-label": "label",
                "option-value": "value",
                appendTo: "self"
              }, null, 8, ["modelValue", "options"])
            ]),
            d.value ? (n(), p("div", Po, O(d.value), 1)) : I("", !0),
            f("div", Lo, [
              g(c(B), {
                type: "button",
                disabled: _.value,
                onClick: a[12] || (a[12] = (s) => S.value = !1),
                severity: "secondary",
                outlined: ""
              }, {
                default: N(() => [...a[28] || (a[28] = [
                  U("Cancel", -1)
                ])]),
                _: 1
              }, 8, ["disabled"]),
              g(c(B), {
                type: "submit",
                disabled: _.value || !$.value.trim()
              }, {
                default: N(() => [...a[29] || (a[29] = [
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
}), No = { class: "kx-head" }, jo = { class: "kx-head-icon" }, Uo = { class: "kx-head-text" }, Mo = { class: "kx-title" }, Fo = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, qo = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Bo = /* @__PURE__ */ he({
  __name: "CatalogShell",
  props: {
    catalogId: {}
  },
  setup(e) {
    const t = e, r = y(null), o = y(St()), i = y(""), m = y(""), h = y([]), d = Be(), v = F(() => o.value.actions.filter((S) => S.target === "catalog"));
    async function C(S) {
      const $ = await Promise.all(v.value.map(async (V) => await Re(V.tag) ? V.tag : null));
      S() && (h.value = $.filter((V) => V !== null));
    }
    async function P() {
      const S = d();
      m.value = "";
      try {
        const [$, V] = await Promise.all([G.schema(t.catalogId), G.catalogSummary(t.catalogId)]);
        if (!S()) return;
        r.value = $, o.value = sr($), i.value = V.title || "Untitled catalog", C(S);
      } catch ($) {
        S() && (m.value = $ instanceof Error ? $.message : "Could not load the catalog.");
      }
    }
    const z = qe(`component.${t.catalogId}`, () => {
      P();
    });
    return it(P), Ee(() => {
      z(), d();
    }), (S, $) => r.value ? (n(), j(Ro, {
      key: 0,
      "catalog-id": e.catalogId,
      schema: r.value,
      slots: o.value,
      title: i.value
    }, {
      default: N(() => [
        (n(!0), p(R, null, J(v.value, (V) => (n(), p(R, {
          key: V.tag
        }, [
          h.value.includes(V.tag) ? (n(), j(Se(V.tag), {
            key: 0,
            "catalog-id": e.catalogId,
            "product-ids": "[]",
            target: "catalog",
            onDone: P,
            onNavigate: c(bt)
          }, null, 40, ["catalog-id", "onNavigate"])) : I("", !0)
        ], 64))), 128))
      ]),
      _: 1
    }, 8, ["catalog-id", "schema", "slots", "title"])) : (n(), p(R, { key: 1 }, [
      f("header", No, [
        g(c(B), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: $[0] || ($[0] = (V) => c($e)({ name: "catalogs" }))
        }, {
          default: N(() => [
            g(c(q), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        f("div", jo, [
          g(c(q), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        f("div", Uo, [
          f("h1", Mo, O(i.value || "Catalog"), 1),
          $[1] || ($[1] = f("p", { class: "kx-head-sub" }, "Products", -1))
        ])
      ]),
      m.value ? (n(), p("div", Fo, [
        U(O(m.value) + " ", 1),
        g(c(B), {
          type: "button",
          onClick: P,
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: N(() => [
            g(c(q), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            $[2] || ($[2] = U(" Retry", -1))
          ]),
          _: 1
        })
      ])) : (n(), p("div", qo, "Loading…"))
    ], 64));
  }
}), Ho = { class: "pim-stack" }, Do = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Jo = {
  key: 1,
  class: "pim-chips"
}, Wo = {
  class: "pim-choices",
  role: "group",
  "aria-label": "Terms"
}, Ko = {
  key: 2,
  class: "muted small"
}, Yo = { class: "row" }, Go = /* @__PURE__ */ he({
  __name: "TermPicker",
  props: {
    catalogId: {},
    attribute: {},
    modelValue: {},
    disabled: { type: Boolean },
    revision: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, o = t, i = y([]), m = y(), h = y(), d = y(""), v = y(""), C = y(!1), P = Be(), z = F(() => r.attribute.cardinality !== "one"), S = F(() => Qe(r.attribute, r.modelValue).map((w) => typeof w == "string" ? w : Vt(w))), $ = F(() => i.value.filter((w) => !w.retired && (Xe(w) + " " + w.code).toLocaleLowerCase().includes(d.value.toLocaleLowerCase())));
    function V(w, T) {
      const L = S.value.filter((A) => A !== w);
      T && L.push(w), o("update:modelValue", z.value ? L : T ? w : void 0);
    }
    async function _(w) {
      const T = P();
      v.value = "", C.value = !0;
      try {
        const L = await G.termsPage(r.catalogId, r.attribute.vocabulary, w);
        if (!T()) return;
        i.value = L.terms, m.value = L.next, h.value = w, d.value = "";
      } catch (L) {
        T() && (v.value = L instanceof Error ? L.message : "Could not load terms.");
      } finally {
        T() && (C.value = !1);
      }
    }
    return de(() => [r.catalogId, r.attribute.vocabulary, r.revision], () => {
      _(h.value);
    }, { immediate: !0 }), Ee(() => {
      P();
    }), (w, T) => (n(), p("div", Ho, [
      v.value ? (n(), p("div", Do, O(v.value), 1)) : I("", !0),
      S.value.length ? (n(), p("div", Jo, [
        (n(!0), p(R, null, J(S.value, (L) => (n(), j(c(B), {
          key: L,
          type: "button",
          disabled: e.disabled,
          "aria-label": "Remove " + L,
          onClick: (A) => V(L, !1),
          class: "kx-tag-sm",
          severity: "secondary",
          outlined: ""
        }, {
          default: N(() => [
            g(c(q), {
              icon: "tabler:x",
              "aria-hidden": "true"
            }),
            U(" " + O(i.value.find((A) => A.code === L) ? c(Xe)(i.value.find((A) => A.code === L)) : L), 1)
          ]),
          _: 2
        }, 1032, ["disabled", "aria-label", "onClick"]))), 128))
      ])) : I("", !0),
      g(c(fe), {
        modelValue: d.value,
        "onUpdate:modelValue": T[0] || (T[0] = (L) => d.value = L),
        type: "search",
        placeholder: "Search terms on this page",
        disabled: C.value || e.disabled,
        "aria-label": "Search terms on this page"
      }, null, 8, ["modelValue", "disabled"]),
      f("div", Wo, [
        (n(!0), p(R, null, J($.value, (L) => (n(), p("label", {
          key: L.code,
          class: Le(["row", { on: S.value.includes(L.code) }])
        }, [
          g(c(ut), {
            name: "terms-" + e.attribute.id,
            "model-value": S.value.includes(L.code),
            disabled: e.disabled || C.value,
            "onUpdate:modelValue": (A) => V(L.code, A),
            binary: ""
          }, null, 8, ["name", "model-value", "disabled", "onUpdate:modelValue"]),
          U(O(c(Xe)(L)), 1)
        ], 2))), 128))
      ]),
      !$.value.length && !C.value && !v.value ? (n(), p("span", Ko, "No terms on this page.")) : I("", !0),
      f("div", Yo, [
        g(c(B), {
          type: "button",
          disabled: C.value || !h.value,
          onClick: T[1] || (T[1] = (L) => _()),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: N(() => [
            g(c(q), {
              icon: "tabler:chevrons-left",
              "aria-hidden": "true"
            }),
            T[3] || (T[3] = U(" First terms", -1))
          ]),
          _: 1
        }, 8, ["disabled"]),
        g(c(B), {
          type: "button",
          disabled: C.value || !m.value,
          onClick: T[2] || (T[2] = (L) => _(m.value)),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: N(() => [
            g(c(q), {
              icon: "tabler:chevron-right",
              "aria-hidden": "true"
            }),
            T[4] || (T[4] = U(" Next terms", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ])
    ]));
  }
});
function Qo(e, t, r) {
  return e + "|" + JSON.stringify(Object.fromEntries([...t].sort().map((o) => [o, r[o] ?? "*"])));
}
function Xo(e) {
  const t = JSON.parse(e);
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("Enter a JSON object.");
  return t;
}
const Zo = {
  key: 0,
  class: "pim-stack"
}, ei = {
  key: 2,
  class: "row"
}, ti = {
  key: 4,
  class: "pim-quantity"
}, ri = {
  key: 7,
  class: "pim-picker"
}, ai = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, oi = {
  key: 1,
  class: "pim-chips"
}, ii = ["inert"], ni = {
  key: 0,
  class: "pim-chips"
}, si = ["value"], li = {
  key: 2,
  class: "muted small"
}, ci = {
  key: 14,
  class: "kx-err inline",
  role: "alert"
}, pi = /* @__PURE__ */ he({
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
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: t }) {
    const r = e, o = t, i = y(!1);
    Me(async () => {
      ot(r.attribute) === "component" && (i.value = await Re("wc-component-picker"));
    });
    function m(x) {
      const W = x.detail?.thread_id;
      if (!W) {
        M(C.value ? ae.value : void 0);
        return;
      }
      const E = { ref: ["component", W] };
      M(C.value ? [...ae.value.filter((ne) => ne.ref[1] !== W), E] : E);
    }
    const h = F(() => r.attribute), d = F(() => ot(h.value)), v = F(() => Qe(h.value, r.modelValue).map((x) => typeof x == "string" ? x : Vt(x))), C = F(() => h.value.cardinality !== "one"), P = F(() => r.inputId ?? "f-" + h.value.id), z = F(() => Array.isArray(r.modelValue) ? r.modelValue : []), S = y([]);
    let $ = 0, V = null;
    de(() => r.modelValue, () => {
      S.value = V?.length === z.value.length ? V : z.value.map((x, b) => S.value[b] ?? $++), V = null;
    }, { immediate: !0 });
    function _(x, b) {
      const W = [...z.value];
      W[x] = b, M(W);
    }
    function w() {
      const x = h.value.form === "record" ? {} : h.value.form === "bool" ? !1 : h.value.form === "int" || h.value.form === "dec" ? 0 : "";
      V = [...S.value, $++], M([...z.value, x]);
    }
    const T = /* @__PURE__ */ new Set();
    function L(x, b) {
      b ? T.delete(x) : T.add(x), o("validity", T.size === 0);
    }
    function A(x) {
      T.delete(S.value[x]), o("validity", T.size === 0), V = S.value.filter((b, W) => W !== x), M(z.value.filter((b, W) => W !== x));
    }
    const Q = y(""), H = y("");
    let ee = "";
    de(() => r.modelValue, (x) => {
      const b = JSON.stringify(x ?? {}, null, 1);
      b !== ee && (ee = b, Q.value = b, H.value = "", h.value.form === "record" && !C.value && o("validity", !0));
    }, { immediate: !0 });
    function se(x) {
      Q.value = x;
      try {
        const b = Xo(x);
        ee = JSON.stringify(b, null, 1), H.value = "", o("validity", !0), M(b);
      } catch (b) {
        H.value = b instanceof Error ? b.message : "Enter a JSON object.", o("validity", !1);
      }
    }
    function M(x) {
      o("update:modelValue", x);
    }
    const ge = F(() => typeof r.modelValue == "string" ? r.modelValue : r.modelValue == null ? "" : String(r.modelValue)), be = F(() => {
      const x = r.modelValue;
      return x == null ? "" : typeof x == "string" || typeof x == "number" ? String(x) : at(x);
    }), ce = F(() => oo(h.value)), xe = F(() => {
      const x = r.modelValue;
      if (x && typeof x == "object" && "v" in x) {
        const b = x;
        return { amount: at(b.v), unit: b.u };
      }
      if (typeof x == "string") {
        const [b, W] = x.split(/\s+/);
        return { amount: b ?? "", unit: W ?? ce.value[0] ?? "" };
      }
      return { amount: "", unit: ce.value[0] ?? "" };
    });
    function ze(x, b) {
      M(x.trim() === "" ? void 0 : `${x.trim()} ${b}`);
    }
    const ue = y(""), re = y([]), ye = y(""), ae = F(() => Qe(h.value, r.modelValue).filter((x) => !!x && typeof x == "object" && "ref" in x)), oe = y({});
    async function Ne() {
      const x = typeof ue.value == "string" ? ue.value.trim() : "";
      if (!x) {
        re.value = [];
        return;
      }
      try {
        re.value = (await G.query(r.catalogId, { text: x, limit: 8 })).items;
      } catch (b) {
        ye.value = b instanceof Error ? b.message : "Could not search products.";
      }
    }
    function Oe(x) {
      oe.value[x.product_id] = x.sku;
      const b = { ref: ["product", x.product_id] };
      M(C.value ? [...ae.value.filter((W) => W.ref[1] !== x.product_id), b] : b), ue.value = "", re.value = [];
    }
    function ke(x) {
      const b = ae.value.filter((W) => W.ref[1] !== x);
      M(C.value ? b : void 0);
    }
    async function Te() {
      for (const x of ae.value)
        if (!oe.value[x.ref[1]])
          try {
            oe.value[x.ref[1]] = (await G.product(r.catalogId, { id: x.ref[1] })).product.sku;
          } catch {
            oe.value[x.ref[1]] = x.ref[1];
          }
    }
    Me(Te), de(ae, Te);
    function Ae(x) {
      const b = x.split(",").map((E) => E.trim()).filter(Boolean);
      if (!b.length) return M(void 0);
      const W = b.map((E) => ({ ref: [d.value, E] }));
      M(C.value ? W : W[0]);
    }
    const je = F(() => typeof r.modelValue == "string" ? r.modelValue.slice(0, dt(h.value) ? 10 : 16) : "");
    function te(x) {
      if (!x) return M(void 0);
      M(dt(h.value) ? x : x + ":00Z");
    }
    const ie = F(() => JSON.stringify(r.modelValue ?? null)), pe = F(() => JSON.stringify(r.attribute.config ?? {}));
    function me(x) {
      const b = x.detail;
      M(b && typeof b == "object" && "value" in b ? b.value : b);
    }
    return (x, b) => {
      const W = kr("FieldControl", !0);
      return n(), p(R, null, [
        C.value && e.attribute.form !== "ref" && !e.editorTag ? (n(), p("div", Zo, [
          (n(!0), p(R, null, J(z.value, (E, ne) => (n(), p("div", {
            key: S.value[ne],
            class: "row"
          }, [
            g(W, {
              "catalog-id": e.catalogId,
              attribute: { ...e.attribute, cardinality: "one" },
              "input-id": P.value + "-" + ne,
              revision: e.revision,
              "model-value": E,
              disabled: e.disabled,
              context: e.context,
              "onUpdate:modelValue": (we) => _(ne, we),
              onValidity: (we) => L(S.value[ne], we)
            }, null, 8, ["catalog-id", "attribute", "input-id", "revision", "model-value", "disabled", "context", "onUpdate:modelValue", "onValidity"]),
            g(c(B), {
              type: "button",
              disabled: e.disabled,
              "aria-label": "Remove value " + (ne + 1),
              onClick: (we) => A(ne),
              severity: "secondary",
              outlined: ""
            }, {
              default: N(() => [
                g(c(q), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                }),
                b[11] || (b[11] = U(" Remove", -1))
              ]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])
          ]))), 128)),
          g(c(B), {
            type: "button",
            disabled: e.disabled,
            onClick: w,
            severity: "secondary",
            outlined: ""
          }, {
            default: N(() => [
              g(c(q), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              b[12] || (b[12] = U(" Add value", -1))
            ]),
            _: 1
          }, 8, ["disabled"])
        ])) : e.editorTag ? (n(), j(Se(e.editorTag), {
          key: 1,
          "catalog-id": e.catalogId,
          value: ie.value,
          config: pe.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          readonly: e.disabled || void 0,
          onChange: me
        }, null, 40, ["catalog-id", "value", "config", "context", "cardinality", "readonly"])) : e.attribute.form === "bool" ? (n(), p("label", ei, [
          g(c(Ur), {
            "input-id": P.value,
            "model-value": e.modelValue === !0,
            disabled: e.disabled,
            "onUpdate:modelValue": b[0] || (b[0] = (E) => M(E))
          }, null, 8, ["input-id", "model-value", "disabled"]),
          f("span", null, O(e.modelValue === !0 ? "Yes" : e.modelValue === !1 ? "No" : "Not set"), 1)
        ])) : e.attribute.form === "int" || e.attribute.form === "dec" ? (n(), j(c(fe), {
          key: 3,
          id: P.value,
          type: "text",
          inputmode: "decimal",
          value: be.value,
          disabled: e.disabled,
          onInput: b[1] || (b[1] = (E) => M(E.target.value === "" ? void 0 : E.target.value))
        }, null, 8, ["id", "value", "disabled"])) : e.attribute.form === "quantity" ? (n(), p("div", ti, [
          g(c(fe), {
            id: P.value,
            type: "text",
            inputmode: "decimal",
            value: xe.value.amount,
            disabled: e.disabled,
            onInput: b[2] || (b[2] = (E) => ze(E.target.value, xe.value.unit))
          }, null, 8, ["id", "value", "disabled"]),
          g(c(We), {
            "model-value": xe.value.unit,
            disabled: e.disabled,
            "onUpdate:modelValue": b[3] || (b[3] = (E) => ze(xe.value.amount, E)),
            class: "unit",
            options: [...ce.value.map((E) => ({ value: E, label: String(E) }))],
            "option-label": "label",
            "option-value": "value",
            appendTo: "self"
          }, null, 8, ["model-value", "disabled", "options"])
        ])) : e.attribute.form === "time" ? (n(), j(c(fe), {
          key: 5,
          id: P.value,
          type: c(dt)(e.attribute) ? "date" : "datetime-local",
          value: je.value,
          disabled: e.disabled,
          onInput: b[4] || (b[4] = (E) => te(E.target.value))
        }, null, 8, ["id", "type", "value", "disabled"])) : e.attribute.form === "ref" && d.value === "term" ? (n(), j(Go, {
          key: 6,
          "catalog-id": e.catalogId,
          attribute: e.attribute,
          "model-value": e.modelValue,
          disabled: e.disabled,
          revision: e.revision,
          "onUpdate:modelValue": M
        }, null, 8, ["catalog-id", "attribute", "model-value", "disabled", "revision"])) : e.attribute.form === "ref" && d.value === "product" ? (n(), p("div", ri, [
          ye.value ? (n(), p("div", ai, O(ye.value), 1)) : I("", !0),
          ae.value.length ? (n(), p("div", oi, [
            (n(!0), p(R, null, J(ae.value, (E) => (n(), j(c(Ce), {
              key: E.ref[1],
              class: "kx-tag-sm mono",
              severity: "secondary"
            }, {
              default: N(() => [
                U(O(oe.value[E.ref[1]] ?? "…"), 1),
                e.disabled ? I("", !0) : (n(), j(c(B), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove " + (oe.value[E.ref[1]] ?? E.ref[1]),
                  onClick: (ne) => ke(E.ref[1]),
                  size: "small",
                  text: "",
                  severity: "secondary"
                }, {
                  default: N(() => [
                    g(c(q), { icon: "tabler:x" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"]))
              ]),
              _: 2
            }, 1024))), 128))
          ])) : I("", !0),
          !e.disabled && (C.value || !ae.value.length) ? (n(), j(c(jr), {
            key: 2,
            "input-id": P.value,
            modelValue: ue.value,
            "onUpdate:modelValue": b[5] || (b[5] = (E) => ue.value = E),
            suggestions: re.value,
            "option-label": "sku",
            appendTo: "self",
            placeholder: "Search products by SKU or text",
            delay: 200,
            onComplete: Ne,
            onItemSelect: b[6] || (b[6] = (E) => Oe(E.value))
          }, null, 8, ["input-id", "modelValue", "suggestions"])) : I("", !0)
        ])) : e.attribute.form === "ref" && d.value === "component" && !e.linkTag ? (n(), p("div", {
          key: 8,
          class: "pim-stack",
          inert: e.disabled || void 0
        }, [
          C.value ? (n(), p("div", ni, [
            (n(!0), p(R, null, J(ae.value, (E) => (n(), j(c(Ce), {
              key: E.ref[1],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: N(() => [
                b[13] || (b[13] = U("Linked component", -1)),
                e.disabled ? I("", !0) : (n(), j(c(B), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove component",
                  onClick: (ne) => ke(E.ref[1]),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: N(() => [
                    g(c(q), {
                      icon: "tabler:x",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["onClick"]))
              ]),
              _: 2
            }, 1024))), 128))
          ])) : I("", !0),
          i.value ? (n(), p("wc-component-picker", {
            key: 1,
            value: JSON.stringify({ thread_id: C.value ? "" : ae.value[0]?.ref[1] ?? "" }),
            onChange: m
          }, null, 40, si)) : (n(), p("span", li, "Component picker is loading."))
        ], 8, ii)) : e.attribute.form === "ref" && e.linkTag ? (n(), j(Se(e.linkTag), {
          key: 9,
          "catalog-id": e.catalogId,
          kind: d.value,
          value: ie.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          readonly: e.disabled || void 0,
          onChange: me
        }, null, 40, ["catalog-id", "kind", "value", "context", "cardinality", "readonly"])) : e.attribute.form === "ref" ? (n(), j(c(fe), {
          key: 10,
          id: P.value,
          value: v.value.join(", "),
          disabled: e.disabled,
          placeholder: d.value + " id",
          onInput: b[7] || (b[7] = (E) => Ae(E.target.value)),
          class: "mono"
        }, null, 8, ["id", "value", "disabled", "placeholder"])) : e.attribute.form === "record" ? (n(), j(c(Ot), {
          key: 11,
          id: P.value,
          rows: "3",
          value: Q.value,
          "aria-invalid": !!H.value,
          disabled: e.disabled,
          onInput: b[8] || (b[8] = (E) => se(E.target.value)),
          class: "mono"
        }, null, 8, ["id", "value", "aria-invalid", "disabled"])) : e.attribute.type.endsWith(":rich_text") || e.attribute.type.endsWith(":text") && ge.value.length > 80 ? (n(), j(c(Ot), {
          key: 12,
          id: P.value,
          rows: "3",
          value: ge.value,
          disabled: e.disabled,
          onInput: b[9] || (b[9] = (E) => M(E.target.value))
        }, null, 8, ["id", "value", "disabled"])) : (n(), j(c(fe), {
          key: 13,
          id: P.value,
          class: Le({ mono: e.attribute.type.endsWith(":identifier") }),
          type: "text",
          value: ge.value,
          disabled: e.disabled,
          onInput: b[10] || (b[10] = (E) => M(E.target.value))
        }, null, 8, ["id", "class", "value", "disabled"])),
        H.value ? (n(), p("span", ci, O(H.value), 1)) : I("", !0),
        e.attribute.form === "ref" && e.detailTag ? (n(!0), p(R, { key: 15 }, J(c(Qe)(e.attribute, e.modelValue), (E) => (n(), j(Se(e.detailTag), {
          key: E.ref[1],
          "catalog-id": e.catalogId,
          kind: d.value,
          target: E.ref[1]
        }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : I("", !0)
      ], 64);
    };
  }
}), di = { class: "kx-head" }, ui = { class: "kx-head-icon" }, mi = { class: "kx-head-text" }, vi = { class: "pim-title-line" }, fi = ["title"], hi = { class: "mono" }, gi = { class: "kx-head-sub" }, bi = { class: "kx-head-actions" }, xi = {
  key: 1,
  class: "muted small",
  role: "status"
}, yi = {
  key: 0,
  class: "pim-toolbar",
  "aria-label": "Product sections"
}, ki = { class: "small muted" }, wi = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, _i = {
  key: 2,
  class: "kx-loading"
}, Ci = {
  key: 0,
  class: "pim-lineage small muted"
}, Si = { key: 0 }, $i = { class: "form pim-product-form" }, Vi = ["data-aspect"], Ei = { class: "pim-aspect-head" }, zi = { class: "pim-fields" }, Oi = { class: "pim-f-label" }, Ti = ["for"], Ai = ["title", "aria-label"], Ii = {
  key: 0,
  class: "pim-f-note on"
}, Pi = {
  key: 1,
  class: "pim-f-note"
}, Li = {
  key: 0,
  class: "pim-extension-panel"
}, Ri = { class: "pim-stack" }, Ni = { class: "pim-table" }, ji = { class: "pim-group-head" }, Ui = { class: "pim-card-body pad pim-stack history" }, Mi = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Fi = {
  key: 1,
  class: "muted small"
}, qi = {
  key: 2,
  class: "muted small",
  role: "status"
}, Bi = {
  key: 0,
  class: "muted small"
}, Hi = { class: "muted small" }, Di = { key: 0 }, Ji = { class: "pim-table" }, Wi = { class: "pim-group-head" }, Ki = { class: "pim-card-body pad pim-stack" }, Yi = {
  key: 0,
  class: "muted small"
}, Gi = {
  key: 1,
  class: "muted small"
}, Qi = { class: "muted small" }, Xi = {
  key: 2,
  class: "small muted pim-findings"
}, Zi = /* @__PURE__ */ he({
  __name: "ProductEditor",
  props: {
    catalogId: {},
    productId: {}
  },
  setup(e) {
    const t = e, r = y(null), o = y(null), i = y(St()), m = y([]), h = y(0), d = y({}), v = y(/* @__PURE__ */ new Map()), C = y(""), P = y(!1), z = y(!1), S = y(""), $ = y(""), V = y(""), _ = y(null), w = Be(), T = y(/* @__PURE__ */ new Set());
    function L(u, l) {
      l ? T.value.delete(M(u)) : T.value.add(M(u));
    }
    const A = F(() => o.value?.product), Q = F(() => {
      const u = o.value?.values["core.name"]?.value;
      return typeof u == "string" && u.trim() ? u : A.value?.sku || "Untitled product";
    }), H = F(() => r.value && A.value ? r.value.families[A.value.family] : void 0), ee = F(() => {
      if (!r.value || !A.value || !H.value) return [];
      const u = A.value.level, l = H.value.owner, a = /* @__PURE__ */ new Map();
      for (const [Y, Z] of Object.entries(r.value.attributes)) {
        if (l[Y] !== u) continue;
        const le = Y.split(".")[0];
        a.has(le) || a.set(le, []), a.get(le).push([Y, Z]);
      }
      const s = /* @__PURE__ */ new Map();
      for (const Y of r.value.declaration.aspects ?? []) {
        s.set(Y.namespace, s.size);
        for (const Z of Y.attributes ?? []) s.set(Y.namespace + "." + Z.code, s.size);
      }
      const k = (Y) => s.get(Y) ?? Number.MAX_SAFE_INTEGER, D = (Y, Z) => k(Y) - k(Z) || Y.localeCompare(Z);
      return [...a.entries()].sort(([Y], [Z]) => D(Y, Z)).map(([Y, Z]) => ({ aspect: Y, attributes: Z.sort(([le], [Ie]) => D(le, Ie)) }));
    }), se = F(() => r.value?.dimensions ?? []);
    function M(u) {
      return Qo(u, r.value?.attributes[u]?.scope ?? [], d.value);
    }
    function ge(u) {
      const l = v.value.get(M(u));
      return l ? l.clear ? void 0 : l.value : o.value?.values[u]?.value;
    }
    function be(u) {
      const l = o.value?.values[u];
      return !l || v.value.has(M(u)) ? "" : l.state === "inherited" ? "inherited" : l.state === "fallback" ? "falls back" : l.state === "default" ? "default" : l.state === "cleared" ? "intentionally empty" : l.source ? "from " + l.source : "";
    }
    function ce(u) {
      const l = o.value?.values[u];
      return !r.value?.access.write || !!l && l.state === "inherited";
    }
    function xe(u, l) {
      v.value.size || (_.value = A.value?.version ?? null), l === void 0 || l === "" ? v.value.set(M(u), { clear: !0 }) : v.value.set(M(u), { value: l }), v.value = new Map(v.value);
    }
    function ze(u) {
      v.value.delete(M(u)), v.value = new Map(v.value), T.value.delete(M(u)), v.value.size || (_.value = null);
    }
    function ue() {
      v.value = /* @__PURE__ */ new Map(), T.value.clear(), _.value = null, oe();
    }
    function re(u) {
      if (!r.value) return [];
      const l = io(H.value, u), a = no(r.value, l);
      return a.length ? a : l;
    }
    function ye(u, l) {
      const a = [], s = be(u);
      return s && a.push(s), l.cardinality !== "one" && a.push(l.cardinality === "set" ? "several" : "in order"), l.scope.length && a.push("per " + l.scope.join(" and ")), a.join(" · ");
    }
    async function ae() {
      if (!(!A.value || !r.value || T.value.size)) {
        P.value = !0, C.value = "", S.value = "";
        try {
          const u = [], l = [];
          for (const [D, Y] of v.value) {
            const [Z, le] = D.split("|"), Ie = r.value.attributes[Z], nt = { attr: Z }, Et = JSON.parse(le), st = {};
            for (const lt of Ie.scope) Et[lt] && (st[lt] = Et[lt]);
            Object.keys(st).length && (nt.ctx = st), Y.clear ? l.push(nt) : u.push({ ...nt, value: Y.value });
          }
          const a = { product: { id: A.value.product_id }, expect_version: _.value ?? A.value.version };
          u.length && (a.set = u), l.length && (a.clear = l);
          const k = (await G.apply(t.catalogId, [a])).outcomes[0];
          if (k?.outcome === "conflict")
            throw new Error("Someone else changed this product. Your edits keep their original version; discard them to reload or reconcile them before saving.");
          if (!k || k.outcome !== "updated" && k.outcome !== "unchanged")
            throw new Error(k?.findings?.map((D) => D.message ?? D.code).join("; ") || k?.outcome || "not saved");
          v.value = /* @__PURE__ */ new Map(), _.value = null, S.value = k.outcome === "unchanged" ? "Nothing changed" : `Saved as version ${k.version}`, setTimeout(() => {
            v.value.size === 0 && (S.value = "");
          }, 4e3), await oe();
        } catch (u) {
          C.value = u instanceof Error ? u.message : "Could not save.";
        } finally {
          P.value = !1;
        }
      }
    }
    async function oe() {
      const u = w();
      z.value = !0;
      const l = { ...d.value };
      C.value = "";
      try {
        const a = await G.schema(t.catalogId);
        if (!u()) return;
        for (const D of a.dimensions) l[D.name] || (l[D.name] = D.members[0]);
        const s = await G.product(t.catalogId, { id: t.productId }, Object.keys(l).length ? l : void 0);
        if (!u()) return;
        d.value = l, r.value = a, o.value = s, i.value = sr(a), ne(), b(), V.value || (V.value = (await G.catalogSummary(t.catalogId)).title), !$.value && ee.value.length && ($.value = ee.value[0].aspect);
        const k = await Promise.all(Xa(i.value).map(async (D) => await Re(D) ? D : null));
        if (!u()) return;
        m.value = k.filter((D) => D !== null);
      } catch (a) {
        if (!u()) return;
        C.value = a instanceof Error ? a.message : "Could not load the product.";
      } finally {
        u() && (z.value = !1);
      }
    }
    function Ne(u) {
      const l = i.value.editors[u.type];
      return l && m.value.includes(l) ? l : void 0;
    }
    function Oe(u) {
      const l = i.value.links[ot(u)]?.picker;
      return l && m.value.includes(l) ? l : void 0;
    }
    function ke(u) {
      const l = i.value.links[ot(u)]?.detail;
      return l && m.value.includes(l) ? l : void 0;
    }
    function Te(u, l) {
      d.value = { ...d.value, [u]: l }, oe();
    }
    const Ae = y(null);
    function je(u) {
      $.value = u, Ae.value?.querySelector(`[data-aspect="${u}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const te = F(() => Object.entries(o.value?.readiness ?? {})), ie = y([]), pe = y({}), me = y(""), x = y("");
    async function b() {
      me.value = "", x.value = "";
      try {
        ie.value = (await G.history(t.catalogId, { id: t.productId, limit: 12 })).entries;
      } catch (u) {
        me.value = u instanceof Error ? u.message : "Could not load history.";
        return;
      }
      try {
        pe.value = await G.principalLabels(ie.value.map((u) => u.actor));
      } catch (u) {
        x.value = u instanceof Error ? u.message : "Could not load names.";
      }
    }
    function W(u) {
      if (u.kind === "value" || u.attribute)
        return so(u.attribute ? X(u.attribute) : "value", u.before, u.after);
      switch (u.kind) {
        case "created":
          return "Created";
        case "released":
          return `Released v${String(u.after?.version ?? "")}`;
        case "withdrawn":
          return "Withdrawn";
        case "status":
          return `Status ${String(u.before ?? "")} → ${String(u.after ?? "")}`;
        case "moved":
          return "Moved under another parent";
        default:
          return X(u.kind);
      }
    }
    const E = y([]);
    async function ne() {
      const u = [];
      let l = A.value?.parent_id;
      for (; l; )
        try {
          const a = await G.product(t.catalogId, { id: l });
          u.unshift({ product_id: a.product.product_id, sku: a.product.sku }), l = a.product.parent_id;
        } catch {
          break;
        }
      E.value = u;
    }
    function we(u) {
      const l = u.context ? ` for ${u.context.replace(/;/g, ", ").replace(/=/g, " ")}` : "", a = u.attribute ? X(u.attribute) : "";
      return u.code === "missing" ? `${a} is missing${l}` : u.code === "not_authored" ? `${a} needs its own value${l}, not a fallback` : u.code === "check_unavailable" ? "A check could not run" : u.message ?? `${u.code ?? "finding"} ${a}${l}`;
    }
    const Ue = qe(`component.${t.catalogId}`, () => {
      G.invalidateTerms(t.catalogId), h.value++, v.value.size === 0 && oe();
    });
    return it(oe), Ee(() => {
      Ue(), w();
    }), (u, l) => (n(), p(R, null, [
      f("header", di, [
        g(c(B), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to " + (V.value || "catalog"),
          onClick: l[0] || (l[0] = (a) => c($e)({ name: "catalog", id: e.catalogId }))
        }, {
          default: N(() => [
            g(c(q), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["aria-label"]),
        f("div", ui, [
          g(c(q), {
            icon: "tabler:package",
            "aria-hidden": "true"
          })
        ]),
        f("div", mi, [
          f("div", vi, [
            f("h1", {
              class: "kx-title pim-one-line",
              title: Q.value
            }, O(Q.value), 9, fi),
            A.value ? (n(), p(R, { key: 0 }, [
              f("code", hi, O(A.value.sku), 1),
              g(c(Ce), {
                class: "kx-tag-sm",
                severity: "secondary",
                value: c(X)(A.value.family)
              }, null, 8, ["value"]),
              g(c(Ce), {
                class: "kx-tag-sm",
                severity: A.value.status === "active" ? "success" : A.value.status === "draft" ? "warn" : "secondary",
                value: A.value.status
              }, null, 8, ["severity", "value"])
            ], 64)) : I("", !0)
          ]),
          f("p", gi, O([V.value || "Catalog", A.value ? "Version " + A.value.version : ""].filter(Boolean).join(" · ")), 1)
        ]),
        f("div", bi, [
          v.value.size ? (n(), j(c(Ce), {
            key: 0,
            severity: "warn",
            value: "Unsaved changes"
          })) : S.value ? (n(), p("span", xi, O(S.value), 1)) : I("", !0),
          (n(!0), p(R, null, J(i.value.actions.filter((a) => a.target === "product"), (a) => (n(), p(R, {
            key: a.tag
          }, [
            A.value && m.value.includes(a.tag) ? (n(), j(Se(a.tag), {
              key: 0,
              "catalog-id": e.catalogId,
              "product-ids": JSON.stringify([A.value.product_id]),
              target: "product",
              onNavigate: c(bt)
            }, null, 40, ["catalog-id", "product-ids", "onNavigate"])) : I("", !0)
          ], 64))), 128)),
          r.value?.access.write ? (n(), j(c(B), {
            key: 2,
            type: "button",
            disabled: !v.value.size || P.value,
            onClick: ue,
            severity: "secondary",
            outlined: ""
          }, {
            default: N(() => [
              g(c(q), {
                icon: "tabler:restore",
                "aria-hidden": "true"
              }),
              l[2] || (l[2] = U(" Discard", -1))
            ]),
            _: 1
          }, 8, ["disabled"])) : I("", !0),
          r.value?.access.write ? (n(), j(c(B), {
            key: 3,
            type: "button",
            disabled: !v.value.size || P.value || z.value || T.value.size > 0,
            onClick: ae
          }, {
            default: N(() => [...l[3] || (l[3] = [
              U("Save", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])) : I("", !0)
        ])
      ]),
      A.value && r.value ? (n(), p("div", yi, [
        g(c(Pr), {
          value: $.value,
          "onUpdate:value": l[1] || (l[1] = (a) => je(String(a)))
        }, {
          default: N(() => [
            g(c(Lr), null, {
              default: N(() => [
                (n(!0), p(R, null, J(ee.value, (a) => (n(), j(c(Rr), {
                  key: a.aspect,
                  value: a.aspect
                }, {
                  default: N(() => [
                    U(O(c(X)(a.aspect)), 1)
                  ]),
                  _: 2
                }, 1032, ["value"]))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"]),
        (n(!0), p(R, null, J(se.value, (a) => (n(), p("label", {
          key: a.name,
          class: "row"
        }, [
          f("span", ki, O(c(X)(a.name)), 1),
          g(c(Nr), {
            "model-value": d.value[a.name],
            options: a.members,
            "allow-empty": !1,
            "aria-label": a.name,
            "onUpdate:modelValue": (s) => Te(a.name, s)
          }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])
        ]))), 128))
      ])) : I("", !0),
      C.value ? (n(), p("div", wi, O(C.value), 1)) : I("", !0),
      !A.value || !r.value ? (n(), p("div", _i, "Loading…")) : (n(), p(R, { key: 3 }, [
        E.value.length ? (n(), p("div", Ci, [
          l[4] || (l[4] = U(" Belongs to ", -1)),
          (n(!0), p(R, null, J(E.value, (a, s) => (n(), p(R, {
            key: a.product_id
          }, [
            g(c(B), {
              link: "",
              size: "small",
              class: "pim-sku mono",
              label: a.sku,
              onClick: (k) => c($e)({ name: "product", id: e.catalogId, product: a.product_id })
            }, null, 8, ["label", "onClick"]),
            s < E.value.length - 1 ? (n(), p("span", Si, " › ")) : I("", !0)
          ], 64))), 128))
        ])) : I("", !0),
        f("div", {
          ref_key: "editorEl",
          ref: Ae,
          class: "pim-editor"
        }, [
          f("section", $i, [
            ee.value.length === 0 ? (n(), j(rt, {
              key: 0,
              icon: "tabler:forms",
              title: "No fields at this level",
              hint: "The family sets these fields on another level of the product."
            })) : I("", !0),
            (n(!0), p(R, null, J(ee.value, (a) => (n(), p("section", {
              key: a.aspect,
              class: "pim-aspect",
              "data-aspect": a.aspect
            }, [
              f("header", Ei, [
                f("h3", null, O(c(X)(a.aspect)), 1)
              ]),
              f("div", zi, [
                (n(!0), p(R, null, J(a.attributes, ([s, k]) => (n(), p("div", {
                  key: s,
                  class: Le(["pim-f", ["pim-w-" + k.width, { dirty: v.value.has(M(s)), locked: ce(s) }]])
                }, [
                  f("div", Oi, [
                    f("label", {
                      for: "f-" + k.id
                    }, [
                      U(O(c(X)(s)), 1),
                      re(s).length ? (n(), p("span", {
                        key: 0,
                        class: "pim-req",
                        title: "Required for " + re(s).join(", "),
                        "aria-label": "required for " + re(s).join(", ")
                      }, "*", 8, Ai)) : I("", !0)
                    ], 8, Ti),
                    v.value.has(M(s)) ? (n(), p("span", Ii, "edited")) : ye(s, k) ? (n(), p("span", Pi, O(ye(s, k)), 1)) : I("", !0),
                    v.value.has(M(s)) ? (n(), j(c(B), {
                      key: 2,
                      type: "button",
                      "aria-label": "Revert " + c(X)(s),
                      title: "Revert",
                      disabled: P.value,
                      onClick: (D) => ze(s),
                      class: "revert",
                      text: "",
                      severity: "secondary",
                      size: "small"
                    }, {
                      default: N(() => [
                        g(c(q), { icon: "tabler:arrow-back-up" })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])) : I("", !0)
                  ]),
                  g(pi, {
                    "catalog-id": e.catalogId,
                    revision: h.value,
                    attribute: k,
                    "model-value": ge(s),
                    "editor-tag": Ne(k),
                    "link-tag": Oe(k),
                    disabled: P.value || z.value || ce(s),
                    context: d.value,
                    "detail-tag": ke(k),
                    onValidity: (D) => L(s, D),
                    "onUpdate:modelValue": (D) => xe(s, D)
                  }, null, 8, ["catalog-id", "revision", "attribute", "model-value", "editor-tag", "link-tag", "disabled", "context", "detail-tag", "onValidity", "onUpdate:modelValue"])
                ], 2))), 128))
              ])
            ], 8, Vi))), 128)),
            (n(!0), p(R, null, J(i.value.panels, (a) => (n(), p(R, {
              key: a.tag
            }, [
              m.value.includes(a.tag) ? (n(), p("section", Li, [
                (n(), j(Se(a.tag), {
                  "catalog-id": e.catalogId,
                  "product-id": A.value.product_id,
                  family: A.value.family,
                  onNavigate: c(bt)
                }, null, 40, ["catalog-id", "product-id", "family", "onNavigate"]))
              ])) : I("", !0)
            ], 64))), 128))
          ]),
          f("aside", Ri, [
            f("div", Ni, [
              f("div", ji, [
                g(c(q), { icon: "tabler:history" }),
                l[5] || (l[5] = f("h3", null, "History", -1)),
                g(c(Ce), {
                  severity: "secondary",
                  value: String(ie.value.length)
                }, null, 8, ["value"])
              ]),
              f("div", Ui, [
                me.value ? (n(), p("div", Mi, O(me.value), 1)) : ie.value.length === 0 ? (n(), p("div", Fi, "No changes recorded yet.")) : I("", !0),
                x.value ? (n(), p("div", qi, "Names unavailable: " + O(x.value), 1)) : I("", !0),
                (n(!0), p(R, null, J(ie.value, (a) => (n(), p("div", {
                  key: a.seq + ":" + a.n,
                  class: "pim-history-row"
                }, [
                  f("div", null, [
                    U(O(W(a)), 1),
                    a.ctx ? (n(), p("span", Bi, " · " + O(a.ctx), 1)) : I("", !0)
                  ]),
                  f("div", Hi, [
                    U(O(pe.value[a.actor] ?? c($t)(a.actor, "Person")), 1),
                    a.source ? (n(), p("span", Di, " via " + O(a.source), 1)) : I("", !0),
                    U(" · " + O(c(ao)(a.at)), 1)
                  ])
                ]))), 128))
              ])
            ]),
            f("div", Ji, [
              f("div", Wi, [
                g(c(q), { icon: "tabler:circle-check" }),
                l[6] || (l[6] = f("h3", null, "Readiness", -1)),
                g(c(Ce), {
                  severity: "secondary",
                  value: String(te.value.length)
                }, null, 8, ["value"])
              ]),
              f("div", Ki, [
                A.value.is_item ? te.value.length === 0 ? (n(), p("div", Gi, "No requirement sets.")) : I("", !0) : (n(), p("div", Yi, "Readiness is evaluated on items.")),
                (n(!0), p(R, null, J(te.value, ([a, s]) => (n(), p("div", {
                  key: a,
                  class: "row"
                }, [
                  f("span", {
                    class: Le(["pim-dot", s.length ? "bad" : "ok"])
                  }, null, 2),
                  f("span", null, O(a), 1),
                  f("span", Qi, O(s.length ? s.length + " to fix" : "ready"), 1)
                ]))), 128)),
                te.value.some(([, a]) => a.length) ? (n(), p("ul", Xi, [
                  (n(!0), p(R, null, J(te.value, ([a, s]) => (n(), p(R, { key: a }, [
                    (n(!0), p(R, null, J(s, (k, D) => (n(), p("li", {
                      key: a + D
                    }, O(we(k)), 1))), 128))
                  ], 64))), 128))
                ])) : I("", !0)
              ])
            ])
          ])
        ], 512)
      ], 64))
    ], 64));
  }
}), en = { class: "pim-page" }, tn = /* @__PURE__ */ he({
  __name: "PimApp",
  setup(e) {
    const t = $a(), r = Va();
    function o(h) {
      return String(h ?? "").replace(/^\/+|\/+$/g, "");
    }
    de(() => t.value?.route, (h) => {
      const d = o(h);
      gt.view = rr(d);
    }, { immediate: !0 });
    const i = Oa((h) => {
      r("navigate", { route: h });
    });
    Ee(i);
    const m = F(() => gt.view);
    return (h, d) => (n(), p("div", en, [
      m.value.name === "catalogs" ? (n(), j(Ya, { key: 0 })) : m.value.name === "catalog" ? (n(), j(Bo, {
        key: m.value.id,
        "catalog-id": m.value.id
      }, null, 8, ["catalog-id"])) : (n(), j(Zi, {
        key: m.value.id + m.value.product,
        "catalog-id": m.value.id,
        "product-id": m.value.product
      }, null, 8, ["catalog-id", "product-id"]))
    ]));
  }
}), rn = ':root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset);box-shadow:none}.p-button.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color)!important;outline:none!important;box-shadow:var(--p-focus-ring-shadow)!important}.p-button.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color)!important;outline-offset:var(--p-focus-ring-offset)!important;box-shadow:none!important}.kx-head{display:flex;align-items:center;gap:12px;padding:20px 24px 14px;flex-wrap:wrap}.kx-head-icon{width:40px;height:40px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-head-icon svg{width:22px;height:22px}.kx-head-text{min-width:0}.kx-title{font-size:17px;font-weight:700;color:var(--p-text-color);margin:0}.kx-head-sub{font-size:13px;color:var(--p-text-muted-color);margin:2px 0 0}.kx-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}.kx-shell{flex:1;min-height:0;display:grid;grid-template-columns:var(--kx-rail-width) minmax(0,1fr);background:var(--p-content-background)}.kx-rail{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--p-content-border-color);background:color-mix(in srgb,var(--p-text-color) 2.5%,var(--p-content-background))}.kx-rail-body{flex:1;min-height:0;overflow-y:auto;padding:4px 8px 12px}.kx-main{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}.kx-main-scroll{flex:1;min-height:0;overflow-y:auto;padding:18px 28px 80px 24px;display:flex;flex-direction:column;gap:16px}@media(max-width:760px){.kx-shell{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto minmax(0,1fr)}.kx-rail{max-height:40vh;border-right:none;border-bottom:1px solid var(--p-content-border-color)}.kx-main-scroll{padding:20px 22px 64px}}.kx-railhead{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 12px 10px;border-bottom:1px solid var(--p-content-border-color)}.kx-railhead-title{font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railhead-title b{color:var(--p-text-muted-color);margin-left:4px;font-variant-numeric:tabular-nums}.kx-railhead-acts{display:flex;align-items:center;gap:2px}.kx-railsec+.kx-railsec{border-top:1px solid var(--p-content-border-color)}.kx-railsec-h{display:flex;align-items:center;gap:6px;width:100%;padding:9px 12px 7px;background:none;border:none;cursor:pointer;font:inherit;font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railsec-h:hover{color:var(--p-text-muted-color)}.kx-railsec-chev{width:13px;height:13px;flex:none;transition:transform .15s ease}.kx-railsec:not(.closed) .kx-railsec-chev{transform:rotate(90deg)}.kx-railsec-ic{width:14px;height:14px;flex:none}.kx-railsec-t{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-railsec-h .count{margin-left:auto;color:var(--p-text-muted-color);font-variant-numeric:tabular-nums}.kx-railsec-b{padding:2px 0 8px}.kx-system-tabs.p-tabs{margin-bottom:0;flex:none;min-width:0;border-bottom:1px solid var(--p-content-border-color)}.kx-system-tabs .p-tablist-tab-list{padding-inline:var(--kickside-system-surface-gutter, 24px)}.kx-system-tab-count{padding-inline:6px;border-radius:999px;font-size:inherit;line-height:inherit;background:color-mix(in srgb,currentColor 10%,transparent);font-variant-numeric:tabular-nums}.kx-system-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;min-height:58px;padding:12px var(--kickside-system-surface-gutter, 24px);color:var(--p-text-muted-color);font-size:12.5px}.kx-system-pane{flex:1;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);overflow:auto}.kx-system-tools{grid-row:1;min-width:0}.kx-system-body{grid-row:2;min-width:0;min-height:0;overflow:auto}.kx-system-pane:has(>.kx-system-body>.kx-empty){grid-template-rows:minmax(120px,auto) minmax(0,1fr)}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 18%,transparent)}.kx-btn-danger{background:var(--p-danger-500);color:var(--p-danger-contrast-color);border-color:var(--p-danger-500)}.kx-btn-danger:hover:not(:disabled){filter:brightness(1.07)}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-card{position:relative;display:flex;flex-direction:column;gap:9px;padding:13px;cursor:pointer;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background);transition:border-color .15s,box-shadow .15s,transform .15s}.kx-card:hover{border-color:color-mix(in srgb,var(--p-primary-color) 40%,var(--p-content-border-color));box-shadow:0 6px 20px color-mix(in srgb,var(--p-text-color) 8%,transparent);transform:translateY(-1px)}.kx-card-head{display:flex;align-items:center;gap:10px;min-width:0}.kx-card-id{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}.kx-card-name{font-size:14px;font-weight:700;letter-spacing:-.01em;color:var(--p-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-card-meta{display:flex;gap:6px}.kx-card-desc{font-size:12px;color:var(--p-text-muted-color);line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:17px}.kx-card-actions{position:absolute;top:9px;right:9px;display:flex;gap:3px;opacity:0;transition:opacity .12s;background:var(--p-content-background);border-radius:8px}.kx-card:hover .kx-card-actions,.kx-card:focus-within .kx-card-actions{opacity:1}.kx-card .p-button:not(:disabled):hover{transform:none}.kx-card:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-modal-head-icon{width:38px;height:38px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-modal-head-icon svg{width:20px;height:20px}.kx-modal-head-text{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.kx-modal-head-title{font-size:15.5px;font-weight:700;color:var(--p-text-color);line-height:1.2}.kx-modal-head-sub{font-size:12.5px;font-weight:400;color:var(--p-text-muted-color);line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-notice{display:flex;align-items:flex-start;gap:9px;padding:11px 14px;border-radius:var(--kx-radius-14);font-size:13px;line-height:1.5;background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-notice svg{width:16px;height:16px;flex:none;margin-top:1px}.kx-notice.info svg{color:var(--p-primary-color)}.kx-notice.warn{background:color-mix(in srgb,var(--p-warn-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-warn-500) 30%,transparent)}.kx-notice.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-notice.help{background:color-mix(in srgb,var(--p-help-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-help-500) 30%,transparent)}.kx-notice.warn svg{color:var(--p-warn-500)}.kx-notice.error svg{color:var(--p-danger-500)}.kx-notice.help svg{color:var(--p-help-500)}.kx-notice-action{margin-left:8px;padding:2px 10px;border-radius:var(--kx-radius-8);font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:inherit;border:1px solid currentColor}.kx-notice-action:hover:not(:disabled){background:color-mix(in srgb,currentColor 10%,transparent)}.kx-notice-action:disabled{opacity:.6;cursor:default}.kx-drawer-mask{position:fixed;inset:0;z-index:1000;display:flex;justify-content:flex-end;overflow:clip;background:color-mix(in srgb,var(--p-text-color) 32%,transparent);backdrop-filter:blur(2px)}.kx-drawer{width:min(560px,100%);min-width:0;box-sizing:border-box;height:100%;display:flex;flex-direction:column;background:var(--p-content-background);border-left:1px solid var(--p-content-border-color);box-shadow:-16px 0 50px -12px color-mix(in srgb,var(--p-text-color) 40%,transparent)}.kx-drawer-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid var(--p-content-border-color);flex:none}.kx-drawer-title{display:inline-flex;align-items:center;gap:9px;font-size:15px;font-weight:700;color:var(--p-text-color)}.kx-drawer-title svg{width:18px;height:18px;color:var(--p-primary-color)}.kx-drawer-b{flex:1;min-height:0;overflow-y:auto;padding:20px 20px 36px}.kx-drawer-enter-active,.kx-drawer-leave-active{transition:opacity .22s ease}.kx-drawer-enter-active .kx-drawer,.kx-drawer-leave-active .kx-drawer{transition:transform .26s cubic-bezier(.4,0,.2,1)}.kx-drawer-enter-from,.kx-drawer-leave-to{opacity:0}.kx-drawer-enter-from .kx-drawer,.kx-drawer-leave-to .kx-drawer{transform:translate(100%)}.kx-modal-mask{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;padding:20px;background:color-mix(in srgb,var(--p-text-color) 45%,transparent)}.kx-modal{width:min(460px,100%);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-14);overflow:hidden;box-shadow:0 20px 60px color-mix(in srgb,var(--p-text-color) 28%,transparent)}.kx-modal-h{display:flex;align-items:center;gap:11px;padding:14px 16px 4px}.kx-modal-h-ico{width:34px;height:34px;flex:none;display:grid;place-items:center;border-radius:var(--kx-radius-14);background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-modal.danger .kx-modal-h-ico{background:color-mix(in srgb,var(--p-danger-500) 14%,transparent);color:var(--p-danger-500)}.kx-modal-h-ico svg{width:17px;height:17px}.kx-modal-h-text{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}.kx-modal-h-title{font-size:14px;font-weight:700;color:var(--p-text-color)}.kx-modal-h-sub{font-size:12px;color:var(--p-text-muted-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-modal-body{padding:8px 16px 14px;font-size:13px;line-height:1.55;color:var(--p-text-muted-color)}.kx-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-modal-enter-active,.kx-modal-leave-active{transition:opacity .18s ease}.kx-modal-enter-from,.kx-modal-leave-to{opacity:0}.kx-empty{text-align:center;padding:44px 24px;display:flex;flex-direction:column;align-items:center;gap:8px}.kx-empty-ico{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);color:var(--p-primary-color);margin-bottom:4px}.kx-empty-ico svg{width:28px;height:28px}.kx-empty-title{font-size:15px;font-weight:700;color:var(--p-text-color);margin:0}.kx-empty-sub{font-size:13px;color:var(--p-text-muted-color);max-width:380px;margin:0}.kx-empty>.p-button{margin-top:6px}.kx-empty-actions{display:flex;gap:8px;margin-top:6px}.kx-loading{display:flex;align-items:center;gap:8px;color:var(--p-text-muted-color);font-size:13px;padding:24px}.kx-err{margin:0 20px 8px;padding:9px 12px;border-radius:10px;font-size:13px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color)}.kx-err.inline{margin:12px 0 0}.kx-empty.kx-empty-spacious{padding:60px 24px;gap:9px}.kx-empty-spacious .kx-empty-ico{width:58px;height:58px;margin-bottom:5px}.kx-empty-spacious .kx-empty-ico svg{width:27px;height:27px}.kx-empty-spacious .kx-empty-title{font-size:14.5px}.kx-empty-spacious .kx-empty-sub{font-size:12.5px;max-width:360px;line-height:1.55}.kx-empty-ico.primary{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);border:1px solid color-mix(in srgb,var(--p-primary-color) 28%,transparent)}.kx-empty-ico.muted{background:var(--kx-surface-2);color:color-mix(in srgb,var(--p-text-color) 45%,transparent);border:1px solid var(--p-content-border-color)}.kx-empty>.kx-empty-cta{margin-top:8px;padding-inline:16px}.kx-loading.kx-loading-centered{flex:1;display:grid;place-items:center;padding:64px 20px}.kx-loading-inner{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:13px}.kx-loading-inner svg{width:24px;height:24px}.kx-tag-sm,.kx-tag-sm.kx-tag-sm{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:var(--kx-radius-tag, 6px);font-size:10.5px;font-weight:600;line-height:1.5;white-space:nowrap}.kx-tag-sm svg,.kx-tag-sm.kx-tag-sm svg{width:12px;height:12px}.kx-tag-caps,.kx-tag-caps.kx-tag-caps{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:var(--kx-radius-tag, 6px);font-size:9px;font-weight:700;line-height:1.5;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.kx-tag-caps svg,.kx-tag-caps.kx-tag-caps svg{width:11px;height:11px}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;height:100%;min-height:0;container:pim-host / inline-size;color:var(--p-text-color);font-family:var(--kx-font-body);font-size:13px;line-height:1.45;--pim-gutter: var(--kickside-system-surface-gutter, 24px)}*,*:before,*:after{box-sizing:border-box}:host>div{height:100%;min-height:0}.muted{color:var(--p-text-muted-color)}.small{font-size:12px}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px}code.mono{padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--p-text-color) 7%,transparent)}.pim-one-line{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.row{display:flex;align-items:center;gap:10px;min-width:0}.pim-stack{display:grid;gap:14px;min-width:0}.pim-stack.tight{gap:6px}.pim-interactive{appearance:none;border:0;border-radius:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer;padding:0}.pim-sku.p-button{max-width:100%;padding:0}.pim-sku .p-button-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-page{height:100%;overflow-y:auto;padding-bottom:32px}.kx-head-text{flex:1;min-width:0}.kx-head-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-head-actions .search{width:200px}.pim-title-line{display:flex;align-items:center;gap:8px;min-width:0}.pim-title-line>.kx-title{flex:0 1 auto}.pim-title-line>code,.pim-title-line>.p-tag{flex:none}.pim-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-toolbar .p-select{min-width:150px}.pim-toolbar-end{display:flex;gap:4px;margin-left:auto}.pim-page>.pim-table,.pim-page>.pim-editor,.pim-page>.kx-err,.pim-page>.kx-loading{margin:0 var(--pim-gutter) 20px}.pim-more{display:flex;justify-content:center;padding:0 var(--pim-gutter) 20px}.pim-entity-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;padding:4px var(--pim-gutter) 24px}.pim-entity-card{position:relative;padding:0;min-width:0}.pim-card-open{display:grid;gap:8px;width:100%;min-width:0;padding:16px}.pim-card-settings{position:absolute;right:10px;top:12px}.pim-card-heading{display:flex;align-items:center;gap:12px;padding-right:32px;min-width:0}.pim-card-icon{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:10px;color:var(--p-primary-color);background:var(--kx-wash-primary)}.pim-card-desc,.pim-card-meta{font-size:12px;color:var(--p-text-muted-color)}.pim-grid-empty{grid-column:1 / -1}.pim-table{border:1px solid var(--p-content-border-color);border-radius:14px;overflow:auto;min-width:0}.pim-grid{width:100%;border-collapse:collapse}.pim-grid th{text-align:left;font-size:12px;font-weight:600;color:var(--p-text-muted-color);white-space:nowrap}.pim-grid th,.pim-grid td{height:44px;max-width:280px;padding:0 12px;border-bottom:1px solid var(--p-content-border-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}.pim-grid tbody tr:hover{background:var(--kx-overlay-hover)}.pim-grid tr:last-child td{border-bottom:0}.pim-grid .num{text-align:right;font-variant-numeric:tabular-nums}.pim-grid .pim-select-col{width:44px}.pim-table-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 12px 6px 16px;border-top:1px solid var(--p-content-border-color);color:var(--p-text-muted-color);font-size:12px}.pim-selection{display:flex;align-items:center;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-column-group h3{margin:12px 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-column-option{display:flex;align-items:center;gap:8px;padding:6px 0}.pim-scope-filters-row{padding:0 var(--pim-gutter) 12px}.pim-scope-filters{padding:16px;margin-bottom:12px}.pim-scope-filters h2{margin:0 0 12px}.pim-filter-clear{justify-self:start}.pim-dialog{width:min(480px,calc(100vw - 32px))}.pim-dialog-actions{display:flex;justify-content:flex-end;gap:8px}.kx-err.inline{margin:0}.pim-editor{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}.pim-product-form{border:1px solid var(--p-content-border-color);border-radius:14px;min-width:0}.pim-aspect{padding:14px 20px 18px;border-top:1px solid var(--p-content-border-color)}.pim-aspect:first-child{border-top:0}.pim-aspect-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}.pim-aspect-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-fields{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px 16px}.pim-f{grid-column:span 6;display:grid;gap:4px;align-content:start;min-width:0;position:relative}.pim-f.pim-w-full{grid-column:1 / -1}.pim-f.pim-w-half{grid-column:span 6}.pim-f.pim-w-third{grid-column:span 4}.pim-f.pim-w-quarter{grid-column:span 3}.pim-f-label{display:flex;align-items:center;gap:8px;min-width:0;min-height:22px;font-size:11.5px;line-height:17px}.pim-f-label label{font-weight:680;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pim-f-label .pim-req{margin-left:2px;color:var(--p-warn-500);font-weight:600;cursor:help}.pim-f-note{margin-left:auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:color-mix(in srgb,var(--p-text-muted-color) 80%,transparent)}.pim-f-note.on{color:var(--p-primary-color)}.pim-f.dirty:before{content:"";position:absolute;left:-10px;top:22px;bottom:0;width:2px;border-radius:2px;background:var(--p-primary-color)}.pim-f .p-inputtext,.pim-f .p-textarea,.pim-f .p-select,.pim-f .p-inputnumber,.pim-f .p-autocomplete{width:100%;min-width:0}.pim-quantity{display:grid;grid-template-columns:minmax(0,1fr) 96px;gap:8px}.pim-choices{display:flex;flex-wrap:wrap;gap:6px 12px}.pim-picker{display:grid;gap:8px}.pim-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.pim-extension-panel{border-top:1px solid var(--p-content-border-color)}.pim-lineage{display:flex;align-items:center;gap:6px;padding:0 var(--pim-gutter) 12px}.pim-card-body{padding:10px 16px}.pim-card-body.pad{padding:14px 16px}.pim-group-head{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.pim-group-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-group-head svg{width:16px;height:16px;color:var(--p-text-muted-color)}.pim-findings{margin:0;padding-left:16px}.pim-history-row{display:grid;gap:2px;padding:6px 0;border-bottom:1px solid var(--p-content-border-color);min-width:0}.pim-history-row>div{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-history-row:last-child{border-bottom:0}.pim-dot{flex:none;width:10px;height:10px;border-radius:999px;background:color-mix(in srgb,var(--p-text-color) 16%,transparent)}.pim-dot.ok{background:var(--p-success-500)}.pim-dot.bad{background:var(--p-danger-500)}@container pim-host (max-width: 1100px){.pim-editor{grid-template-columns:minmax(0,1fr)}.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:span 6}}@container pim-host (max-width: 720px){.pim-f,.pim-f.pim-w-half,.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:1 / -1}.kx-head-actions{width:100%;margin-left:0}.kx-head-actions .search{flex:1 1 auto;width:auto;min-width:0}.pim-toolbar-end{margin-left:0}.pim-entity-grid{grid-template-columns:minmax(0,1fr)}.pim-aspect{padding-inline:14px}}', an = { props: { type: "object", properties: { route: { type: "string", default: "", description: "Address inside the pages: empty for the catalogs, a catalog id, or <catalog>/p/<product> for a product." } } } }, on = {
  wippy: an
};
class lr extends za {
  static get wippyConfig() {
    return {
      propsSchema: on.wippy.props,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: rn
    };
  }
  static get vueConfig() {
    return { rootComponent: tn, plugins: [Zr] };
  }
}
async function zn() {
  return lr;
}
Vr(import.meta.url, lr);
export {
  zn as webComponent
};
