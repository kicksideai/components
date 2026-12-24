import yr from "primevue/config";
import kr from "primevue/contextmenu";
import wr from "primevue/menu";
import Cr from "primevue/portal";
import { renderSlot as ot, createCommentVNode as T, h as _r, Teleport as Sr, ref as w, inject as _t, onMounted as De, onUnmounted as Pe, watch as he, createApp as $r, reactive as Vr, defineComponent as _e, openBlock as n, createElementBlock as p, createElementVNode as f, normalizeClass as xe, createVNode as y, unref as c, toDisplayString as V, createTextVNode as U, createBlock as L, createSlots as Gt, withCtx as j, computed as R, Fragment as A, renderList as H, withDirectives as Er, vShow as zr, resolveDynamicComponent as ge, withModifiers as Qt, resolveComponent as Or } from "vue";
import { addCollection as Tr, Icon as F } from "@iconify/vue";
import { config as Tt, addIcons as Ir, on as We, applyThemeMode as Ye, host as Zt, hostCss as Ar, loadCss as Pr, api as ct, loadByTagName as Nr, define as Lr } from "@wippy-fe/proxy";
import { getActivePinia as Rr, createPinia as jr, setActivePinia as Mr } from "pinia";
import Ce from "primevue/inputtext";
import q from "primevue/button";
import Ur from "primevue/drawer";
import Fr from "primevue/dialog";
import Ue from "primevue/tag";
import It from "primevue/checkbox";
import Be from "primevue/select";
import qr from "primevue/message";
import Br from "primevue/tabs";
import Dr from "primevue/tablist";
import Hr from "primevue/tab";
import Jr from "primevue/selectbutton";
import Wr from "primevue/autocomplete";
import At from "primevue/textarea";
import Kr from "primevue/toggleswitch";
import Yr from "primevue/multiselect";
const Gr = "data-wippy-overlay-layer";
function Xt() {
  return typeof window < "u" && typeof window.document < "u";
}
function er() {
  return Xt() && typeof HTMLElement < "u" && "popover" in HTMLElement.prototype;
}
function Qr() {
  return er() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("anchor-name: --a") && CSS.supports("position-area", "bottom span-right") && CSS.supports("position-try-fallbacks", "flip-block") && CSS.supports("min-width", "min(anchor-size(width), 100vw)") && CSS.supports("max-width", "stretch");
}
const Zr = /\bp-(?:select|multiselect|treeselect|cascadeselect)-overlay\b/;
let Xr = 0;
const at = /* @__PURE__ */ new WeakMap();
function Pt(e, t) {
  const r = e.style;
  r.setProperty("position", "fixed", "important"), r.setProperty("inset", "auto", "important"), r.setProperty("margin", "0", "important"), r.setProperty("position-anchor", t), r.setProperty("position-area", "bottom span-right"), r.setProperty("position-try-fallbacks", "flip-block, flip-inline, flip-block flip-inline"), r.setProperty("min-width", "min(anchor-size(width), 100vw)", "important"), r.setProperty("max-width", "stretch", "important");
}
function eo(e, t) {
  if (!Zr.test(e.className))
    return;
  const r = e.style.cssText;
  Pt(e, t), e.getAttribute("popover") !== "manual" && e.setAttribute("popover", "manual");
  try {
    e.matches(":popover-open") || e.showPopover();
  } catch {
  }
  if (!e.matches(":popover-open")) {
    e.removeAttribute("popover"), e.style.cssText = r;
    return;
  }
  if (!at.has(e)) {
    const a = new MutationObserver(() => {
      const i = e.style;
      (i.top !== "auto" || i.left !== "auto" || i.margin !== "0px" || i.getPropertyPriority("top") !== "important" || i.getPropertyPriority("left") !== "important" || i.getPropertyPriority("margin") !== "important" || i.getPropertyPriority("min-width") !== "important" || i.maxWidth !== "stretch" || i.getPropertyPriority("max-width") !== "important") && Pt(e, t);
    });
    a.observe(e, { attributes: !0, attributeFilter: ["style"] }), at.set(e, a);
  }
}
function St(e) {
  const t = at.get(e);
  t && (t.disconnect(), at.delete(e));
}
function to(e) {
  const t = e && typeof e.getRootNode == "function" ? e.getRootNode() : null;
  return t instanceof ShadowRoot ? t : null;
}
function ht(e) {
  e.style.top = "0px", e.style.left = "0px";
  const t = e.getBoundingClientRect();
  e.style.top = `${-window.scrollY - t.top}px`, e.style.left = `${-window.scrollX - t.left}px`;
}
const it = /* @__PURE__ */ new Set(), $t = /* @__PURE__ */ new WeakMap();
let Nt = !1, gt = !1;
const Lt = ["w-theme-dark", "w-theme-light"], Ge = "data-wippy-theme-root", xt = /* @__PURE__ */ new WeakMap();
function ro(e) {
  const t = [];
  let r = e ? e.parentNode : null;
  for (; r && r.nodeType === 1; )
    t.push(r), r = r.parentNode;
  return t;
}
function oo(e, t, r) {
  const a = [...ro(t), r.host], i = () => {
    let u;
    for (const m of a) {
      if (Lt.some((h) => m.classList.contains(h))) {
        u = m;
        break;
      }
      if (m.hasAttribute(Ge))
        break;
    }
    for (const m of Lt)
      e.classList.toggle(m, !!(u && u.classList.contains(m)));
    u ? e.setAttribute(Ge, "") : e.removeAttribute(Ge);
  };
  i();
  const d = new MutationObserver(i);
  for (const u of a)
    d.observe(u, { attributes: !0, attributeFilter: ["class", Ge] });
  xt.set(e, d);
}
function tr(e) {
  xt.get(e)?.disconnect(), xt.delete(e);
}
function ao() {
  gt = !1;
  for (const e of it) {
    if (!e.isConnected) {
      for (const t of Array.from(e.children))
        t instanceof HTMLElement && St(t);
      it.delete(e), $t.get(e)?.disconnect(), tr(e);
      continue;
    }
    e.childElementCount > 0 && ht(e);
  }
}
function Rt() {
  gt || (gt = !0, requestAnimationFrame(ao));
}
function io(e) {
  const t = document.createElement("div");
  t.setAttribute(Gr, "");
  const r = er();
  if (t.style.cssText = r ? "position:fixed;width:0 !important;height:0 !important;margin:0 !important;border:0 !important;padding:0 !important;background:transparent !important;color:inherit !important;overflow:visible !important;" : "position:fixed;top:0;left:0;width:0;height:0;", r && t.setAttribute("popover", "manual"), e.appendChild(t), r) {
    try {
      t.showPopover();
    } catch {
    }
    t.matches(":popover-open") || (t.removeAttribute("popover"), t.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;");
  }
  ht(t);
  const a = new MutationObserver((i) => {
    const d = t.__wippyAnchorName;
    for (const u of i) {
      if (d)
        for (const m of Array.from(u.addedNodes))
          m instanceof HTMLElement && eo(m, d);
      for (const m of Array.from(u.removedNodes))
        m instanceof HTMLElement && St(m);
    }
    t.isConnected && t.childElementCount > 0 && ht(t);
  });
  return a.observe(t, { childList: !0 }), $t.set(t, a), it.add(t), Nt || (Nt = !0, window.addEventListener("scroll", Rt, { capture: !0, passive: !0 }), window.addEventListener("resize", Rt, { passive: !0 })), t;
}
function jt(e) {
  if (!(!e.hostRoot || e.layer) && (e.layer = io(e.hostRoot), oo(e.layer, e.$el, e.hostRoot), Qr())) {
    const t = e.$el ? e.$el.parentElement : null;
    t && (e.anchorName = `--wippy-a-${++Xr}`, e.anchorTrigger = t, t.style.setProperty("anchor-name", e.anchorName), e.layer.__wippyAnchorName = e.anchorName);
  }
}
function Mt(e) {
  if (e.anchorTrigger && (e.anchorTrigger.style.removeProperty("anchor-name"), e.anchorTrigger = null), e.anchorName = null, e.layer) {
    for (const t of Array.from(e.layer.children))
      t instanceof HTMLElement && St(t);
    it.delete(e.layer), $t.get(e.layer)?.disconnect(), tr(e.layer), e.layer.remove(), e.layer = null;
  }
}
let Ut = !1;
function no() {
  if (Ut)
    return;
  const e = wr;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), a = this.container && !r.includes(this.container), i = !(this.target && r.includes(this.target));
      this.overlayVisible && a && i ? this.hide() : !this.popup && a && i && (this.focusedOptionIndex = -1);
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, Ut = !0);
}
let Ft = !1;
function so() {
  if (Ft)
    return;
  const e = kr;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), a = this.container && !r.includes(this.container), i = this.visible ? !(this.target && r.includes(this.target)) : !0;
      a && i && this.hide();
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, Ft = !0);
}
let qt = !1;
function lo() {
  if (qt)
    return;
  qt = !0;
  const e = Cr;
  e.computed = e.computed || {}, e.computed.inline = function() {
    return !!this.disabled || this.appendTo === "self";
  }, e.computed.resolvedTarget = function() {
    return this.appendTo == null || this.appendTo === "body" ? this.hostRoot ? this.layer : document.body : this.appendTo;
  }, e.data = function() {
    return { mounted: !1, hostRoot: null, layer: null, anchorName: null, anchorTrigger: null };
  }, e.mounted = function() {
    Xt() && (this.hostRoot = to(this.$el), this.mounted = !0, this.hostRoot && (this.inline || jt(this), this.$watch("inline", (t) => {
      t ? Mt(this) : jt(this);
    })));
  }, e.render = function() {
    return this.inline ? ot(this.$slots, "default", { key: 0 }) : this.mounted ? _r(Sr, { key: 1, to: this.resolvedTarget || document.body }, [
      ot(this.$slots, "default")
    ]) : T("", !0);
  }, e.unmounted = function() {
    Mt(this);
  };
}
const co = {
  install: (e) => {
    no(), so(), lo(), e.use(yr, { theme: "none" });
  }
};
var bt = "data-wippy-visible";
function Bt(e) {
  const t = e.getAttribute(bt);
  return t === "true" ? !0 : t === "false" ? !1 : null;
}
var po = Object.defineProperty, rr = (e) => {
  throw TypeError(e);
}, uo = (e, t, r) => t in e ? po(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, J = (e, t, r) => uo(e, typeof t != "symbol" ? t + "" : t, r), or = (e, t, r) => t.has(e) || rr("Cannot " + r), mo = (e, t, r) => (or(e, t, "read from private field"), r ? r.call(e) : t.get(e)), vo = (e, t, r) => t.has(e) ? rr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), fo = (e, t, r, a) => (or(e, t, "write to private field"), t.set(e, r), r), ho = [
  "themeConfigUrl",
  "primeVueCssUrl",
  "markdownCssUrl",
  "iframeCssUrl"
], go = [
  ":where([data-wippy-theme-root]).w-theme-light",
  ":where([data-wippy-theme-root]).w-theme-dark"
].join(`,
`);
function Dt(e) {
  const t = e.startsWith("--") ? e : `--${e}`;
  return /^--[-\w\u0080-\uFFFF]+$/.test(t) ? t : null;
}
function xo(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (r)
      for (const [a, i] of Object.entries(r)) {
        if ((a === "@light" || a === "@dark") && i && typeof i == "object") {
          for (const [u, m] of Object.entries(i)) {
            const h = typeof m == "string" ? Dt(u) : null;
            h && t.add(h);
          }
          continue;
        }
        const d = typeof i == "string" ? Dt(a) : null;
        d && t.add(d);
      }
  return [...t].sort();
}
function bo(e) {
  if (e.length === 0)
    return "";
  const t = e.map((r) => `  ${r}: inherit;`).join(`
`);
  return `${go} {
${t}
}`;
}
function yo(e, t) {
  const r = bo(t);
  r && ar(e, r, "@wippy-fe/css-variables-bridge");
}
function ko(e, t) {
  const a = (t ?? ho).map(async (i) => {
    const d = Ar[i];
    if (!d)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${i}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await Pr(d);
    } catch (u) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${i}" (${d}):`, u), null;
    }
  });
  return Promise.all(a).then((i) => {
    for (const d of i) {
      if (!d)
        continue;
      const u = document.createElement("style");
      u.textContent = d, u.setAttribute("role", "@wippy-fe/host-css"), e.appendChild(u);
    }
  });
}
function wo(e, t) {
  const r = document.createElement("style");
  r.textContent = t, e.appendChild(r);
}
function ar(e, t, r) {
  if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype) {
    const i = new CSSStyleSheet();
    i.replaceSync(t), e.adoptedStyleSheets = [...e.adoptedStyleSheets, i];
    return;
  }
  const a = document.createElement("style");
  a.setAttribute("role", r), a.textContent = t, e.appendChild(a);
}
function Co(e, t) {
  ar(e, t, "@wippy-fe/custom-css");
}
function ir(e) {
  return e.__wippyHost ?? null;
}
function _o(e) {
  return e.replace(/-([a-z])/g, (t, r) => r.toUpperCase());
}
function So(e, t, r) {
  switch (r.type) {
    case "string":
      return { value: t };
    case "number": {
      const a = Number.parseFloat(t);
      return Number.isNaN(a) ? { value: void 0, error: `Invalid ${e}: expected a number` } : { value: a };
    }
    case "integer": {
      const a = Number.parseInt(t, 10);
      return Number.isNaN(a) ? { value: void 0, error: `Invalid ${e}: expected an integer` } : { value: a };
    }
    case "boolean":
      return { value: t !== "false" };
    case "array":
    case "object":
      try {
        const a = JSON.parse(t);
        return r.type === "array" && !Array.isArray(a) ? { value: void 0, error: `Invalid ${e}: expected a JSON array` } : { value: a };
      } catch {
        return { value: void 0, error: `Invalid ${e}: must be valid JSON` };
      }
    default:
      return { value: t };
  }
}
function vt(e, t) {
  const r = {}, a = [];
  for (const [i, d] of Object.entries(t.properties)) {
    const u = e.getAttribute(i), m = _o(i);
    if (u === null) {
      d.default !== void 0 && (r[m] = d.default);
      continue;
    }
    const h = So(i, u, d);
    h.error ? a.push(h.error) : r[m] = h.value;
  }
  return { props: r, errors: a };
}
var $o = class {
  constructor(e, t) {
    J(this, "_props"), J(this, "_errors"), J(this, "_content"), J(this, "_hostVisibility"), J(this, "_propsListeners", /* @__PURE__ */ new Set()), J(this, "_contentListeners", /* @__PURE__ */ new Set()), J(this, "_hostVisibilityListeners", /* @__PURE__ */ new Set()), J(this, "_disposed", !1), J(this, "_emitToDom"), J(this, "props"), J(this, "events"), J(this, "content"), J(this, "hostVisibility"), this._props = e.props, this._errors = e.errors, this._content = e.content, this._hostVisibility = e.hostVisibility, this._emitToDom = t;
    const r = this;
    this.props = {
      get value() {
        return r._props;
      },
      get errors() {
        return r._errors;
      },
      subscribe(a, i) {
        return r._subscribeProps(a, i);
      }
    }, this.events = {
      emit(a, i) {
        r._disposed || r._emitToDom(a, i);
      }
    }, this.content = e.hasContent ? {
      get value() {
        return r._content;
      },
      subscribe(a, i) {
        return r._subscribeContent(a, i);
      }
    } : null, this.hostVisibility = {
      get value() {
        return r._hostVisibility;
      },
      subscribe(a, i) {
        return r._subscribeHostVisibility(a, i);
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
}, Xe, Vo = class extends HTMLElement {
  constructor() {
    super(), J(this, "_internals"), J(this, "_contentObserver", null), J(this, "_initialized", !1), J(this, "_container", null), vo(this, Xe, null), J(this, "_attachment", 0), J(this, "_reactive", null), J(this, "_lastProps", null), J(this, "_lastErrors", []), J(this, "_lastContent", null), J(this, "_themeUnsub", null), J(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = Bt(this);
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
    return [.../* @__PURE__ */ new Set([...t, ...r, bt])];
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
    return ir(this);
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
      let r, a;
      if (this._lastProps !== null)
        r = this._lastProps, a = this._lastErrors;
      else {
        const d = vt(this, e.propsSchema);
        e.validateProps && d.errors.push(...e.validateProps(d.props)), r = d.props, a = d.errors, this._lastProps = r, this._lastErrors = a;
      }
      const i = t ? this._lastContent ?? this._extractContent(e.contentTemplate) : null;
      t && this._lastContent === null && (this._lastContent = i), this._reactive = new $o(
        { props: r, errors: a, content: i, hasContent: t, hostVisibility: this._hostVisible },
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
      const t = this.constructor.wippyConfig, r = this._initialized, a = mo(this, Xe) ?? fo(this, Xe, this.shadowRoot ?? this.attachShadow({ mode: t.shadowMode ?? "open" }));
      let i;
      if (this._container)
        i = this._container;
      else {
        if (this.onInit(a), e !== this._attachment)
          return;
        t.inlineCss && wo(a, t.inlineCss);
        try {
          const N = Tt?.theming, E = xo(
            N?.global?.cssVariables,
            N?.children?.cssVariables
          );
          yo(a, E);
        } catch {
        }
        if (t.customCss !== !1)
          try {
            const N = Tt?.theming, E = [N?.global?.customCSS, N?.children?.customCSS].filter(Boolean).join(`
`);
            E && Co(a, E);
          } catch {
          }
        (t.hostCssKeys === void 0 || t.hostCssKeys.length > 0) && ko(a, t.hostCssKeys), i = document.createElement("div"), i.setAttribute("data-wippy-theme-root", "");
        const _ = t.containerClasses ?? [];
        _.length > 0 && i.classList.add(..._), a.appendChild(i), this._container = i, Ir(Tr);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = We("@theme", (_) => this._applyTheme(_)));
      const { props: d, errors: u } = vt(this, t.propsSchema);
      t.validateProps && u.push(...t.validateProps(d));
      const m = d;
      this._lastProps = m, this._lastErrors = u;
      let h = null;
      if (t.contentTemplate && (h = this._extractContent(t.contentTemplate), this._lastContent = h, this._contentObserver = new MutationObserver(() => {
        const _ = this._extractContent(t.contentTemplate);
        this._lastContent = _, this._reactive?.notifyContent(_), this.onContentChanged(_);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(a, i, m, u, h, r), e !== this._attachment)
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
  _applyTheme(e = Zt.getThemeMode?.()) {
    Ye(e, this), this._container && Ye(e, this._container);
  }
  disconnectedCallback() {
    const e = ++this._attachment;
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), Ye("auto", this), this._container && Ye("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), e === this._attachment && (this.emitEvent("unload"), e === this._attachment && (this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus));
  }
  attributeChangedCallback(e, t, r) {
    if (t === r)
      return;
    if (e === bt) {
      const m = this._hostVisible, h = Bt(this);
      if (h === m)
        return;
      this._hostVisible = h, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(h, m), this.onHostVisibilityChanged(h, m));
      return;
    }
    const a = this.constructor.wippyConfig, { props: i, errors: d } = vt(this, a.propsSchema);
    a.validateProps && d.push(...a.validateProps(i));
    const u = i;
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
Xe = /* @__PURE__ */ new WeakMap();
function Eo(e) {
  return e.__wippyHostBus ?? null;
}
function zo(e) {
  return e.dataset.wippyPanelId ?? null;
}
var Oo = Object.defineProperty, To = (e, t, r) => t in e ? Oo(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, we = (e, t, r) => To(e, typeof t != "symbol" ? t + "" : t, r);
function Ht(e, t, r) {
  const a = e.createElement("div"), i = r ? t.failed : t.loading;
  a.dataset.lazyState = r ? "failed" : "loading", a.setAttribute("role", r ? "alert" : "status"), a.setAttribute("aria-label", i), a.style.cssText = "display:grid;place-items:center;text-align:center;";
  const d = t.surface === "page";
  if (a.style.cssText += d ? "block-size:100%;min-block-size:0;" : "min-block-size:2rem;font-size:.875rem;", r)
    a.style.color = "var(--p-danger-500, currentColor)", a.textContent = !d && t.iconOnly ? "⚠" : i, !d && t.iconOnly && (a.title = i);
  else {
    const u = e.createElement("style");
    u.textContent = '@media (prefers-reduced-motion: no-preference) { [data-lazy-state="loading"] > [data-wippy-spinner] { animation: wippy-lazy-spin 1s linear infinite; } } @keyframes wippy-lazy-spin { to { transform: rotate(1turn); } }';
    const m = e.createElement("span");
    m.dataset.wippySpinner = "", m.setAttribute("aria-hidden", "true"), m.style.cssText = "display:block;box-sizing:border-box;inline-size:1em;block-size:1em;border:2px solid var(--p-surface-300, currentColor);border-top-color:var(--p-primary-color, currentColor);border-radius:50%;", m.style.fontSize = d ? "2rem" : "1em", a.append(u, m);
  }
  return a;
}
var nr = /* @__PURE__ */ Symbol("wippy:emit"), sr = /* @__PURE__ */ Symbol("wippy:props"), Io = /* @__PURE__ */ Symbol("wippy:props_error"), Ao = /* @__PURE__ */ Symbol("wippy:content"), Po = /* @__PURE__ */ Symbol("wippy:panel-id"), No = /* @__PURE__ */ Symbol("wippy:layout-bus"), Lo = /* @__PURE__ */ Symbol("wippy:host"), lr = /* @__PURE__ */ Symbol("wippy:host-visibility");
function Ro() {
  const e = _t(sr);
  if (!e)
    throw new Error("useProps() must be called inside a WippyVueElement");
  return e;
}
function jo() {
  const e = _t(nr);
  if (!e)
    throw new Error("useEvents() must be called inside a WippyVueElement");
  return e;
}
function Mo() {
  const e = _t(lr);
  if (!e)
    throw new Error("useHostVisibility() must be called inside a WippyVueElement");
  return e;
}
function pt(e) {
  const t = Mo();
  let r = !1, a = null, i = !1;
  function d() {
    if (a)
      return i = !0, a;
    let u;
    try {
      u = Promise.resolve(e());
    } catch (h) {
      u = Promise.reject(h);
    }
    const m = u.finally(() => {
      if (a === m && (a = null, r && i))
        return i = !1, d();
    });
    return a = m, m;
  }
  return De(() => (r = !0, d())), Pe(() => {
    r = !1, i = !1;
  }), he(t, (u, m) => {
    if (r && m === !1 && u === !0)
      return d();
  }), t;
}
var Qe = /* @__PURE__ */ new WeakMap();
function Jt(e, t) {
  const r = Qe.get(e);
  if (r)
    return r;
  const a = Promise.resolve().then(t);
  return Qe.set(e, a), a.catch(() => {
    Qe.get(e) === a && Qe.delete(e);
  }), a;
}
var Uo = class extends Vo {
  constructor() {
    super(...arguments), we(this, "_vueApp", null), we(this, "_mountingApp", !1), we(this, "_mountState", "idle"), we(this, "_feedback", null), we(this, "_propsRef", w({})), we(this, "_errorsRef", w([])), we(this, "_contentRef", w(null)), we(this, "_hostVisibilityRef", w(null)), we(this, "_bridgeAbort", null);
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
    e.mountLifecycle && !e.rootComponent && e.lazyConfig && await Jt(this, e.lazyConfig);
  }
  /** Undefined on configurations that use only the legacy load event. */
  get wippyMountState() {
    return this.constructor.vueConfig.mountLifecycle ? this._mountState : void 0;
  }
  onMount(e, t, r, a, i, d) {
    const u = this.constructor, m = u.vueConfig, h = new AbortController();
    this._bridgeAbort = h;
    const _ = () => !h.signal.aborted && this._bridgeAbort === h;
    this._mountState = "mounting", this._propsRef.value = r, this._errorsRef.value = a, this._contentRef.value = i ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const E of a)
      if (this.emitEvent("invalid", { message: E }), !_())
        return;
    this.reactive.props.subscribe((E, I) => {
      this._propsRef.value = E, this._errorsRef.value = [...I];
      for (const b of I)
        this.emitEvent("invalid", { message: b });
    }, { signal: h.signal }), this.reactive.content && this.reactive.content.subscribe((E) => {
      this._contentRef.value = E;
    }, { signal: h.signal }), this.reactive.hostVisibility.subscribe((E) => {
      this._hostVisibilityRef.value = E;
    }, { signal: h.signal });
    const N = (E) => {
      if (!_())
        return;
      const I = Rr(), b = $r(E.rootComponent);
      let O = !1, k = !1, z, S;
      this._mountingApp = !0;
      try {
        const ee = jr();
        if (E.piniaPlugins)
          for (const P of E.piniaPlugins)
            ee.use(P);
        b.use(ee);
        for (const P of E.plugins ?? [])
          b.use(P);
        if (b.provide(sr, this._propsRef), b.provide(Io, this._errorsRef), b.provide(nr, this.emitEvent.bind(this)), b.provide(Ao, this._contentRef), b.provide(lr, this._hostVisibilityRef), b.provide(Po, zo(this)), b.provide(No, Eo(this)), b.provide(Lo, ir(this)), E.providers?.(b, this), !_())
          return;
        if (S = b.config.errorHandler, m.mountLifecycle && (b.config.errorHandler = (P, re, Y) => {
          k || (z = P), k = !0, S?.(P, re, Y);
        }), b.mount(t), O = !0, k)
          throw z;
        _() && (this._vueApp = b);
      } finally {
        m.mountLifecycle && O && (b.config.errorHandler = S);
        try {
          O && (k || !_()) && b.unmount();
        } finally {
          Mr(I), this._mountingApp = !1;
        }
      }
      m.mountLifecycle && queueMicrotask(() => {
        _() && this.isConnected && (this._mountState = "mounted", this.dispatchEvent(new Event("wippy-mounted")));
      });
    };
    if (m.rootComponent) {
      if (this._mountingApp && m.mountLifecycle) {
        queueMicrotask(() => {
          try {
            N(m);
          } catch (E) {
            _() && (this._mountState = "failed", this.emitEvent("error", { message: E instanceof Error ? E.message : String(E), error: E }));
          }
        });
        return;
      }
      try {
        N(m);
      } catch (E) {
        if (_())
          throw this._mountState = "failed", E;
      }
    } else if (m.lazyConfig) {
      const E = t.ownerDocument, I = m.lazyUi;
      I?.surface === "page" && (t.style.blockSize = "100%", t.style.minBlockSize = "0");
      let b = !1, O, k;
      const z = () => {
        clearTimeout(O), clearTimeout(k), this._feedback?.remove(), this._feedback = null;
      };
      h.signal.addEventListener("abort", z, { once: !0 });
      const S = () => {
        if (!_() || b)
          return;
        const Y = I ? Ht(E, I, !1) : E.createElement("wippy-loading");
        Y.setAttribute("no-bg", ""), this._feedback = Y, t.appendChild(Y);
      }, ee = (Y) => {
        if (!_())
          return;
        b = !0, z(), this._mountState = "failed";
        const G = I?.failed ?? (Y instanceof Error ? Y.message : String(Y)), ie = I ? Ht(E, I, !0) : E.createElement("wippy-error");
        I || (ie.setAttribute("title", "Failed to load"), ie.setAttribute("message", G)), this._feedback = ie, t.appendChild(ie), this.emitEvent("error", I ? { message: G, error: Y } : { message: G });
      }, P = I?.delay ?? (I?.surface === "compact" ? 200 : 0);
      P > 0 ? O = setTimeout(S, P) : S(), I && (k = setTimeout(() => ee(new Error("The component did not load in time.")), I.timeout ?? 3e4)), (m.mountLifecycle ? Jt(u, m.lazyConfig) : m.lazyConfig()).then((Y) => {
        !_() || b || (b = !0, z(), N(Y));
      }, (Y) => {
        b || ee(Y);
      }).catch(ee);
    } else
      throw this._mountState = "failed", new Error("WippyVueElement vueConfig must provide rootComponent or lazyConfig");
  }
  onUnmount() {
    this._bridgeAbort?.abort(), this._bridgeAbort = null, this._mountState = "idle", this._feedback?.remove(), this._feedback = null;
    const e = this._vueApp;
    this._vueApp = null, e?.unmount();
  }
};
class He extends Error {
  constructor(t, r, a) {
    super(t.message ?? t.error ?? `${r} failed`), this.name = "ApiError", this.kind = t.kind, this.details = t.details, this.retryable = t.retryable, this.status = a;
  }
}
function et(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function cr(e, t, r) {
  return new He({
    message: typeof e.message == "string" ? e.message : void 0,
    error: typeof e.error == "string" ? e.error : void 0,
    kind: typeof e.kind == "string" ? e.kind : void 0,
    details: et(e.details) ? e.details : void 0,
    retryable: typeof e.retryable == "boolean" ? e.retryable : void 0
  }, t, r);
}
function pr(e, t) {
  if (e instanceof He) return e;
  if (et(e) && et(e.response) && et(e.response.data)) {
    const { data: r, status: a } = e.response;
    return cr(r, t, typeof a == "number" ? a : void 0);
  }
  return e instanceof Error ? e : new He({ kind: "UNAVAILABLE" }, t);
}
async function dr(e, t) {
  let r;
  try {
    r = (await e()).data;
  } catch (a) {
    throw pr(a, t);
  }
  if (r?.success === !0 && r.data !== void 0) return r.data;
  throw r?.success === !1 ? cr(r, t) : new He({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
}
const ur = "/api/v1/pim/catalogs", je = /* @__PURE__ */ new Map();
function Ae(e, t, r) {
  return dr(() => ct.get(e, { params: r }), t);
}
function Wt(e, t, r) {
  return dr(() => ct.post(e, t), r);
}
function Ve(e) {
  return `${ur}/${encodeURIComponent(e)}`;
}
let Kt;
function Fo() {
  const e = Kt ?? ct.get("/api/v1/settings/tabs").then(
    ({ data: t }) => t?.success === !0 && Array.isArray(t.tabs) && t.tabs.some((r) => r.key === "pim"),
    () => !1
  );
  return Kt = e, e;
}
const K = {
  administration: Fo,
  catalogSummary: (e) => Ae(`${Ve(e)}/summary`, "catalog summary"),
  listCatalogs: (e, t) => Ae(ur, "catalog list", {
    ...e == null ? {} : { after: String(e) },
    ...t ? { text: t } : {}
  }),
  schema: (e) => Ae(`${Ve(e)}/schema`, "schema"),
  schemaOptions: (e) => Ae(`${Ve(e)}/schema/options`, "schema options"),
  query: (e, t) => Wt(`${Ve(e)}/query`, t, "query"),
  product: (e, t, r) => Ae(`${Ve(e)}/product`, "product", { ...t.id ? { id: t.id } : { sku: t.sku ?? "" }, ...r ? { context: JSON.stringify(r) } : {} }),
  apply: (e, t) => Wt(`${Ve(e)}/apply`, { items: t }, "apply"),
  termsPage: (e, t, r) => {
    const a = JSON.stringify([e, t, r]);
    let i = je.get(a);
    return i || (i = Ae(`${Ve(e)}/terms`, "terms", { vocabulary: t, limit: "50", ...r ? { after: r } : {} }), je.set(a, i), i.catch(() => {
      je.get(a) === i && je.delete(a);
    })), i;
  },
  invalidateTerms: (e) => {
    for (const t of je.keys()) JSON.parse(t)[0] === e && je.delete(t);
  },
  history: (e, t) => Ae(`${Ve(e)}/history`, "history", Object.fromEntries(Object.entries(t).filter(([, r]) => r !== void 0).map(([r, a]) => [r, String(a)]))),
  // The directory answers { success, principals } outside the data envelope.
  principalLabels: async (e) => {
    const t = [...new Set(e)].map((a) => ({ type: "user", id: a }));
    if (!t.length) return {};
    let r;
    try {
      r = (await ct.post("/api/v1/principals/resolve", { refs: t })).data;
    } catch (a) {
      throw pr(a, "People");
    }
    if (r?.success !== !0 || !Array.isArray(r.principals)) throw new He({ error: r?.error }, "People");
    return Object.fromEntries(r.principals.filter((a) => a.label && a.label !== a.id).map((a) => [a.id, a.label]));
  }
}, yt = Vr({ view: { name: "catalogs" } }), tt = [];
function qo(e) {
  const t = { navigate: e };
  return tt.push(t), () => {
    const r = tt.indexOf(t);
    r >= 0 && tt.splice(r, 1);
  };
}
function Bo(e) {
  switch (e.name) {
    case "catalogs":
      return "";
    case "catalog":
      return e.id;
    case "product":
      return `${e.id}/p/${e.product}`;
  }
}
function mr(e) {
  const t = e.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  return t.length === 0 ? { name: "catalogs" } : t.length === 1 ? { name: "catalog", id: t[0] } : t.length === 3 && t[1] === "p" ? { name: "product", id: t[0], product: t[2] } : { name: "catalog", id: t[0] };
}
function Ee(e) {
  yt.view = e, tt.at(-1)?.navigate(Bo(e));
}
function kt(e) {
  const t = e.detail?.route;
  typeof t == "string" && Ee(mr(t));
}
function wt(e, t = "overview") {
  Zt.navigate(`/system/pim/${encodeURIComponent(e)}/${t}`);
}
function vr() {
  const e = w(!1);
  return K.administration().then((t) => {
    e.value = t;
  }), e;
}
const Do = ["role"], Ho = { class: "kx-empty-title" }, Jo = {
  key: 0,
  class: "kx-empty-sub"
}, nt = /* @__PURE__ */ _e({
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
    return (t, r) => (n(), p("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      f("div", {
        class: xe(["kx-empty-ico", e.tone])
      }, [
        y(c(F), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      f("div", Ho, V(e.title), 1),
      e.hint || t.$slots.hint ? (n(), p("p", Jo, [
        ot(t.$slots, "hint", {}, () => [
          U(V(e.hint), 1)
        ])
      ])) : T("", !0),
      e.cta ? (n(), L(c(q), {
        key: 1,
        label: e.cta,
        onClick: r[0] || (r[0] = (a) => t.$emit("cta"))
      }, Gt({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: j(({ class: a }) => [
            y(c(F), {
              icon: e.ctaIcon,
              class: xe(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : T("", !0)
    ], 8, Do));
  }
});
function Ke() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
const Wo = { class: "kx-head" }, Ko = { class: "kx-head-icon" }, Yo = { class: "kx-head-actions" }, Go = { class: "muted small" }, Qo = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Zo = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Xo = {
  key: 3,
  class: "pim-entity-grid"
}, ea = { class: "pim-card-heading" }, ta = { class: "pim-card-icon" }, ra = ["title"], oa = ["title"], aa = ["title"], ia = {
  key: 4,
  class: "pim-more"
}, na = /* @__PURE__ */ _e({
  __name: "Catalogs",
  setup(e) {
    const t = vr(), r = w(""), a = w([]), i = w({}), d = w(!0), u = w(""), m = w(), h = Ke(), _ = R(() => a.value.filter((k) => k.title.toLocaleLowerCase().includes(r.value.trim().toLocaleLowerCase())));
    function N(k, z, S = z + "s") {
      return `${k.toLocaleString()} ${k === 1 ? z : S}`;
    }
    function E(k) {
      const z = i.value[k.catalog_id];
      if (z && "error" in z) return "Counts unavailable: " + z.error;
      const S = k.product_count ?? z?.products;
      return [
        S === void 0 ? "" : N(S, "product"),
        z ? N(z.attributes, "field") : "",
        z ? N(z.families, "family", "families") : ""
      ].filter(Boolean).join(" · ");
    }
    async function I(k) {
      try {
        const [z, S] = await Promise.all([
          K.schema(k.catalog_id),
          k.product_count === void 0 ? K.query(k.catalog_id, { limit: 1, count: !0, columns: [] }) : void 0
        ]);
        return [k.catalog_id, { attributes: Object.keys(z.attributes).length, families: Object.keys(z.families).filter((ee) => ee !== "generic").length, products: k.product_count ?? S?.total }];
      } catch (z) {
        return [k.catalog_id, { error: z instanceof Error ? z.message : "the catalog could not be read" }];
      }
    }
    async function b(k) {
      const z = h();
      d.value = !0, u.value = "";
      try {
        const S = await K.listCatalogs(k), ee = await Promise.all(S.catalogs.map(I));
        if (!z()) return;
        a.value = k == null ? S.catalogs : [...a.value, ...S.catalogs], m.value = S.after, i.value = { ...k == null ? {} : i.value, ...Object.fromEntries(ee) };
      } catch (S) {
        z() && (u.value = S instanceof Error ? S.message : "Could not load catalogs.");
      } finally {
        z() && (d.value = !1);
      }
    }
    const O = We("component.meta.changed", () => {
      b();
    });
    return pt(b), Pe(() => {
      O(), h();
    }), (k, z) => (n(), p(A, null, [
      f("header", Wo, [
        f("div", Ko, [
          y(c(F), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        z[3] || (z[3] = f("div", { class: "kx-head-text" }, [
          f("h1", { class: "kx-title" }, "Products"),
          f("p", {
            class: "kx-head-sub",
            title: "Browse each catalog's products and edit their values."
          }, "Browse each catalog's products and edit their values.")
        ], -1)),
        f("div", Yo, [
          f("span", Go, V(N(a.value.length, "catalog")), 1),
          y(c(Ce), {
            modelValue: r.value,
            "onUpdate:modelValue": z[0] || (z[0] = (S) => r.value = S),
            class: "search",
            type: "search",
            "aria-label": "Search catalogs",
            placeholder: "Search catalogs"
          }, null, 8, ["modelValue"])
        ])
      ]),
      d.value && !a.value.length ? (n(), p("div", Qo, "Loading…")) : u.value ? (n(), p("div", Zo, [
        U(V(u.value) + " ", 1),
        y(c(q), {
          type: "button",
          onClick: z[1] || (z[1] = (S) => b()),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: j(() => [
            y(c(F), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            z[4] || (z[4] = U(" Retry", -1))
          ]),
          _: 1
        })
      ])) : a.value.length === 0 ? (n(), L(nt, {
        key: 2,
        icon: "tabler:packages",
        title: "No catalogs yet",
        hint: "An administrator creates catalogs in System → Catalogs."
      })) : (n(), p("div", Xo, [
        (n(!0), p(A, null, H(_.value, (S) => (n(), p("article", {
          key: S.catalog_id,
          class: "kx-card pim-entity-card"
        }, [
          y(c(q), {
            unstyled: "",
            type: "button",
            class: "pim-interactive pim-card-open",
            "aria-label": "Open " + (S.title || "Untitled catalog"),
            onClick: (ee) => c(Ee)({ name: "catalog", id: S.catalog_id })
          }, {
            default: j(() => [
              f("span", ea, [
                f("span", ta, [
                  y(c(F), {
                    icon: "tabler:packages",
                    "aria-hidden": "true"
                  })
                ]),
                f("span", {
                  class: "kx-card-name pim-one-line",
                  title: S.title
                }, V(S.title || "Untitled catalog"), 9, ra)
              ]),
              S.description ? (n(), p("span", {
                key: 0,
                class: "pim-card-desc pim-one-line",
                title: S.description
              }, V(S.description), 9, oa)) : T("", !0),
              f("span", {
                class: "pim-card-meta pim-one-line",
                title: E(S)
              }, V(E(S) || "Counting…"), 9, aa)
            ]),
            _: 2
          }, 1032, ["aria-label", "onClick"]),
          S.access.admin && c(t) ? (n(), L(c(q), {
            key: 0,
            text: "",
            severity: "secondary",
            size: "small",
            class: "pim-card-settings",
            "aria-label": "Settings for " + (S.title || "Untitled catalog"),
            title: "Catalog settings",
            onClick: (ee) => c(wt)(S.catalog_id)
          }, {
            default: j(() => [
              y(c(F), {
                icon: "tabler:settings",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])) : T("", !0)
        ]))), 128)),
        _.value.length ? T("", !0) : (n(), L(nt, {
          key: 0,
          class: "pim-grid-empty",
          icon: "tabler:search",
          title: "No catalogs match your search"
        }))
      ])),
      m.value != null ? (n(), p("div", ia, [
        y(c(q), {
          type: "button",
          disabled: d.value,
          onClick: z[2] || (z[2] = (S) => b(m.value)),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: j(() => [
            y(c(F), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            }),
            z[5] || (z[5] = U(" Load more catalogs", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ])) : T("", !0)
    ], 64));
  }
}), Vt = () => ({ panels: [], columns: [], actions: [], editors: {}, links: {} });
function sa(e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of Object.keys(e.attributes)) {
    const a = r.indexOf(".");
    a > 0 && t.add(r.slice(0, a));
  }
  return t;
}
function la(e, t) {
  return (e.order ?? 100) - (t.order ?? 100) || e.tag.localeCompare(t.tag);
}
function fr(e) {
  const t = sa(e), r = e.plugins.filter((i) => i.active && !i.problem).flatMap((i) => i.placements ?? []).filter((i) => e.access[i.access] === !0).filter((i) => !i.aspects?.length || i.aspects.some((d) => t.has(d))).sort(la), a = Vt();
  for (const i of r)
    switch (i.slot) {
      case "panel":
        a.panels.push(i);
        break;
      case "column":
        a.columns.push(i);
        break;
      case "action":
        a.actions.push(i);
        break;
      case "editor":
        i.type_ref && !(i.type_ref in a.editors) && (a.editors[i.type_ref] = i.tag);
        break;
      case "link":
        if (i.kind && (i.target === "picker" || i.target === "detail")) {
          const d = a.links[i.kind] ??= {};
          d[i.target] ??= i.tag;
        }
        break;
    }
  return a;
}
function ca(e) {
  return [.../* @__PURE__ */ new Set([
    ...e.panels.map((t) => t.tag),
    ...e.columns.map((t) => t.tag),
    ...e.actions.map((t) => t.tag),
    ...Object.values(e.editors),
    ...Object.values(e.links).flatMap((t) => [t.picker, t.detail]).filter((t) => !!t)
  ])];
}
const ft = /* @__PURE__ */ new Map();
function Fe(e) {
  let t = ft.get(e);
  return t || (t = Promise.resolve().then(() => Nr(e)).then(() => !0, () => (ft.delete(e), !1)), ft.set(e, t)), t;
}
const pa = { class: "pim-stack tight" }, da = ["schema", "config"], ua = {
  key: 1,
  class: "muted small",
  role: "status"
}, ma = /* @__PURE__ */ _e({
  __name: "ScopeFilterForm",
  props: {
    schema: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, a = t, i = w("pending");
    async function d() {
      i.value = "pending", i.value = await Fe("wc-schema-form") ? "ready" : "failed";
    }
    De(d);
    function u(m) {
      const h = m.detail;
      h && typeof h == "object" && !Array.isArray(h) && a("update:modelValue", h);
    }
    return (m, h) => (n(), p("div", pa, [
      i.value === "ready" ? (n(), p("wc-schema-form", {
        key: 0,
        schema: JSON.stringify(r.schema),
        config: JSON.stringify(e.modelValue),
        onConfigChanged: u
      }, null, 40, da)) : i.value === "pending" ? (n(), p("span", ua, "Filters are loading.")) : (n(), L(c(qr), {
        key: 2,
        role: "alert",
        severity: "error"
      }, {
        default: j(() => [
          h[2] || (h[2] = U("Filters could not be loaded. ", -1)),
          y(c(q), {
            type: "button",
            onClick: d,
            severity: "secondary",
            outlined: "",
            size: "small"
          }, {
            default: j(() => [...h[1] || (h[1] = [
              U("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })),
      y(c(q), {
        type: "button",
        class: "pim-filter-clear",
        disabled: !Object.keys(e.modelValue).length,
        onClick: h[0] || (h[0] = (_) => a("update:modelValue", {})),
        severity: "secondary",
        text: "",
        size: "small"
      }, {
        default: j(() => [
          y(c(F), {
            icon: "tabler:filter-off",
            "aria-hidden": "true"
          }),
          h[3] || (h[3] = U(" Clear filters", -1))
        ]),
        _: 1
      }, 8, ["disabled"])
    ]));
  }
});
function hr(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? e : t.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
function va(e, t) {
  if (!e) return "";
  if (!t) return hr(e);
  const r = /* @__PURE__ */ new Date(e.slice(0, 10) + "T00:00:00");
  return Number.isNaN(r.getTime()) ? e : r.toLocaleDateString(void 0, { dateStyle: "medium" });
}
function Et(e, t) {
  return !e || /[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|\b[\w.]+:[\w.-]+/i.test(e) ? t : e;
}
function Je(e) {
  const t = Math.abs(e.m).toString(), r = e.m < 0 ? "-" : "";
  if (e.e >= 0) return r + t + "0".repeat(e.e);
  const a = -e.e, i = t.padStart(a + 1, "0");
  return r + i.slice(0, i.length - a) + "." + i.slice(i.length - a);
}
function Yt(e) {
  return !!e && e.cardinality === "one" && (e.form === "int" || e.form === "dec" || e.form === "quantity");
}
function Ct(e) {
  const t = e?.type.endsWith(":money") ? e.config?.currency : void 0;
  return typeof t == "string" ? t : "";
}
function fa(e, t) {
  const r = typeof t?.config?.scale == "number" ? t.config.scale : void 0, a = t?.type.endsWith(":money") ?? !1;
  if (!a && r === void 0) return Je(e);
  const i = Math.max(0, -e.e), d = { ...r === void 0 ? {} : { minimumFractionDigits: r }, ...r === void 0 && !i ? {} : { maximumFractionDigits: Math.max(r ?? 0, i) } }, u = Number(Je(e)), m = Ct(t);
  return m ? /^[A-Za-z]{3}$/.test(m) ? new Intl.NumberFormat(void 0, { style: "currency", currency: m, ...d }).format(u) : new Intl.NumberFormat(void 0, d).format(u) + " " + m : new Intl.NumberFormat(void 0, { ...d, useGrouping: a }).format(u);
}
const ha = { active: "Active", draft: "Draft", archived: "Archived" };
function rt(e) {
  return ha[e] ?? X(e);
}
function gr(e) {
  return e === "active" ? "success" : e === "draft" ? "warn" : "secondary";
}
function X(e) {
  const r = (e.includes(".") ? e.slice(e.indexOf(".") + 1) : e).replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return r ? r[0].toUpperCase() + r.slice(1) : e;
}
function zt(e) {
  const [t, r] = e.ref;
  return t === "term" ? r.slice(r.indexOf(":") + 1) : r;
}
function st(e) {
  const t = e.config?.target;
  return typeof t == "string" ? t : e.form === "ref" ? e.vocabulary ? "term" : "product" : "";
}
function ga(e) {
  const t = e.config?.units ?? {}, r = e.config?.canonical, a = Object.keys(t);
  return typeof r == "string" && a.includes(r) ? [r, ...a.filter((i) => i !== r)] : a;
}
function xa(e, t) {
  return (e?.requirements ?? []).filter((r) => r.require.includes(t) || r.authored.includes(t)).map((r) => r.id);
}
function ba(e, t) {
  return Object.values(e.channels).filter((r) => r.requirements.some((a) => t.includes(a))).map((r) => r.id);
}
function Ze(e) {
  return e.type.endsWith(":date");
}
function Me(e, t) {
  return t == null ? [] : e.cardinality === "one" ? [t] : Array.isArray(t) ? t : [];
}
function lt(e, t, r) {
  if (e == null) return "";
  const a = (i) => {
    if (i == null) return "";
    if (typeof i == "object" && "ref" in i) {
      const d = i;
      if (d.ref[0] === "term") {
        const u = zt(d), m = d.ref[1].slice(0, d.ref[1].indexOf(":")), h = t?.[m]?.find((_) => _.code === u);
        return h ? xr(h) : u;
      }
      return "Linked " + X(d.ref[0]).toLocaleLowerCase();
    }
    if (typeof i == "object" && "v" in i) {
      const d = i;
      return Je(d.v) + " " + d.u;
    }
    return typeof i == "object" && "m" in i ? fa(i, r) : typeof i == "boolean" ? i ? "Yes" : "No" : typeof i == "object" ? JSON.stringify(i) : Et(String(i), "Linked record");
  };
  return Array.isArray(e) ? e.map(a).join(", ") : a(e);
}
function xr(e) {
  return e.labels.en ?? Object.values(e.labels)[0] ?? e.code;
}
function ya(e, t, r, a, i) {
  const d = lt(t, i, a), u = lt(r, i, a);
  return !u && d ? `${e} cleared (was ${d})` : d ? `${e}: ${d} → ${u}` : `${e} set to ${u}`;
}
const ka = { class: "kx-head pim-head" }, wa = { class: "kx-head-icon" }, Ca = { class: "kx-head-text" }, _a = ["title"], Sa = ["title"], $a = { class: "kx-head-actions" }, Va = {
  class: "pim-toolbar",
  "aria-label": "Product filters"
}, Ea = { class: "pim-toolbar-end" }, za = {
  id: "scope-filters",
  class: "pim-scope-filters-row"
}, Oa = { class: "small muted" }, Ta = {
  key: 0,
  class: "pim-selection"
}, Ia = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Aa = {
  key: 2,
  class: "kx-loading",
  role: "status"
}, Pa = {
  key: 3,
  class: "pim-table"
}, Na = {
  key: 4,
  class: "pim-table"
}, La = { class: "pim-grid" }, Ra = {
  key: 0,
  class: "pim-select-col"
}, ja = {
  key: 0,
  class: "pim-select-col"
}, Ma = ["title"], Ua = ["title"], Fa = { class: "num muted" }, qa = { class: "pim-table-foot" }, Ba = ["title"], Da = { class: "row pim-foot-pages" }, Ha = { class: "pim-stack tight" }, Ja = { class: "pim-stack tight" }, Wa = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Ka = { class: "pim-dialog-actions" }, Ya = /* @__PURE__ */ _e({
  __name: "ProductsGrid",
  props: {
    catalogId: {},
    schema: {},
    slots: {},
    title: {}
  },
  setup(e) {
    const t = e, r = vr();
    function a(l, o, s = o + "s") {
      return l + " " + (l === 1 ? o : s);
    }
    const i = R(() => [a(Object.keys(t.schema.attributes).length, "field"), a(Object.keys(t.schema.families).filter((l) => l !== "generic").length, "family", "families"), t.schema.rebuilding ? "Search is catching up" : ""].filter(Boolean).join(" · ")), d = w([]), u = w(), m = R(() => u.value === void 0 ? d.value.length + " on this page" : a(u.value, "product") + " · " + d.value.length + " on this page"), h = w(!0), _ = w(""), N = w(""), E = w(""), I = w(""), b = w(!1), O = w(!1), k = w(""), z = w(""), S = w(!1), ee = w([]), P = w(), re = w(), Y = w(0), G = w([]), ie = w([]), Q = w([]), de = w({}), ze = Ke(), D = R(() => d.value.map((l) => l.product_id)), ue = R(() => t.slots.actions.filter((l) => l.target === "selection")), Se = R(() => Q.value.filter((l) => t.schema.declaration.scopes?.includes(l.id)));
    function Oe(l) {
      return { type: "object", properties: Object.fromEntries(Object.entries(l.filters).flatMap(([o, s]) => s.ops.map((C) => [o + "." + C, {
        title: X(o) + " " + C,
        ...C === "in" ? { type: "array", items: { type: s.type === "integer" ? "integer" : "string" } } : { type: s.type === "integer" ? "integer" : "string" }
      }]))) };
    }
    function me() {
      return Se.value.flatMap((l) => {
        const o = {};
        for (const [s, C] of Object.entries(de.value[l.id] ?? {})) {
          if (C === void 0 || C === "") continue;
          const [B, W] = s.split("."), te = l.filters[B];
          if (!te || !te.ops.includes(W)) throw new Error("Unsupported scope filter: " + s);
          const pe = W === "in" ? C : [C];
          if (!Array.isArray(pe) || !pe.length || pe.some((Re) => te.type === "integer" ? !Number.isSafeInteger(Re) : typeof Re != "string")) throw new Error("Invalid scope filter: " + s);
          (o[B] ??= {})[W] = C;
        }
        return Object.keys(o).length ? [{ id: l.id, where: o }] : [];
      });
    }
    function Te(l, o) {
      de.value = { ...de.value, [l]: o }, oe();
    }
    function oe() {
      P.value = void 0, re.value = void 0, G.value = [], M();
    }
    function se() {
      P.value = re.value, G.value = [], M();
    }
    function Ie(l, o) {
      G.value = o ? [...G.value, l] : G.value.filter((s) => s !== l);
    }
    const Z = R(() => Object.keys(t.schema.families).filter((l) => l !== "generic").sort()), ve = [{ value: "", label: "Any status" }, { value: "active", label: "Active" }, { value: "draft", label: "Draft" }, { value: "archived", label: "Archived" }], Ne = `pim.columns.${t.catalogId}`, $e = R(() => Object.keys(t.schema.attributes).sort()), Le = R(() => {
      const l = /* @__PURE__ */ new Map();
      for (const o of $e.value) {
        const s = o.slice(0, o.indexOf("."));
        l.set(s, [...l.get(s) ?? [], o]);
      }
      return [...l.entries()].map(([o, s]) => ({ aspect: o, codes: s }));
    });
    function be() {
      return $e.value.filter((l) => t.schema.attributes[l].index !== "none").slice(0, 4);
    }
    function ye() {
      try {
        const l = localStorage.getItem(Ne), o = l ? JSON.parse(l) : null;
        return Array.isArray(o) ? o.filter((s) => typeof s == "string" && s in t.schema.attributes) : null;
      } catch {
        return null;
      }
    }
    const ne = w(ye() ?? be()), le = w(!1), ce = w({});
    function qe(l, o) {
      const s = ne.value.filter((C) => C !== l);
      o && s.push(l), ne.value = $e.value.filter((C) => s.includes(C)).slice(0, 12);
      try {
        localStorage.setItem(Ne, JSON.stringify(ne.value));
      } catch {
      }
      oe();
    }
    const ke = R(() => Object.fromEntries(t.schema.dimensions.map((l) => [l.name, l.members[0]])));
    function g(l, o) {
      return lt(l.values?.[o], ce.value, t.schema.attributes[o]);
    }
    async function x() {
      const l = /* @__PURE__ */ new Set();
      for (const s of ne.value) {
        const C = t.schema.attributes[s]?.vocabulary;
        C && l.add(C);
      }
      const o = await Promise.all([...l].filter((s) => !ce.value[s]).map(async (s) => [s, (await K.termsPage(t.catalogId, s)).terms]));
      o.length && (ce.value = { ...ce.value, ...Object.fromEntries(o) });
    }
    async function M() {
      const l = ze();
      h.value = !0, _.value = "";
      try {
        const o = { limit: 100, count: !0, columns: ne.value, context: ke.value, ...P.value == null ? {} : { after: P.value } };
        N.value.trim() && (o.text = N.value.trim()), E.value && (o.family = E.value), I.value && (o.status = I.value);
        const s = me();
        s.length && (o.scopes = s);
        const [C] = await Promise.all([K.query(t.catalogId, o), x()]);
        if (!l()) return;
        d.value = C.items, re.value = C.after, Y.value++, u.value = C.total;
      } catch (o) {
        l() && (_.value = o instanceof Error ? o.message : "Could not load products.");
      } finally {
        l() && (h.value = !1);
      }
    }
    async function $() {
      const l = k.value.trim();
      if (l) {
        S.value = !0, _.value = "";
        try {
          const s = (await K.apply(t.catalogId, [{ product: { sku: l }, create: z.value ? { family: z.value } : {} }])).outcomes[0];
          if (!s || s.outcome !== "created") throw new Error(s?.findings?.[0]?.message || `product ${s?.outcome ?? "not created"}`);
          O.value = !1, k.value = "", Ee({ name: "product", id: t.catalogId, product: s.product_id });
        } catch (o) {
          _.value = o instanceof Error ? o.message : "Could not create the product.";
        } finally {
          S.value = !1;
        }
      }
    }
    async function ae() {
      const l = await Promise.all(t.slots.columns.map(async (o) => await Fe(o.tag) ? o.tag : null));
      ee.value = l.filter((o) => o !== null), ie.value = (await Promise.all(ue.value.map(async (o) => await Fe(o.tag) ? o.tag : null))).filter((o) => o !== null);
    }
    let fe;
    he(N, () => {
      ze(), clearTimeout(fe), fe = setTimeout(oe, 250);
    }), he([E, I], oe), he(() => t.schema.schema_generation, oe), he(() => t.schema.access.write, (l) => {
      l || (O.value = !1);
    }), De(async () => {
      try {
        Q.value = (await K.schemaOptions(t.catalogId)).scopes;
      } catch (l) {
        _.value = l instanceof Error ? l.message : "Could not load scope filters.";
      }
      ae();
    });
    const v = We(`component.${t.catalogId}`, () => {
      K.invalidateTerms(t.catalogId), ce.value = {}, M();
    });
    return pt(M), Pe(() => {
      v(), clearTimeout(fe), ze();
    }), (l, o) => (n(), p(A, null, [
      f("header", ka, [
        y(c(q), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: o[0] || (o[0] = (s) => c(Ee)({ name: "catalogs" }))
        }, {
          default: j(() => [
            y(c(F), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        f("div", wa, [
          y(c(F), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        f("div", Ca, [
          f("h1", {
            class: "kx-title pim-one-line",
            title: e.title
          }, V(e.title || "Untitled catalog"), 9, _a),
          f("p", {
            class: "kx-head-sub",
            title: i.value
          }, V(i.value), 9, Sa)
        ]),
        f("div", $a, [
          y(c(Ce), {
            modelValue: N.value,
            "onUpdate:modelValue": o[1] || (o[1] = (s) => N.value = s),
            type: "search",
            placeholder: "Search",
            "aria-label": "Search products",
            class: "search"
          }, null, 8, ["modelValue"]),
          ot(l.$slots, "default"),
          e.schema.access.write ? (n(), L(c(q), {
            key: 0,
            type: "button",
            class: "pim-primary",
            onClick: o[2] || (o[2] = (s) => O.value = !0)
          }, {
            default: j(() => [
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
      f("div", Va, [
        y(c(Be), {
          modelValue: E.value,
          "onUpdate:modelValue": o[3] || (o[3] = (s) => E.value = s),
          "aria-label": "Family",
          placeholder: "Any family",
          options: [{ value: "", label: "Any family" }, ...Z.value.map((s) => ({ value: s, label: c(X)(s) }))],
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue", "options"]),
        y(c(Be), {
          modelValue: I.value,
          "onUpdate:modelValue": o[4] || (o[4] = (s) => I.value = s),
          "aria-label": "Status",
          placeholder: "Any status",
          options: ve,
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue"]),
        y(c(q), {
          severity: "secondary",
          outlined: "",
          "aria-expanded": le.value,
          onClick: o[5] || (o[5] = (s) => le.value = !le.value)
        }, {
          default: j(() => [
            y(c(F), {
              icon: "tabler:columns-3",
              "aria-hidden": "true"
            }),
            o[15] || (o[15] = U(" Columns", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"]),
        Se.value.length ? (n(), L(c(q), {
          key: 0,
          type: "button",
          "aria-expanded": b.value,
          "aria-controls": "scope-filters",
          onClick: o[6] || (o[6] = (s) => b.value = !b.value),
          severity: "secondary",
          outlined: ""
        }, {
          default: j(() => [
            y(c(F), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            o[16] || (o[16] = U(" Filters", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : T("", !0),
        f("span", Ea, [
          e.schema.access.admin && c(r) ? (n(), p(A, { key: 0 }, [
            y(c(q), {
              severity: "secondary",
              text: "",
              onClick: o[7] || (o[7] = (s) => c(wt)(e.catalogId))
            }, {
              default: j(() => [
                y(c(F), {
                  icon: "tabler:settings",
                  "aria-hidden": "true"
                }),
                o[17] || (o[17] = U(" Settings", -1))
              ]),
              _: 1
            }),
            y(c(q), {
              severity: "secondary",
              text: "",
              onClick: o[8] || (o[8] = (s) => c(wt)(e.catalogId, "form-layout"))
            }, {
              default: j(() => [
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
      y(c(Ur), {
        visible: le.value,
        "onUpdate:visible": o[9] || (o[9] = (s) => le.value = s),
        header: "Columns",
        position: "right"
      }, {
        default: j(() => [
          (n(!0), p(A, null, H(Le.value, (s) => (n(), p("section", {
            key: s.aspect,
            class: "pim-column-group"
          }, [
            f("h3", null, V(c(X)(s.aspect)), 1),
            (n(!0), p(A, null, H(s.codes, (C) => (n(), p("label", {
              key: C,
              class: "pim-column-option"
            }, [
              y(c(It), {
                binary: "",
                "model-value": ne.value.includes(C),
                "onUpdate:modelValue": (B) => qe(C, B)
              }, null, 8, ["model-value", "onUpdate:modelValue"]),
              U(" " + V(c(X)(C)), 1)
            ]))), 128))
          ]))), 128))
        ]),
        _: 1
      }, 8, ["visible"]),
      Er(f("div", za, [
        (n(!0), p(A, null, H(Se.value, (s) => (n(), p("section", {
          key: s.id,
          class: "pim-table pim-scope-filters"
        }, [
          f("h2", Oa, V(c(Et)(s.title, "Scope")) + " filters", 1),
          y(ma, {
            schema: Oe(s),
            "model-value": de.value[s.id] ?? {},
            "onUpdate:modelValue": (C) => Te(s.id, C)
          }, null, 8, ["schema", "model-value", "onUpdate:modelValue"])
        ]))), 128))
      ], 512), [
        [zr, b.value]
      ]),
      G.value.length ? (n(), p("div", Ta, [
        f("span", null, V(G.value.length) + " selected", 1),
        (n(!0), p(A, null, H(ue.value.filter((s) => ie.value.includes(s.tag)), (s) => (n(), L(ge(s.tag), {
          key: s.tag,
          "catalog-id": e.catalogId,
          "product-ids": JSON.stringify(G.value.filter((C) => D.value.includes(C))),
          target: "selection",
          onDone: M
        }, null, 40, ["catalog-id", "product-ids"]))), 128))
      ])) : T("", !0),
      _.value && !O.value ? (n(), p("div", Ia, V(_.value), 1)) : T("", !0),
      h.value ? (n(), p("div", Aa, "Loading…")) : d.value.length === 0 ? (n(), p("div", Pa, [
        y(nt, {
          icon: "tabler:package-off",
          title: "No products match",
          hint: e.schema.access.write ? "Change the filters or create a product." : "Change the filters to see more products."
        }, null, 8, ["hint"])
      ])) : (n(), p("div", Na, [
        f("table", La, [
          f("thead", null, [
            f("tr", null, [
              ue.value.length ? (n(), p("th", Ra, [...o[19] || (o[19] = [
                f("span", { class: "pim-visually-hidden" }, "Select", -1)
              ])])) : T("", !0),
              o[20] || (o[20] = f("th", null, "SKU", -1)),
              (n(!0), p(A, null, H(ne.value, (s) => (n(), p("th", {
                key: s,
                class: xe({ num: c(Yt)(e.schema.attributes[s]) })
              }, V(c(X)(s)), 3))), 128)),
              o[21] || (o[21] = f("th", null, "Family", -1)),
              o[22] || (o[22] = f("th", null, "Status", -1)),
              o[23] || (o[23] = f("th", { class: "num" }, "Version", -1)),
              (n(!0), p(A, null, H(e.slots.columns, (s) => (n(), p("th", {
                key: s.tag,
                class: "num"
              }, V(s.title), 1))), 128))
            ])
          ]),
          f("tbody", null, [
            (n(!0), p(A, null, H(d.value, (s) => (n(), p("tr", {
              key: s.product_id
            }, [
              ue.value.length ? (n(), p("td", ja, [
                y(c(It), {
                  "aria-label": "Select " + s.sku,
                  "model-value": G.value.includes(s.product_id),
                  "onUpdate:modelValue": (C) => Ie(s.product_id, C),
                  binary: ""
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ])) : T("", !0),
              f("td", null, [
                y(c(q), {
                  link: "",
                  size: "small",
                  class: "pim-sku mono",
                  label: s.sku,
                  title: s.sku,
                  onClick: (C) => c(Ee)({ name: "product", id: e.catalogId, product: s.product_id })
                }, null, 8, ["label", "title", "onClick"])
              ]),
              (n(!0), p(A, null, H(ne.value, (C) => (n(), p("td", {
                key: C,
                class: xe({ muted: !g(s, C), num: c(Yt)(e.schema.attributes[C]) }),
                title: g(s, C)
              }, V(g(s, C) || "—"), 11, Ma))), 128)),
              f("td", {
                title: c(X)(s.family)
              }, V(c(X)(s.family)), 9, Ua),
              f("td", null, [
                y(c(Ue), {
                  class: "kx-tag-sm",
                  severity: c(gr)(s.status)
                }, {
                  default: j(() => [
                    U(V(c(rt)(s.status)), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ]),
              f("td", Fa, "v" + V(s.version), 1),
              (n(!0), p(A, null, H(e.slots.columns, (C) => (n(), p("td", {
                key: C.tag,
                class: "num"
              }, [
                ee.value.includes(C.tag) ? (n(), L(ge(C.tag), {
                  key: 0,
                  "catalog-id": e.catalogId,
                  "product-ids": JSON.stringify(D.value),
                  "product-id": s.product_id,
                  revision: Y.value
                }, null, 8, ["catalog-id", "product-ids", "product-id", "revision"])) : T("", !0)
              ]))), 128))
            ]))), 128))
          ])
        ]),
        f("div", qa, [
          f("span", {
            class: "pim-foot-count",
            title: m.value
          }, V(m.value), 9, Ba),
          f("span", Da, [
            y(c(q), {
              type: "button",
              disabled: h.value || P.value === void 0,
              onClick: oe,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "First page"
            }, {
              default: j(() => [
                y(c(F), {
                  icon: "tabler:chevrons-left",
                  "aria-hidden": "true"
                }),
                o[24] || (o[24] = f("span", { class: "pim-foot-label" }, "First page", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            y(c(q), {
              type: "button",
              disabled: h.value || re.value == null,
              onClick: se,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "Next page"
            }, {
              default: j(() => [
                o[25] || (o[25] = f("span", { class: "pim-foot-label" }, "Next page", -1)),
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
      y(c(Fr), {
        visible: O.value,
        modal: "",
        draggable: !1,
        closable: !S.value,
        "close-on-escape": !S.value,
        header: "New product",
        class: "pim-dialog",
        "append-to": "self",
        "onUpdate:visible": o[13] || (o[13] = (s) => O.value = s)
      }, {
        default: j(() => [
          f("form", {
            class: "pim-stack",
            onSubmit: Qt($, ["prevent"])
          }, [
            f("label", Ha, [
              o[26] || (o[26] = f("span", { class: "small muted" }, "SKU", -1)),
              y(c(Ce), {
                modelValue: k.value,
                "onUpdate:modelValue": o[10] || (o[10] = (s) => k.value = s),
                autofocus: "",
                placeholder: "SKU-001"
              }, null, 8, ["modelValue"])
            ]),
            f("label", Ja, [
              o[27] || (o[27] = f("span", { class: "small muted" }, "Family", -1)),
              y(c(Be), {
                modelValue: z.value,
                "onUpdate:modelValue": o[11] || (o[11] = (s) => z.value = s),
                placeholder: "Generic",
                options: [{ value: "", label: "Generic" }, ...Z.value.map((s) => ({ value: s, label: c(X)(s) }))],
                "option-label": "label",
                "option-value": "value",
                appendTo: "self"
              }, null, 8, ["modelValue", "options"])
            ]),
            _.value ? (n(), p("div", Wa, V(_.value), 1)) : T("", !0),
            f("div", Ka, [
              y(c(q), {
                type: "button",
                disabled: S.value,
                onClick: o[12] || (o[12] = (s) => O.value = !1),
                severity: "secondary",
                outlined: ""
              }, {
                default: j(() => [...o[28] || (o[28] = [
                  U("Cancel", -1)
                ])]),
                _: 1
              }, 8, ["disabled"]),
              y(c(q), {
                type: "submit",
                disabled: S.value || !k.value.trim()
              }, {
                default: j(() => [...o[29] || (o[29] = [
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
}), Ga = { class: "kx-head" }, Qa = { class: "kx-head-icon" }, Za = { class: "kx-head-text" }, Xa = { class: "kx-title" }, ei = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, ti = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, ri = /* @__PURE__ */ _e({
  __name: "CatalogShell",
  props: {
    catalogId: {}
  },
  setup(e) {
    const t = e, r = w(null), a = w(Vt()), i = w(""), d = w(""), u = w([]), m = Ke(), h = R(() => a.value.actions.filter((I) => I.target === "catalog"));
    async function _(I) {
      const b = await Promise.all(h.value.map(async (O) => await Fe(O.tag) ? O.tag : null));
      I() && (u.value = b.filter((O) => O !== null));
    }
    async function N() {
      const I = m();
      d.value = "";
      try {
        const [b, O] = await Promise.all([K.schema(t.catalogId), K.catalogSummary(t.catalogId)]);
        if (!I()) return;
        r.value = b, a.value = fr(b), i.value = O.title || "Untitled catalog", _(I);
      } catch (b) {
        I() && (d.value = b instanceof Error ? b.message : "Could not load the catalog.");
      }
    }
    const E = We(`component.${t.catalogId}`, () => {
      N();
    });
    return pt(N), Pe(() => {
      E(), m();
    }), (I, b) => r.value ? (n(), L(Ya, {
      key: 0,
      "catalog-id": e.catalogId,
      schema: r.value,
      slots: a.value,
      title: i.value
    }, {
      default: j(() => [
        (n(!0), p(A, null, H(h.value, (O) => (n(), p(A, {
          key: O.tag
        }, [
          u.value.includes(O.tag) ? (n(), L(ge(O.tag), {
            key: 0,
            "catalog-id": e.catalogId,
            "product-ids": "[]",
            target: "catalog",
            onDone: N,
            onNavigate: c(kt)
          }, null, 40, ["catalog-id", "onNavigate"])) : T("", !0)
        ], 64))), 128))
      ]),
      _: 1
    }, 8, ["catalog-id", "schema", "slots", "title"])) : (n(), p(A, { key: 1 }, [
      f("header", Ga, [
        y(c(q), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: b[0] || (b[0] = (O) => c(Ee)({ name: "catalogs" }))
        }, {
          default: j(() => [
            y(c(F), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        f("div", Qa, [
          y(c(F), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        f("div", Za, [
          f("h1", Xa, V(i.value || "Catalog"), 1),
          b[1] || (b[1] = f("p", { class: "kx-head-sub" }, "Products", -1))
        ])
      ]),
      d.value ? (n(), p("div", ei, [
        U(V(d.value) + " ", 1),
        y(c(q), {
          type: "button",
          onClick: N,
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: j(() => [
            y(c(F), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            b[2] || (b[2] = U(" Retry", -1))
          ]),
          _: 1
        })
      ])) : (n(), p("div", ti, "Loading…"))
    ], 64));
  }
}), oi = { class: "pim-stack tight" }, ai = {
  key: 2,
  class: "kx-err inline",
  role: "alert"
}, ii = /* @__PURE__ */ _e({
  __name: "TermPicker",
  props: {
    catalogId: {},
    attribute: {},
    modelValue: {},
    disabled: { type: Boolean },
    revision: {},
    inputId: {},
    readonly: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, a = t, i = w([]), d = w(), u = w(""), m = w(!1), h = Ke(), _ = R(() => r.attribute.cardinality !== "one"), N = R(() => Me(r.attribute, r.modelValue).map((b) => typeof b == "string" ? b : zt(b))), E = R(() => {
      const b = i.value.filter((k) => !k.retired || N.value.includes(k.code)).map((k) => ({ value: k.code, label: xr(k) })), O = new Set(b.map((k) => k.value));
      return [...N.value.filter((k) => !O.has(k)).map((k) => ({ value: k, label: k })), ...b];
    });
    async function I(b) {
      const O = h();
      u.value = "", m.value = !0;
      try {
        const k = await K.termsPage(r.catalogId, r.attribute.vocabulary, b);
        if (!O()) return;
        i.value = b ? [...i.value, ...k.terms] : k.terms, d.value = k.next;
      } catch (k) {
        O() && (u.value = k instanceof Error ? k.message : "Could not load the choices.");
      } finally {
        O() && (m.value = !1);
      }
    }
    return he(() => [r.catalogId, r.attribute.vocabulary, r.revision], () => {
      I();
    }, { immediate: !0 }), Pe(() => {
      h();
    }), (b, O) => (n(), p("div", oi, [
      e.readonly ? (n(), p("p", {
        key: 0,
        class: xe(["pim-read", { muted: !N.value.length }])
      }, V(E.value.filter((k) => N.value.includes(k.value)).map((k) => k.label).join(", ") || "Not set"), 3)) : (n(), L(ge(_.value ? c(Yr) : c(Be)), {
        key: 1,
        "input-id": e.inputId,
        "model-value": _.value ? N.value : N.value[0],
        options: E.value,
        "option-label": "label",
        "option-value": "value",
        filter: "",
        "reset-filter-on-hide": "",
        "show-clear": "",
        "append-to": "self",
        display: _.value ? "chip" : void 0,
        placeholder: _.value ? "Choose" : "Not set",
        disabled: e.disabled,
        loading: m.value,
        "empty-message": "No choices yet",
        "empty-filter-message": "No match in the loaded choices",
        "onUpdate:modelValue": O[1] || (O[1] = (k) => a("update:modelValue", _.value ? k ?? [] : k ?? void 0))
      }, Gt({ _: 2 }, [
        d.value ? {
          name: "footer",
          fn: j(() => [
            y(c(q), {
              type: "button",
              class: "pim-more-terms",
              label: "Load more choices",
              text: "",
              size: "small",
              loading: m.value,
              onClick: O[0] || (O[0] = Qt((k) => I(d.value), ["stop"]))
            }, null, 8, ["loading"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["input-id", "model-value", "options", "display", "placeholder", "disabled", "loading"])),
      u.value ? (n(), p("div", ai, V(u.value), 1)) : T("", !0)
    ]));
  }
});
function ni(e, t, r) {
  return e + "|" + JSON.stringify(Object.fromEntries([...t].sort().map((a) => [a, r[a] ?? "*"])));
}
function si(e) {
  const t = JSON.parse(e);
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("Enter a JSON object.");
  return t;
}
const li = {
  key: 1,
  class: "pim-stack"
}, ci = {
  key: 3,
  class: "row"
}, pi = {
  key: 4,
  class: "pim-money"
}, di = {
  class: "pim-currency",
  "aria-hidden": "true"
}, ui = {
  key: 6,
  class: "pim-quantity"
}, mi = {
  key: 9,
  class: "pim-media muted"
}, vi = {
  key: 10,
  class: "pim-picker"
}, fi = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, hi = {
  key: 1,
  class: "pim-chips"
}, gi = {
  key: 2,
  class: "pim-read muted"
}, xi = ["inert"], bi = {
  key: 0,
  class: "pim-chips"
}, yi = ["value"], ki = {
  key: 2,
  class: "muted small"
}, wi = {
  key: 18,
  class: "kx-err inline",
  role: "alert"
}, Ci = /* @__PURE__ */ _e({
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
    disabled: { type: Boolean },
    readonly: { type: Boolean }
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: t }) {
    const r = e, a = t, i = w(!1);
    De(async () => {
      st(r.attribute) === "component" && (i.value = await Fe("wc-component-picker"));
    });
    function d(g) {
      const M = g.detail?.thread_id;
      if (!M) {
        D(_.value ? Z.value : void 0);
        return;
      }
      const $ = { ref: ["component", M] };
      D(_.value ? [...Z.value.filter((ae) => ae.ref[1] !== M), $] : $);
    }
    const u = R(() => r.attribute), m = R(() => st(u.value)), h = R(() => Me(u.value, r.modelValue).map((g) => typeof g == "string" ? g : zt(g))), _ = R(() => u.value.cardinality !== "one"), N = R(() => r.readonly && !r.editorTag && u.value.form !== "ref"), E = R(() => {
      const g = r.modelValue;
      return u.value.form === "time" ? Me(u.value, g).map((x) => va(String(x), Ze(u.value))).join(", ") : lt(g, void 0, u.value);
    }), I = R(() => {
      const g = Me(u.value, r.modelValue).length;
      return (g ? g + (g === 1 ? " file." : " files.") : "No file.") + " Agents and imports set it; it cannot be changed here.";
    }), b = R(() => r.inputId ?? "f-" + u.value.id), O = R(() => Array.isArray(r.modelValue) ? r.modelValue : []), k = w([]);
    let z = 0, S = null;
    he(() => r.modelValue, () => {
      k.value = S?.length === O.value.length ? S : O.value.map((g, x) => k.value[x] ?? z++), S = null;
    }, { immediate: !0 });
    function ee(g, x) {
      const M = [...O.value];
      M[g] = x, D(M);
    }
    function P() {
      const g = u.value.form === "record" ? {} : u.value.form === "bool" ? !1 : u.value.form === "int" || u.value.form === "dec" ? 0 : "";
      S = [...k.value, z++], D([...O.value, g]);
    }
    const re = /* @__PURE__ */ new Set();
    function Y(g, x) {
      x ? re.delete(g) : re.add(g), a("validity", re.size === 0);
    }
    function G(g) {
      re.delete(k.value[g]), a("validity", re.size === 0), S = k.value.filter((x, M) => M !== g), D(O.value.filter((x, M) => M !== g));
    }
    const ie = w(""), Q = w("");
    let de = "";
    he(() => r.modelValue, (g) => {
      const x = JSON.stringify(g ?? {}, null, 1);
      x !== de && (de = x, ie.value = x, Q.value = "", u.value.form === "record" && !_.value && a("validity", !0));
    }, { immediate: !0 });
    function ze(g) {
      ie.value = g;
      try {
        const x = si(g);
        de = JSON.stringify(x, null, 1), Q.value = "", a("validity", !0), D(x);
      } catch (x) {
        Q.value = x instanceof Error ? x.message : "Enter a JSON object.", a("validity", !1);
      }
    }
    function D(g) {
      a("update:modelValue", g);
    }
    const ue = R(() => typeof r.modelValue == "string" ? r.modelValue : r.modelValue == null ? "" : String(r.modelValue)), Se = R(() => {
      const g = r.modelValue;
      return g == null ? "" : typeof g == "string" || typeof g == "number" ? String(g) : Je(g);
    }), Oe = R(() => ga(u.value)), me = R(() => {
      const g = r.modelValue;
      if (g && typeof g == "object" && "v" in g) {
        const x = g;
        return { amount: Je(x.v), unit: x.u };
      }
      if (typeof g == "string") {
        const [x, M] = g.split(/\s+/);
        return { amount: x ?? "", unit: M ?? Oe.value[0] ?? "" };
      }
      return { amount: "", unit: Oe.value[0] ?? "" };
    });
    function Te(g, x) {
      D(g.trim() === "" ? void 0 : `${g.trim()} ${x}`);
    }
    const oe = w(""), se = w([]), Ie = w(""), Z = R(() => Me(u.value, r.modelValue).filter((g) => !!g && typeof g == "object" && "ref" in g)), ve = w({});
    async function Ne() {
      const g = typeof oe.value == "string" ? oe.value.trim() : "";
      if (!g) {
        se.value = [];
        return;
      }
      try {
        se.value = (await K.query(r.catalogId, { text: g, limit: 8 })).items;
      } catch (x) {
        Ie.value = x instanceof Error ? x.message : "Could not search products.";
      }
    }
    function $e(g) {
      ve.value[g.product_id] = g.sku;
      const x = { ref: ["product", g.product_id] };
      D(_.value ? [...Z.value.filter((M) => M.ref[1] !== g.product_id), x] : x), oe.value = "", se.value = [];
    }
    function Le(g) {
      const x = Z.value.filter((M) => M.ref[1] !== g);
      D(_.value ? x : void 0);
    }
    async function be() {
      for (const g of Z.value)
        if (!ve.value[g.ref[1]])
          try {
            ve.value[g.ref[1]] = (await K.product(r.catalogId, { id: g.ref[1] })).product.sku;
          } catch {
            ve.value[g.ref[1]] = g.ref[1];
          }
    }
    De(be), he(Z, be);
    function ye(g) {
      const x = g.split(",").map(($) => $.trim()).filter(Boolean);
      if (!x.length) return D(void 0);
      const M = x.map(($) => ({ ref: [m.value, $] }));
      D(_.value ? M : M[0]);
    }
    const ne = R(() => typeof r.modelValue == "string" ? r.modelValue.slice(0, Ze(u.value) ? 10 : 16) : "");
    function le(g) {
      if (!g) return D(void 0);
      D(Ze(u.value) ? g : g + ":00Z");
    }
    const ce = R(() => JSON.stringify(r.modelValue ?? null)), qe = R(() => JSON.stringify(r.attribute.config ?? {}));
    function ke(g) {
      const x = g.detail;
      D(x && typeof x == "object" && "value" in x ? x.value : x);
    }
    return (g, x) => {
      const M = Or("FieldControl", !0);
      return n(), p(A, null, [
        N.value ? (n(), p("p", {
          key: 0,
          class: xe(["pim-read", { muted: !E.value }])
        }, V(E.value || "Not set"), 3)) : _.value && e.attribute.form !== "ref" && !e.editorTag ? (n(), p("div", li, [
          (n(!0), p(A, null, H(O.value, ($, ae) => (n(), p("div", {
            key: k.value[ae],
            class: "row"
          }, [
            y(M, {
              "catalog-id": e.catalogId,
              attribute: { ...e.attribute, cardinality: "one" },
              "input-id": b.value + "-" + ae,
              revision: e.revision,
              "model-value": $,
              disabled: e.disabled,
              context: e.context,
              "onUpdate:modelValue": (fe) => ee(ae, fe),
              onValidity: (fe) => Y(k.value[ae], fe)
            }, null, 8, ["catalog-id", "attribute", "input-id", "revision", "model-value", "disabled", "context", "onUpdate:modelValue", "onValidity"]),
            y(c(q), {
              type: "button",
              disabled: e.disabled,
              "aria-label": "Remove value " + (ae + 1),
              onClick: (fe) => G(ae),
              severity: "secondary",
              outlined: ""
            }, {
              default: j(() => [
                y(c(F), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                }),
                x[12] || (x[12] = U(" Remove", -1))
              ]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])
          ]))), 128)),
          y(c(q), {
            type: "button",
            disabled: e.disabled,
            onClick: P,
            severity: "secondary",
            outlined: ""
          }, {
            default: j(() => [
              y(c(F), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              x[13] || (x[13] = U(" Add value", -1))
            ]),
            _: 1
          }, 8, ["disabled"])
        ])) : e.editorTag ? (n(), L(ge(e.editorTag), {
          key: 2,
          "catalog-id": e.catalogId,
          value: ce.value,
          config: qe.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          readonly: e.disabled || void 0,
          onChange: ke
        }, null, 40, ["catalog-id", "value", "config", "context", "cardinality", "readonly"])) : e.attribute.form === "bool" ? (n(), p("label", ci, [
          y(c(Kr), {
            "input-id": b.value,
            "model-value": e.modelValue === !0,
            disabled: e.disabled,
            "onUpdate:modelValue": x[0] || (x[0] = ($) => D($))
          }, null, 8, ["input-id", "model-value", "disabled"]),
          f("span", null, V(e.modelValue === !0 ? "Yes" : e.modelValue === !1 ? "No" : "Not set"), 1)
        ])) : c(Ct)(e.attribute) ? (n(), p("div", pi, [
          y(c(Ce), {
            id: b.value,
            type: "text",
            inputmode: "decimal",
            value: Se.value,
            disabled: e.disabled,
            onInput: x[1] || (x[1] = ($) => D($.target.value === "" ? void 0 : $.target.value))
          }, null, 8, ["id", "value", "disabled"]),
          f("span", di, V(c(Ct)(e.attribute)), 1)
        ])) : e.attribute.form === "int" || e.attribute.form === "dec" ? (n(), L(c(Ce), {
          key: 5,
          id: b.value,
          type: "text",
          inputmode: "decimal",
          value: Se.value,
          disabled: e.disabled,
          onInput: x[2] || (x[2] = ($) => D($.target.value === "" ? void 0 : $.target.value))
        }, null, 8, ["id", "value", "disabled"])) : e.attribute.form === "quantity" ? (n(), p("div", ui, [
          y(c(Ce), {
            id: b.value,
            type: "text",
            inputmode: "decimal",
            value: me.value.amount,
            disabled: e.disabled,
            onInput: x[3] || (x[3] = ($) => Te($.target.value, me.value.unit))
          }, null, 8, ["id", "value", "disabled"]),
          y(c(Be), {
            "model-value": me.value.unit,
            disabled: e.disabled,
            "onUpdate:modelValue": x[4] || (x[4] = ($) => Te(me.value.amount, $)),
            class: "unit",
            options: [...Oe.value.map(($) => ({ value: $, label: String($) }))],
            "option-label": "label",
            "option-value": "value",
            appendTo: "self"
          }, null, 8, ["model-value", "disabled", "options"])
        ])) : e.attribute.form === "time" ? (n(), L(c(Ce), {
          key: 7,
          id: b.value,
          type: c(Ze)(e.attribute) ? "date" : "datetime-local",
          value: ne.value,
          disabled: e.disabled,
          onInput: x[5] || (x[5] = ($) => le($.target.value))
        }, null, 8, ["id", "type", "value", "disabled"])) : e.attribute.form === "ref" && m.value === "term" ? (n(), L(ii, {
          key: 8,
          readonly: e.readonly,
          "catalog-id": e.catalogId,
          attribute: e.attribute,
          "model-value": e.modelValue,
          disabled: e.disabled,
          revision: e.revision,
          "input-id": b.value,
          "onUpdate:modelValue": D
        }, null, 8, ["readonly", "catalog-id", "attribute", "model-value", "disabled", "revision", "input-id"])) : e.attribute.form === "ref" && m.value === "asset" ? (n(), p("p", mi, [
          y(c(F), {
            icon: "tabler:photo",
            "aria-hidden": "true"
          }),
          f("span", null, V(I.value), 1)
        ])) : e.attribute.form === "ref" && m.value === "product" ? (n(), p("div", vi, [
          Ie.value ? (n(), p("div", fi, V(Ie.value), 1)) : T("", !0),
          Z.value.length ? (n(), p("div", hi, [
            (n(!0), p(A, null, H(Z.value, ($) => (n(), L(c(Ue), {
              key: $.ref[1],
              class: "kx-tag-sm mono",
              severity: "secondary"
            }, {
              default: j(() => [
                U(V(ve.value[$.ref[1]] ?? "…"), 1),
                !e.disabled && !e.readonly ? (n(), L(c(q), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove " + (ve.value[$.ref[1]] ?? $.ref[1]),
                  onClick: (ae) => Le($.ref[1]),
                  size: "small",
                  text: "",
                  severity: "secondary"
                }, {
                  default: j(() => [
                    y(c(F), { icon: "tabler:x" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])) : T("", !0)
              ]),
              _: 2
            }, 1024))), 128))
          ])) : T("", !0),
          e.readonly && !Z.value.length ? (n(), p("p", gi, "Not set")) : T("", !0),
          !e.disabled && !e.readonly && (_.value || !Z.value.length) ? (n(), L(c(Wr), {
            key: 3,
            "input-id": b.value,
            modelValue: oe.value,
            "onUpdate:modelValue": x[6] || (x[6] = ($) => oe.value = $),
            suggestions: se.value,
            "option-label": "sku",
            appendTo: "self",
            placeholder: "Search products by SKU or text",
            delay: 200,
            onComplete: Ne,
            onItemSelect: x[7] || (x[7] = ($) => $e($.value))
          }, null, 8, ["input-id", "modelValue", "suggestions"])) : T("", !0)
        ])) : e.readonly && e.attribute.form === "ref" && (m.value === "component" || e.linkTag) ? (n(), p("p", {
          key: 11,
          class: xe(["pim-read", { muted: !Z.value.length }])
        }, [
          Z.value.length ? e.detailTag ? (n(!0), p(A, { key: 1 }, H(Z.value, ($) => (n(), L(ge(e.detailTag), {
            key: $.ref[1],
            "catalog-id": e.catalogId,
            kind: m.value,
            target: $.ref[1]
          }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : (n(), p(A, { key: 2 }, [
            U(V(E.value), 1)
          ], 64)) : (n(), p(A, { key: 0 }, [
            U("Not set")
          ], 64))
        ], 2)) : e.attribute.form === "ref" && m.value === "component" && !e.linkTag ? (n(), p("div", {
          key: 12,
          class: "pim-stack",
          inert: e.disabled || void 0
        }, [
          _.value ? (n(), p("div", bi, [
            (n(!0), p(A, null, H(Z.value, ($) => (n(), L(c(Ue), {
              key: $.ref[1],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: j(() => [
                x[14] || (x[14] = U("Linked component", -1)),
                e.disabled ? T("", !0) : (n(), L(c(q), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove component",
                  onClick: (ae) => Le($.ref[1]),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: j(() => [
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
          i.value ? (n(), p("wc-component-picker", {
            key: 1,
            value: JSON.stringify({ thread_id: _.value ? "" : Z.value[0]?.ref[1] ?? "" }),
            onChange: d
          }, null, 40, yi)) : (n(), p("span", ki, "Component picker is loading."))
        ], 8, xi)) : e.attribute.form === "ref" && e.linkTag ? (n(), L(ge(e.linkTag), {
          key: 13,
          "catalog-id": e.catalogId,
          kind: m.value,
          value: ce.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          readonly: e.disabled || void 0,
          onChange: ke
        }, null, 40, ["catalog-id", "kind", "value", "context", "cardinality", "readonly"])) : e.attribute.form === "ref" ? (n(), L(c(Ce), {
          key: 14,
          id: b.value,
          value: h.value.join(", "),
          disabled: e.disabled,
          placeholder: m.value + " id",
          onInput: x[8] || (x[8] = ($) => ye($.target.value)),
          class: "mono"
        }, null, 8, ["id", "value", "disabled", "placeholder"])) : e.attribute.form === "record" ? (n(), L(c(At), {
          key: 15,
          id: b.value,
          rows: "3",
          value: ie.value,
          "aria-invalid": !!Q.value,
          disabled: e.disabled,
          onInput: x[9] || (x[9] = ($) => ze($.target.value)),
          class: "mono"
        }, null, 8, ["id", "value", "aria-invalid", "disabled"])) : e.attribute.type.endsWith(":rich_text") || e.attribute.type.endsWith(":text") && ue.value.length > 80 ? (n(), L(c(At), {
          key: 16,
          id: b.value,
          rows: "3",
          value: ue.value,
          disabled: e.disabled,
          onInput: x[10] || (x[10] = ($) => D($.target.value))
        }, null, 8, ["id", "value", "disabled"])) : (n(), L(c(Ce), {
          key: 17,
          id: b.value,
          class: xe({ mono: e.attribute.type.endsWith(":identifier") }),
          type: "text",
          value: ue.value,
          disabled: e.disabled,
          onInput: x[11] || (x[11] = ($) => D($.target.value))
        }, null, 8, ["id", "class", "value", "disabled"])),
        Q.value ? (n(), p("span", wi, V(Q.value), 1)) : T("", !0),
        e.attribute.form === "ref" && e.detailTag && !e.linkTag && !e.readonly ? (n(!0), p(A, { key: 19 }, H(c(Me)(e.attribute, e.modelValue), ($) => (n(), L(ge(e.detailTag), {
          key: $.ref[1],
          "catalog-id": e.catalogId,
          kind: m.value,
          target: $.ref[1]
        }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : T("", !0)
      ], 64);
    };
  }
}), _i = { class: "kx-head pim-head" }, Si = { class: "kx-head-icon" }, $i = { class: "kx-head-text" }, Vi = { class: "pim-title-line" }, Ei = ["title"], zi = { class: "mono" }, Oi = { class: "kx-head-sub" }, Ti = { class: "kx-head-actions" }, Ii = {
  key: 1,
  class: "muted small",
  role: "status"
}, Ai = {
  key: 0,
  class: "pim-toolbar",
  "aria-label": "Product sections"
}, Pi = { class: "small muted" }, Ni = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Li = {
  key: 2,
  class: "kx-loading"
}, Ri = {
  key: 0,
  class: "pim-lineage small muted"
}, ji = { key: 0 }, Mi = { class: "form pim-product-form" }, Ui = ["data-aspect"], Fi = { class: "pim-aspect-head" }, qi = { class: "pim-fields" }, Bi = { class: "pim-f-label" }, Di = ["for"], Hi = ["title", "aria-label"], Ji = {
  key: 0,
  class: "pim-f-note on"
}, Wi = {
  key: 1,
  class: "pim-f-note"
}, Ki = {
  key: 0,
  class: "pim-extension-panel"
}, Yi = { class: "pim-stack" }, Gi = { class: "pim-table" }, Qi = { class: "pim-group-head" }, Zi = { class: "pim-card-body pad pim-stack history" }, Xi = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, en = {
  key: 1,
  class: "muted small"
}, tn = {
  key: 2,
  class: "muted small",
  role: "status"
}, rn = ["title"], on = {
  key: 0,
  class: "muted small"
}, an = { class: "muted small pim-history-by" }, nn = ["datetime"], sn = { class: "pim-table" }, ln = { class: "pim-group-head" }, cn = { class: "pim-card-body pad pim-stack" }, pn = {
  key: 0,
  class: "muted small"
}, dn = {
  key: 1,
  class: "muted small"
}, un = { class: "muted small" }, mn = {
  key: 2,
  class: "small muted pim-findings"
}, vn = /* @__PURE__ */ _e({
  __name: "ProductEditor",
  props: {
    catalogId: {},
    productId: {}
  },
  setup(e) {
    const t = e, r = w(null), a = w(null), i = w(Vt()), d = w([]), u = w(0), m = w({}), h = w(/* @__PURE__ */ new Map()), _ = w(""), N = w(!1), E = w(!1), I = w(""), b = w(""), O = w(""), k = w(null), z = Ke(), S = w(/* @__PURE__ */ new Set());
    function ee(v, l) {
      l ? S.value.delete(Q(v)) : S.value.add(Q(v));
    }
    const P = R(() => a.value?.product), re = R(() => {
      const v = a.value?.values["core.name"]?.value;
      return typeof v == "string" && v.trim() ? v : P.value?.sku || "Untitled product";
    }), Y = R(() => r.value && P.value ? r.value.families[P.value.family] : void 0), G = R(() => {
      if (!r.value || !P.value || !a.value) return [];
      const v = P.value.product_id, l = a.value.values, o = /* @__PURE__ */ new Map();
      for (const [W, te] of Object.entries(r.value.attributes)) {
        if (l[W]?.owner !== v) continue;
        const pe = W.split(".")[0];
        o.has(pe) || o.set(pe, []), o.get(pe).push([W, te]);
      }
      const s = /* @__PURE__ */ new Map();
      for (const W of r.value.declaration.aspects ?? []) {
        s.set(W.namespace, s.size);
        for (const te of W.attributes ?? []) s.set(W.namespace + "." + te.code, s.size);
      }
      const C = (W) => s.get(W) ?? Number.MAX_SAFE_INTEGER, B = (W, te) => C(W) - C(te) || W.localeCompare(te);
      return [...o.entries()].sort(([W], [te]) => B(W, te)).map(([W, te]) => ({ aspect: W, attributes: te.sort(([pe], [Re]) => B(pe, Re)) }));
    }), ie = R(() => r.value?.dimensions ?? []);
    function Q(v) {
      return ni(v, r.value?.attributes[v]?.scope ?? [], m.value);
    }
    function de(v) {
      const l = h.value.get(Q(v));
      return l ? l.clear ? void 0 : l.value : a.value?.values[v]?.value;
    }
    function ze(v) {
      const l = a.value?.values[v];
      return !l || h.value.has(Q(v)) ? "" : l.state === "inherited" ? "inherited" : l.state === "fallback" ? "falls back" : l.state === "default" ? "default" : l.state === "cleared" ? "intentionally empty" : l.source ? "from " + l.source : "";
    }
    function D(v) {
      const l = a.value?.values[v];
      return !r.value?.access.write || !!l && l.state === "inherited";
    }
    function ue(v, l) {
      h.value.size || (k.value = P.value?.version ?? null), l === void 0 || l === "" ? h.value.set(Q(v), { clear: !0 }) : h.value.set(Q(v), { value: l }), h.value = new Map(h.value);
    }
    function Se(v) {
      h.value.delete(Q(v)), h.value = new Map(h.value), S.value.delete(Q(v)), h.value.size || (k.value = null);
    }
    function Oe() {
      h.value = /* @__PURE__ */ new Map(), S.value.clear(), k.value = null, se();
    }
    function me(v) {
      if (!r.value) return [];
      const l = xa(Y.value, v), o = ba(r.value, l);
      return o.length ? o : l;
    }
    function Te(v, l) {
      const o = [], s = ze(v);
      return s && o.push(s), l.cardinality !== "one" && !D(v) && o.push(l.cardinality === "set" ? "several" : "in order"), l.scope.length && o.push("per " + l.scope.join(" and ")), o.join(" · ");
    }
    async function oe() {
      if (!(!P.value || !r.value || S.value.size)) {
        N.value = !0, _.value = "", I.value = "";
        try {
          const v = [], l = [];
          for (const [B, W] of h.value) {
            const [te, pe] = B.split("|"), Re = r.value.attributes[te], dt = { attr: te }, Ot = JSON.parse(pe), ut = {};
            for (const mt of Re.scope) Ot[mt] && (ut[mt] = Ot[mt]);
            Object.keys(ut).length && (dt.ctx = ut), W.clear ? l.push(dt) : v.push({ ...dt, value: W.value });
          }
          const o = { product: { id: P.value.product_id }, expect_version: k.value ?? P.value.version };
          v.length && (o.set = v), l.length && (o.clear = l);
          const C = (await K.apply(t.catalogId, [o])).outcomes[0];
          if (C?.outcome === "conflict")
            throw new Error("Someone else changed this product. Your edits keep their original version; discard them to reload or reconcile them before saving.");
          if (!C || C.outcome !== "updated" && C.outcome !== "unchanged")
            throw new Error(C?.findings?.map((B) => B.message ?? B.code).join("; ") || C?.outcome || "not saved");
          h.value = /* @__PURE__ */ new Map(), k.value = null, I.value = C.outcome === "unchanged" ? "Nothing changed" : `Saved as version ${C.version}`, setTimeout(() => {
            h.value.size === 0 && (I.value = "");
          }, 4e3), await se();
        } catch (v) {
          _.value = v instanceof Error ? v.message : "Could not save.";
        } finally {
          N.value = !1;
        }
      }
    }
    async function se() {
      const v = z();
      E.value = !0;
      const l = { ...m.value };
      _.value = "";
      try {
        const o = await K.schema(t.catalogId);
        if (!v()) return;
        for (const B of o.dimensions) l[B.name] || (l[B.name] = B.members[0]);
        const s = await K.product(t.catalogId, { id: t.productId }, Object.keys(l).length ? l : void 0);
        if (!v()) return;
        m.value = l, r.value = o, a.value = s, i.value = fr(o), $(), g(), O.value || (O.value = (await K.catalogSummary(t.catalogId)).title), !b.value && G.value.length && (b.value = G.value[0].aspect);
        const C = await Promise.all(ca(i.value).map(async (B) => await Fe(B) ? B : null));
        if (!v()) return;
        d.value = C.filter((B) => B !== null);
      } catch (o) {
        if (!v()) return;
        _.value = o instanceof Error ? o.message : "Could not load the product.";
      } finally {
        v() && (E.value = !1);
      }
    }
    function Ie(v) {
      const l = i.value.editors[v.type];
      return l && d.value.includes(l) ? l : void 0;
    }
    function Z(v) {
      const l = i.value.links[st(v)]?.picker;
      return l && d.value.includes(l) ? l : void 0;
    }
    function ve(v) {
      const l = i.value.links[st(v)]?.detail;
      return l && d.value.includes(l) ? l : void 0;
    }
    function Ne(v, l) {
      m.value = { ...m.value, [v]: l }, se();
    }
    const $e = w(null);
    function Le(v) {
      b.value = v, $e.value?.querySelector(`[data-aspect="${v}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const be = R(() => Object.entries(a.value?.readiness ?? {})), ye = w([]), ne = w({}), le = w(""), ce = w({});
    async function qe() {
      const v = new Set(ye.value.flatMap((o) => o.attribute && r.value?.attributes[o.attribute]?.vocabulary || [])), l = await Promise.all([...v].map(async (o) => [o, (await K.termsPage(t.catalogId, o)).terms]));
      ce.value = Object.fromEntries(l);
    }
    const ke = w("");
    async function g() {
      le.value = "", ke.value = "";
      try {
        ye.value = (await K.history(t.catalogId, { id: t.productId, limit: 12 })).entries;
      } catch (v) {
        le.value = v instanceof Error ? v.message : "Could not load history.";
        return;
      }
      try {
        await qe();
      } catch {
      }
      try {
        ne.value = await K.principalLabels(ye.value.map((v) => v.actor));
      } catch (v) {
        ke.value = v instanceof Error ? v.message : "Could not load names.";
      }
    }
    function x(v) {
      if (v.kind === "value" || v.attribute)
        return ya(v.attribute ? X(v.attribute) : "value", v.before, v.after, v.attribute ? r.value?.attributes[v.attribute] : void 0, ce.value);
      switch (v.kind) {
        case "created":
          return "Created";
        case "released":
          return `Released v${String(v.after?.version ?? "")}`;
        case "withdrawn":
          return "Withdrawn";
        case "status":
          return `Status: ${rt(String(v.before ?? ""))} → ${rt(String(v.after ?? ""))}`;
        case "moved":
          return "Moved under another parent";
        default:
          return X(v.kind);
      }
    }
    const M = w([]);
    async function $() {
      const v = [];
      let l = P.value?.parent_id;
      for (; l; )
        try {
          const o = await K.product(t.catalogId, { id: l });
          v.unshift({ product_id: o.product.product_id, sku: o.product.sku }), l = o.product.parent_id;
        } catch {
          break;
        }
      M.value = v;
    }
    function ae(v) {
      const l = v.context ? ` for ${v.context.replace(/;/g, ", ").replace(/=/g, " ")}` : "", o = v.attribute ? X(v.attribute) : "";
      return v.code === "missing" ? `${o} is missing${l}` : v.code === "not_authored" ? `${o} needs its own value${l}, not a fallback` : v.code === "check_unavailable" ? "A check could not run" : v.message ?? `${v.code ?? "finding"} ${o}${l}`;
    }
    const fe = We(`component.${t.catalogId}`, () => {
      K.invalidateTerms(t.catalogId), u.value++, h.value.size === 0 && se();
    });
    return pt(se), Pe(() => {
      fe(), z();
    }), (v, l) => (n(), p(A, null, [
      f("header", _i, [
        y(c(q), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to " + (O.value || "catalog"),
          onClick: l[0] || (l[0] = (o) => c(Ee)({ name: "catalog", id: e.catalogId }))
        }, {
          default: j(() => [
            y(c(F), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["aria-label"]),
        f("div", Si, [
          y(c(F), {
            icon: "tabler:package",
            "aria-hidden": "true"
          })
        ]),
        f("div", $i, [
          f("div", Vi, [
            f("h1", {
              class: "kx-title pim-one-line",
              title: re.value
            }, V(re.value), 9, Ei),
            P.value ? (n(), p(A, { key: 0 }, [
              f("code", zi, V(P.value.sku), 1),
              y(c(Ue), {
                class: "kx-tag-sm",
                severity: "secondary",
                value: c(X)(P.value.family)
              }, null, 8, ["value"]),
              y(c(Ue), {
                class: "kx-tag-sm",
                severity: c(gr)(P.value.status),
                value: c(rt)(P.value.status)
              }, null, 8, ["severity", "value"])
            ], 64)) : T("", !0)
          ]),
          f("p", Oi, V([O.value || "Catalog", P.value ? "Version " + P.value.version : ""].filter(Boolean).join(" · ")), 1)
        ]),
        f("div", Ti, [
          h.value.size ? (n(), L(c(Ue), {
            key: 0,
            class: "kx-tag-sm",
            severity: "warn",
            value: "Unsaved changes"
          })) : I.value ? (n(), p("span", Ii, V(I.value), 1)) : T("", !0),
          (n(!0), p(A, null, H(i.value.actions.filter((o) => o.target === "product"), (o) => (n(), p(A, {
            key: o.tag
          }, [
            P.value && d.value.includes(o.tag) ? (n(), L(ge(o.tag), {
              key: 0,
              "catalog-id": e.catalogId,
              "product-ids": JSON.stringify([P.value.product_id]),
              target: "product",
              onNavigate: c(kt)
            }, null, 40, ["catalog-id", "product-ids", "onNavigate"])) : T("", !0)
          ], 64))), 128)),
          r.value?.access.write ? (n(), L(c(q), {
            key: 2,
            type: "button",
            disabled: !h.value.size || N.value,
            class: "pim-discard",
            onClick: Oe,
            severity: "secondary",
            outlined: ""
          }, {
            default: j(() => [
              y(c(F), {
                icon: "tabler:restore",
                "aria-hidden": "true"
              }),
              l[2] || (l[2] = U(" Discard", -1))
            ]),
            _: 1
          }, 8, ["disabled"])) : T("", !0),
          r.value?.access.write ? (n(), L(c(q), {
            key: 3,
            type: "button",
            disabled: !h.value.size || N.value || E.value || S.value.size > 0,
            class: "pim-primary",
            onClick: oe
          }, {
            default: j(() => [...l[3] || (l[3] = [
              U("Save", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])) : T("", !0)
        ])
      ]),
      P.value && r.value ? (n(), p("div", Ai, [
        y(c(Br), {
          value: b.value,
          "onUpdate:value": l[1] || (l[1] = (o) => Le(String(o)))
        }, {
          default: j(() => [
            y(c(Dr), null, {
              default: j(() => [
                (n(!0), p(A, null, H(G.value, (o) => (n(), L(c(Hr), {
                  key: o.aspect,
                  value: o.aspect
                }, {
                  default: j(() => [
                    U(V(c(X)(o.aspect)), 1)
                  ]),
                  _: 2
                }, 1032, ["value"]))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"]),
        (n(!0), p(A, null, H(ie.value, (o) => (n(), p("label", {
          key: o.name,
          class: "row"
        }, [
          f("span", Pi, V(c(X)(o.name)), 1),
          y(c(Jr), {
            "model-value": m.value[o.name],
            options: o.members,
            "allow-empty": !1,
            "aria-label": o.name,
            "onUpdate:modelValue": (s) => Ne(o.name, s)
          }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])
        ]))), 128))
      ])) : T("", !0),
      _.value ? (n(), p("div", Ni, V(_.value), 1)) : T("", !0),
      !P.value || !r.value ? (n(), p("div", Li, "Loading…")) : (n(), p(A, { key: 3 }, [
        M.value.length ? (n(), p("div", Ri, [
          l[4] || (l[4] = U(" Belongs to ", -1)),
          (n(!0), p(A, null, H(M.value, (o, s) => (n(), p(A, {
            key: o.product_id
          }, [
            y(c(q), {
              link: "",
              size: "small",
              class: "pim-sku mono",
              label: o.sku,
              onClick: (C) => c(Ee)({ name: "product", id: e.catalogId, product: o.product_id })
            }, null, 8, ["label", "onClick"]),
            s < M.value.length - 1 ? (n(), p("span", ji, " › ")) : T("", !0)
          ], 64))), 128))
        ])) : T("", !0),
        f("div", {
          ref_key: "editorEl",
          ref: $e,
          class: "pim-editor"
        }, [
          f("section", Mi, [
            G.value.length === 0 ? (n(), L(nt, {
              key: 0,
              icon: "tabler:forms",
              title: "No fields at this level",
              hint: "The family sets these fields on another level of the product."
            })) : T("", !0),
            (n(!0), p(A, null, H(G.value, (o) => (n(), p("section", {
              key: o.aspect,
              class: "pim-aspect",
              "data-aspect": o.aspect
            }, [
              f("header", Fi, [
                f("h3", null, V(c(X)(o.aspect)), 1)
              ]),
              f("div", qi, [
                (n(!0), p(A, null, H(o.attributes, ([s, C]) => (n(), p("div", {
                  key: s,
                  class: xe(["pim-f", ["pim-w-" + C.width, { dirty: h.value.has(Q(s)), locked: D(s) }]])
                }, [
                  f("div", Bi, [
                    f("label", {
                      for: "f-" + C.id
                    }, [
                      U(V(c(X)(s)), 1),
                      me(s).length && r.value.access.write ? (n(), p("span", {
                        key: 0,
                        class: "pim-req",
                        title: "Required for " + me(s).join(", "),
                        "aria-label": "required for " + me(s).join(", ")
                      }, "*", 8, Hi)) : T("", !0)
                    ], 8, Di),
                    h.value.has(Q(s)) ? (n(), p("span", Ji, "edited")) : Te(s, C) ? (n(), p("span", Wi, V(Te(s, C)), 1)) : T("", !0),
                    h.value.has(Q(s)) ? (n(), L(c(q), {
                      key: 2,
                      type: "button",
                      "aria-label": "Revert " + c(X)(s),
                      title: "Revert",
                      disabled: N.value,
                      onClick: (B) => Se(s),
                      class: "revert",
                      text: "",
                      severity: "secondary",
                      size: "small"
                    }, {
                      default: j(() => [
                        y(c(F), { icon: "tabler:arrow-back-up" })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])) : T("", !0)
                  ]),
                  y(Ci, {
                    "catalog-id": e.catalogId,
                    revision: u.value,
                    attribute: C,
                    "model-value": de(s),
                    "editor-tag": Ie(C),
                    "link-tag": Z(C),
                    disabled: N.value || E.value,
                    readonly: D(s),
                    context: m.value,
                    "detail-tag": ve(C),
                    onValidity: (B) => ee(s, B),
                    "onUpdate:modelValue": (B) => ue(s, B)
                  }, null, 8, ["catalog-id", "revision", "attribute", "model-value", "editor-tag", "link-tag", "disabled", "readonly", "context", "detail-tag", "onValidity", "onUpdate:modelValue"])
                ], 2))), 128))
              ])
            ], 8, Ui))), 128)),
            (n(!0), p(A, null, H(i.value.panels, (o) => (n(), p(A, {
              key: o.tag
            }, [
              d.value.includes(o.tag) ? (n(), p("section", Ki, [
                (n(), L(ge(o.tag), {
                  "catalog-id": e.catalogId,
                  "product-id": P.value.product_id,
                  family: P.value.family,
                  onNavigate: c(kt)
                }, null, 40, ["catalog-id", "product-id", "family", "onNavigate"]))
              ])) : T("", !0)
            ], 64))), 128))
          ]),
          f("aside", Yi, [
            f("div", Gi, [
              f("div", Qi, [
                y(c(F), { icon: "tabler:history" }),
                l[5] || (l[5] = f("h3", null, "History", -1))
              ]),
              f("div", Zi, [
                le.value ? (n(), p("div", Xi, V(le.value), 1)) : ye.value.length === 0 ? (n(), p("div", en, "No changes recorded yet.")) : T("", !0),
                ke.value ? (n(), p("div", tn, "Names unavailable: " + V(ke.value), 1)) : T("", !0),
                (n(!0), p(A, null, H(ye.value, (o) => (n(), p("div", {
                  key: o.seq + ":" + o.n,
                  class: "pim-history-row"
                }, [
                  f("div", {
                    title: x(o) + (o.ctx ? " · " + o.ctx : "")
                  }, [
                    U(V(x(o)), 1),
                    o.ctx ? (n(), p("span", on, " · " + V(o.ctx), 1)) : T("", !0)
                  ], 8, rn),
                  f("div", an, [
                    f("span", null, [
                      U(V(ne.value[o.actor] ?? c(Et)(o.actor, "Person")), 1),
                      o.source ? (n(), p(A, { key: 0 }, [
                        U(" via " + V(o.source), 1)
                      ], 64)) : T("", !0)
                    ]),
                    f("time", {
                      datetime: o.at
                    }, V(c(hr)(o.at)), 9, nn)
                  ])
                ]))), 128))
              ])
            ]),
            f("div", sn, [
              f("div", ln, [
                y(c(F), { icon: "tabler:circle-check" }),
                l[6] || (l[6] = f("h3", null, "Readiness", -1))
              ]),
              f("div", cn, [
                P.value.is_item ? be.value.length === 0 ? (n(), p("div", dn, "No requirement sets.")) : T("", !0) : (n(), p("div", pn, "Readiness is evaluated on items.")),
                (n(!0), p(A, null, H(be.value, ([o, s]) => (n(), p("div", {
                  key: o,
                  class: "row"
                }, [
                  f("span", {
                    class: xe(["pim-dot", s.length ? "bad" : "ok"])
                  }, null, 2),
                  f("span", null, V(c(X)(o)), 1),
                  f("span", un, V(s.length ? s.length + " to fix" : "Ready"), 1)
                ]))), 128)),
                be.value.some(([, o]) => o.length) ? (n(), p("ul", mn, [
                  (n(!0), p(A, null, H(be.value, ([o, s]) => (n(), p(A, { key: o }, [
                    (n(!0), p(A, null, H(s, (C, B) => (n(), p("li", {
                      key: o + B
                    }, V(ae(C)), 1))), 128))
                  ], 64))), 128))
                ])) : T("", !0)
              ])
            ])
          ])
        ], 512)
      ], 64))
    ], 64));
  }
}), fn = { class: "pim-page" }, hn = /* @__PURE__ */ _e({
  __name: "PimApp",
  setup(e) {
    const t = Ro(), r = jo();
    function a(u) {
      return String(u ?? "").replace(/^\/+|\/+$/g, "");
    }
    he(() => t.value?.route, (u) => {
      const m = a(u);
      yt.view = mr(m);
    }, { immediate: !0 });
    const i = qo((u) => {
      r("navigate", { route: u });
    });
    Pe(i);
    const d = R(() => yt.view);
    return (u, m) => (n(), p("div", fn, [
      d.value.name === "catalogs" ? (n(), L(na, { key: 0 })) : d.value.name === "catalog" ? (n(), L(ri, {
        key: d.value.id,
        "catalog-id": d.value.id
      }, null, 8, ["catalog-id"])) : (n(), L(vn, {
        key: d.value.id + d.value.product,
        "catalog-id": d.value.id,
        "product-id": d.value.product
      }, null, 8, ["catalog-id", "product-id"]))
    ]));
  }
}), gn = `:root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset);box-shadow:none}.p-button.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color)!important;outline:none!important;box-shadow:var(--p-focus-ring-shadow)!important}.p-button.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color)!important;outline-offset:var(--p-focus-ring-offset)!important;box-shadow:none!important}.kx-head{display:flex;align-items:center;gap:12px;padding:20px 24px 14px;flex-wrap:wrap}.kx-head-icon{width:40px;height:40px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-head-icon svg{width:22px;height:22px}.kx-head-text{flex:1 1 12rem;min-width:0}.kx-title{font-size:17px;font-weight:700;color:var(--p-text-color);margin:0}.kx-head-sub{font-size:13px;color:var(--p-text-muted-color);margin:2px 0 0}.kx-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}@media(max-width:767px){.kx-head{padding:12px 16px;gap:8px}.kx-head-icon,.kx-head-text{display:none}.kx-head-actions{flex:1 1 100%;margin-left:0}.kx-head-actions .kx-search{flex:1 1 140px;min-width:0;width:auto;max-width:none}.kx-head-actions .kx-count-muted{display:none}}.kx-shell{flex:1;min-height:0;display:grid;grid-template-columns:var(--kx-rail-width) minmax(0,1fr);background:var(--p-content-background)}.kx-rail{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--p-content-border-color);background:color-mix(in srgb,var(--p-text-color) 2.5%,var(--p-content-background))}.kx-rail-body{flex:1;min-height:0;overflow-y:auto;padding:4px 8px 12px}.kx-main{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}.kx-main-scroll{flex:1;min-height:0;overflow-y:auto;padding:18px 28px 80px 24px;display:flex;flex-direction:column;gap:16px}@media(max-width:760px){.kx-shell{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto minmax(0,1fr)}.kx-rail{max-height:40vh;border-right:none;border-bottom:1px solid var(--p-content-border-color)}.kx-main-scroll{padding:20px 22px 64px}}.kx-railhead{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 12px 10px;border-bottom:1px solid var(--p-content-border-color)}.kx-railhead-title{font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railhead-title b{color:var(--p-text-muted-color);margin-left:4px;font-variant-numeric:tabular-nums}.kx-railhead-acts{display:flex;align-items:center;gap:2px}.kx-railsec+.kx-railsec{border-top:1px solid var(--p-content-border-color)}.kx-railsec-h{display:flex;align-items:center;gap:6px;width:100%;padding:9px 12px 7px;background:none;border:none;cursor:pointer;font:inherit;font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railsec-h:hover{color:var(--p-text-muted-color)}.kx-railsec-chev{width:13px;height:13px;flex:none;transition:transform .15s ease}.kx-railsec:not(.closed) .kx-railsec-chev{transform:rotate(90deg)}.kx-railsec-ic{width:14px;height:14px;flex:none}.kx-railsec-t{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-railsec-h .count{margin-left:auto;color:var(--p-text-muted-color);font-variant-numeric:tabular-nums}.kx-railsec-b{padding:2px 0 8px}.kx-system-tabs.p-tabs{margin-bottom:0;flex:none;min-width:0;border-bottom:1px solid var(--p-content-border-color)}.kx-system-tabs .p-tablist-tab-list{padding-inline:var(--kickside-system-surface-gutter, 24px)}.kx-system-tab-count{padding-inline:6px;border-radius:999px;font-size:inherit;line-height:inherit;color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 8%,transparent);font-variant-numeric:tabular-nums}.kx-system-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;min-height:58px;padding:12px var(--kickside-system-surface-gutter, 24px);color:var(--p-text-muted-color);font-size:12.5px}.kx-system-pane{flex:1;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);overflow:auto}.kx-system-tools{grid-row:1;min-width:0}.kx-system-body{grid-row:2;min-width:0;min-height:0;overflow:auto}.kx-system-pane:has(>.kx-system-body>.kx-empty){grid-template-rows:minmax(120px,auto) minmax(0,1fr)}.kx-rail-nav{display:grid;grid-template-columns:minmax(0,1fr);gap:2px}.kx-rail-item{display:flex;align-items:center;gap:9px;width:100%;min-width:0;height:36px;padding:0 10px;border:1px solid transparent;border-radius:var(--kx-radius-8);cursor:pointer;color:var(--p-text-muted-color);background:transparent;font:inherit;font-size:13px;font-weight:550;text-align:left}.kx-rail-item svg{flex:none;width:17px;height:17px}.kx-rail-item>span{flex:1}.kx-rail-item:hover{color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 5%,transparent)}.kx-rail-item:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-rail-item.on{color:var(--p-text-color);border-color:var(--p-content-border-color);background:var(--p-content-background);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 8%,transparent);font-weight:650}.kx-rail-item.on svg{color:var(--p-primary-color)}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 18%,transparent)}.kx-btn-danger{background:var(--p-danger-600);color:var(--p-danger-contrast-color);border-color:var(--p-danger-600)}.kx-btn-danger:hover:not(:disabled){background:var(--p-danger-700);border-color:var(--p-danger-700)}.p-button:not(.p-button-icon-only):not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height)}.p-button.p-button-icon-only:not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height);width:var(--kx-control-height);padding:0}.p-button.p-button-sm:not(.p-button-icon-only){height:var(--kx-control-height-sm)}.p-button.p-button-icon-only.p-button-sm{height:var(--kx-control-height-sm);width:var(--kx-control-height-sm);padding:0}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input::-webkit-search-cancel-button{display:none}.kx-search-bar{width:220px;max-width:40vw}@media(max-width:640px){.kx-search-bar{flex:1 1 156px;width:auto;min-width:min(156px,100%);max-width:none}}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:color-mix(in srgb,var(--p-primary-color) 75%,var(--p-text-color))}.kx-btn-quiet{background:transparent;color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color));border-color:transparent}.kx-btn-quiet:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);border-color:color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-tabs{display:flex;align-items:stretch;gap:2px;flex-wrap:wrap;width:100%;border-bottom:1px solid var(--p-content-border-color)}.kx-tab{position:relative;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 13px;margin-bottom:-1px;border:none;border-bottom:2px solid transparent;cursor:pointer;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:13px;font-weight:600;transition:color .14s,border-color .14s}.kx-tab:hover{color:var(--p-text-color)}.kx-tab.on{color:var(--p-primary-color);border-bottom-color:var(--p-primary-color)}.kx-tab:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow);border-radius:var(--kx-radius-8)}.kx-tab svg{width:15px;height:15px}.kx-formfield{min-width:0;display:flex;flex-direction:column;gap:5px}.kx-formfield-label{color:var(--p-text-muted-color);font-size:11.5px;font-weight:680}.kx-formfield-help{color:var(--p-text-muted-color);font-size:11.5px;line-height:1.35}.kx-textinput{width:100%;min-width:0;height:var(--kx-control-height);padding:0 10px;border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background);color:var(--p-text-color);font:inherit;font-size:13px}.kx-textinput:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-textinput:read-only{color:var(--p-text-muted-color);background:var(--kx-overlay-subtle)}.kx-textinput:disabled{opacity:.6}.kx-textinput.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}textarea.kx-textinput{height:auto;min-height:120px;padding:9px 10px;line-height:1.45;resize:vertical}.kx-ctx-overlay{position:fixed;inset:0;z-index:1200}.kx-ctx{position:absolute;min-width:168px;padding:4px;display:flex;flex-direction:column;background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-10);box-shadow:0 10px 30px color-mix(in srgb,var(--p-text-color) 20%,transparent)}.kx-ctx-item{height:var(--kx-control-height-sm);padding:0 10px;border:0;border-radius:var(--kx-radius-6);text-align:start;background:transparent;color:var(--p-text-color);font:inherit;font-size:13px;cursor:pointer}.kx-ctx-item:hover:not(:disabled),.kx-ctx-item:focus-visible{background:var(--kx-surface-2);outline:none}.kx-ctx-item:disabled{color:var(--p-text-muted-color);cursor:default}.kx-ctx-item.danger{color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color))}.kx-seg{display:inline-flex;padding:2px;gap:2px;border-radius:var(--kx-radius-8);background:var(--kx-surface-2);border:1px solid var(--p-content-border-color)}.kx-seg-opt{display:inline-flex;align-items:center;gap:6px;height:calc(var(--kx-control-height) - 8px);padding:0 12px;border:0;border-radius:var(--kx-radius-6);background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;cursor:pointer}.kx-seg-opt:hover{color:var(--p-text-color)}.kx-seg-opt.on{background:var(--p-content-background);color:var(--p-text-color);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 14%,transparent)}.kx-seg-opt:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-seg-opt svg{width:15px;height:15px}.kx-seg-count{min-width:17px;height:17px;padding:0 4px;border-radius:var(--kx-radius-6);display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700;color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 16%,transparent)}.kx-nativeselect{appearance:none;height:var(--kx-control-height);padding:0 30px 0 10px;font:inherit;font-size:13px;color:var(--p-text-color);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background) url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%239aa0a6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6 -6'/></svg>") no-repeat right 8px center / 16px}.kx-nativeselect:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-nativeselect:disabled{opacity:.6}.kx-switch{display:inline-flex;align-items:center;gap:9px;cursor:pointer;user-select:none}.kx-switch.disabled{opacity:.5;cursor:default}.kx-switch-track{position:relative;width:34px;height:20px;padding:0;border:0;border-radius:999px;cursor:inherit;background:color-mix(in srgb,var(--p-text-color) 22%,transparent);transition:background .14s}.kx-switch-track[aria-checked=true]{background:var(--p-primary-color)}.kx-switch-track:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-switch-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--p-content-background);transition:transform .14s}.kx-switch-track[aria-checked=true] .kx-switch-thumb{transform:translate(14px)}.kx-switch-label{font-size:13px;color:var(--p-text-color)}.kx-card{position:relative;display:flex;flex-direction:column;gap:9px;padding:13px;cursor:pointer;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background);transition:border-color .15s,box-shadow .15s,transform .15s}.kx-card:hover{border-color:color-mix(in srgb,var(--p-primary-color) 40%,var(--p-content-border-color));box-shadow:0 6px 20px color-mix(in srgb,var(--p-text-color) 8%,transparent);transform:translateY(-1px)}.kx-card-head{display:flex;align-items:center;gap:10px;min-width:0}.kx-card-id{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}.kx-card-name{font-size:14px;font-weight:700;letter-spacing:-.01em;color:var(--p-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-card-meta{display:flex;gap:6px}.kx-card-desc{font-size:12px;color:var(--p-text-muted-color);line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:17px}.kx-card-actions{position:absolute;top:9px;right:9px;display:flex;gap:3px;opacity:0;transition:opacity .12s;background:var(--p-content-background);border-radius:8px}.kx-card:hover .kx-card-actions,.kx-card:focus-within .kx-card-actions{opacity:1}.kx-card .p-button:not(:disabled):hover{transform:none}.kx-card:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-panel{display:flex;flex-direction:column;min-width:0;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background)}.kx-panel-head{display:flex;align-items:center;gap:14px;min-height:54px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.kx-panel-id{min-width:0;flex:1}.kx-panel-title{margin:0;color:var(--p-text-color);font-size:13.5px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-hint{margin:2px 0 0;color:var(--p-text-muted-color);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-acts{display:flex;align-items:center;gap:6px;flex:none}.kx-panel-body{padding:12px 16px 14px;min-width:0}.kx-modal-head-icon{width:38px;height:38px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-modal-head-icon svg{width:20px;height:20px}.kx-modal-head-text{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.kx-modal-head-title{font-size:15.5px;font-weight:700;color:var(--p-text-color);line-height:1.2}.kx-modal-head-sub{font-size:12.5px;font-weight:400;color:var(--p-text-muted-color);line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-notice{display:flex;align-items:flex-start;gap:9px;padding:11px 14px;border-radius:var(--kx-radius-14);font-size:13px;line-height:1.5;background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-notice svg{width:16px;height:16px;flex:none;margin-top:1px}.kx-notice.info svg{color:var(--p-primary-color)}.kx-notice.warn{background:color-mix(in srgb,var(--p-warn-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-warn-500) 30%,transparent)}.kx-notice.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-notice.help{background:color-mix(in srgb,var(--p-help-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-help-500) 30%,transparent)}.kx-notice.success{background:color-mix(in srgb,var(--p-success-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-success-500) 30%,transparent)}.kx-notice.success svg{color:var(--p-success-500)}.kx-notice-text{flex:1;min-width:0}.kx-notice.warn svg{color:var(--p-warn-500)}.kx-notice.error svg{color:var(--p-danger-500)}.kx-notice.help svg{color:var(--p-help-500)}.kx-notice-action{margin-left:8px;padding:2px 10px;border-radius:var(--kx-radius-8);font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:inherit;border:1px solid currentColor}.kx-notice-action:hover:not(:disabled){background:color-mix(in srgb,currentColor 10%,transparent)}.kx-notice-action:disabled{opacity:.6;cursor:default}.kx-drawer-mask{position:fixed;inset:0;z-index:1000;display:flex;justify-content:flex-end;overflow:clip;background:color-mix(in srgb,var(--p-text-color) 32%,transparent);backdrop-filter:blur(2px)}.kx-drawer{width:min(560px,100%);min-width:0;box-sizing:border-box;height:100%;display:flex;flex-direction:column;background:var(--p-content-background);border-left:1px solid var(--p-content-border-color);box-shadow:-16px 0 50px -12px color-mix(in srgb,var(--p-text-color) 40%,transparent)}.kx-drawer-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid var(--p-content-border-color);flex:none}.kx-drawer-title{display:inline-flex;align-items:center;gap:9px;font-size:15px;font-weight:700;color:var(--p-text-color)}.kx-drawer-title svg{width:18px;height:18px;color:var(--p-primary-color)}.kx-drawer-b{flex:1;min-height:0;overflow-y:auto;padding:20px 20px 36px}.kx-drawer-enter-active,.kx-drawer-leave-active{transition:opacity .22s ease}.kx-drawer-enter-active .kx-drawer,.kx-drawer-leave-active .kx-drawer{transition:transform .26s cubic-bezier(.4,0,.2,1)}.kx-drawer-enter-from,.kx-drawer-leave-to{opacity:0}.kx-drawer-enter-from .kx-drawer,.kx-drawer-leave-to .kx-drawer{transform:translate(100%)}.kx-modal-mask{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;padding:20px;background:color-mix(in srgb,var(--p-text-color) 45%,transparent)}.kx-modal{width:min(460px,100%);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-14);overflow:hidden;box-shadow:0 20px 60px color-mix(in srgb,var(--p-text-color) 28%,transparent)}.kx-modal-h{display:flex;align-items:center;gap:11px;padding:14px 16px 4px}.kx-modal-h-ico{width:34px;height:34px;flex:none;display:grid;place-items:center;border-radius:var(--kx-radius-14);background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-modal.danger .kx-modal-h-ico{background:color-mix(in srgb,var(--p-danger-500) 14%,transparent);color:var(--p-danger-500)}.kx-modal-h-ico svg{width:17px;height:17px}.kx-modal-h-text{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}.kx-modal-h-title{font-size:14px;font-weight:700;color:var(--p-text-color)}.kx-modal-h-sub{font-size:12px;color:var(--p-text-muted-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-modal-body{padding:8px 16px 14px;font-size:13px;line-height:1.55;color:var(--p-text-muted-color)}.kx-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-modal-enter-active,.kx-modal-leave-active{transition:opacity .18s ease}.kx-modal-enter-from,.kx-modal-leave-to{opacity:0}.kx-drawer.wide{width:min(720px,100%)}.kx-drawer-f{flex:none;display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-empty{text-align:center;padding:44px 24px;display:flex;flex-direction:column;align-items:center;gap:8px}.kx-empty-ico{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);color:var(--p-primary-color);margin-bottom:4px}.kx-empty-ico svg{width:28px;height:28px}.kx-empty-title{font-size:15px;font-weight:700;color:var(--p-text-color);margin:0}.kx-empty-sub{font-size:13px;color:var(--p-text-muted-color);max-width:380px;margin:0}.kx-empty>.p-button{margin-top:6px}.kx-empty-actions{display:flex;gap:8px;margin-top:6px}.kx-loading{display:flex;align-items:center;gap:8px;color:var(--p-text-muted-color);font-size:13px;padding:24px}.kx-err{margin:0 20px 8px;padding:9px 12px;border-radius:10px;font-size:13px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color)}.kx-err.inline{margin:12px 0 0}.kx-empty.kx-empty-spacious{padding:60px 24px;gap:9px}.kx-empty-spacious .kx-empty-ico{width:58px;height:58px;margin-bottom:5px}.kx-empty-spacious .kx-empty-ico svg{width:27px;height:27px}.kx-empty-spacious .kx-empty-title{font-size:14.5px}.kx-empty-spacious .kx-empty-sub{font-size:12.5px;max-width:360px;line-height:1.55}.kx-empty-ico.primary{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);border:1px solid color-mix(in srgb,var(--p-primary-color) 28%,transparent)}.kx-empty-ico.muted{background:var(--kx-surface-2);color:color-mix(in srgb,var(--p-text-color) 45%,transparent);border:1px solid var(--p-content-border-color)}.kx-empty>.kx-empty-cta{margin-top:8px;padding-inline:16px}.kx-loading.kx-loading-centered{flex:1;display:grid;place-items:center;padding:64px 20px}.kx-loading-inner{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:13px}.kx-loading-inner svg{width:24px;height:24px}.kx-empty-ico.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-note{padding:10px 12px;color:var(--p-text-muted-color);font-size:12.5px;line-height:1.4}.kx-note.error{color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color))}.kx-count-muted{font-size:12.5px;color:var(--p-text-muted-color);display:inline-flex;align-items:center;gap:5px;white-space:nowrap}.kx-tag-sm,.kx-tag-sm.kx-tag-sm{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:var(--kx-radius-tag, 6px);font-size:10.5px;font-weight:600;line-height:1.5;white-space:nowrap}.kx-tag-sm svg,.kx-tag-sm.kx-tag-sm svg{width:12px;height:12px}.kx-tag-caps,.kx-tag-caps.kx-tag-caps{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:var(--kx-radius-tag, 6px);font-size:9px;font-weight:700;line-height:1.5;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.kx-tag-caps svg,.kx-tag-caps.kx-tag-caps svg{width:11px;height:11px}.kx-pill{max-width:190px}.kx-pill-dot{width:6px;height:6px;border-radius:50%;background:currentColor}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;height:100%;min-height:0;container:pim-host / inline-size;color:var(--p-text-color);font-family:var(--kx-font-body);font-size:13px;line-height:1.45;--pim-gutter: var(--kickside-system-surface-gutter, 24px)}*,*:before,*:after{box-sizing:border-box}:host>div{height:100%;min-height:0}.muted{color:var(--p-text-muted-color)}.small{font-size:12px}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px}code.mono{padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--p-text-color) 7%,transparent)}.pim-one-line{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.row{display:flex;align-items:center;gap:10px;min-width:0}.pim-stack{display:grid;gap:14px;min-width:0}.pim-stack.tight{gap:6px}.pim-interactive{appearance:none;border:0;border-radius:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer;padding:0}.pim-sku.p-button{max-width:100%;padding:0;--p-button-sm-padding-x: 0;--p-button-sm-padding-y: 0}.pim-sku .p-button-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-page{height:100%;overflow-y:auto;padding-bottom:32px}.kx-head-text{flex:1;min-width:0}.kx-head-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-head-actions .search{width:200px}.pim-title-line{display:flex;align-items:center;gap:8px;min-width:0}.pim-title-line>.kx-title{flex:0 1 auto}.pim-title-line>code,.pim-title-line>.p-tag{flex:none}.pim-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-toolbar .p-select{min-width:150px}.pim-toolbar-end{display:flex;gap:4px;margin-left:auto}.pim-page>.pim-table,.pim-page>.pim-editor,.pim-page>.kx-err,.pim-page>.kx-loading{margin:0 var(--pim-gutter) 20px}.pim-more{display:flex;justify-content:center;padding:0 var(--pim-gutter) 20px}.pim-entity-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;padding:4px var(--pim-gutter) 24px}.pim-entity-card{position:relative;padding:0;min-width:0}.pim-card-open{display:grid;gap:8px;width:100%;min-width:0;padding:16px}.pim-entity-card>.pim-card-settings{position:absolute;right:10px;top:12px}.pim-card-heading{display:flex;align-items:center;gap:12px;padding-right:32px;min-width:0}.pim-card-icon{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:10px;color:var(--p-primary-color);background:var(--kx-wash-primary)}.pim-card-desc,.pim-card-meta{font-size:12px;color:var(--p-text-muted-color)}.pim-grid-empty{grid-column:1 / -1}.pim-table{border:1px solid var(--p-content-border-color);border-radius:14px;overflow:auto;min-width:0}.pim-grid{width:100%;border-collapse:collapse}.pim-grid th{text-align:left;font-size:12px;font-weight:600;color:var(--p-text-muted-color);white-space:nowrap}.pim-grid th,.pim-grid td{height:44px;max-width:280px;padding:0 12px;border-bottom:1px solid var(--p-content-border-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}.pim-grid td{line-height:20px}.pim-grid td>*{vertical-align:middle}.pim-grid td>.p-tag{box-sizing:border-box;height:20px;vertical-align:top}.pim-grid tbody tr:hover{background:var(--kx-overlay-hover)}.pim-grid tr:last-child td{border-bottom:0}.pim-grid .num{text-align:right;font-variant-numeric:tabular-nums}.pim-grid .pim-select-col{width:44px}.pim-table-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 12px 6px 16px;border-top:1px solid var(--p-content-border-color);color:var(--p-text-muted-color);font-size:12px}.pim-foot-count{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-foot-pages{flex:none}.pim-foot-pages .p-button{gap:4px;white-space:nowrap}.pim-selection{display:flex;align-items:center;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-column-group h3{margin:12px 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-column-option{display:flex;align-items:center;gap:8px;padding:6px 0}.pim-scope-filters-row{padding:0 var(--pim-gutter) 12px}.pim-scope-filters{padding:16px;margin-bottom:12px}.pim-scope-filters h2{margin:0 0 12px}.pim-filter-clear{justify-self:start}.pim-dialog{width:min(480px,calc(100vw - 32px))}.pim-dialog-actions{display:flex;justify-content:flex-end;gap:8px}.kx-err.inline{margin:0}.pim-editor{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}.pim-product-form{border:1px solid var(--p-content-border-color);border-radius:14px;min-width:0}.pim-aspect{padding:14px 20px 18px;border-top:1px solid var(--p-content-border-color)}.pim-aspect:first-child{border-top:0}.pim-aspect-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}.pim-aspect-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-fields{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px 16px}.pim-f{grid-column:span 6;display:grid;gap:4px;align-content:start;min-width:0;position:relative}.pim-f.pim-w-full{grid-column:1 / -1}.pim-f.pim-w-half{grid-column:span 6}.pim-f.pim-w-third{grid-column:span 4}.pim-f.pim-w-quarter{grid-column:span 3}.pim-f-label{display:flex;align-items:center;gap:8px;min-width:0;min-height:22px;font-size:11.5px;line-height:17px}.pim-f-label label{font-weight:680;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pim-f-label .pim-req{margin-left:2px;color:var(--p-warn-700);font-weight:600;cursor:help}.pim-f-note{margin-left:auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:color-mix(in srgb,var(--p-text-muted-color) 80%,transparent)}.pim-f-note.on{color:var(--p-primary-color)}.pim-f.dirty:before{content:"";position:absolute;left:-10px;top:22px;bottom:0;width:2px;border-radius:2px;background:var(--p-primary-color)}.pim-f .p-inputtext,.pim-f .p-textarea,.pim-f .p-select,.pim-f .p-inputnumber,.pim-f .p-autocomplete{width:100%;min-width:0}.pim-quantity{display:grid;grid-template-columns:minmax(0,1fr) 96px;gap:8px}.pim-money{position:relative}.pim-money .p-inputtext{padding-inline-end:52px}.pim-currency{position:absolute;inset-block:0;inset-inline-end:12px;display:grid;place-items:center;font-size:12px;color:var(--p-text-muted-color);pointer-events:none}.pim-read{display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px;min-height:34px;margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.pim-media{display:flex;align-items:center;gap:8px;min-height:34px;margin:0}.pim-media svg{flex:none;width:16px;height:16px}.pim-picker{display:grid;gap:8px}.pim-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.pim-extension-panel{border-top:1px solid var(--p-content-border-color)}.pim-lineage{display:flex;align-items:center;gap:6px;padding:0 var(--pim-gutter) 12px}.pim-card-body{padding:10px 16px}.pim-card-body.pad{padding:14px 16px}.pim-group-head{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.pim-group-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-group-head svg{width:16px;height:16px;color:var(--p-text-muted-color)}.pim-findings{margin:0;padding-left:16px}.pim-history-row{display:grid;gap:2px;padding:6px 0;border-bottom:1px solid var(--p-content-border-color);min-width:0}.pim-history-row>div{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-history-row>.pim-history-by{display:flex;gap:6px}.pim-history-by>span{min-width:0;overflow:hidden;text-overflow:ellipsis}.pim-history-by>time{flex:none}.pim-history-by>time:before{content:"· "}.pim-history-row:last-child{border-bottom:0}.pim-dot{flex:none;width:10px;height:10px;border-radius:999px;background:color-mix(in srgb,var(--p-text-color) 16%,transparent)}.pim-dot.ok{background:var(--p-success-500)}.pim-dot.bad{background:var(--p-danger-500)}@media(max-width:767px){.pim-head .kx-head-icon{display:none}.pim-head .kx-head-text{display:block;flex:1 1 0}.pim-head .kx-head-actions{display:contents}.pim-head:after{content:"";flex-basis:100%}.pim-head:after,.pim-head .pim-primary{order:1}.pim-head .kx-head-actions>:not(.pim-primary){order:2}.pim-head .pim-discard:disabled{display:none}.pim-head .kx-head-actions>.search{flex:1 1 0}.pim-toolbar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-inline:0}.pim-toolbar>*{flex:none}.pim-toolbar .p-select{min-width:124px}}@container pim-host (max-width: 1100px){.pim-editor{grid-template-columns:minmax(0,1fr)}.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:span 6}}@container pim-host (max-width: 720px){.pim-f,.pim-f.pim-w-half,.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:1 / -1}.kx-head-actions .search{flex:1 1 140px;width:auto;min-width:0}.pim-toolbar-end{margin-left:0}.pim-entity-grid{grid-template-columns:minmax(0,1fr)}.pim-foot-label{display:none}.pim-title-line{flex-wrap:wrap;row-gap:4px}.pim-title-line>.kx-title{flex:1 0 100%}.pim-aspect{padding-inline:14px}}`, xn = { props: { type: "object", properties: { route: { type: "string", default: "", description: "Address inside the pages: empty for the catalogs, a catalog id, or <catalog>/p/<product> for a product." } } } }, bn = {
  wippy: xn
};
class br extends Uo {
  static get wippyConfig() {
    return {
      propsSchema: bn.wippy.props,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: gn
    };
  }
  static get vueConfig() {
    return { rootComponent: hn, plugins: [co] };
  }
}
async function Dn() {
  return br;
}
Lr(import.meta.url, br);
export {
  Dn as webComponent
};
