import X from "primevue/config";
import Z from "primevue/menu";
import tt from "primevue/portal";
import { renderSlot as A, createCommentVNode as et, h as it, Teleport as rt, ref as g, createApp as ot, inject as P, onMounted as nt, onUnmounted as st, watch as at } from "vue";
import { addCollection as pt } from "@iconify/vue";
import { config as L, addIcons as lt, on as ct, applyThemeMode as b, host as dt, hostCss as ht, loadCss as ut, define as mt, api as D } from "@wippy-fe/proxy";
import { getActivePinia as ft, createPinia as gt, setActivePinia as bt } from "pinia";
const xt = "data-wippy-overlay-layer";
function W() {
  return typeof window < "u" && typeof window.document < "u";
}
function B() {
  return W() && typeof HTMLElement < "u" && Object.hasOwn(HTMLElement.prototype, "popover");
}
function wt() {
  return B() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("anchor-name: --a") && CSS.supports("top", "anchor(--a bottom)");
}
const yt = /\bp-(?:select|multiselect|treeselect|cascadeselect)-overlay\b/;
let vt = 0;
const y = /* @__PURE__ */ new WeakMap();
function T(t, e) {
  const i = t.style;
  i.setProperty("position", "fixed", "important"), i.setProperty("inset", "auto", "important"), i.setProperty("margin", "0", "important"), i.setProperty("position-anchor", e), i.setProperty("top", `anchor(${e} bottom)`, "important"), i.setProperty("left", `anchor(${e} left)`, "important"), i.setProperty("position-try-fallbacks", "flip-block");
}
function _t(t, e) {
  if (!yt.test(t.className))
    return;
  const i = t.style.cssText;
  T(t, e), t.getAttribute("popover") !== "manual" && t.setAttribute("popover", "manual");
  try {
    t.matches(":popover-open") || t.showPopover();
  } catch {
  }
  if (!t.matches(":popover-open")) {
    t.removeAttribute("popover"), t.style.cssText = i;
    return;
  }
  if (!y.has(t)) {
    const r = new MutationObserver(() => {
      t.style.getPropertyPriority("top") !== "important" && T(t, e);
    });
    r.observe(t, { attributes: !0, attributeFilter: ["style"] }), y.set(t, r);
  }
}
function V(t) {
  const e = y.get(t);
  e && (e.disconnect(), y.delete(t));
}
function kt(t) {
  const e = t && typeof t.getRootNode == "function" ? t.getRootNode() : null;
  return e instanceof ShadowRoot ? e : null;
}
function C(t) {
  t.style.top = "0px", t.style.left = "0px";
  const e = t.getBoundingClientRect();
  t.style.top = `${-window.scrollY - e.top}px`, t.style.left = `${-window.scrollX - e.left}px`;
}
const v = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new WeakMap();
let O = !1, E = !1;
function Ct() {
  E = !1;
  for (const t of v) {
    if (!t.isConnected) {
      for (const e of Array.from(t.children))
        e instanceof HTMLElement && V(e);
      v.delete(t), R.get(t)?.disconnect();
      continue;
    }
    t.childElementCount > 0 && C(t);
  }
}
function z() {
  E || (E = !0, requestAnimationFrame(Ct));
}
function Et(t) {
  const e = document.createElement("div");
  e.setAttribute(xt, "");
  const i = B();
  if (e.style.cssText = i ? "position:fixed;width:0 !important;height:0 !important;margin:0 !important;border:0 !important;padding:0 !important;background:transparent !important;color:inherit !important;overflow:visible !important;" : "position:fixed;top:0;left:0;width:0;height:0;", i && e.setAttribute("popover", "manual"), t.appendChild(e), i) {
    try {
      e.showPopover();
    } catch {
    }
    e.matches(":popover-open") || (e.removeAttribute("popover"), e.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;");
  }
  C(e);
  const r = new MutationObserver((o) => {
    const n = e.__wippyAnchorName;
    for (const a of o) {
      if (n)
        for (const s of Array.from(a.addedNodes))
          s instanceof HTMLElement && _t(s, n);
      for (const s of Array.from(a.removedNodes))
        s instanceof HTMLElement && V(s);
    }
    e.isConnected && e.childElementCount > 0 && C(e);
  });
  return r.observe(e, { childList: !0 }), R.set(e, r), v.add(e), O || (O = !0, window.addEventListener("scroll", z, { capture: !0, passive: !0 }), window.addEventListener("resize", z, { passive: !0 })), e;
}
function $(t) {
  if (!(!t.hostRoot || t.layer) && (t.layer = Et(t.hostRoot), wt())) {
    const e = t.$el ? t.$el.parentElement : null;
    e && (t.anchorName = `--wippy-a-${++vt}`, t.anchorTrigger = e, e.style.setProperty("anchor-name", t.anchorName), t.layer.__wippyAnchorName = t.anchorName);
  }
}
function I(t) {
  if (t.anchorTrigger && (t.anchorTrigger.style.removeProperty("anchor-name"), t.anchorTrigger = null), t.anchorName = null, t.layer) {
    for (const e of Array.from(t.layer.children))
      e instanceof HTMLElement && V(e);
    v.delete(t.layer), R.get(t.layer)?.disconnect(), t.layer.remove(), t.layer = null;
  }
}
let N = !1;
function St() {
  if (N)
    return;
  const t = Z;
  !t.methods || typeof t.methods.bindOutsideClickListener != "function" || (t.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (e) => {
      const i = e.composedPath(), r = this.container && !i.includes(this.container), o = !(this.target && i.includes(this.target));
      this.overlayVisible && r && o ? this.hide() : !this.popup && r && o && (this.focusedOptionIndex = -1);
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, N = !0);
}
let j = !1;
function Pt() {
  if (j)
    return;
  j = !0;
  const t = tt;
  t.computed = t.computed || {}, t.computed.inline = function() {
    return !!this.disabled || this.appendTo === "self";
  }, t.computed.resolvedTarget = function() {
    return this.appendTo == null || this.appendTo === "body" ? this.hostRoot ? this.layer : document.body : this.appendTo;
  }, t.data = function() {
    return { mounted: !1, hostRoot: null, layer: null, anchorName: null, anchorTrigger: null };
  }, t.mounted = function() {
    W() && (this.hostRoot = kt(this.$el), this.mounted = !0, this.hostRoot && (this.inline || $(this), this.$watch("inline", (e) => {
      e ? I(this) : $(this);
    })));
  }, t.render = function() {
    return this.inline ? A(this.$slots, "default", { key: 0 }) : this.mounted ? it(rt, { key: 1, to: this.resolvedTarget || document.body }, [
      A(this.$slots, "default")
    ]) : et("", !0);
  }, t.unmounted = function() {
    I(this);
  };
}
const Vt = {
  install: (t) => {
    St(), Pt(), t.use(X, { theme: "none" });
  }
};
var S = "data-wippy-visible";
function H(t) {
  const e = t.getAttribute(S);
  return e === "true" ? !0 : e === "false" ? !1 : null;
}
var Rt = Object.defineProperty, At = (t, e, i) => e in t ? Rt(t, e, { enumerable: !0, configurable: !0, writable: !0, value: i }) : t[e] = i, c = (t, e, i) => At(t, typeof e != "symbol" ? e + "" : e, i), Lt = [
  "themeConfigUrl",
  "primeVueCssUrl",
  "markdownCssUrl",
  "iframeCssUrl"
], Tt = [
  ":where([data-wippy-theme-root]).w-theme-light",
  ":where([data-wippy-theme-root]).w-theme-dark"
].join(`,
`);
function M(t) {
  const e = t.startsWith("--") ? t : `--${t}`;
  return /^--[-\w\u0080-\uFFFF]+$/.test(e) ? e : null;
}
function Ot(...t) {
  const e = /* @__PURE__ */ new Set();
  for (const i of t)
    if (i)
      for (const [r, o] of Object.entries(i)) {
        if ((r === "@light" || r === "@dark") && o && typeof o == "object") {
          for (const [a, s] of Object.entries(o)) {
            const l = typeof s == "string" ? M(a) : null;
            l && e.add(l);
          }
          continue;
        }
        const n = typeof o == "string" ? M(r) : null;
        n && e.add(n);
      }
  return [...e].sort();
}
function zt(t) {
  if (t.length === 0)
    return "";
  const e = t.map((i) => `  ${i}: inherit;`).join(`
`);
  return `${Tt} {
${e}
}`;
}
function $t(t, e) {
  const i = zt(e);
  i && F(t, i, "@wippy-fe/css-variables-bridge");
}
function It(t, e) {
  const r = (e ?? Lt).map(async (o) => {
    const n = ht[o];
    if (!n)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${o}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await ut(n);
    } catch (a) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${o}" (${n}):`, a), null;
    }
  });
  return Promise.all(r).then((o) => {
    for (const n of o) {
      if (!n)
        continue;
      const a = document.createElement("style");
      a.textContent = n, a.setAttribute("role", "@wippy-fe/host-css"), t.appendChild(a);
    }
  });
}
function Nt(t, e) {
  const i = document.createElement("style");
  i.textContent = e, t.appendChild(i);
}
function F(t, e, i) {
  if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype) {
    const o = new CSSStyleSheet();
    o.replaceSync(e), t.adoptedStyleSheets = [...t.adoptedStyleSheets, o];
    return;
  }
  const r = document.createElement("style");
  r.setAttribute("role", i), r.textContent = e, t.appendChild(r);
}
function jt(t, e) {
  F(t, e, "@wippy-fe/custom-css");
}
function K(t) {
  return t.__wippyHost ?? null;
}
function Ht(t) {
  return t.replace(/-([a-z])/g, (e, i) => i.toUpperCase());
}
function Mt(t, e, i) {
  switch (i.type) {
    case "string":
      return { value: e };
    case "number": {
      const r = Number.parseFloat(e);
      return Number.isNaN(r) ? { value: void 0, error: `Invalid ${t}: expected a number` } : { value: r };
    }
    case "integer": {
      const r = Number.parseInt(e, 10);
      return Number.isNaN(r) ? { value: void 0, error: `Invalid ${t}: expected an integer` } : { value: r };
    }
    case "boolean":
      return { value: e !== "false" };
    case "array":
    case "object":
      try {
        const r = JSON.parse(e);
        return i.type === "array" && !Array.isArray(r) ? { value: void 0, error: `Invalid ${t}: expected a JSON array` } : { value: r };
      } catch {
        return { value: void 0, error: `Invalid ${t}: must be valid JSON` };
      }
    default:
      return { value: e };
  }
}
function k(t, e) {
  const i = {}, r = [];
  for (const [o, n] of Object.entries(e.properties)) {
    const a = t.getAttribute(o), s = Ht(o);
    if (a === null) {
      n.default !== void 0 && (i[s] = n.default);
      continue;
    }
    const l = Mt(o, a, n);
    l.error ? r.push(l.error) : i[s] = l.value;
  }
  return { props: i, errors: r };
}
var Ut = class {
  constructor(t, e) {
    c(this, "_props"), c(this, "_errors"), c(this, "_content"), c(this, "_hostVisibility"), c(this, "_propsListeners", /* @__PURE__ */ new Set()), c(this, "_contentListeners", /* @__PURE__ */ new Set()), c(this, "_hostVisibilityListeners", /* @__PURE__ */ new Set()), c(this, "_disposed", !1), c(this, "_emitToDom"), c(this, "props"), c(this, "events"), c(this, "content"), c(this, "hostVisibility"), this._props = t.props, this._errors = t.errors, this._content = t.content, this._hostVisibility = t.hostVisibility, this._emitToDom = e;
    const i = this;
    this.props = {
      get value() {
        return i._props;
      },
      get errors() {
        return i._errors;
      },
      subscribe(r, o) {
        return i._subscribeProps(r, o);
      }
    }, this.events = {
      emit(r, o) {
        i._disposed || i._emitToDom(r, o);
      }
    }, this.content = t.hasContent ? {
      get value() {
        return i._content;
      },
      subscribe(r, o) {
        return i._subscribeContent(r, o);
      }
    } : null, this.hostVisibility = {
      get value() {
        return i._hostVisibility;
      },
      subscribe(r, o) {
        return i._subscribeHostVisibility(r, o);
      }
    };
  }
  /** @internal */
  notifyProps(t, e) {
    if (!this._disposed) {
      this._props = t, this._errors = e;
      for (const i of this._propsListeners)
        i(t, e);
    }
  }
  /** @internal */
  notifyContent(t) {
    if (!this._disposed) {
      this._content = t;
      for (const e of this._contentListeners)
        e(t);
    }
  }
  /** @internal */
  notifyHostVisibility(t, e) {
    if (!(this._disposed || t === e)) {
      this._hostVisibility = t;
      for (const i of this._hostVisibilityListeners)
        i(t, e);
    }
  }
  /** @internal */
  dispose() {
    this._disposed || (this._disposed = !0, this._propsListeners.clear(), this._contentListeners.clear(), this._hostVisibilityListeners.clear());
  }
  _subscribeProps(t, e) {
    if (this._disposed || e?.signal?.aborted)
      return () => {
      };
    this._propsListeners.add(t), e?.immediate && t(this._props, this._errors);
    const i = () => {
      this._propsListeners.delete(t), e?.signal?.removeEventListener("abort", i);
    };
    return e?.signal?.addEventListener("abort", i, { once: !0 }), i;
  }
  _subscribeContent(t, e) {
    if (this._disposed || e?.signal?.aborted)
      return () => {
      };
    this._contentListeners.add(t), e?.immediate && t(this._content);
    const i = () => {
      this._contentListeners.delete(t), e?.signal?.removeEventListener("abort", i);
    };
    return e?.signal?.addEventListener("abort", i, { once: !0 }), i;
  }
  _subscribeHostVisibility(t, e) {
    if (this._disposed || e?.signal?.aborted)
      return () => {
      };
    this._hostVisibilityListeners.add(t), e?.immediate && t(this._hostVisibility, this._hostVisibility);
    const i = () => {
      this._hostVisibilityListeners.delete(t), e?.signal?.removeEventListener("abort", i);
    };
    return e?.signal?.addEventListener("abort", i, { once: !0 }), i;
  }
}, Dt = class extends HTMLElement {
  constructor() {
    super(), c(this, "_internals"), c(this, "_contentObserver", null), c(this, "_initialized", !1), c(this, "_container", null), c(this, "_reactive", null), c(this, "_lastProps", null), c(this, "_lastErrors", []), c(this, "_lastContent", null), c(this, "_themeUnsub", null), c(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = H(this);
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
    const t = this.wippyConfig, e = Object.keys(t.propsSchema.properties), i = t.extraObservedAttributes ?? [];
    return [.../* @__PURE__ */ new Set([...e, ...i, S])];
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
    return K(this);
  }
  /**
   * Emit a CustomEvent that bubbles and crosses shadow DOM boundaries.
   */
  emitEvent(t, e) {
    this.dispatchEvent(new CustomEvent(t, {
      bubbles: !0,
      composed: !0,
      detail: e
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
      const t = this.constructor.wippyConfig, e = !!t.contentTemplate;
      let i, r;
      if (this._lastProps !== null)
        i = this._lastProps, r = this._lastErrors;
      else {
        const n = k(this, t.propsSchema);
        t.validateProps && n.errors.push(...t.validateProps(n.props)), i = n.props, r = n.errors, this._lastProps = i, this._lastErrors = r;
      }
      const o = e ? this._lastContent ?? this._extractContent(t.contentTemplate) : null;
      e && this._lastContent === null && (this._lastContent = o), this._reactive = new Ut(
        { props: i, errors: r, content: o, hasContent: e, hostVisibility: this._hostVisible },
        this.emitEvent.bind(this)
      );
    }
    return this._reactive;
  }
  // ── Lifecycle ──────────────────────────────────────────────
  connectedCallback() {
    this._internals.states.add("loading");
    try {
      const t = this.constructor.wippyConfig, e = this._initialized, i = this.shadowRoot ?? this.attachShadow({ mode: t.shadowMode ?? "open" });
      let r;
      if (e)
        r = this._container;
      else {
        this.onInit(i), t.inlineCss && Nt(i, t.inlineCss);
        try {
          const p = L?.theming, h = Ot(
            p?.global?.cssVariables,
            p?.children?.cssVariables
          );
          $t(i, h);
        } catch {
        }
        if (t.customCss !== !1)
          try {
            const p = L?.theming, h = [p?.global?.customCSS, p?.children?.customCSS].filter(Boolean).join(`
`);
            h && jt(i, h);
          } catch {
          }
        (t.hostCssKeys === void 0 || t.hostCssKeys.length > 0) && It(i, t.hostCssKeys), r = document.createElement("div"), r.setAttribute("data-wippy-theme-root", "");
        const l = t.containerClasses ?? [];
        l.length > 0 && r.classList.add(...l), i.appendChild(r), this._container = r, lt(pt);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = ct("@theme", (l) => this._applyTheme(l)));
      const { props: o, errors: n } = k(this, t.propsSchema);
      t.validateProps && n.push(...t.validateProps(o));
      const a = o;
      this._lastProps = a, this._lastErrors = n;
      let s = null;
      t.contentTemplate && (s = this._extractContent(t.contentTemplate), this._lastContent = s, this._contentObserver = new MutationObserver(() => {
        const l = this._extractContent(t.contentTemplate);
        this._lastContent = l, this._reactive?.notifyContent(l), this.onContentChanged(l);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(i, r, a, n, s, e), this._internals.states.delete("loading"), this._internals.states.add("ready"), e || (this._initialized = !0), this.onReady(), this.emitEvent("load");
    } catch (t) {
      this.onError(t), this._internals.states.delete("loading"), this._internals.states.add("error"), this.emitEvent("error", {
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
  _applyTheme(t = dt.getThemeMode?.()) {
    b(t, this), this._container && b(t, this._container);
  }
  disconnectedCallback() {
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), b("auto", this), this._container && b("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), this.emitEvent("unload"), this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus;
  }
  attributeChangedCallback(t, e, i) {
    if (e === i)
      return;
    if (t === S) {
      const s = this._hostVisible, l = H(this);
      if (l === s)
        return;
      this._hostVisible = l, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(l, s), this.onHostVisibilityChanged(l, s));
      return;
    }
    const r = this.constructor.wippyConfig, { props: o, errors: n } = k(this, r.propsSchema);
    r.validateProps && n.push(...r.validateProps(o));
    const a = o;
    this._lastProps = a, this._lastErrors = n, this._reactive?.notifyProps(a, n), this.onPropsChanged(a, n);
  }
  // ── Hooks ──────────────────────────────────────────────────
  /** Called right after shadow DOM is attached, before CSS or container. */
  onInit(t) {
  }
  /** Called after internals state is set to ready, before the `load` event. */
  onReady() {
  }
  /** Called when connectedCallback throws. Default logs to console. */
  onError(t) {
    console.error(`${this.constructor.name} initialization failed:`, t);
  }
  /** Called when observed attributes change. Override to update framework state. */
  onPropsChanged(t, e) {
  }
  /**
   * Called when the host changes logical activity. `null` means unmanaged.
   * This does not imply a DOM remount or a CSS/viewport visibility change.
   */
  onHostVisibilityChanged(t, e) {
  }
  /**
   * Extract text from a child `<template data-type="...">` element.
   * Uses `.content.textContent` since `<template>` stores content in a DocumentFragment.
   */
  _extractContent(t) {
    return this.querySelector(`template[data-type="${t}"]`)?.content.textContent?.trim() ?? null;
  }
  /** Called when child `<template>` content changes. Override to update framework state. */
  onContentChanged(t) {
  }
};
function Wt(t) {
  return t.__wippyHostBus ?? null;
}
function Bt(t) {
  return t.dataset.wippyPanelId ?? null;
}
var Ft = Object.defineProperty, Kt = (t, e, i) => e in t ? Ft(t, e, { enumerable: !0, configurable: !0, writable: !0, value: i }) : t[e] = i, m = (t, e, i) => Kt(t, typeof e != "symbol" ? e + "" : e, i), Y = /* @__PURE__ */ Symbol("wippy:emit"), q = /* @__PURE__ */ Symbol("wippy:props"), Yt = /* @__PURE__ */ Symbol("wippy:props_error"), qt = /* @__PURE__ */ Symbol("wippy:content"), Jt = /* @__PURE__ */ Symbol("wippy:panel-id"), Gt = /* @__PURE__ */ Symbol("wippy:layout-bus"), Qt = /* @__PURE__ */ Symbol("wippy:host"), J = /* @__PURE__ */ Symbol("wippy:host-visibility");
function pe() {
  const t = P(q);
  if (!t)
    throw new Error("useProps() must be called inside a WippyVueElement");
  return t;
}
function le() {
  const t = P(Y);
  if (!t)
    throw new Error("useEvents() must be called inside a WippyVueElement");
  return t;
}
function Xt() {
  const t = P(J);
  if (!t)
    throw new Error("useHostVisibility() must be called inside a WippyVueElement");
  return t;
}
function ce(t) {
  const e = Xt();
  let i = !1, r = null, o = !1;
  function n() {
    if (r)
      return o = !0, r;
    let a;
    try {
      a = Promise.resolve(t());
    } catch (l) {
      a = Promise.reject(l);
    }
    const s = a.finally(() => {
      if (r === s && (r = null, i && o))
        return o = !1, n();
    });
    return r = s, s;
  }
  return nt(() => (i = !0, n())), st(() => {
    i = !1, o = !1;
  }), at(e, (a, s) => {
    if (i && s === !1 && a === !0)
      return n();
  }), e;
}
var Zt = class extends Dt {
  constructor() {
    super(...arguments), m(this, "_vueApp", null), m(this, "_propsRef", g({})), m(this, "_errorsRef", g([])), m(this, "_contentRef", g(null)), m(this, "_hostVisibilityRef", g(null)), m(this, "_bridgeAbort", null);
  }
  /**
   * Override to provide Vue-specific configuration.
   */
  static get vueConfig() {
    throw new Error("WippyVueElement subclass must override static get vueConfig()");
  }
  onMount(t, e, i, r, o, n) {
    const a = this.constructor.vueConfig;
    this._propsRef.value = i, this._errorsRef.value = r, this._contentRef.value = o ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const p of r)
      this.emitEvent("invalid", { message: p });
    const s = new AbortController();
    this._bridgeAbort = s, this.reactive.props.subscribe((p, h) => {
      this._propsRef.value = p, this._errorsRef.value = [...h];
      for (const d of h)
        this.emitEvent("invalid", { message: d });
    }, { signal: s.signal }), this.reactive.content && this.reactive.content.subscribe((p) => {
      this._contentRef.value = p;
    }, { signal: s.signal }), this.reactive.hostVisibility.subscribe((p) => {
      this._hostVisibilityRef.value = p;
    }, { signal: s.signal });
    const l = (p) => {
      if (s.signal.aborted)
        return;
      const h = ft(), d = ot(p.rootComponent);
      this._vueApp = d;
      const u = gt();
      if (p.piniaPlugins)
        for (const _ of p.piniaPlugins)
          u.use(_);
      if (d.use(u), p.plugins)
        for (const _ of p.plugins)
          d.use(_);
      d.provide(q, this._propsRef), d.provide(Yt, this._errorsRef), d.provide(Y, this.emitEvent.bind(this)), d.provide(qt, this._contentRef), d.provide(J, this._hostVisibilityRef), d.provide(Jt, Bt(this)), d.provide(Gt, Wt(this)), d.provide(Qt, K(this)), p.providers && p.providers(d, this), d.mount(e), h && bt(h);
    };
    if (a.rootComponent)
      l(a);
    else if (a.lazyConfig) {
      const p = document.createElement("wippy-loading");
      p.setAttribute("no-bg", ""), e.appendChild(p), a.lazyConfig().then((h) => {
        s.signal.aborted || (p.remove(), l(h));
      }).catch((h) => {
        if (s.signal.aborted)
          return;
        const d = h instanceof Error ? h.message : String(h), u = document.createElement("wippy-error");
        u.setAttribute("title", "Failed to load"), u.setAttribute("message", d), p.replaceWith(u), this.emitEvent("error", { message: d });
      });
    } else
      throw new Error("WippyVueElement vueConfig must provide rootComponent or lazyConfig");
  }
  onUnmount() {
    this._bridgeAbort?.abort(), this._bridgeAbort = null, this._vueApp && (this._vueApp.unmount(), this._vueApp = null);
  }
};
function de(t, e, i, r) {
  class o extends Zt {
    static get wippyConfig() {
      return { propsSchema: i, hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"], inlineCss: r };
    }
    static get vueConfig() {
      return { rootComponent: e, plugins: [Vt] };
    }
  }
  return mt(t, o), o;
}
const he = ':host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}.kx-head{display:flex;align-items:center;gap:12px;padding:20px 24px 14px;flex-wrap:wrap}.kx-head-icon{width:40px;height:40px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-head-icon svg{width:22px;height:22px}.kx-head-text{min-width:0}.kx-title{font-size:17px;font-weight:700;color:var(--p-text-color);margin:0}.kx-head-sub{font-size:13px;color:var(--p-text-muted-color);margin:2px 0 0}.kx-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}.kx-empty{text-align:center;padding:44px 24px;display:flex;flex-direction:column;align-items:center;gap:8px}.kx-empty-ico{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);color:var(--p-primary-color);margin-bottom:4px}.kx-empty-ico svg{width:28px;height:28px}.kx-empty-title{font-size:15px;font-weight:700;color:var(--p-text-color);margin:0}.kx-empty-sub{font-size:13px;color:var(--p-text-muted-color);max-width:380px;margin:0}.kx-empty>.p-button{margin-top:6px}.kx-empty-actions{display:flex;gap:8px;margin-top:6px}.kx-loading{display:flex;align-items:center;gap:8px;color:var(--p-text-muted-color);font-size:13px;padding:24px}.kx-err{margin:0 20px 8px;padding:9px 12px;border-radius:10px;font-size:13px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-600, var(--p-danger-500))}.kx-err.inline{margin:12px 0 0}.kx-empty.kx-empty-spacious{padding:60px 24px;gap:9px}.kx-empty-spacious .kx-empty-ico{width:58px;height:58px;margin-bottom:5px}.kx-empty-spacious .kx-empty-ico svg{width:27px;height:27px}.kx-empty-spacious .kx-empty-title{font-size:14.5px}.kx-empty-spacious .kx-empty-sub{font-size:12.5px;max-width:360px;line-height:1.55}.kx-empty-ico.primary{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);border:1px solid color-mix(in srgb,var(--p-primary-color) 28%,transparent)}.kx-empty-ico.muted{background:var(--kx-surface-2);color:color-mix(in srgb,var(--p-text-color) 45%,transparent);border:1px solid var(--p-content-border-color)}.kx-empty>.kx-empty-cta{margin-top:8px;padding-inline:16px}.kx-loading.kx-loading-centered{flex:1;display:grid;place-items:center;padding:64px 20px}.kx-loading-inner{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:13px}.kx-loading-inner svg{width:24px;height:24px}.kx-tag-sm,.kx-tag-sm.kx-tag-sm{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:var(--kx-radius-tag, 6px);font-size:10.5px;font-weight:600;line-height:1.5;white-space:nowrap}.kx-tag-sm svg,.kx-tag-sm.kx-tag-sm svg{width:12px;height:12px}.kx-tag-caps,.kx-tag-caps.kx-tag-caps{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:var(--kx-radius-tag, 6px);font-size:9px;font-weight:700;line-height:1.5;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.kx-tag-caps svg,.kx-tag-caps.kx-tag-caps svg{width:11px;height:11px}:host{display:block;height:100%;min-height:0;color:var(--p-text-color);font-family:var(--p-font-family, inherit);font-size:13px;line-height:1.45}*,*:before,*:after{box-sizing:border-box}.muted{color:var(--p-text-muted-color)}.small{font-size:12px}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px}code.mono,span.mono{padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--p-text-color) 7%,transparent)}.row{display:flex;align-items:center;gap:10px}.pim-grid{width:100%;border-collapse:collapse}.pim-grid th{text-align:left;font-size:12px;font-weight:600;color:var(--p-text-muted-color)}.pim-grid th,.pim-grid td{height:40px;padding:8px 12px;border-bottom:1px solid var(--p-content-border-color)}.pim-grid tbody tr:hover{background:var(--kx-overlay-hover)}.pim-grid tr:last-child td{border-bottom:0}.pim-table{border:1px solid var(--p-content-border-color);border-radius:14px;overflow:auto}.pim-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:12px var(--kickside-system-surface-gutter, 24px)}.pim-toolbar .p-select{min-width:140px}.pim-entity-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px;padding:18px var(--kickside-system-surface-gutter, 24px) 28px}.pim-interactive{appearance:none;border:0;border-radius:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer;padding:0}.pim-entity-card{padding:0}.pim-entity-card .pim-card-open{display:flex;flex-direction:column;gap:9px;width:100%;padding:16px}.pim-entity-card>.pim-card-settings{position:absolute;right:10px;top:10px}.pim-card-heading{gap:12px;padding-right:28px;width:100%}.pim-card-icon{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:10px;color:var(--p-primary-color);background:var(--kx-wash-primary)}.pim-card-meta{flex-wrap:wrap;font-size:12px;color:var(--p-text-muted-color)}.pim-card-meta>span+span:before{content:"·";margin-right:6px}.pim-principal-list{display:grid;gap:8px}.pim-principal-service{display:grid;gap:4px}.row.wrap{flex-wrap:wrap}.pim-principal-service>span{font-size:11.5px;font-weight:680}.pim-group-head{display:flex;align-items:center;gap:8px;padding:16px;border-bottom:1px solid var(--p-content-border-color)}.pim-group-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-group-head svg{width:16px;height:16px;color:var(--p-text-muted-color)}.pim-page-body{padding:16px 24px}.kx-head-text{flex:1}.kx-head-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-head-actions .search{width:180px}.pim-panel-head .kx-title{font-size:16px}.pim-title-line{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.native-dialog{color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:14px;padding:0;max-width:min(680px,92vw);max-height:85vh;overflow:auto}.native-dialog::backdrop{background:var(--p-mask-background)}.native-dialog .dialog-box,.native-dialog .pim-sheet{width:auto;max-width:100%}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;height:100%;min-height:0;font-family:var(--kx-font-body)}.num{text-align:right;font-variant-numeric:tabular-nums}.pim-stack{display:grid;gap:12px}.cell{display:inline-flex;align-items:center;min-width:32px;font-variant-numeric:tabular-nums}.cell.zero{color:var(--p-text-muted-color)}.pim-sheet{width:min(720px,calc(100vw - 32px));max-height:calc(100vh - 32px);overflow:auto;background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:14px}:host>div{height:100%;min-height:0}.pim-sheet .pim-page-body{max-width:960px}.pim-stock-command{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.pim-stock-command>.pim-stock-quantity{flex:0 1 100px;min-width:80px}.pim-stock-quantity .p-inputnumber-input{width:100%}.pim-stock-command>.p-select{flex:1 1 160px;min-width:120px}.pim-stock-command>.pim-stock-note{flex:1 1 140px;min-width:100px}.pim-stock-command>.p-button{margin-left:auto}';
class w extends Error {
  constructor(e, i, r) {
    super(e.message ?? e.error ?? `${i} failed`), this.name = "ApiError", this.kind = e.kind, this.details = e.details, this.retryable = e.retryable, this.status = r;
  }
}
function G(t, e) {
  const i = t;
  if (i && typeof i == "object" && i.success === !1) throw new w(i, e);
  return i && typeof i == "object" && i.data !== void 0 ? i.data : t;
}
function Q(t, e) {
  if (t instanceof w) return t;
  const i = t?.response;
  return i?.data ? new w(i.data, e, i.status) : t instanceof Error ? t : new w({ kind: "Unavailable" }, e);
}
async function te(t, e, i) {
  try {
    return G((await D.get(t, { params: i })).data, e);
  } catch (r) {
    throw Q(r, e);
  }
}
async function x(t, e, i) {
  try {
    return G((await D.post(t, e)).data, i);
  } catch (r) {
    throw Q(r, i);
  }
}
const f = "/api/v1/pim-inventory/catalogs";
function ue() {
  return `ui-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
async function* U(t, e, i) {
  let r;
  do {
    const o = { ...i };
    r !== void 0 && (o.after = typeof r == "string" ? r : JSON.stringify(r));
    const n = await te(t, e, o);
    yield n, r = n.next;
  } while (r !== void 0);
}
const me = {
  locations: async (t, e = !1) => {
    const i = [];
    for await (const r of U(`${f}/${t}/locations`, "locations", e ? { active: "true" } : {}))
      i.push(...r.locations);
    return i;
  },
  upsertLocation: (t, e) => x(`${f}/${t}/locations`, { location: e }, "location"),
  stock: async (t, e) => {
    const i = { stock: [], held: [] };
    for await (const r of U(`${f}/${t}/stock`, "stock", { products: e.join(",") }))
      i.stock.push(...r.stock), i.held.push(...r.held);
    return i;
  },
  receive: (t, e, i, r, o, n) => x(`${f}/${t}/receive`, { key: o, product: { id: e }, location: { id: i }, qty: r, note: n }, "receive"),
  adjust: (t, e, i, r, o, n) => x(`${f}/${t}/adjust`, { key: o, product: { id: e }, location: { id: i }, on_hand: r, note: n }, "adjust"),
  release: (t, e) => x(`${f}/${t}/release`, { reservation_id: e }, "release")
};
export {
  w as A,
  ce as a,
  le as b,
  me as i,
  ue as k,
  he as s,
  pe as u,
  de as v
};
//# sourceMappingURL=api-C2CX0yjU.js.map
