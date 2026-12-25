import { ref as F, createApp as Ka, inject as en, readonly as Xa, getCurrentInstance as wo, onMounted as At, nextTick as Rt, watch as le, reactive as We, renderSlot as we, openBlock as S, createBlock as pe, Teleport as Vt, createCommentVNode as U, useId as Tr, mergeProps as ye, h as Or, createElementBlock as L, createElementVNode as ee, createTextVNode as Ga, toDisplayString as Y, resolveComponent as Dn, resolveDirective as Qa, withDirectives as Pr, resolveDynamicComponent as mt, withCtx as De, normalizeClass as Ne, defineComponent as Me, shallowRef as ro, computed as P, provide as ao, onBeforeUnmount as nt, createVNode as Re, Fragment as $e, renderList as qe, normalizeStyle as Be, unref as se, withModifiers as Er, normalizeProps as io, guardReactiveProps as so, createSlots as Za, withKeys as ei, vShow as ti, markRaw as ni } from "vue";
import { addCollection as oi } from "@iconify/vue";
import { config as _o, addIcons as ri, on as ai, applyThemeMode as ln, host as ii, hostCss as si, loadCss as li, loadByTagName as ci, define as ui } from "@wippy-fe/proxy";
import { getActivePinia as di, createPinia as pi, setActivePinia as fi } from "pinia";
var Bn = "data-wippy-visible";
function xo(e) {
  const t = e.getAttribute(Bn);
  return t === "true" ? !0 : t === "false" ? !1 : null;
}
var hi = Object.defineProperty, mi = (e, t, n) => t in e ? hi(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, be = (e, t, n) => mi(e, typeof t != "symbol" ? t + "" : t, n), gi = [
  "themeConfigUrl",
  "primeVueCssUrl",
  "markdownCssUrl",
  "iframeCssUrl"
], vi = [
  ":where([data-wippy-theme-root]).w-theme-light",
  ":where([data-wippy-theme-root]).w-theme-dark"
].join(`,
`);
function ko(e) {
  const t = e.startsWith("--") ? e : `--${e}`;
  return /^--[-\w\u0080-\uFFFF]+$/.test(t) ? t : null;
}
function bi(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e)
    if (n)
      for (const [o, r] of Object.entries(n)) {
        if ((o === "@light" || o === "@dark") && r && typeof r == "object") {
          for (const [s, l] of Object.entries(r)) {
            const i = typeof l == "string" ? ko(s) : null;
            i && t.add(i);
          }
          continue;
        }
        const a = typeof r == "string" ? ko(o) : null;
        a && t.add(a);
      }
  return [...t].sort();
}
function yi(e) {
  if (e.length === 0)
    return "";
  const t = e.map((n) => `  ${n}: inherit;`).join(`
`);
  return `${vi} {
${t}
}`;
}
function wi(e, t) {
  const n = yi(t);
  n && Ar(e, n, "@wippy-fe/css-variables-bridge");
}
function _i(e, t) {
  const o = (t ?? gi).map(async (r) => {
    const a = si[r];
    if (!a)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${r}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await li(a);
    } catch (s) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${r}" (${a}):`, s), null;
    }
  });
  return Promise.all(o).then((r) => {
    for (const a of r) {
      if (!a)
        continue;
      const s = document.createElement("style");
      s.textContent = a, s.setAttribute("role", "@wippy-fe/host-css"), e.appendChild(s);
    }
  });
}
function xi(e, t) {
  const n = document.createElement("style");
  n.textContent = t, e.appendChild(n);
}
function Ar(e, t, n) {
  if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype) {
    const r = new CSSStyleSheet();
    r.replaceSync(t), e.adoptedStyleSheets = [...e.adoptedStyleSheets, r];
    return;
  }
  const o = document.createElement("style");
  o.setAttribute("role", n), o.textContent = t, e.appendChild(o);
}
function ki(e, t) {
  Ar(e, t, "@wippy-fe/custom-css");
}
function Nr(e) {
  return e.__wippyHost ?? null;
}
function Si(e) {
  return e.replace(/-([a-z])/g, (t, n) => n.toUpperCase());
}
function $i(e, t, n) {
  switch (n.type) {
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
        return n.type === "array" && !Array.isArray(o) ? { value: void 0, error: `Invalid ${e}: expected a JSON array` } : { value: o };
      } catch {
        return { value: void 0, error: `Invalid ${e}: must be valid JSON` };
      }
    default:
      return { value: t };
  }
}
function Pn(e, t) {
  const n = {}, o = [];
  for (const [r, a] of Object.entries(t.properties)) {
    const s = e.getAttribute(r), l = Si(r);
    if (s === null) {
      a.default !== void 0 && (n[l] = a.default);
      continue;
    }
    const i = $i(r, s, a);
    i.error ? o.push(i.error) : n[l] = i.value;
  }
  return { props: n, errors: o };
}
var Ci = class {
  constructor(e, t) {
    be(this, "_props"), be(this, "_errors"), be(this, "_content"), be(this, "_hostVisibility"), be(this, "_propsListeners", /* @__PURE__ */ new Set()), be(this, "_contentListeners", /* @__PURE__ */ new Set()), be(this, "_hostVisibilityListeners", /* @__PURE__ */ new Set()), be(this, "_disposed", !1), be(this, "_emitToDom"), be(this, "props"), be(this, "events"), be(this, "content"), be(this, "hostVisibility"), this._props = e.props, this._errors = e.errors, this._content = e.content, this._hostVisibility = e.hostVisibility, this._emitToDom = t;
    const n = this;
    this.props = {
      get value() {
        return n._props;
      },
      get errors() {
        return n._errors;
      },
      subscribe(o, r) {
        return n._subscribeProps(o, r);
      }
    }, this.events = {
      emit(o, r) {
        n._disposed || n._emitToDom(o, r);
      }
    }, this.content = e.hasContent ? {
      get value() {
        return n._content;
      },
      subscribe(o, r) {
        return n._subscribeContent(o, r);
      }
    } : null, this.hostVisibility = {
      get value() {
        return n._hostVisibility;
      },
      subscribe(o, r) {
        return n._subscribeHostVisibility(o, r);
      }
    };
  }
  /** @internal */
  notifyProps(e, t) {
    if (!this._disposed) {
      this._props = e, this._errors = t;
      for (const n of this._propsListeners)
        n(e, t);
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
      for (const n of this._hostVisibilityListeners)
        n(e, t);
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
    const n = () => {
      this._propsListeners.delete(e), t?.signal?.removeEventListener("abort", n);
    };
    return t?.signal?.addEventListener("abort", n, { once: !0 }), n;
  }
  _subscribeContent(e, t) {
    if (this._disposed || t?.signal?.aborted)
      return () => {
      };
    this._contentListeners.add(e), t?.immediate && e(this._content);
    const n = () => {
      this._contentListeners.delete(e), t?.signal?.removeEventListener("abort", n);
    };
    return t?.signal?.addEventListener("abort", n, { once: !0 }), n;
  }
  _subscribeHostVisibility(e, t) {
    if (this._disposed || t?.signal?.aborted)
      return () => {
      };
    this._hostVisibilityListeners.add(e), t?.immediate && e(this._hostVisibility, this._hostVisibility);
    const n = () => {
      this._hostVisibilityListeners.delete(e), t?.signal?.removeEventListener("abort", n);
    };
    return t?.signal?.addEventListener("abort", n, { once: !0 }), n;
  }
}, Ti = class extends HTMLElement {
  constructor() {
    super(), be(this, "_internals"), be(this, "_contentObserver", null), be(this, "_initialized", !1), be(this, "_container", null), be(this, "_reactive", null), be(this, "_lastProps", null), be(this, "_lastErrors", []), be(this, "_lastContent", null), be(this, "_themeUnsub", null), be(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = xo(this);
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
    const e = this.wippyConfig, t = Object.keys(e.propsSchema.properties), n = e.extraObservedAttributes ?? [];
    return [.../* @__PURE__ */ new Set([...t, ...n, Bn])];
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
    return Nr(this);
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
      let n, o;
      if (this._lastProps !== null)
        n = this._lastProps, o = this._lastErrors;
      else {
        const a = Pn(this, e.propsSchema);
        e.validateProps && a.errors.push(...e.validateProps(a.props)), n = a.props, o = a.errors, this._lastProps = n, this._lastErrors = o;
      }
      const r = t ? this._lastContent ?? this._extractContent(e.contentTemplate) : null;
      t && this._lastContent === null && (this._lastContent = r), this._reactive = new Ci(
        { props: n, errors: o, content: r, hasContent: t, hostVisibility: this._hostVisible },
        this.emitEvent.bind(this)
      );
    }
    return this._reactive;
  }
  // ── Lifecycle ──────────────────────────────────────────────
  connectedCallback() {
    this._internals.states.add("loading");
    try {
      const e = this.constructor.wippyConfig, t = this._initialized, n = this.shadowRoot ?? this.attachShadow({ mode: e.shadowMode ?? "open" });
      let o;
      if (t)
        o = this._container;
      else {
        this.onInit(n), e.inlineCss && xi(n, e.inlineCss);
        try {
          const c = _o?.theming, u = bi(
            c?.global?.cssVariables,
            c?.children?.cssVariables
          );
          wi(n, u);
        } catch {
        }
        if (e.customCss !== !1)
          try {
            const c = _o?.theming, u = [c?.global?.customCSS, c?.children?.customCSS].filter(Boolean).join(`
`);
            u && ki(n, u);
          } catch {
          }
        (e.hostCssKeys === void 0 || e.hostCssKeys.length > 0) && _i(n, e.hostCssKeys), o = document.createElement("div"), o.setAttribute("data-wippy-theme-root", "");
        const i = e.containerClasses ?? [];
        i.length > 0 && o.classList.add(...i), n.appendChild(o), this._container = o, ri(oi);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = ai("@theme", (i) => this._applyTheme(i)));
      const { props: r, errors: a } = Pn(this, e.propsSchema);
      e.validateProps && a.push(...e.validateProps(r));
      const s = r;
      this._lastProps = s, this._lastErrors = a;
      let l = null;
      e.contentTemplate && (l = this._extractContent(e.contentTemplate), this._lastContent = l, this._contentObserver = new MutationObserver(() => {
        const i = this._extractContent(e.contentTemplate);
        this._lastContent = i, this._reactive?.notifyContent(i), this.onContentChanged(i);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(n, o, s, a, l, t), this._internals.states.delete("loading"), this._internals.states.add("ready"), t || (this._initialized = !0), this.onReady(), this.emitEvent("load");
    } catch (e) {
      this.onError(e), this._internals.states.delete("loading"), this._internals.states.add("error"), this.emitEvent("error", {
        message: e instanceof Error ? e.message : String(e),
        error: e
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
  _applyTheme(e = ii.getThemeMode?.()) {
    ln(e, this), this._container && ln(e, this._container);
  }
  disconnectedCallback() {
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), ln("auto", this), this._container && ln("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), this.emitEvent("unload"), this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus;
  }
  attributeChangedCallback(e, t, n) {
    if (t === n)
      return;
    if (e === Bn) {
      const l = this._hostVisible, i = xo(this);
      if (i === l)
        return;
      this._hostVisible = i, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(i, l), this.onHostVisibilityChanged(i, l));
      return;
    }
    const o = this.constructor.wippyConfig, { props: r, errors: a } = Pn(this, o.propsSchema);
    o.validateProps && a.push(...o.validateProps(r));
    const s = r;
    this._lastProps = s, this._lastErrors = a, this._reactive?.notifyProps(s, a), this.onPropsChanged(s, a);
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
function Oi(e) {
  return e.__wippyHostBus ?? null;
}
function Pi(e) {
  return e.dataset.wippyPanelId ?? null;
}
var Ei = Object.defineProperty, Ai = (e, t, n) => t in e ? Ei(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, St = (e, t, n) => Ai(e, typeof t != "symbol" ? t + "" : t, n), Ni = /* @__PURE__ */ Symbol("wippy:emit"), zr = /* @__PURE__ */ Symbol("wippy:props"), zi = /* @__PURE__ */ Symbol("wippy:props_error"), Mi = /* @__PURE__ */ Symbol("wippy:content"), Li = /* @__PURE__ */ Symbol("wippy:panel-id"), ji = /* @__PURE__ */ Symbol("wippy:layout-bus"), Ri = /* @__PURE__ */ Symbol("wippy:host"), Ii = /* @__PURE__ */ Symbol("wippy:host-visibility");
function Di() {
  const e = en(zr);
  if (!e)
    throw new Error("useProps() must be called inside a WippyVueElement");
  return e;
}
var Bi = class extends Ti {
  constructor() {
    super(...arguments), St(this, "_vueApp", null), St(this, "_propsRef", F({})), St(this, "_errorsRef", F([])), St(this, "_contentRef", F(null)), St(this, "_hostVisibilityRef", F(null)), St(this, "_bridgeAbort", null);
  }
  /**
   * Override to provide Vue-specific configuration.
   */
  static get vueConfig() {
    throw new Error("WippyVueElement subclass must override static get vueConfig()");
  }
  onMount(e, t, n, o, r, a) {
    const s = this.constructor.vueConfig;
    this._propsRef.value = n, this._errorsRef.value = o, this._contentRef.value = r ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const c of o)
      this.emitEvent("invalid", { message: c });
    const l = new AbortController();
    this._bridgeAbort = l, this.reactive.props.subscribe((c, u) => {
      this._propsRef.value = c, this._errorsRef.value = [...u];
      for (const d of u)
        this.emitEvent("invalid", { message: d });
    }, { signal: l.signal }), this.reactive.content && this.reactive.content.subscribe((c) => {
      this._contentRef.value = c;
    }, { signal: l.signal }), this.reactive.hostVisibility.subscribe((c) => {
      this._hostVisibilityRef.value = c;
    }, { signal: l.signal });
    const i = (c) => {
      if (l.signal.aborted)
        return;
      const u = di(), d = Ka(c.rootComponent);
      this._vueApp = d;
      const p = pi();
      if (c.piniaPlugins)
        for (const h of c.piniaPlugins)
          p.use(h);
      if (d.use(p), c.plugins)
        for (const h of c.plugins)
          d.use(h);
      d.provide(zr, this._propsRef), d.provide(zi, this._errorsRef), d.provide(Ni, this.emitEvent.bind(this)), d.provide(Mi, this._contentRef), d.provide(Ii, this._hostVisibilityRef), d.provide(Li, Pi(this)), d.provide(ji, Oi(this)), d.provide(Ri, Nr(this)), c.providers && c.providers(d, this), d.mount(t), u && fi(u);
    };
    if (s.rootComponent)
      i(s);
    else if (s.lazyConfig) {
      const c = document.createElement("wippy-loading");
      c.setAttribute("no-bg", ""), t.appendChild(c), s.lazyConfig().then((u) => {
        l.signal.aborted || (c.remove(), i(u));
      }).catch((u) => {
        if (l.signal.aborted)
          return;
        const d = u instanceof Error ? u.message : String(u), p = document.createElement("wippy-error");
        p.setAttribute("title", "Failed to load"), p.setAttribute("message", d), c.replaceWith(p), this.emitEvent("error", { message: d });
      });
    } else
      throw new Error("WippyVueElement vueConfig must provide rootComponent or lazyConfig");
  }
  onUnmount() {
    this._bridgeAbort?.abort(), this._bridgeAbort = null, this._vueApp && (this._vueApp.unmount(), this._vueApp = null);
  }
}, Vi = Object.defineProperty, So = Object.getOwnPropertySymbols, Fi = Object.prototype.hasOwnProperty, Hi = Object.prototype.propertyIsEnumerable, $o = (e, t, n) => t in e ? Vi(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Wi = (e, t) => {
  for (var n in t || (t = {})) Fi.call(t, n) && $o(e, n, t[n]);
  if (So) for (var n of So(t)) Hi.call(t, n) && $o(e, n, t[n]);
  return e;
};
function gt(e) {
  return e == null || e === "" || Array.isArray(e) && e.length === 0 || !(e instanceof Date) && typeof e == "object" && Object.keys(e).length === 0;
}
function lo(e) {
  return typeof e == "function" && "call" in e && "apply" in e;
}
function ge(e) {
  return !gt(e);
}
function Ye(e, t = !0) {
  return e instanceof Object && e.constructor === Object && (t || Object.keys(e).length !== 0);
}
function Mr(e = {}, t = {}) {
  let n = Wi({}, e);
  return Object.keys(t).forEach((o) => {
    let r = o;
    Ye(t[r]) && r in e && Ye(e[r]) ? n[r] = Mr(e[r], t[r]) : n[r] = t[r];
  }), n;
}
function Ui(...e) {
  return e.reduce((t, n, o) => o === 0 ? n : Mr(t, n), {});
}
function ze(e, ...t) {
  return lo(e) ? e(...t) : e;
}
function Ae(e, t = !0) {
  return typeof e == "string" && (t || e !== "");
}
function Ue(e) {
  return Ae(e) ? e.replace(/(-|_)/g, "").toLowerCase() : e;
}
function co(e, t = "", n = {}) {
  let o = Ue(t).split("."), r = o.shift();
  if (r) {
    if (Ye(e)) {
      let a = Object.keys(e).find((s) => Ue(s) === r) || "";
      return co(ze(e[a], n), o.join("."), n);
    }
    return;
  }
  return ze(e, n);
}
function Lr(e, t = !0) {
  return Array.isArray(e) && (t || e.length !== 0);
}
function qi(e) {
  return ge(e) && !isNaN(e);
}
function ft(e, t) {
  if (t) {
    let n = t.test(e);
    return t.lastIndex = 0, n;
  }
  return !1;
}
function Ji(...e) {
  return Ui(...e);
}
function It(e) {
  return e && e.replace(/\/\*(?:(?!\*\/)[\s\S])*\*\/|[\r\n\t]+/g, "").replace(/ {2,}/g, " ").replace(/ ([{:}]) /g, "$1").replace(/([;,]) /g, "$1").replace(/ !/g, "!").replace(/: /g, ":").trim();
}
function Yi(e) {
  return Ae(e, !1) ? e[0].toUpperCase() + e.slice(1) : e;
}
function jr(e) {
  return Ae(e) ? e.replace(/(_)/g, "-").replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase() : e;
}
function Rr() {
  let e = /* @__PURE__ */ new Map();
  return { on(t, n) {
    let o = e.get(t);
    return o ? o.push(n) : o = [n], e.set(t, o), this;
  }, off(t, n) {
    let o = e.get(t);
    return o && o.splice(o.indexOf(n) >>> 0, 1), this;
  }, emit(t, n) {
    let o = e.get(t);
    o && o.forEach((r) => {
      r(n);
    });
  }, clear() {
    e.clear();
  } };
}
function Dt(...e) {
  if (e) {
    let t = [];
    for (let n = 0; n < e.length; n++) {
      let o = e[n];
      if (!o) continue;
      let r = typeof o;
      if (r === "string" || r === "number") t.push(o);
      else if (r === "object") {
        let a = Array.isArray(o) ? [Dt(...o)] : Object.entries(o).map(([s, l]) => l ? s : void 0);
        t = a.length ? t.concat(a.filter((s) => !!s)) : t;
      }
    }
    return t.join(" ").trim();
  }
}
function Ki(e, t) {
  return e ? e.classList ? e.classList.contains(t) : new RegExp("(^| )" + t + "( |$)", "gi").test(e.className) : !1;
}
function Xi(e, t) {
  if (e && t) {
    let n = (o) => {
      Ki(e, o) || (e.classList ? e.classList.add(o) : e.className += " " + o);
    };
    [t].flat().filter(Boolean).forEach((o) => o.split(" ").forEach(n));
  }
}
function En(e, t) {
  if (e && t) {
    let n = (o) => {
      e.classList ? e.classList.remove(o) : e.className = e.className.replace(new RegExp("(^|\\b)" + o.split(" ").join("|") + "(\\b|$)", "gi"), " ");
    };
    [t].flat().filter(Boolean).forEach((o) => o.split(" ").forEach(n));
  }
}
function Co(e) {
  return e ? Math.abs(e.scrollLeft) : 0;
}
function Gi(e, t) {
  return e instanceof HTMLElement ? e.offsetWidth : 0;
}
function Qi(e) {
  if (e) {
    let t = e.parentNode;
    return t && t instanceof ShadowRoot && t.host && (t = t.host), t;
  }
  return null;
}
function Zi(e) {
  return !!(e !== null && typeof e < "u" && e.nodeName && Qi(e));
}
function tn(e) {
  return typeof Element < "u" ? e instanceof Element : e !== null && typeof e == "object" && e.nodeType === 1 && typeof e.nodeName == "string";
}
function yn(e, t = {}) {
  if (tn(e)) {
    let n = (o, r) => {
      var a, s;
      let l = (a = e?.$attrs) != null && a[o] ? [(s = e?.$attrs) == null ? void 0 : s[o]] : [];
      return [r].flat().reduce((i, c) => {
        if (c != null) {
          let u = typeof c;
          if (u === "string" || u === "number") i.push(c);
          else if (u === "object") {
            let d = Array.isArray(c) ? n(o, c) : Object.entries(c).map(([p, h]) => o === "style" && (h || h === 0) ? `${p.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()}:${h}` : h ? p : void 0);
            i = d.length ? i.concat(d.filter((p) => !!p)) : i;
          }
        }
        return i;
      }, l);
    };
    Object.entries(t).forEach(([o, r]) => {
      if (r != null) {
        let a = o.match(/^on(.+)/);
        a ? e.addEventListener(a[1].toLowerCase(), r) : o === "p-bind" || o === "pBind" ? yn(e, r) : (r = o === "class" ? [...new Set(n("class", r))].join(" ").trim() : o === "style" ? n("style", r).join(";").trim() : r, (e.$attrs = e.$attrs || {}) && (e.$attrs[o] = r), e.setAttribute(o, r));
      }
    });
  }
}
function es(e, t = {}, ...n) {
  {
    let o = document.createElement(e);
    return yn(o, t), o.append(...n), o;
  }
}
function ts(e, t) {
  return tn(e) ? e.matches(t) ? e : e.querySelector(t) : null;
}
function ns(e, t) {
  if (tn(e)) {
    let n = e.getAttribute(t);
    return isNaN(n) ? n === "true" || n === "false" ? n === "true" : n : +n;
  }
}
function To(e) {
  if (e) {
    let t = e.offsetHeight, n = getComputedStyle(e);
    return t -= parseFloat(n.paddingTop) + parseFloat(n.paddingBottom) + parseFloat(n.borderTopWidth) + parseFloat(n.borderBottomWidth), t;
  }
  return 0;
}
function os(e) {
  if (e) {
    let t = e.getBoundingClientRect();
    return { top: t.top + (window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0), left: t.left + (window.pageXOffset || Co(document.documentElement) || Co(document.body) || 0) };
  }
  return { top: "auto", left: "auto" };
}
function rs(e, t) {
  return e ? e.offsetHeight : 0;
}
function Oo(e) {
  if (e) {
    let t = e.offsetWidth, n = getComputedStyle(e);
    return t -= parseFloat(n.paddingLeft) + parseFloat(n.paddingRight) + parseFloat(n.borderLeftWidth) + parseFloat(n.borderRightWidth), t;
  }
  return 0;
}
function Ir() {
  return !!(typeof window < "u" && window.document && window.document.createElement);
}
function as(e, t = "", n) {
  tn(e) && n !== null && n !== void 0 && e.setAttribute(t, n);
}
var cn = {};
function is(e = "pui_id_") {
  return Object.hasOwn(cn, e) || (cn[e] = 0), cn[e]++, `${e}${cn[e]}`;
}
var ss = Object.defineProperty, ls = Object.defineProperties, cs = Object.getOwnPropertyDescriptors, wn = Object.getOwnPropertySymbols, Dr = Object.prototype.hasOwnProperty, Br = Object.prototype.propertyIsEnumerable, Po = (e, t, n) => t in e ? ss(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Fe = (e, t) => {
  for (var n in t || (t = {})) Dr.call(t, n) && Po(e, n, t[n]);
  if (wn) for (var n of wn(t)) Br.call(t, n) && Po(e, n, t[n]);
  return e;
}, An = (e, t) => ls(e, cs(t)), Qe = (e, t) => {
  var n = {};
  for (var o in e) Dr.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && wn) for (var o of wn(e)) t.indexOf(o) < 0 && Br.call(e, o) && (n[o] = e[o]);
  return n;
}, us = Rr(), xe = us, Ft = /{([^}]*)}/g, Vr = /(\d+\s+[\+\-\*\/]\s+\d+)/g, Fr = /var\([^)]+\)/g;
function Eo(e) {
  return Ae(e) ? e.replace(/[A-Z]/g, (t, n) => n === 0 ? t : "." + t.toLowerCase()).toLowerCase() : e;
}
function ds(e) {
  return Ye(e) && e.hasOwnProperty("$value") && e.hasOwnProperty("$type") ? e.$value : e;
}
function ps(e) {
  return e.replaceAll(/ /g, "").replace(/[^\w]/g, "-");
}
function Vn(e = "", t = "") {
  return ps(`${Ae(e, !1) && Ae(t, !1) ? `${e}-` : e}${t}`);
}
function Hr(e = "", t = "") {
  return `--${Vn(e, t)}`;
}
function fs(e = "") {
  let t = (e.match(/{/g) || []).length, n = (e.match(/}/g) || []).length;
  return (t + n) % 2 !== 0;
}
function Wr(e, t = "", n = "", o = [], r) {
  if (Ae(e)) {
    let a = e.trim();
    if (fs(a)) return;
    if (ft(a, Ft)) {
      let s = a.replaceAll(Ft, (l) => {
        let i = l.replace(/{|}/g, "").split(".").filter((c) => !o.some((u) => ft(c, u)));
        return `var(${Hr(n, jr(i.join("-")))}${ge(r) ? `, ${r}` : ""})`;
      });
      return ft(s.replace(Fr, "0"), Vr) ? `calc(${s})` : s;
    }
    return a;
  } else if (qi(e)) return e;
}
function hs(e, t, n) {
  Ae(t, !1) && e.push(`${t}:${n};`);
}
function $t(e, t) {
  return e ? `${e}{${t}}` : "";
}
function Ur(e, t) {
  if (e.indexOf("dt(") === -1) return e;
  function n(s, l) {
    let i = [], c = 0, u = "", d = null, p = 0;
    for (; c <= s.length; ) {
      let h = s[c];
      if ((h === '"' || h === "'" || h === "`") && s[c - 1] !== "\\" && (d = d === h ? null : h), !d && (h === "(" && p++, h === ")" && p--, (h === "," || c === s.length) && p === 0)) {
        let f = u.trim();
        f.startsWith("dt(") ? i.push(Ur(f, l)) : i.push(o(f)), u = "", c++;
        continue;
      }
      h !== void 0 && (u += h), c++;
    }
    return i;
  }
  function o(s) {
    let l = s[0];
    if ((l === '"' || l === "'" || l === "`") && s[s.length - 1] === l) return s.slice(1, -1);
    let i = Number(s);
    return isNaN(i) ? s : i;
  }
  let r = [], a = [];
  for (let s = 0; s < e.length; s++) if (e[s] === "d" && e.slice(s, s + 3) === "dt(") a.push(s), s += 2;
  else if (e[s] === ")" && a.length > 0) {
    let l = a.pop();
    a.length === 0 && r.push([l, s]);
  }
  if (!r.length) return e;
  for (let s = r.length - 1; s >= 0; s--) {
    let [l, i] = r[s], c = e.slice(l + 3, i), u = n(c, t), d = t(...u);
    e = e.slice(0, l) + d + e.slice(i + 1);
  }
  return e;
}
var ht = (...e) => ms(de.getTheme(), ...e), ms = (e = {}, t, n, o) => {
  if (t) {
    let { variable: r, options: a } = de.defaults || {}, { prefix: s, transform: l } = e?.options || a || {}, i = ft(t, Ft) ? t : `{${t}}`;
    return o === "value" || gt(o) && l === "strict" ? de.getTokenValue(t) : Wr(i, void 0, s, [r.excludedKeyRegex], n);
  }
  return "";
};
function un(e, ...t) {
  if (e instanceof Array) {
    let n = e.reduce((o, r, a) => {
      var s;
      return o + r + ((s = ze(t[a], { dt: ht })) != null ? s : "");
    }, "");
    return Ur(n, ht);
  }
  return ze(e, { dt: ht });
}
function gs(e, t = {}) {
  let n = de.defaults.variable, { prefix: o = n.prefix, selector: r = n.selector, excludedKeyRegex: a = n.excludedKeyRegex } = t, s = [], l = [], i = [{ node: e, path: o }];
  for (; i.length; ) {
    let { node: u, path: d } = i.pop();
    for (let p in u) {
      let h = u[p], f = ds(h), w = ft(p, a) ? Vn(d) : Vn(d, jr(p));
      if (Ye(f)) i.push({ node: f, path: w });
      else {
        let C = Hr(w), E = Wr(f, w, o, [a]);
        hs(l, C, E);
        let j = w;
        o && j.startsWith(o + "-") && (j = j.slice(o.length + 1)), s.push(j.replace(/-/g, "."));
      }
    }
  }
  let c = l.join("");
  return { value: l, tokens: s, declarations: c, css: $t(r, c) };
}
var Ve = { regex: { rules: { class: { pattern: /^\.([a-zA-Z][\w-]*)$/, resolve(e) {
  return { type: "class", selector: e, matched: this.pattern.test(e.trim()) };
} }, attr: { pattern: /^\[(.*)\]$/, resolve(e) {
  return { type: "attr", selector: `:root${e},:host${e}`, matched: this.pattern.test(e.trim()) };
} }, media: { pattern: /^@media (.*)$/, resolve(e) {
  return { type: "media", selector: e, matched: this.pattern.test(e.trim()) };
} }, system: { pattern: /^system$/, resolve(e) {
  return { type: "system", selector: "@media (prefers-color-scheme: dark)", matched: this.pattern.test(e.trim()) };
} }, custom: { resolve(e) {
  return { type: "custom", selector: e, matched: !0 };
} } }, resolve(e) {
  let t = Object.keys(this.rules).filter((n) => n !== "custom").map((n) => this.rules[n]);
  return [e].flat().map((n) => {
    var o;
    return (o = t.map((r) => r.resolve(n)).find((r) => r.matched)) != null ? o : this.rules.custom.resolve(n);
  });
} }, _toVariables(e, t) {
  return gs(e, { prefix: t?.prefix });
}, getCommon({ name: e = "", theme: t = {}, params: n, set: o, defaults: r }) {
  var a, s, l, i, c, u, d;
  let { preset: p, options: h } = t, f, w, C, E, j, R, b;
  if (ge(p) && h.transform !== "strict") {
    let { primitive: y, semantic: _, extend: x } = p, v = _ || {}, { colorScheme: T } = v, A = Qe(v, ["colorScheme"]), V = x || {}, { colorScheme: N } = V, J = Qe(V, ["colorScheme"]), G = T || {}, { dark: g } = G, D = Qe(G, ["dark"]), K = N || {}, { dark: q } = K, Q = Qe(K, ["dark"]), X = ge(y) ? this._toVariables({ primitive: y }, h) : {}, Z = ge(A) ? this._toVariables({ semantic: A }, h) : {}, ne = ge(D) ? this._toVariables({ light: D }, h) : {}, B = ge(g) ? this._toVariables({ dark: g }, h) : {}, oe = ge(J) ? this._toVariables({ semantic: J }, h) : {}, ue = ge(Q) ? this._toVariables({ light: Q }, h) : {}, he = ge(q) ? this._toVariables({ dark: q }, h) : {}, [M, I] = [(a = X.declarations) != null ? a : "", X.tokens], [z, H] = [(s = Z.declarations) != null ? s : "", Z.tokens || []], [W, me] = [(l = ne.declarations) != null ? l : "", ne.tokens || []], [Te, ve] = [(i = B.declarations) != null ? i : "", B.tokens || []], [Pe, ot] = [(c = oe.declarations) != null ? c : "", oe.tokens || []], [je, Nt] = [(u = ue.declarations) != null ? u : "", ue.tokens || []], [Xe, bt] = [(d = he.declarations) != null ? d : "", he.tokens || []];
    f = this.transformCSS(e, M, "light", "variable", h, o, r), w = I;
    let yt = this.transformCSS(e, `${z}${W}`, "light", "variable", h, o, r), Ge = this.transformCSS(e, `${Te}`, "dark", "variable", h, o, r);
    C = `${yt}${Ge}`, E = [.../* @__PURE__ */ new Set([...H, ...me, ...ve])];
    let zt = this.transformCSS(e, `${Pe}${je}color-scheme:light`, "light", "variable", h, o, r), wt = this.transformCSS(e, `${Xe}color-scheme:dark`, "dark", "variable", h, o, r);
    j = `${zt}${wt}`, R = [.../* @__PURE__ */ new Set([...ot, ...Nt, ...bt])], b = ze(p.css, { dt: ht });
  }
  return { primitive: { css: f, tokens: w }, semantic: { css: C, tokens: E }, global: { css: j, tokens: R }, style: b };
}, getPreset({ name: e = "", preset: t = {}, options: n, params: o, set: r, defaults: a, selector: s }) {
  var l, i, c;
  let u, d, p;
  if (ge(t) && n.transform !== "strict") {
    let h = e.replace("-directive", ""), f = t, { colorScheme: w, extend: C, css: E } = f, j = Qe(f, ["colorScheme", "extend", "css"]), R = C || {}, { colorScheme: b } = R, y = Qe(R, ["colorScheme"]), _ = w || {}, { dark: x } = _, v = Qe(_, ["dark"]), T = b || {}, { dark: A } = T, V = Qe(T, ["dark"]), N = ge(j) ? this._toVariables({ [h]: Fe(Fe({}, j), y) }, n) : {}, J = ge(v) ? this._toVariables({ [h]: Fe(Fe({}, v), V) }, n) : {}, G = ge(x) ? this._toVariables({ [h]: Fe(Fe({}, x), A) }, n) : {}, [g, D] = [(l = N.declarations) != null ? l : "", N.tokens || []], [K, q] = [(i = J.declarations) != null ? i : "", J.tokens || []], [Q, X] = [(c = G.declarations) != null ? c : "", G.tokens || []], Z = this.transformCSS(h, `${g}${K}`, "light", "variable", n, r, a, s), ne = this.transformCSS(h, Q, "dark", "variable", n, r, a, s);
    u = `${Z}${ne}`, d = [.../* @__PURE__ */ new Set([...D, ...q, ...X])], p = ze(E, { dt: ht });
  }
  return { css: u, tokens: d, style: p };
}, getPresetC({ name: e = "", theme: t = {}, params: n, set: o, defaults: r }) {
  var a;
  let { preset: s, options: l } = t, i = (a = s?.components) == null ? void 0 : a[e];
  return this.getPreset({ name: e, preset: i, options: l, params: n, set: o, defaults: r });
}, getPresetD({ name: e = "", theme: t = {}, params: n, set: o, defaults: r }) {
  var a, s;
  let l = e.replace("-directive", ""), { preset: i, options: c } = t, u = ((a = i?.components) == null ? void 0 : a[l]) || ((s = i?.directives) == null ? void 0 : s[l]);
  return this.getPreset({ name: l, preset: u, options: c, params: n, set: o, defaults: r });
}, applyDarkColorScheme(e) {
  return !(e.darkModeSelector === "none" || e.darkModeSelector === !1);
}, getColorSchemeOption(e, t) {
  var n;
  return this.applyDarkColorScheme(e) ? this.regex.resolve(e.darkModeSelector === !0 ? t.options.darkModeSelector : (n = e.darkModeSelector) != null ? n : t.options.darkModeSelector) : [];
}, getLayerOrder(e, t = {}, n, o) {
  let { cssLayer: r } = t;
  return r ? `@layer ${ze(r.order || r.name || "primeui", n)}` : "";
}, getCommonStyleSheet({ name: e = "", theme: t = {}, params: n, props: o = {}, set: r, defaults: a }) {
  let s = this.getCommon({ name: e, theme: t, params: n, set: r, defaults: a }), l = Object.entries(o).reduce((i, [c, u]) => i.push(`${c}="${u}"`) && i, []).join(" ");
  return Object.entries(s || {}).reduce((i, [c, u]) => {
    if (Ye(u) && Object.hasOwn(u, "css")) {
      let d = It(u.css), p = `${c}-variables`;
      i.push(`<style type="text/css" data-primevue-style-id="${p}" ${l}>${d}</style>`);
    }
    return i;
  }, []).join("");
}, getStyleSheet({ name: e = "", theme: t = {}, params: n, props: o = {}, set: r, defaults: a }) {
  var s;
  let l = { name: e, theme: t, params: n, set: r, defaults: a }, i = (s = e.includes("-directive") ? this.getPresetD(l) : this.getPresetC(l)) == null ? void 0 : s.css, c = Object.entries(o).reduce((u, [d, p]) => u.push(`${d}="${p}"`) && u, []).join(" ");
  return i ? `<style type="text/css" data-primevue-style-id="${e}-variables" ${c}>${It(i)}</style>` : "";
}, createTokens(e = {}, t, n = "", o = "", r = {}) {
  let a = function(l, i = {}, c = []) {
    if (c.includes(this.path)) return console.warn(`Circular reference detected at ${this.path}`), { colorScheme: l, path: this.path, paths: i, value: void 0 };
    c.push(this.path), i.name = this.path, i.binding || (i.binding = {});
    let u = this.value;
    if (typeof this.value == "string" && Ft.test(this.value)) {
      let d = this.value.trim().replace(Ft, (p) => {
        var h;
        let f = p.slice(1, -1), w = this.tokens[f];
        if (!w) return console.warn(`Token not found for path: ${f}`), "__UNRESOLVED__";
        let C = w.computed(l, i, c);
        return Array.isArray(C) && C.length === 2 ? `light-dark(${C[0].value},${C[1].value})` : (h = C?.value) != null ? h : "__UNRESOLVED__";
      });
      u = Vr.test(d.replace(Fr, "0")) ? `calc(${d})` : d;
    }
    return gt(i.binding) && delete i.binding, c.pop(), { colorScheme: l, path: this.path, paths: i, value: u.includes("__UNRESOLVED__") ? void 0 : u };
  }, s = (l, i, c) => {
    Object.entries(l).forEach(([u, d]) => {
      let p = ft(u, t.variable.excludedKeyRegex) ? i : i ? `${i}.${Eo(u)}` : Eo(u), h = c ? `${c}.${u}` : u;
      Ye(d) ? s(d, p, h) : (r[p] || (r[p] = { paths: [], computed: (f, w = {}, C = []) => {
        if (r[p].paths.length === 1) return r[p].paths[0].computed(r[p].paths[0].scheme, w.binding, C);
        if (f && f !== "none") for (let E = 0; E < r[p].paths.length; E++) {
          let j = r[p].paths[E];
          if (j.scheme === f) return j.computed(f, w.binding, C);
        }
        return r[p].paths.map((E) => E.computed(E.scheme, w[E.scheme], C));
      } }), r[p].paths.push({ path: h, value: d, scheme: h.includes("colorScheme.light") ? "light" : h.includes("colorScheme.dark") ? "dark" : "none", computed: a, tokens: r }));
    });
  };
  return s(e, n, o), r;
}, getTokenValue(e, t, n) {
  var o;
  let r = ((l) => l.split(".").filter((i) => !ft(i.toLowerCase(), n.variable.excludedKeyRegex)).join("."))(t), a = t.includes("colorScheme.light") ? "light" : t.includes("colorScheme.dark") ? "dark" : void 0, s = [(o = e[r]) == null ? void 0 : o.computed(a)].flat().filter((l) => l);
  return s.length === 1 ? s[0].value : s.reduce((l = {}, i) => {
    let c = i, { colorScheme: u } = c, d = Qe(c, ["colorScheme"]);
    return l[u] = d, l;
  }, void 0);
}, getSelectorRule(e, t, n, o) {
  return n === "class" || n === "attr" ? $t(ge(t) ? `${e}${t},${e} ${t}` : e, o) : $t(e, $t(t ?? ":root,:host", o));
}, transformCSS(e, t, n, o, r = {}, a, s, l) {
  if (ge(t)) {
    let { cssLayer: i } = r;
    if (o !== "style") {
      let c = this.getColorSchemeOption(r, s);
      t = n === "dark" ? c.reduce((u, { type: d, selector: p }) => (ge(p) && (u += p.includes("[CSS]") ? p.replace("[CSS]", t) : this.getSelectorRule(p, l, d, t)), u), "") : $t(l ?? ":root,:host", t);
    }
    if (i) {
      let c = { name: "primeui" };
      Ye(i) && (c.name = ze(i.name, { name: e, type: o })), ge(c.name) && (t = $t(`@layer ${c.name}`, t), a?.layerNames(c.name));
    }
    return t;
  }
  return "";
} }, de = { defaults: { variable: { prefix: "p", selector: ":root,:host", excludedKeyRegex: /^(primitive|semantic|components|directives|variables|colorscheme|light|dark|common|root|states|extend|css)$/gi }, options: { prefix: "p", darkModeSelector: "system", cssLayer: !1 } }, _theme: void 0, _layerNames: /* @__PURE__ */ new Set(), _loadedStyleNames: /* @__PURE__ */ new Set(), _loadingStyles: /* @__PURE__ */ new Set(), _tokens: {}, update(e = {}) {
  let { theme: t } = e;
  t && (this._theme = An(Fe({}, t), { options: Fe(Fe({}, this.defaults.options), t.options) }), this._tokens = Ve.createTokens(this.preset, this.defaults), this.clearLoadedStyleNames());
}, get theme() {
  return this._theme;
}, get preset() {
  var e;
  return ((e = this.theme) == null ? void 0 : e.preset) || {};
}, get options() {
  var e;
  return ((e = this.theme) == null ? void 0 : e.options) || {};
}, get tokens() {
  return this._tokens;
}, getTheme() {
  return this.theme;
}, setTheme(e) {
  this.update({ theme: e }), xe.emit("theme:change", e);
}, getPreset() {
  return this.preset;
}, setPreset(e) {
  this._theme = An(Fe({}, this.theme), { preset: e }), this._tokens = Ve.createTokens(e, this.defaults), this.clearLoadedStyleNames(), xe.emit("preset:change", e), xe.emit("theme:change", this.theme);
}, getOptions() {
  return this.options;
}, setOptions(e) {
  this._theme = An(Fe({}, this.theme), { options: e }), this.clearLoadedStyleNames(), xe.emit("options:change", e), xe.emit("theme:change", this.theme);
}, getLayerNames() {
  return [...this._layerNames];
}, setLayerNames(e) {
  this._layerNames.add(e);
}, getLoadedStyleNames() {
  return this._loadedStyleNames;
}, isStyleNameLoaded(e) {
  return this._loadedStyleNames.has(e);
}, setLoadedStyleName(e) {
  this._loadedStyleNames.add(e);
}, deleteLoadedStyleName(e) {
  this._loadedStyleNames.delete(e);
}, clearLoadedStyleNames() {
  this._loadedStyleNames.clear();
}, getTokenValue(e) {
  return Ve.getTokenValue(this.tokens, e, this.defaults);
}, getCommon(e = "", t) {
  return Ve.getCommon({ name: e, theme: this.theme, params: t, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } });
}, getComponent(e = "", t) {
  let n = { name: e, theme: this.theme, params: t, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } };
  return Ve.getPresetC(n);
}, getDirective(e = "", t) {
  let n = { name: e, theme: this.theme, params: t, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } };
  return Ve.getPresetD(n);
}, getCustomPreset(e = "", t, n, o) {
  let r = { name: e, preset: t, options: this.options, selector: n, params: o, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } };
  return Ve.getPreset(r);
}, getLayerOrderCSS(e = "") {
  return Ve.getLayerOrder(e, this.options, { names: this.getLayerNames() }, this.defaults);
}, transformCSS(e = "", t, n = "style", o) {
  return Ve.transformCSS(e, t, o, n, this.options, { layerNames: this.setLayerNames.bind(this) }, this.defaults);
}, getCommonStyleSheet(e = "", t, n = {}) {
  return Ve.getCommonStyleSheet({ name: e, theme: this.theme, params: t, props: n, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } });
}, getStyleSheet(e, t, n = {}) {
  return Ve.getStyleSheet({ name: e, theme: this.theme, params: t, props: n, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } });
}, onStyleMounted(e) {
  this._loadingStyles.add(e);
}, onStyleUpdated(e) {
  this._loadingStyles.add(e);
}, onStyleLoaded(e, { name: t }) {
  this._loadingStyles.size && (this._loadingStyles.delete(t), xe.emit(`theme:${t}:load`, e), !this._loadingStyles.size && xe.emit("theme:load"));
} }, Se = {
  STARTS_WITH: "startsWith",
  CONTAINS: "contains",
  NOT_CONTAINS: "notContains",
  ENDS_WITH: "endsWith",
  EQUALS: "equals",
  NOT_EQUALS: "notEquals",
  LESS_THAN: "lt",
  LESS_THAN_OR_EQUAL_TO: "lte",
  GREATER_THAN: "gt",
  GREATER_THAN_OR_EQUAL_TO: "gte",
  DATE_IS: "dateIs",
  DATE_IS_NOT: "dateIsNot",
  DATE_BEFORE: "dateBefore",
  DATE_AFTER: "dateAfter"
}, vs = `
    *,
    ::before,
    ::after {
        box-sizing: border-box;
    }

    .p-collapsible-enter-active {
        animation: p-animate-collapsible-expand 0.2s ease-out;
        overflow: hidden;
    }

    .p-collapsible-leave-active {
        animation: p-animate-collapsible-collapse 0.2s ease-out;
        overflow: hidden;
    }

    @keyframes p-animate-collapsible-expand {
        from {
            grid-template-rows: 0fr;
        }
        to {
            grid-template-rows: 1fr;
        }
    }

    @keyframes p-animate-collapsible-collapse {
        from {
            grid-template-rows: 1fr;
        }
        to {
            grid-template-rows: 0fr;
        }
    }

    .p-disabled,
    .p-disabled * {
        cursor: default;
        pointer-events: none;
        user-select: none;
    }

    .p-disabled,
    .p-component:disabled {
        opacity: dt('disabled.opacity');
    }

    .pi {
        font-size: dt('icon.size');
    }

    .p-icon {
        width: dt('icon.size');
        height: dt('icon.size');
    }

    .p-overlay-mask {
        background: var(--px-mask-background, dt('mask.background'));
        color: dt('mask.color');
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
    }

    .p-overlay-mask-enter-active {
        animation: p-animate-overlay-mask-enter dt('mask.transition.duration') forwards;
    }

    .p-overlay-mask-leave-active {
        animation: p-animate-overlay-mask-leave dt('mask.transition.duration') forwards;
    }

    @keyframes p-animate-overlay-mask-enter {
        from {
            background: transparent;
        }
        to {
            background: var(--px-mask-background, dt('mask.background'));
        }
    }
    @keyframes p-animate-overlay-mask-leave {
        from {
            background: var(--px-mask-background, dt('mask.background'));
        }
        to {
            background: transparent;
        }
    }

    .p-anchored-overlay-enter-active {
        animation: p-animate-anchored-overlay-enter 300ms cubic-bezier(.19,1,.22,1);
    }

    .p-anchored-overlay-leave-active {
        animation: p-animate-anchored-overlay-leave 300ms cubic-bezier(.19,1,.22,1);
    }

    @keyframes p-animate-anchored-overlay-enter {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes p-animate-anchored-overlay-leave {
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`;
function Ht(e) {
  "@babel/helpers - typeof";
  return Ht = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ht(e);
}
function Ao(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function No(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ao(Object(n), !0).forEach(function(o) {
      bs(e, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ao(Object(n)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return e;
}
function bs(e, t, n) {
  return (t = ys(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ys(e) {
  var t = ws(e, "string");
  return Ht(t) == "symbol" ? t : t + "";
}
function ws(e, t) {
  if (Ht(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (Ht(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function _s(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  wo() && wo().components ? At(e) : t ? e() : Rt(e);
}
var xs = 0;
function ks(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = F(!1), o = F(e), r = F(null), a = Ir() ? window.document : void 0, s = t.document, l = s === void 0 ? a : s, i = t.immediate, c = i === void 0 ? !0 : i, u = t.manual, d = u === void 0 ? !1 : u, p = t.name, h = p === void 0 ? "style_".concat(++xs) : p, f = t.id, w = f === void 0 ? void 0 : f, C = t.media, E = C === void 0 ? void 0 : C, j = t.nonce, R = j === void 0 ? void 0 : j, b = t.first, y = b === void 0 ? !1 : b, _ = t.onMounted, x = _ === void 0 ? void 0 : _, v = t.onUpdated, T = v === void 0 ? void 0 : v, A = t.onLoad, V = A === void 0 ? void 0 : A, N = t.props, J = N === void 0 ? {} : N, G = function() {
  }, g = function(q) {
    var Q = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    if (l) {
      var X = No(No({}, J), Q), Z = X.name || h, ne = X.id || w, B = X.nonce || R;
      r.value = l.querySelector('style[data-primevue-style-id="'.concat(Z, '"]')) || l.getElementById(ne) || l.createElement("style"), r.value.isConnected || (o.value = q || e, yn(r.value, {
        type: "text/css",
        id: ne,
        media: E,
        nonce: B
      }), y ? l.head.prepend(r.value) : l.head.appendChild(r.value), as(r.value, "data-primevue-style-id", Z), yn(r.value, X), r.value.onload = function(oe) {
        return V?.(oe, {
          name: Z
        });
      }, x?.(Z)), !n.value && (G = le(o, function(oe) {
        r.value.textContent = oe, T?.(Z);
      }, {
        immediate: !0
      }), n.value = !0);
    }
  }, D = function() {
    !l || !n.value || (G(), Zi(r.value) && l.head.removeChild(r.value), n.value = !1, r.value = null);
  };
  return c && !d && _s(g), {
    id: w,
    name: h,
    el: r,
    css: o,
    unload: D,
    load: g,
    isLoaded: Xa(n)
  };
}
function Wt(e) {
  "@babel/helpers - typeof";
  return Wt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Wt(e);
}
var zo, Mo, Lo, jo;
function Ro(e, t) {
  return Ts(e) || Cs(e, t) || $s(e, t) || Ss();
}
function Ss() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function $s(e, t) {
  if (e) {
    if (typeof e == "string") return Io(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Io(e, t) : void 0;
  }
}
function Io(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Cs(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var o, r, a, s, l = [], i = !0, c = !1;
    try {
      if (a = (n = n.call(e)).next, t !== 0) for (; !(i = (o = a.call(n)).done) && (l.push(o.value), l.length !== t); i = !0) ;
    } catch (u) {
      c = !0, r = u;
    } finally {
      try {
        if (!i && n.return != null && (s = n.return(), Object(s) !== s)) return;
      } finally {
        if (c) throw r;
      }
    }
    return l;
  }
}
function Ts(e) {
  if (Array.isArray(e)) return e;
}
function Do(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Nn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Do(Object(n), !0).forEach(function(o) {
      Os(e, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Do(Object(n)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return e;
}
function Os(e, t, n) {
  return (t = Ps(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ps(e) {
  var t = Es(e, "string");
  return Wt(t) == "symbol" ? t : t + "";
}
function Es(e, t) {
  if (Wt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (Wt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function dn(e, t) {
  return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var As = function(t) {
  var n = t.dt;
  return `
.p-hidden-accessible {
    border: 0;
    clip: rect(0 0 0 0);
    height: 1px;
    margin: -1px;
    opacity: 0;
    overflow: hidden;
    padding: 0;
    pointer-events: none;
    position: absolute;
    white-space: nowrap;
    width: 1px;
}

.p-overflow-hidden {
    overflow: hidden;
    padding-right: `.concat(n("scrollbar.width"), `;
}
`);
}, Ns = {}, zs = {}, fe = {
  name: "base",
  css: As,
  style: vs,
  classes: Ns,
  inlineStyles: zs,
  load: function(t) {
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : function(a) {
      return a;
    }, r = o(un(zo || (zo = dn(["", ""])), t));
    return ge(r) ? ks(It(r), Nn({
      name: this.name
    }, n)) : {};
  },
  loadCSS: function() {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    return this.load(this.css, t);
  },
  loadStyle: function() {
    var t = this, n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
    return this.load(this.style, n, function() {
      var r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
      return de.transformCSS(n.name || t.name, "".concat(r).concat(un(Mo || (Mo = dn(["", ""])), o)));
    });
  },
  getCommonTheme: function(t) {
    return de.getCommon(this.name, t);
  },
  getComponentTheme: function(t) {
    return de.getComponent(this.name, t);
  },
  getDirectiveTheme: function(t) {
    return de.getDirective(this.name, t);
  },
  getPresetTheme: function(t, n, o) {
    return de.getCustomPreset(this.name, t, n, o);
  },
  getLayerOrderThemeCSS: function() {
    return de.getLayerOrderCSS(this.name);
  },
  getStyleSheet: function() {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "", n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    if (this.css) {
      var o = ze(this.css, {
        dt: ht
      }) || "", r = It(un(Lo || (Lo = dn(["", "", ""])), o, t)), a = Object.entries(n).reduce(function(s, l) {
        var i = Ro(l, 2), c = i[0], u = i[1];
        return s.push("".concat(c, '="').concat(u, '"')) && s;
      }, []).join(" ");
      return ge(r) ? '<style type="text/css" data-primevue-style-id="'.concat(this.name, '" ').concat(a, ">").concat(r, "</style>") : "";
    }
    return "";
  },
  getCommonThemeStyleSheet: function(t) {
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    return de.getCommonStyleSheet(this.name, t, n);
  },
  getThemeStyleSheet: function(t) {
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, o = [de.getStyleSheet(this.name, t, n)];
    if (this.style) {
      var r = this.name === "base" ? "global-style" : "".concat(this.name, "-style"), a = un(jo || (jo = dn(["", ""])), ze(this.style, {
        dt: ht
      })), s = It(de.transformCSS(r, a)), l = Object.entries(n).reduce(function(i, c) {
        var u = Ro(c, 2), d = u[0], p = u[1];
        return i.push("".concat(d, '="').concat(p, '"')) && i;
      }, []).join(" ");
      ge(s) && o.push('<style type="text/css" data-primevue-style-id="'.concat(r, '" ').concat(l, ">").concat(s, "</style>"));
    }
    return o.join("");
  },
  extend: function(t) {
    return Nn(Nn({}, this), {}, {
      css: void 0,
      style: void 0
    }, t);
  }
}, lt = Rr();
function Ut(e) {
  "@babel/helpers - typeof";
  return Ut = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ut(e);
}
function Bo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function pn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Bo(Object(n), !0).forEach(function(o) {
      Ms(e, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Bo(Object(n)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return e;
}
function Ms(e, t, n) {
  return (t = Ls(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ls(e) {
  var t = js(e, "string");
  return Ut(t) == "symbol" ? t : t + "";
}
function js(e, t) {
  if (Ut(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (Ut(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Rs = {
  ripple: !1,
  inputStyle: null,
  inputVariant: null,
  locale: {
    startsWith: "Starts with",
    contains: "Contains",
    notContains: "Not contains",
    endsWith: "Ends with",
    equals: "Equals",
    notEquals: "Not equals",
    noFilter: "No Filter",
    lt: "Less than",
    lte: "Less than or equal to",
    gt: "Greater than",
    gte: "Greater than or equal to",
    dateIs: "Date is",
    dateIsNot: "Date is not",
    dateBefore: "Date is before",
    dateAfter: "Date is after",
    clear: "Clear",
    apply: "Apply",
    matchAll: "Match All",
    matchAny: "Match Any",
    addRule: "Add Rule",
    removeRule: "Remove Rule",
    accept: "Yes",
    reject: "No",
    choose: "Choose",
    upload: "Upload",
    cancel: "Cancel",
    completed: "Completed",
    pending: "Pending",
    fileSizeTypes: ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"],
    dayNames: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    dayNamesShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    dayNamesMin: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
    monthNames: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    monthNamesShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    chooseYear: "Choose Year",
    chooseMonth: "Choose Month",
    chooseDate: "Choose Date",
    prevDecade: "Previous Decade",
    nextDecade: "Next Decade",
    prevYear: "Previous Year",
    nextYear: "Next Year",
    prevMonth: "Previous Month",
    nextMonth: "Next Month",
    prevHour: "Previous Hour",
    nextHour: "Next Hour",
    prevMinute: "Previous Minute",
    nextMinute: "Next Minute",
    prevSecond: "Previous Second",
    nextSecond: "Next Second",
    am: "am",
    pm: "pm",
    today: "Today",
    weekHeader: "Wk",
    firstDayOfWeek: 0,
    showMonthAfterYear: !1,
    dateFormat: "mm/dd/yy",
    weak: "Weak",
    medium: "Medium",
    strong: "Strong",
    passwordPrompt: "Enter a password",
    emptyFilterMessage: "No results found",
    searchMessage: "{0} results are available",
    selectionMessage: "{0} items selected",
    emptySelectionMessage: "No selected item",
    emptySearchMessage: "No results found",
    fileChosenMessage: "{0} files",
    noFileChosenMessage: "No file chosen",
    emptyMessage: "No available options",
    aria: {
      trueLabel: "True",
      falseLabel: "False",
      nullLabel: "Not Selected",
      star: "1 star",
      stars: "{star} stars",
      selectAll: "All items selected",
      unselectAll: "All items unselected",
      close: "Close",
      previous: "Previous",
      next: "Next",
      navigation: "Navigation",
      scrollTop: "Scroll Top",
      moveTop: "Move Top",
      moveUp: "Move Up",
      moveDown: "Move Down",
      moveBottom: "Move Bottom",
      moveToTarget: "Move to Target",
      moveToSource: "Move to Source",
      moveAllToTarget: "Move All to Target",
      moveAllToSource: "Move All to Source",
      pageLabel: "Page {page}",
      firstPageLabel: "First Page",
      lastPageLabel: "Last Page",
      nextPageLabel: "Next Page",
      prevPageLabel: "Previous Page",
      rowsPerPageLabel: "Rows per page",
      jumpToPageDropdownLabel: "Jump to Page Dropdown",
      jumpToPageInputLabel: "Jump to Page Input",
      selectRow: "Row Selected",
      unselectRow: "Row Unselected",
      expandRow: "Row Expanded",
      collapseRow: "Row Collapsed",
      showFilterMenu: "Show Filter Menu",
      hideFilterMenu: "Hide Filter Menu",
      filterOperator: "Filter Operator",
      filterConstraint: "Filter Constraint",
      editRow: "Row Edit",
      saveEdit: "Save Edit",
      cancelEdit: "Cancel Edit",
      listView: "List View",
      gridView: "Grid View",
      slide: "Slide",
      slideNumber: "{slideNumber}",
      zoomImage: "Zoom Image",
      zoomIn: "Zoom In",
      zoomOut: "Zoom Out",
      rotateRight: "Rotate Right",
      rotateLeft: "Rotate Left",
      listLabel: "Option List"
    }
  },
  filterMatchModeOptions: {
    text: [Se.STARTS_WITH, Se.CONTAINS, Se.NOT_CONTAINS, Se.ENDS_WITH, Se.EQUALS, Se.NOT_EQUALS],
    numeric: [Se.EQUALS, Se.NOT_EQUALS, Se.LESS_THAN, Se.LESS_THAN_OR_EQUAL_TO, Se.GREATER_THAN, Se.GREATER_THAN_OR_EQUAL_TO],
    date: [Se.DATE_IS, Se.DATE_IS_NOT, Se.DATE_BEFORE, Se.DATE_AFTER]
  },
  zIndex: {
    modal: 1100,
    overlay: 1e3,
    menu: 1e3,
    tooltip: 1100
  },
  theme: void 0,
  unstyled: !1,
  pt: void 0,
  ptOptions: {
    mergeSections: !0,
    mergeProps: !1
  },
  csp: {
    nonce: void 0
  }
}, Is = Symbol();
function Ds(e, t) {
  var n = {
    config: We(t)
  };
  return e.config.globalProperties.$primevue = n, e.provide(Is, n), Bs(), Vs(e, n), n;
}
var Ct = [];
function Bs() {
  xe.clear(), Ct.forEach(function(e) {
    return e?.();
  }), Ct = [];
}
function Vs(e, t) {
  var n = F(!1), o = function() {
    var c;
    if (((c = t.config) === null || c === void 0 ? void 0 : c.theme) !== "none" && !de.isStyleNameLoaded("common")) {
      var u, d, p = ((u = fe.getCommonTheme) === null || u === void 0 ? void 0 : u.call(fe)) || {}, h = p.primitive, f = p.semantic, w = p.global, C = p.style, E = {
        nonce: (d = t.config) === null || d === void 0 || (d = d.csp) === null || d === void 0 ? void 0 : d.nonce
      };
      fe.load(h?.css, pn({
        name: "primitive-variables"
      }, E)), fe.load(f?.css, pn({
        name: "semantic-variables"
      }, E)), fe.load(w?.css, pn({
        name: "global-variables"
      }, E)), fe.loadStyle(pn({
        name: "global-style"
      }, E), C), de.setLoadedStyleName("common");
    }
  };
  xe.on("theme:change", function(i) {
    n.value || (e.config.globalProperties.$primevue.config.theme = i, n.value = !0);
  });
  var r = le(t.config, function(i, c) {
    lt.emit("config:change", {
      newValue: i,
      oldValue: c
    });
  }, {
    immediate: !0,
    deep: !0
  }), a = le(function() {
    return t.config.ripple;
  }, function(i, c) {
    lt.emit("config:ripple:change", {
      newValue: i,
      oldValue: c
    });
  }, {
    immediate: !0,
    deep: !0
  }), s = le(function() {
    return t.config.theme;
  }, function(i, c) {
    n.value || de.setTheme(i), t.config.unstyled || o(), n.value = !1, lt.emit("config:theme:change", {
      newValue: i,
      oldValue: c
    });
  }, {
    immediate: !0,
    deep: !1
  }), l = le(function() {
    return t.config.unstyled;
  }, function(i, c) {
    !i && t.config.theme && o(), lt.emit("config:unstyled:change", {
      newValue: i,
      oldValue: c
    });
  }, {
    immediate: !0,
    deep: !0
  });
  Ct.push(r), Ct.push(a), Ct.push(s), Ct.push(l);
}
var Fs = {
  install: function(t, n) {
    var o = Ji(Rs, n);
    Ds(t, o);
  }
}, qr = {
  data: function() {
    return {
      mounted: !1
    };
  },
  mounted: function() {
    this.mounted = Ir();
  },
  computed: {
    inline: function() {
      return this.disabled || this.appendTo === "self";
    }
  }
};
function Hs(e, t, n, o, r, a) {
  return a.inline ? we(e.$slots, "default", {
    key: 0
  }) : r.mounted ? (S(), pe(Vt, {
    key: 1,
    to: n.appendTo
  }, [we(e.$slots, "default")], 8, ["to"])) : U("", !0);
}
qr.render = Hs;
var at = {
  _loadedStyleNames: /* @__PURE__ */ new Set(),
  getLoadedStyleNames: function() {
    return this._loadedStyleNames;
  },
  isStyleNameLoaded: function(t) {
    return this._loadedStyleNames.has(t);
  },
  setLoadedStyleName: function(t) {
    this._loadedStyleNames.add(t);
  },
  deleteLoadedStyleName: function(t) {
    this._loadedStyleNames.delete(t);
  },
  clearLoadedStyleNames: function() {
    this._loadedStyleNames.clear();
  }
};
function Ws() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "pc", t = Tr();
  return "".concat(e).concat(t.replace("v-", "").replaceAll("-", "_"));
}
var Vo = fe.extend({
  name: "common"
});
function qt(e) {
  "@babel/helpers - typeof";
  return qt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, qt(e);
}
function Us(e) {
  return Kr(e) || qs(e) || Yr(e) || Jr();
}
function qs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Lt(e, t) {
  return Kr(e) || Js(e, t) || Yr(e, t) || Jr();
}
function Jr() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Yr(e, t) {
  if (e) {
    if (typeof e == "string") return Fn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Fn(e, t) : void 0;
  }
}
function Fn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Js(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var o, r, a, s, l = [], i = !0, c = !1;
    try {
      if (a = (n = n.call(e)).next, t === 0) {
        if (Object(n) !== n) return;
        i = !1;
      } else for (; !(i = (o = a.call(n)).done) && (l.push(o.value), l.length !== t); i = !0) ;
    } catch (u) {
      c = !0, r = u;
    } finally {
      try {
        if (!i && n.return != null && (s = n.return(), Object(s) !== s)) return;
      } finally {
        if (c) throw r;
      }
    }
    return l;
  }
}
function Kr(e) {
  if (Array.isArray(e)) return e;
}
function Fo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function re(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Fo(Object(n), !0).forEach(function(o) {
      jt(e, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Fo(Object(n)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return e;
}
function jt(e, t, n) {
  return (t = Ys(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ys(e) {
  var t = Ks(e, "string");
  return qt(t) == "symbol" ? t : t + "";
}
function Ks(e, t) {
  if (qt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (qt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Cn = {
  name: "BaseComponent",
  props: {
    pt: {
      type: Object,
      default: void 0
    },
    ptOptions: {
      type: Object,
      default: void 0
    },
    unstyled: {
      type: Boolean,
      default: void 0
    },
    dt: {
      type: Object,
      default: void 0
    }
  },
  inject: {
    $parentInstance: {
      default: void 0
    }
  },
  watch: {
    isUnstyled: {
      immediate: !0,
      handler: function(t) {
        xe.off("theme:change", this._loadCoreStyles), t || (this._loadCoreStyles(), this._themeChangeListener(this._loadCoreStyles));
      }
    },
    dt: {
      immediate: !0,
      handler: function(t, n) {
        var o = this;
        xe.off("theme:change", this._themeScopedListener), t ? (this._loadScopedThemeStyles(t), this._themeScopedListener = function() {
          return o._loadScopedThemeStyles(t);
        }, this._themeChangeListener(this._themeScopedListener)) : this._unloadScopedThemeStyles();
      }
    }
  },
  scopedStyleEl: void 0,
  rootEl: void 0,
  uid: void 0,
  $attrSelector: void 0,
  beforeCreate: function() {
    var t, n, o, r, a, s, l, i, c, u, d, p = (t = this.pt) === null || t === void 0 ? void 0 : t._usept, h = p ? (n = this.pt) === null || n === void 0 || (n = n.originalValue) === null || n === void 0 ? void 0 : n[this.$.type.name] : void 0, f = p ? (o = this.pt) === null || o === void 0 || (o = o.value) === null || o === void 0 ? void 0 : o[this.$.type.name] : this.pt;
    (r = f || h) === null || r === void 0 || (r = r.hooks) === null || r === void 0 || (a = r.onBeforeCreate) === null || a === void 0 || a.call(r);
    var w = (s = this.$primevueConfig) === null || s === void 0 || (s = s.pt) === null || s === void 0 ? void 0 : s._usept, C = w ? (l = this.$primevue) === null || l === void 0 || (l = l.config) === null || l === void 0 || (l = l.pt) === null || l === void 0 ? void 0 : l.originalValue : void 0, E = w ? (i = this.$primevue) === null || i === void 0 || (i = i.config) === null || i === void 0 || (i = i.pt) === null || i === void 0 ? void 0 : i.value : (c = this.$primevue) === null || c === void 0 || (c = c.config) === null || c === void 0 ? void 0 : c.pt;
    (u = E || C) === null || u === void 0 || (u = u[this.$.type.name]) === null || u === void 0 || (u = u.hooks) === null || u === void 0 || (d = u.onBeforeCreate) === null || d === void 0 || d.call(u), this.$attrSelector = Ws(), this.uid = this.$attrs.id || this.$attrSelector.replace("pc", "pv_id_");
  },
  created: function() {
    this._hook("onCreated");
  },
  beforeMount: function() {
    var t;
    this.rootEl = ts(tn(this.$el) ? this.$el : (t = this.$el) === null || t === void 0 ? void 0 : t.parentElement, "[".concat(this.$attrSelector, "]")), this.rootEl && (this.rootEl.$pc = re({
      name: this.$.type.name,
      attrSelector: this.$attrSelector
    }, this.$params)), this._loadStyles(), this._hook("onBeforeMount");
  },
  mounted: function() {
    this._hook("onMounted");
  },
  beforeUpdate: function() {
    this._hook("onBeforeUpdate");
  },
  updated: function() {
    this._hook("onUpdated");
  },
  beforeUnmount: function() {
    this._hook("onBeforeUnmount");
  },
  unmounted: function() {
    this._removeThemeListeners(), this._unloadScopedThemeStyles(), this._hook("onUnmounted");
  },
  methods: {
    _hook: function(t) {
      if (!this.$options.hostName) {
        var n = this._usePT(this._getPT(this.pt, this.$.type.name), this._getOptionValue, "hooks.".concat(t)), o = this._useDefaultPT(this._getOptionValue, "hooks.".concat(t));
        n?.(), o?.();
      }
    },
    _mergeProps: function(t) {
      for (var n = arguments.length, o = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++)
        o[r - 1] = arguments[r];
      return lo(t) ? t.apply(void 0, o) : ye.apply(void 0, o);
    },
    _load: function() {
      at.isStyleNameLoaded("base") || (fe.loadCSS(this.$styleOptions), this._loadGlobalStyles(), at.setLoadedStyleName("base")), this._loadThemeStyles();
    },
    _loadStyles: function() {
      this._load(), this._themeChangeListener(this._load);
    },
    _loadCoreStyles: function() {
      var t, n;
      !at.isStyleNameLoaded((t = this.$style) === null || t === void 0 ? void 0 : t.name) && (n = this.$style) !== null && n !== void 0 && n.name && (Vo.loadCSS(this.$styleOptions), this.$options.style && this.$style.loadCSS(this.$styleOptions), at.setLoadedStyleName(this.$style.name));
    },
    _loadGlobalStyles: function() {
      var t = this._useGlobalPT(this._getOptionValue, "global.css", this.$params);
      ge(t) && fe.load(t, re({
        name: "global"
      }, this.$styleOptions));
    },
    _loadThemeStyles: function() {
      var t, n;
      if (!(this.isUnstyled || this.$theme === "none")) {
        if (!de.isStyleNameLoaded("common")) {
          var o, r, a = ((o = this.$style) === null || o === void 0 || (r = o.getCommonTheme) === null || r === void 0 ? void 0 : r.call(o)) || {}, s = a.primitive, l = a.semantic, i = a.global, c = a.style;
          fe.load(s?.css, re({
            name: "primitive-variables"
          }, this.$styleOptions)), fe.load(l?.css, re({
            name: "semantic-variables"
          }, this.$styleOptions)), fe.load(i?.css, re({
            name: "global-variables"
          }, this.$styleOptions)), fe.loadStyle(re({
            name: "global-style"
          }, this.$styleOptions), c), de.setLoadedStyleName("common");
        }
        if (!de.isStyleNameLoaded((t = this.$style) === null || t === void 0 ? void 0 : t.name) && (n = this.$style) !== null && n !== void 0 && n.name) {
          var u, d, p, h, f = ((u = this.$style) === null || u === void 0 || (d = u.getComponentTheme) === null || d === void 0 ? void 0 : d.call(u)) || {}, w = f.css, C = f.style;
          (p = this.$style) === null || p === void 0 || p.load(w, re({
            name: "".concat(this.$style.name, "-variables")
          }, this.$styleOptions)), (h = this.$style) === null || h === void 0 || h.loadStyle(re({
            name: "".concat(this.$style.name, "-style")
          }, this.$styleOptions), C), de.setLoadedStyleName(this.$style.name);
        }
        if (!de.isStyleNameLoaded("layer-order")) {
          var E, j, R = (E = this.$style) === null || E === void 0 || (j = E.getLayerOrderThemeCSS) === null || j === void 0 ? void 0 : j.call(E);
          fe.load(R, re({
            name: "layer-order",
            first: !0
          }, this.$styleOptions)), de.setLoadedStyleName("layer-order");
        }
      }
    },
    _loadScopedThemeStyles: function(t) {
      var n, o, r, a = ((n = this.$style) === null || n === void 0 || (o = n.getPresetTheme) === null || o === void 0 ? void 0 : o.call(n, t, "[".concat(this.$attrSelector, "]"))) || {}, s = a.css, l = (r = this.$style) === null || r === void 0 ? void 0 : r.load(s, re({
        name: "".concat(this.$attrSelector, "-").concat(this.$style.name)
      }, this.$styleOptions));
      this.scopedStyleEl = l.el;
    },
    _unloadScopedThemeStyles: function() {
      var t;
      (t = this.scopedStyleEl) === null || t === void 0 || (t = t.value) === null || t === void 0 || t.remove();
    },
    _themeChangeListener: function() {
      var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : function() {
      };
      at.clearLoadedStyleNames(), xe.on("theme:change", t);
    },
    _removeThemeListeners: function() {
      xe.off("theme:change", this._loadCoreStyles), xe.off("theme:change", this._load), xe.off("theme:change", this._themeScopedListener);
    },
    _getHostInstance: function(t) {
      return t ? this.$options.hostName ? t.$.type.name === this.$options.hostName ? t : this._getHostInstance(t.$parentInstance) : t.$parentInstance : void 0;
    },
    _getPropValue: function(t) {
      var n;
      return this[t] || ((n = this._getHostInstance(this)) === null || n === void 0 ? void 0 : n[t]);
    },
    _getOptionValue: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "", o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
      return co(t, n, o);
    },
    _getPTValue: function() {
      var t, n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "", r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !0, s = /./g.test(o) && !!r[o.split(".")[0]], l = this._getPropValue("ptOptions") || ((t = this.$primevueConfig) === null || t === void 0 ? void 0 : t.ptOptions) || {}, i = l.mergeSections, c = i === void 0 ? !0 : i, u = l.mergeProps, d = u === void 0 ? !1 : u, p = a ? s ? this._useGlobalPT(this._getPTClassValue, o, r) : this._useDefaultPT(this._getPTClassValue, o, r) : void 0, h = s ? void 0 : this._getPTSelf(n, this._getPTClassValue, o, re(re({}, r), {}, {
        global: p || {}
      })), f = this._getPTDatasets(o);
      return c || !c && h ? d ? this._mergeProps(d, p, h, f) : re(re(re({}, p), h), f) : re(re({}, h), f);
    },
    _getPTSelf: function() {
      for (var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, n = arguments.length, o = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++)
        o[r - 1] = arguments[r];
      return ye(
        this._usePT.apply(this, [this._getPT(t, this.$name)].concat(o)),
        // Exp; <component :pt="{}"
        this._usePT.apply(this, [this.$_attrsPT].concat(o))
        // Exp; <component :pt:[passthrough_key]:[attribute]="{value}" or <component :pt:[passthrough_key]="() =>{value}"
      );
    },
    _getPTDatasets: function() {
      var t, n, o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "", r = "data-pc-", a = o === "root" && ge((t = this.pt) === null || t === void 0 ? void 0 : t["data-pc-section"]);
      return o !== "transition" && re(re({}, o === "root" && re(re(jt({}, "".concat(r, "name"), Ue(a ? (n = this.pt) === null || n === void 0 ? void 0 : n["data-pc-section"] : this.$.type.name)), a && jt({}, "".concat(r, "extend"), Ue(this.$.type.name))), {}, jt({}, "".concat(this.$attrSelector), ""))), {}, jt({}, "".concat(r, "section"), Ue(o)));
    },
    _getPTClassValue: function() {
      var t = this._getOptionValue.apply(this, arguments);
      return Ae(t) || Lr(t) ? {
        class: t
      } : t;
    },
    _getPT: function(t) {
      var n = this, o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "", r = arguments.length > 2 ? arguments[2] : void 0, a = function(l) {
        var i, c = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, u = r ? r(l) : l, d = Ue(o), p = Ue(n.$name);
        return (i = c ? d !== p ? u?.[d] : void 0 : u?.[d]) !== null && i !== void 0 ? i : u;
      };
      return t != null && t.hasOwnProperty("_usept") ? {
        _usept: t._usept,
        originalValue: a(t.originalValue),
        value: a(t.value)
      } : a(t, !0);
    },
    _usePT: function(t, n, o, r) {
      var a = function(w) {
        return n(w, o, r);
      };
      if (t != null && t.hasOwnProperty("_usept")) {
        var s, l = t._usept || ((s = this.$primevueConfig) === null || s === void 0 ? void 0 : s.ptOptions) || {}, i = l.mergeSections, c = i === void 0 ? !0 : i, u = l.mergeProps, d = u === void 0 ? !1 : u, p = a(t.originalValue), h = a(t.value);
        return p === void 0 && h === void 0 ? void 0 : Ae(h) ? h : Ae(p) ? p : c || !c && h ? d ? this._mergeProps(d, p, h) : re(re({}, p), h) : h;
      }
      return a(t);
    },
    _useGlobalPT: function(t, n, o) {
      return this._usePT(this.globalPT, t, n, o);
    },
    _useDefaultPT: function(t, n, o) {
      return this._usePT(this.defaultPT, t, n, o);
    },
    ptm: function() {
      var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "", n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      return this._getPTValue(this.pt, t, re(re({}, this.$params), n));
    },
    ptmi: function() {
      var t, n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "", o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = ye(this.$_attrsWithoutPT, this.ptm(n, o));
      return r?.hasOwnProperty("id") && ((t = r.id) !== null && t !== void 0 || (r.id = this.$id)), r;
    },
    ptmo: function() {
      var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "", o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
      return this._getPTValue(t, n, re({
        instance: this
      }, o), !1);
    },
    cx: function() {
      var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "", n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      return this.isUnstyled ? void 0 : this._getOptionValue(this.$style.classes, t, re(re({}, this.$params), n));
    },
    sx: function() {
      var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "", n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0, o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
      if (n) {
        var r = this._getOptionValue(this.$style.inlineStyles, t, re(re({}, this.$params), o)), a = this._getOptionValue(Vo.inlineStyles, t, re(re({}, this.$params), o));
        return [a, r];
      }
    }
  },
  computed: {
    globalPT: function() {
      var t, n = this;
      return this._getPT((t = this.$primevueConfig) === null || t === void 0 ? void 0 : t.pt, void 0, function(o) {
        return ze(o, {
          instance: n
        });
      });
    },
    defaultPT: function() {
      var t, n = this;
      return this._getPT((t = this.$primevueConfig) === null || t === void 0 ? void 0 : t.pt, void 0, function(o) {
        return n._getOptionValue(o, n.$name, re({}, n.$params)) || ze(o, re({}, n.$params));
      });
    },
    isUnstyled: function() {
      var t;
      return this.unstyled !== void 0 ? this.unstyled : (t = this.$primevueConfig) === null || t === void 0 ? void 0 : t.unstyled;
    },
    $id: function() {
      return this.$attrs.id || this.uid;
    },
    $inProps: function() {
      var t, n = Object.keys(((t = this.$.vnode) === null || t === void 0 ? void 0 : t.props) || {});
      return Object.fromEntries(Object.entries(this.$props).filter(function(o) {
        var r = Lt(o, 1), a = r[0];
        return n?.includes(a);
      }));
    },
    $theme: function() {
      var t;
      return (t = this.$primevueConfig) === null || t === void 0 ? void 0 : t.theme;
    },
    $style: function() {
      return re(re({
        classes: void 0,
        inlineStyles: void 0,
        load: function() {
        },
        loadCSS: function() {
        },
        loadStyle: function() {
        }
      }, (this._getHostInstance(this) || {}).$style), this.$options.style);
    },
    $styleOptions: function() {
      var t;
      return {
        nonce: (t = this.$primevueConfig) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce
      };
    },
    $primevueConfig: function() {
      var t;
      return (t = this.$primevue) === null || t === void 0 ? void 0 : t.config;
    },
    $name: function() {
      return this.$options.hostName || this.$.type.name;
    },
    $params: function() {
      var t = this._getHostInstance(this) || this.$parent;
      return {
        instance: this,
        props: this.$props,
        state: this.$data,
        attrs: this.$attrs,
        parent: {
          instance: t,
          props: t?.$props,
          state: t?.$data,
          attrs: t?.$attrs
        }
      };
    },
    $_attrsPT: function() {
      return Object.entries(this.$attrs || {}).filter(function(t) {
        var n = Lt(t, 1), o = n[0];
        return o?.startsWith("pt:");
      }).reduce(function(t, n) {
        var o = Lt(n, 2), r = o[0], a = o[1], s = r.split(":"), l = Us(s), i = Fn(l).slice(1);
        return i?.reduce(function(c, u, d, p) {
          return !c[u] && (c[u] = d === p.length - 1 ? a : {}), c[u];
        }, t), t;
      }, {});
    },
    $_attrsWithoutPT: function() {
      return Object.entries(this.$attrs || {}).filter(function(t) {
        var n = Lt(t, 1), o = n[0];
        return !(o != null && o.startsWith("pt:"));
      }).reduce(function(t, n) {
        var o = Lt(n, 2), r = o[0], a = o[1];
        return t[r] = a, t;
      }, {});
    }
  }
}, Xs = `
.p-icon {
    display: inline-block;
    vertical-align: baseline;
    flex-shrink: 0;
}

.p-icon-spin {
    -webkit-animation: p-icon-spin 2s infinite linear;
    animation: p-icon-spin 2s infinite linear;
}

@-webkit-keyframes p-icon-spin {
    0% {
        -webkit-transform: rotate(0deg);
        transform: rotate(0deg);
    }
    100% {
        -webkit-transform: rotate(359deg);
        transform: rotate(359deg);
    }
}

@keyframes p-icon-spin {
    0% {
        -webkit-transform: rotate(0deg);
        transform: rotate(0deg);
    }
    100% {
        -webkit-transform: rotate(359deg);
        transform: rotate(359deg);
    }
}
`, Gs = fe.extend({
  name: "baseicon",
  css: Xs
});
function Jt(e) {
  "@babel/helpers - typeof";
  return Jt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Jt(e);
}
function Ho(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Wo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ho(Object(n), !0).forEach(function(o) {
      Qs(e, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ho(Object(n)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return e;
}
function Qs(e, t, n) {
  return (t = Zs(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Zs(e) {
  var t = el(e, "string");
  return Jt(t) == "symbol" ? t : t + "";
}
function el(e, t) {
  if (Jt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (Jt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var tl = {
  name: "BaseIcon",
  extends: Cn,
  props: {
    label: {
      type: String,
      default: void 0
    },
    spin: {
      type: Boolean,
      default: !1
    }
  },
  style: Gs,
  provide: function() {
    return {
      $pcIcon: this,
      $parentInstance: this
    };
  },
  methods: {
    pti: function() {
      var t = gt(this.label);
      return Wo(Wo({}, !this.isUnstyled && {
        class: ["p-icon", {
          "p-icon-spin": this.spin
        }]
      }), {}, {
        role: t ? void 0 : "img",
        "aria-label": t ? void 0 : this.label,
        "aria-hidden": t
      });
    }
  }
};
function Yt(e) {
  "@babel/helpers - typeof";
  return Yt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Yt(e);
}
function Uo(e, t) {
  return al(e) || rl(e, t) || ol(e, t) || nl();
}
function nl() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ol(e, t) {
  if (e) {
    if (typeof e == "string") return qo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? qo(e, t) : void 0;
  }
}
function qo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function rl(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var o, r, a, s, l = [], i = !0, c = !1;
    try {
      if (a = (n = n.call(e)).next, t !== 0) for (; !(i = (o = a.call(n)).done) && (l.push(o.value), l.length !== t); i = !0) ;
    } catch (u) {
      c = !0, r = u;
    } finally {
      try {
        if (!i && n.return != null && (s = n.return(), Object(s) !== s)) return;
      } finally {
        if (c) throw r;
      }
    }
    return l;
  }
}
function al(e) {
  if (Array.isArray(e)) return e;
}
function Jo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function ce(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Jo(Object(n), !0).forEach(function(o) {
      Hn(e, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Jo(Object(n)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return e;
}
function Hn(e, t, n) {
  return (t = il(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function il(e) {
  var t = sl(e, "string");
  return Yt(t) == "symbol" ? t : t + "";
}
function sl(e, t) {
  if (Yt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (Yt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var te = {
  _getMeta: function() {
    return [Ye(arguments.length <= 0 ? void 0 : arguments[0]) || arguments.length <= 0 ? void 0 : arguments[0], ze(Ye(arguments.length <= 0 ? void 0 : arguments[0]) ? arguments.length <= 0 ? void 0 : arguments[0] : arguments.length <= 1 ? void 0 : arguments[1])];
  },
  _getConfig: function(t, n) {
    var o, r, a;
    return (o = (t == null || (r = t.instance) === null || r === void 0 ? void 0 : r.$primevue) || (n == null || (a = n.ctx) === null || a === void 0 || (a = a.appContext) === null || a === void 0 || (a = a.config) === null || a === void 0 || (a = a.globalProperties) === null || a === void 0 ? void 0 : a.$primevue)) === null || o === void 0 ? void 0 : o.config;
  },
  _getOptionValue: co,
  _getPTValue: function() {
    var t, n, o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "", s = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {}, l = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : !0, i = function() {
      var j = te._getOptionValue.apply(te, arguments);
      return Ae(j) || Lr(j) ? {
        class: j
      } : j;
    }, c = ((t = o.binding) === null || t === void 0 || (t = t.value) === null || t === void 0 ? void 0 : t.ptOptions) || ((n = o.$primevueConfig) === null || n === void 0 ? void 0 : n.ptOptions) || {}, u = c.mergeSections, d = u === void 0 ? !0 : u, p = c.mergeProps, h = p === void 0 ? !1 : p, f = l ? te._useDefaultPT(o, o.defaultPT(), i, a, s) : void 0, w = te._usePT(o, te._getPT(r, o.$name), i, a, ce(ce({}, s), {}, {
      global: f || {}
    })), C = te._getPTDatasets(o, a);
    return d || !d && w ? h ? te._mergeProps(o, h, f, w, C) : ce(ce(ce({}, f), w), C) : ce(ce({}, w), C);
  },
  _getPTDatasets: function() {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "", o = "data-pc-";
    return ce(ce({}, n === "root" && Hn({}, "".concat(o, "name"), Ue(t.$name))), {}, Hn({}, "".concat(o, "section"), Ue(n)));
  },
  _getPT: function(t) {
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "", o = arguments.length > 2 ? arguments[2] : void 0, r = function(s) {
      var l, i = o ? o(s) : s, c = Ue(n);
      return (l = i?.[c]) !== null && l !== void 0 ? l : i;
    };
    return t && Object.hasOwn(t, "_usept") ? {
      _usept: t._usept,
      originalValue: r(t.originalValue),
      value: r(t.value)
    } : r(t);
  },
  _usePT: function() {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, n = arguments.length > 1 ? arguments[1] : void 0, o = arguments.length > 2 ? arguments[2] : void 0, r = arguments.length > 3 ? arguments[3] : void 0, a = arguments.length > 4 ? arguments[4] : void 0, s = function(C) {
      return o(C, r, a);
    };
    if (n && Object.hasOwn(n, "_usept")) {
      var l, i = n._usept || ((l = t.$primevueConfig) === null || l === void 0 ? void 0 : l.ptOptions) || {}, c = i.mergeSections, u = c === void 0 ? !0 : c, d = i.mergeProps, p = d === void 0 ? !1 : d, h = s(n.originalValue), f = s(n.value);
      return h === void 0 && f === void 0 ? void 0 : Ae(f) ? f : Ae(h) ? h : u || !u && f ? p ? te._mergeProps(t, p, h, f) : ce(ce({}, h), f) : f;
    }
    return s(n);
  },
  _useDefaultPT: function() {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, o = arguments.length > 2 ? arguments[2] : void 0, r = arguments.length > 3 ? arguments[3] : void 0, a = arguments.length > 4 ? arguments[4] : void 0;
    return te._usePT(t, n, o, r, a);
  },
  _loadStyles: function() {
    var t, n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, o = arguments.length > 1 ? arguments[1] : void 0, r = arguments.length > 2 ? arguments[2] : void 0, a = te._getConfig(o, r), s = {
      nonce: a == null || (t = a.csp) === null || t === void 0 ? void 0 : t.nonce
    };
    te._loadCoreStyles(n, s), te._loadThemeStyles(n, s), te._loadScopedThemeStyles(n, s), te._removeThemeListeners(n), n.$loadStyles = function() {
      return te._loadThemeStyles(n, s);
    }, te._themeChangeListener(n.$loadStyles);
  },
  _loadCoreStyles: function() {
    var t, n, o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, r = arguments.length > 1 ? arguments[1] : void 0;
    if (!at.isStyleNameLoaded((t = o.$style) === null || t === void 0 ? void 0 : t.name) && (n = o.$style) !== null && n !== void 0 && n.name) {
      var a;
      fe.loadCSS(r), (a = o.$style) === null || a === void 0 || a.loadCSS(r), at.setLoadedStyleName(o.$style.name);
    }
  },
  _loadThemeStyles: function() {
    var t, n, o, r = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, a = arguments.length > 1 ? arguments[1] : void 0;
    if (!(r != null && r.isUnstyled() || (r == null || (t = r.theme) === null || t === void 0 ? void 0 : t.call(r)) === "none")) {
      if (!de.isStyleNameLoaded("common")) {
        var s, l, i = ((s = r.$style) === null || s === void 0 || (l = s.getCommonTheme) === null || l === void 0 ? void 0 : l.call(s)) || {}, c = i.primitive, u = i.semantic, d = i.global, p = i.style;
        fe.load(c?.css, ce({
          name: "primitive-variables"
        }, a)), fe.load(u?.css, ce({
          name: "semantic-variables"
        }, a)), fe.load(d?.css, ce({
          name: "global-variables"
        }, a)), fe.loadStyle(ce({
          name: "global-style"
        }, a), p), de.setLoadedStyleName("common");
      }
      if (!de.isStyleNameLoaded((n = r.$style) === null || n === void 0 ? void 0 : n.name) && (o = r.$style) !== null && o !== void 0 && o.name) {
        var h, f, w, C, E = ((h = r.$style) === null || h === void 0 || (f = h.getDirectiveTheme) === null || f === void 0 ? void 0 : f.call(h)) || {}, j = E.css, R = E.style;
        (w = r.$style) === null || w === void 0 || w.load(j, ce({
          name: "".concat(r.$style.name, "-variables")
        }, a)), (C = r.$style) === null || C === void 0 || C.loadStyle(ce({
          name: "".concat(r.$style.name, "-style")
        }, a), R), de.setLoadedStyleName(r.$style.name);
      }
      if (!de.isStyleNameLoaded("layer-order")) {
        var b, y, _ = (b = r.$style) === null || b === void 0 || (y = b.getLayerOrderThemeCSS) === null || y === void 0 ? void 0 : y.call(b);
        fe.load(_, ce({
          name: "layer-order",
          first: !0
        }, a)), de.setLoadedStyleName("layer-order");
      }
    }
  },
  _loadScopedThemeStyles: function() {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, n = arguments.length > 1 ? arguments[1] : void 0, o = t.preset();
    if (o && t.$attrSelector) {
      var r, a, s, l = ((r = t.$style) === null || r === void 0 || (a = r.getPresetTheme) === null || a === void 0 ? void 0 : a.call(r, o, "[".concat(t.$attrSelector, "]"))) || {}, i = l.css, c = (s = t.$style) === null || s === void 0 ? void 0 : s.load(i, ce({
        name: "".concat(t.$attrSelector, "-").concat(t.$style.name)
      }, n));
      t.scopedStyleEl = c.el;
    }
  },
  _themeChangeListener: function() {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : function() {
    };
    at.clearLoadedStyleNames(), xe.on("theme:change", t);
  },
  _removeThemeListeners: function() {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    xe.off("theme:change", t.$loadStyles), t.$loadStyles = void 0;
  },
  _hook: function(t, n, o, r, a, s) {
    var l, i, c = "on".concat(Yi(n)), u = te._getConfig(r, a), d = o?.$instance, p = te._usePT(d, te._getPT(r == null || (l = r.value) === null || l === void 0 ? void 0 : l.pt, t), te._getOptionValue, "hooks.".concat(c)), h = te._useDefaultPT(d, u == null || (i = u.pt) === null || i === void 0 || (i = i.directives) === null || i === void 0 ? void 0 : i[t], te._getOptionValue, "hooks.".concat(c)), f = {
      el: o,
      binding: r,
      vnode: a,
      prevVnode: s
    };
    p?.(d, f), h?.(d, f);
  },
  /* eslint-disable-next-line no-unused-vars */
  _mergeProps: function() {
    for (var t = arguments.length > 1 ? arguments[1] : void 0, n = arguments.length, o = new Array(n > 2 ? n - 2 : 0), r = 2; r < n; r++)
      o[r - 2] = arguments[r];
    return lo(t) ? t.apply(void 0, o) : ye.apply(void 0, o);
  },
  _extend: function(t) {
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, o = function(l, i, c, u, d) {
      var p, h, f, w;
      i._$instances = i._$instances || {};
      var C = te._getConfig(c, u), E = i._$instances[t] || {}, j = gt(E) ? ce(ce({}, n), n?.methods) : {};
      i._$instances[t] = ce(ce({}, E), {}, {
        /* new instance variables to pass in directive methods */
        $name: t,
        $host: i,
        $binding: c,
        $modifiers: c?.modifiers,
        $value: c?.value,
        $el: E.$el || i || void 0,
        $style: ce({
          classes: void 0,
          inlineStyles: void 0,
          load: function() {
          },
          loadCSS: function() {
          },
          loadStyle: function() {
          }
        }, n?.style),
        $primevueConfig: C,
        $attrSelector: (p = i.$pd) === null || p === void 0 || (p = p[t]) === null || p === void 0 ? void 0 : p.attrSelector,
        /* computed instance variables */
        defaultPT: function() {
          return te._getPT(C?.pt, void 0, function(b) {
            var y;
            return b == null || (y = b.directives) === null || y === void 0 ? void 0 : y[t];
          });
        },
        isUnstyled: function() {
          var b, y;
          return ((b = i._$instances[t]) === null || b === void 0 || (b = b.$binding) === null || b === void 0 || (b = b.value) === null || b === void 0 ? void 0 : b.unstyled) !== void 0 ? (y = i._$instances[t]) === null || y === void 0 || (y = y.$binding) === null || y === void 0 || (y = y.value) === null || y === void 0 ? void 0 : y.unstyled : C?.unstyled;
        },
        theme: function() {
          var b;
          return (b = i._$instances[t]) === null || b === void 0 || (b = b.$primevueConfig) === null || b === void 0 ? void 0 : b.theme;
        },
        preset: function() {
          var b;
          return (b = i._$instances[t]) === null || b === void 0 || (b = b.$binding) === null || b === void 0 || (b = b.value) === null || b === void 0 ? void 0 : b.dt;
        },
        /* instance's methods */
        ptm: function() {
          var b, y = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "", _ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          return te._getPTValue(i._$instances[t], (b = i._$instances[t]) === null || b === void 0 || (b = b.$binding) === null || b === void 0 || (b = b.value) === null || b === void 0 ? void 0 : b.pt, y, ce({}, _));
        },
        ptmo: function() {
          var b = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, y = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "", _ = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
          return te._getPTValue(i._$instances[t], b, y, _, !1);
        },
        cx: function() {
          var b, y, _ = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "", x = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          return (b = i._$instances[t]) !== null && b !== void 0 && b.isUnstyled() ? void 0 : te._getOptionValue((y = i._$instances[t]) === null || y === void 0 || (y = y.$style) === null || y === void 0 ? void 0 : y.classes, _, ce({}, x));
        },
        sx: function() {
          var b, y = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "", _ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0, x = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
          return _ ? te._getOptionValue((b = i._$instances[t]) === null || b === void 0 || (b = b.$style) === null || b === void 0 ? void 0 : b.inlineStyles, y, ce({}, x)) : void 0;
        }
      }, j), i.$instance = i._$instances[t], (h = (f = i.$instance)[l]) === null || h === void 0 || h.call(f, i, c, u, d), i["$".concat(t)] = i.$instance, te._hook(t, l, i, c, u, d), i.$pd || (i.$pd = {}), i.$pd[t] = ce(ce({}, (w = i.$pd) === null || w === void 0 ? void 0 : w[t]), {}, {
        name: t,
        instance: i._$instances[t]
      });
    }, r = function(l) {
      var i, c, u, d = l._$instances[t], p = d?.watch, h = function(C) {
        var E, j = C.newValue, R = C.oldValue;
        return p == null || (E = p.config) === null || E === void 0 ? void 0 : E.call(d, j, R);
      }, f = function(C) {
        var E, j = C.newValue, R = C.oldValue;
        return p == null || (E = p["config.ripple"]) === null || E === void 0 ? void 0 : E.call(d, j, R);
      };
      d.$watchersCallback = {
        config: h,
        "config.ripple": f
      }, p == null || (i = p.config) === null || i === void 0 || i.call(d, d?.$primevueConfig), lt.on("config:change", h), p == null || (c = p["config.ripple"]) === null || c === void 0 || c.call(d, d == null || (u = d.$primevueConfig) === null || u === void 0 ? void 0 : u.ripple), lt.on("config:ripple:change", f);
    }, a = function(l) {
      var i = l._$instances[t].$watchersCallback;
      i && (lt.off("config:change", i.config), lt.off("config:ripple:change", i["config.ripple"]), l._$instances[t].$watchersCallback = void 0);
    };
    return {
      created: function(l, i, c, u) {
        l.$pd || (l.$pd = {}), l.$pd[t] = {
          name: t,
          attrSelector: is("pd")
        }, o("created", l, i, c, u);
      },
      beforeMount: function(l, i, c, u) {
        var d;
        te._loadStyles((d = l.$pd[t]) === null || d === void 0 ? void 0 : d.instance, i, c), o("beforeMount", l, i, c, u), r(l);
      },
      mounted: function(l, i, c, u) {
        var d;
        te._loadStyles((d = l.$pd[t]) === null || d === void 0 ? void 0 : d.instance, i, c), o("mounted", l, i, c, u);
      },
      beforeUpdate: function(l, i, c, u) {
        o("beforeUpdate", l, i, c, u);
      },
      updated: function(l, i, c, u) {
        var d;
        te._loadStyles((d = l.$pd[t]) === null || d === void 0 ? void 0 : d.instance, i, c), o("updated", l, i, c, u);
      },
      beforeUnmount: function(l, i, c, u) {
        var d;
        a(l), te._removeThemeListeners((d = l.$pd[t]) === null || d === void 0 ? void 0 : d.instance), o("beforeUnmount", l, i, c, u);
      },
      unmounted: function(l, i, c, u) {
        var d;
        (d = l.$pd[t]) === null || d === void 0 || (d = d.instance) === null || d === void 0 || (d = d.scopedStyleEl) === null || d === void 0 || (d = d.value) === null || d === void 0 || d.remove(), o("unmounted", l, i, c, u);
      }
    };
  },
  extend: function() {
    var t = te._getMeta.apply(te, arguments), n = Uo(t, 2), o = n[0], r = n[1];
    return ce({
      extend: function() {
        var s = te._getMeta.apply(te, arguments), l = Uo(s, 2), i = l[0], c = l[1];
        return te.extend(i, ce(ce(ce({}, r), r?.methods), c));
      }
    }, te._extend(o, r));
  }
}, ll = `
    .p-ink {
        display: block;
        position: absolute;
        background: dt('ripple.background');
        border-radius: 100%;
        transform: scale(0);
        pointer-events: none;
    }

    .p-ink-active {
        animation: ripple 0.4s linear;
    }

    @keyframes ripple {
        100% {
            opacity: 0;
            transform: scale(2.5);
        }
    }
`, cl = {
  root: "p-ink"
}, ul = fe.extend({
  name: "ripple-directive",
  style: ll,
  classes: cl
}), dl = te.extend({
  style: ul
});
function Kt(e) {
  "@babel/helpers - typeof";
  return Kt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Kt(e);
}
function pl(e) {
  return gl(e) || ml(e) || hl(e) || fl();
}
function fl() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function hl(e, t) {
  if (e) {
    if (typeof e == "string") return Wn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Wn(e, t) : void 0;
  }
}
function ml(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function gl(e) {
  if (Array.isArray(e)) return Wn(e);
}
function Wn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Yo(e, t, n) {
  return (t = vl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function vl(e) {
  var t = bl(e, "string");
  return Kt(t) == "symbol" ? t : t + "";
}
function bl(e, t) {
  if (Kt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (Kt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var yl = dl.extend("ripple", {
  watch: {
    "config.ripple": function(t) {
      t ? (this.createRipple(this.$host), this.bindEvents(this.$host), this.$host.setAttribute("data-pd-ripple", !0), this.$host.style.overflow = "hidden", this.$host.style.position = "relative") : (this.remove(this.$host), this.$host.removeAttribute("data-pd-ripple"));
    }
  },
  unmounted: function(t) {
    this.remove(t);
  },
  timeout: void 0,
  methods: {
    bindEvents: function(t) {
      t.addEventListener("mousedown", this.onMouseDown.bind(this));
    },
    unbindEvents: function(t) {
      t.removeEventListener("mousedown", this.onMouseDown.bind(this));
    },
    createRipple: function(t) {
      var n = this.getInk(t);
      n || (n = es("span", Yo(Yo({
        role: "presentation",
        "aria-hidden": !0,
        "data-p-ink": !0,
        "data-p-ink-active": !1,
        class: !this.isUnstyled() && this.cx("root"),
        onAnimationEnd: this.onAnimationEnd.bind(this)
      }, this.$attrSelector, ""), "p-bind", this.ptm("root"))), t.appendChild(n), this.$el = n);
    },
    remove: function(t) {
      var n = this.getInk(t);
      n && (this.$host.style.overflow = "", this.$host.style.position = "", this.unbindEvents(t), n.removeEventListener("animationend", this.onAnimationEnd), n.remove());
    },
    onMouseDown: function(t) {
      var n = this, o = t.currentTarget, r = this.getInk(o);
      if (!(!r || getComputedStyle(r, null).display === "none")) {
        if (!this.isUnstyled() && En(r, "p-ink-active"), r.setAttribute("data-p-ink-active", "false"), !To(r) && !Oo(r)) {
          var a = Math.max(Gi(o), rs(o));
          r.style.height = a + "px", r.style.width = a + "px";
        }
        var s = os(o), l = t.pageX - s.left + document.body.scrollTop - Oo(r) / 2, i = t.pageY - s.top + document.body.scrollLeft - To(r) / 2;
        r.style.top = i + "px", r.style.left = l + "px", !this.isUnstyled() && Xi(r, "p-ink-active"), r.setAttribute("data-p-ink-active", "true"), this.timeout = setTimeout(function() {
          r && (!n.isUnstyled() && En(r, "p-ink-active"), r.setAttribute("data-p-ink-active", "false"));
        }, 401);
      }
    },
    onAnimationEnd: function(t) {
      this.timeout && clearTimeout(this.timeout), !this.isUnstyled() && En(t.currentTarget, "p-ink-active"), t.currentTarget.setAttribute("data-p-ink-active", "false");
    },
    getInk: function(t) {
      return t && t.children ? pl(t.children).find(function(n) {
        return ns(n, "data-pc-name") === "ripple";
      }) : void 0;
    }
  }
});
const wl = "data-wippy-overlay-layer";
function Xr() {
  return typeof window < "u" && typeof window.document < "u";
}
function Gr() {
  return Xr() && typeof HTMLElement < "u" && "popover" in HTMLElement.prototype;
}
function _l() {
  return Gr() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("anchor-name: --a") && CSS.supports("position-area", "bottom span-right") && CSS.supports("position-try-fallbacks", "flip-block") && CSS.supports("min-width", "min(anchor-size(width), 100vw)") && CSS.supports("max-width", "stretch");
}
const xl = /\bp-(?:select|multiselect|treeselect|cascadeselect)-overlay\b/;
let kl = 0;
const _n = /* @__PURE__ */ new WeakMap();
function Ko(e, t) {
  const n = e.style;
  n.setProperty("position", "fixed", "important"), n.setProperty("inset", "auto", "important"), n.setProperty("margin", "0", "important"), n.setProperty("position-anchor", t), n.setProperty("position-area", "bottom span-right"), n.setProperty("position-try-fallbacks", "flip-block, flip-inline, flip-block flip-inline"), n.setProperty("min-width", "min(anchor-size(width), 100vw)", "important"), n.setProperty("max-width", "stretch", "important");
}
function Sl(e, t) {
  if (!xl.test(e.className))
    return;
  const n = e.style.cssText;
  Ko(e, t), e.getAttribute("popover") !== "manual" && e.setAttribute("popover", "manual");
  try {
    e.matches(":popover-open") || e.showPopover();
  } catch {
  }
  if (!e.matches(":popover-open")) {
    e.removeAttribute("popover"), e.style.cssText = n;
    return;
  }
  if (!_n.has(e)) {
    const o = new MutationObserver(() => {
      const r = e.style;
      (r.top !== "auto" || r.left !== "auto" || r.margin !== "0px" || r.getPropertyPriority("top") !== "important" || r.getPropertyPriority("left") !== "important" || r.getPropertyPriority("margin") !== "important" || r.getPropertyPriority("min-width") !== "important" || r.maxWidth !== "stretch" || r.getPropertyPriority("max-width") !== "important") && Ko(e, t);
    });
    o.observe(e, { attributes: !0, attributeFilter: ["style"] }), _n.set(e, o);
  }
}
function uo(e) {
  const t = _n.get(e);
  t && (t.disconnect(), _n.delete(e));
}
function $l(e) {
  const t = e && typeof e.getRootNode == "function" ? e.getRootNode() : null;
  return t instanceof ShadowRoot ? t : null;
}
function Un(e) {
  e.style.top = "0px", e.style.left = "0px";
  const t = e.getBoundingClientRect();
  e.style.top = `${-window.scrollY - t.top}px`, e.style.left = `${-window.scrollX - t.left}px`;
}
const xn = /* @__PURE__ */ new Set(), po = /* @__PURE__ */ new WeakMap();
let Xo = !1, qn = !1;
const Go = ["w-theme-dark", "w-theme-light"], fn = "data-wippy-theme-root", Jn = /* @__PURE__ */ new WeakMap();
function Cl(e) {
  const t = [];
  let n = e ? e.parentNode : null;
  for (; n && n.nodeType === 1; )
    t.push(n), n = n.parentNode;
  return t;
}
function Tl(e, t, n) {
  const o = [...Cl(t), n.host], r = () => {
    let s;
    for (const l of o) {
      if (Go.some((i) => l.classList.contains(i))) {
        s = l;
        break;
      }
      if (l.hasAttribute(fn))
        break;
    }
    for (const l of Go)
      e.classList.toggle(l, !!(s && s.classList.contains(l)));
    s ? e.setAttribute(fn, "") : e.removeAttribute(fn);
  };
  r();
  const a = new MutationObserver(r);
  for (const s of o)
    a.observe(s, { attributes: !0, attributeFilter: ["class", fn] });
  Jn.set(e, a);
}
function Qr(e) {
  Jn.get(e)?.disconnect(), Jn.delete(e);
}
function Ol() {
  qn = !1;
  for (const e of xn) {
    if (!e.isConnected) {
      for (const t of Array.from(e.children))
        t instanceof HTMLElement && uo(t);
      xn.delete(e), po.get(e)?.disconnect(), Qr(e);
      continue;
    }
    e.childElementCount > 0 && Un(e);
  }
}
function Qo() {
  qn || (qn = !0, requestAnimationFrame(Ol));
}
function Pl(e) {
  const t = document.createElement("div");
  t.setAttribute(wl, "");
  const n = Gr();
  if (t.style.cssText = n ? "position:fixed;width:0 !important;height:0 !important;margin:0 !important;border:0 !important;padding:0 !important;background:transparent !important;color:inherit !important;overflow:visible !important;" : "position:fixed;top:0;left:0;width:0;height:0;", n && t.setAttribute("popover", "manual"), e.appendChild(t), n) {
    try {
      t.showPopover();
    } catch {
    }
    t.matches(":popover-open") || (t.removeAttribute("popover"), t.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;");
  }
  Un(t);
  const o = new MutationObserver((r) => {
    const a = t.__wippyAnchorName;
    for (const s of r) {
      if (a)
        for (const l of Array.from(s.addedNodes))
          l instanceof HTMLElement && Sl(l, a);
      for (const l of Array.from(s.removedNodes))
        l instanceof HTMLElement && uo(l);
    }
    t.isConnected && t.childElementCount > 0 && Un(t);
  });
  return o.observe(t, { childList: !0 }), po.set(t, o), xn.add(t), Xo || (Xo = !0, window.addEventListener("scroll", Qo, { capture: !0, passive: !0 }), window.addEventListener("resize", Qo, { passive: !0 })), t;
}
function Zo(e) {
  if (!(!e.hostRoot || e.layer) && (e.layer = Pl(e.hostRoot), Tl(e.layer, e.$el, e.hostRoot), _l())) {
    const t = e.$el ? e.$el.parentElement : null;
    t && (e.anchorName = `--wippy-a-${++kl}`, e.anchorTrigger = t, t.style.setProperty("anchor-name", e.anchorName), e.layer.__wippyAnchorName = e.anchorName);
  }
}
function er(e) {
  if (e.anchorTrigger && (e.anchorTrigger.style.removeProperty("anchor-name"), e.anchorTrigger = null), e.anchorName = null, e.layer) {
    for (const t of Array.from(e.layer.children))
      t instanceof HTMLElement && uo(t);
    xn.delete(e.layer), po.get(e.layer)?.disconnect(), Qr(e.layer), e.layer.remove(), e.layer = null;
  }
}
let tr = !1;
function El() {
  if (tr)
    return;
  tr = !0;
  const e = qr;
  e.computed = e.computed || {}, e.computed.inline = function() {
    return !!this.disabled || this.appendTo === "self";
  }, e.computed.resolvedTarget = function() {
    return this.appendTo == null || this.appendTo === "body" ? this.hostRoot ? this.layer : document.body : this.appendTo;
  }, e.data = function() {
    return { mounted: !1, hostRoot: null, layer: null, anchorName: null, anchorTrigger: null };
  }, e.mounted = function() {
    Xr() && (this.hostRoot = $l(this.$el), this.mounted = !0, this.hostRoot && (this.inline || Zo(this), this.$watch("inline", (t) => {
      t ? er(this) : Zo(this);
    })));
  }, e.render = function() {
    return this.inline ? we(this.$slots, "default", { key: 0 }) : this.mounted ? Or(Vt, { key: 1, to: this.resolvedTarget || document.body }, [
      we(this.$slots, "default")
    ]) : U("", !0);
  }, e.unmounted = function() {
    er(this);
  };
}
const Al = {
  install: (e) => {
    El(), e.use(Fs, { theme: "none" });
  }
}, Zr = () => Di(), ea = Symbol("dashboard-layout-board");
function* ta(e) {
  let t = e;
  for (; t; )
    t.nodeType === 1 && (yield t), t = t.parentNode ?? (t.nodeType === 11 ? t.host : null);
}
function zn(e) {
  for (const { classList: t } of ta(e)) {
    if (t.contains("w-theme-dark"))
      return "dark";
    if (t.contains("w-theme-light"))
      return "light";
  }
  return typeof matchMedia == "function" && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
const Nl = 364, zl = 3840;
function na(e) {
  let t;
  if (typeof e == "number")
    t = e;
  else if (typeof e == "string" && /^\d{1,5}$/.test(e.trim()))
    t = Number(e.trim());
  else
    return null;
  return Number.isInteger(t) && t >= Nl && t <= zl ? t : null;
}
function Ml(e) {
  return typeof e == "number" && Number.isFinite(e) ? String(e) : typeof e == "string" && e.trim() !== "" ? e.trim() : "unknown";
}
const Ce = 2, oa = /* @__PURE__ */ new Set(["IFRAME", "SCRIPT", "STYLE", "TEMPLATE", "CANVAS", "SVG"]);
function ra(e) {
  return e.classList.contains("frame__bar") || e.hasAttribute("data-frame-footer") || e.classList.contains("frame__footer");
}
function aa(e) {
  const t = e;
  return t.clientWidth <= 1 && t.clientHeight <= 1;
}
function Ll(e, t) {
  if (!t)
    return [...e.shadowRoot?.children ?? [], ...e.children];
  if (e.localName === "slot") {
    const n = e.assignedNodes();
    return n.length ? n.filter((o) => o.nodeType === 1) : [...e.children];
  }
  return [...e.shadowRoot?.children ?? e.children];
}
function jl(e) {
  const t = getComputedStyle(e).display;
  if (t === "none")
    return !0;
  if (t === "contents")
    return !1;
  const n = e.getBoundingClientRect();
  return n.width <= 1 && n.height <= 1;
}
function* Le(e, t = !1, n = !1) {
  yield { element: e, inScroller: t };
  const o = getComputedStyle(e), r = ["auto", "scroll"].includes(o.overflowX) || ["auto", "scroll"].includes(o.overflowY);
  for (const a of Ll(e, n))
    oa.has(a.tagName.toUpperCase()) || ra(a) || (n ? jl(a) : aa(a)) || (yield* Le(a, t || r, n));
}
function ia(e, t = !1, n = !1) {
  const o = e, r = { px: 0, kind: "clip" }, a = getComputedStyle(o), s = (f) => f === "hidden" || f === "clip", l = (f) => f === "auto" || f === "scroll", i = o.classList.contains("dash-table"), c = s(a.overflowX) || (!t || i) && l(a.overflowX), u = s(a.overflowY) || !t && l(a.overflowY);
  if (!c && !u || o.clientWidth === 0 && o.clientHeight === 0)
    return r;
  const d = u && !i ? o.scrollHeight - o.clientHeight : 0;
  let p = !n && c ? o.scrollWidth - o.clientWidth : 0;
  p > Ce && (o.classList.contains("dash-chart__viewport--scrolls") || i && l(a.overflowX) && Bl(o)) && (p = 0);
  const h = a.textOverflow === "ellipsis";
  return p > d && p > 0 ? { px: p, kind: h ? "ellipsis" : "clip" } : d > 0 ? { px: d, kind: "clip" } : r;
}
function Rl(e) {
  const t = [];
  for (const n of e.querySelectorAll(".frame[data-tile-id]")) {
    const o = n.dataset.tileId;
    if (!o)
      continue;
    let r = { px: 0, kind: "clip" };
    for (const { element: a, inScroller: s } of Le(n)) {
      const l = ia(a, s);
      l.px > r.px && (r = l);
    }
    r.px > Ce && t.push({ id: o, px: Math.round(r.px), kind: r.kind });
  }
  return t;
}
function nr(e, t, n, o, r) {
  return e === "hidden" ? !0 : e === "clip" && (r === 0 || n <= o - r || t >= o + r);
}
function sa(e, t) {
  return e.right <= t.left || e.left >= t.right || e.bottom <= t.top || e.top >= t.bottom;
}
function Il(e, t) {
  const n = /^inset\(([^()]+)\)$/.exec(e)?.[1].split(/\s+round\s+/)[0].trim().split(/\s+/);
  if (!n || n.length > 4 || !n.every((i) => /^-?[\d.]+(?:%|px)?$/.test(i)))
    return !1;
  const [o, r = o, a = o, s = r] = n, l = (i, c) => Number.parseFloat(i) * (i.endsWith("%") ? c / 100 : 1);
  return l(o, t.height) + l(a, t.height) >= t.height || l(s, t.width) + l(r, t.width) >= t.width;
}
function Dl(e, t) {
  const n = e.getRootNode();
  if (!(n instanceof ShadowRoot))
    return !1;
  const o = n.host.getBoundingClientRect(), r = e.parentElement?.closest("[data-inspect-shell]"), a = r ? vt(r) : o, s = e.getBoundingClientRect(), { overflowY: l } = getComputedStyle(e);
  let { top: i, bottom: c } = o;
  return (l === "auto" || l === "scroll") && s.bottom > i && s.top < c && (i = Math.max(i, s.top) - e.scrollTop, c = Math.min(c, s.bottom) + Math.max(0, e.scrollHeight - e.clientHeight - e.scrollTop)), sa(t, new DOMRectReadOnly(a.left, i, a.width, c - i));
}
function Ke(e, t, n) {
  const o = getComputedStyle(e).visibility;
  if (o === "hidden" || o === "collapse")
    return "not_displayed";
  const r = e.getBoundingClientRect();
  let a = !1;
  for (let s = e; s; s = s.parentElement) {
    const l = getComputedStyle(s);
    if (l.display === "none")
      return "not_displayed";
    if (l.clipPath?.startsWith("inset(") && Il(l.clipPath, s.getBoundingClientRect()))
      return "zero_size";
    if (s !== e) {
      const i = l.overflowX || l.overflow, c = l.overflowY || l.overflow;
      if (i === "hidden" || i === "clip" || c === "hidden" || c === "clip") {
        const u = s.getBoundingClientRect(), d = Number.parseFloat(l.getPropertyValue("overflow-clip-margin").match(/[\d.]+(?=px\b)/)?.[0] ?? "0");
        if (u.width === 0 && nr(i, r.left, r.right, u.left, d) || u.height === 0 && nr(c, r.top, r.bottom, u.top, d))
          return "zero_size";
      }
    }
    if (a ||= Number.parseFloat(l.opacity) < 0.05, s === t)
      break;
  }
  if (r.width < 1 || r.height < 1)
    return "zero_size";
  if (a)
    return "transparent";
  if (sa(r, n) || t.matches(".board") && Dl(t, r))
    return "outside_board";
}
function Bl(e) {
  const t = e.parentElement, n = t?.querySelector(":scope > [data-table-scroll-cue]");
  return !!(t && n?.textContent?.trim() && !Ke(n, t, t.getBoundingClientRect()));
}
function vt(e) {
  const t = e.getBoundingClientRect(), { overflowX: n, overflowY: o } = getComputedStyle(e), r = n === "auto" || n === "scroll", a = o === "auto" || o === "scroll";
  return new DOMRectReadOnly(
    r ? t.left + e.clientLeft - e.scrollLeft : t.left,
    a ? t.top + e.clientTop - e.scrollTop : t.top,
    r ? e.scrollWidth : t.width,
    a ? e.scrollHeight : t.height
  );
}
function Vl(e, t = 1 / 0) {
  const n = [], o = vt(e);
  for (const r of e.querySelectorAll(".frame[data-tile-id]")) {
    const a = r.dataset.tileId;
    if (!a || r.closest('[data-wippy-panel-mount]:is([data-wippy-panel-active="false"], [inert])'))
      continue;
    const s = Ke(r, e, o);
    if (s) {
      const l = r.closest("[data-header-controls]") ? "control" : "tile";
      n.push({ tile: a, target: l, reason: s });
      continue;
    }
    for (const { element: l } of Le(r)) {
      if (!l.matches(".dash-table"))
        continue;
      const { visible: i, rows: c } = fo(l), u = c.length - i.length;
      if (u > 0 && i.length < t) {
        const d = l.parentElement?.querySelector("[data-table-scroll-cue]"), p = l.hasAttribute("data-table-scroll") && d?.textContent?.trim() && !Ke(d, r, r.getBoundingClientRect());
        n.push({ tile: a, target: "table_rows", reason: "inner_scroll", count: u, ...p ? { scroll_cue: !0 } : {} });
      }
    }
  }
  return n;
}
function Fl(e) {
  const t = e.slice(0, 6).map((o) => o.target === "table_rows" ? `${o.tile} (${o.count} rows require scrolling)` : `${o.tile} (${o.target}, ${o.reason})`), n = e.length > 6 ? `, and ${e.length - 6} more` : "";
  return `Hidden: ${t.join(", ")}${n}`;
}
function fo(e) {
  const n = e.getBoundingClientRect().top + e.clientTop, o = n + e.clientHeight, r = e.querySelector("thead th")?.getBoundingClientRect().bottom ?? n, a = [...e.querySelectorAll("tbody > tr:not(:has(.dash-table__none))")], s = a.filter((l) => {
    const i = l.getBoundingClientRect();
    return i.height > 0 && i.top >= Math.max(n, r) - Ce && i.bottom <= o + Ce;
  });
  return { rows: a, visible: s };
}
function Hl(e) {
  const { overflowX: t } = getComputedStyle(e);
  if (t !== "auto" && t !== "scroll" || e.scrollWidth - e.clientWidth <= Ce)
    return [];
  const n = e.getBoundingClientRect().left + e.clientLeft, o = n + e.clientWidth, r = [...e.querySelectorAll('thead th[scope="col"]')], a = r.filter((s) => {
    const l = s.getBoundingClientRect();
    return l.right + e.scrollLeft <= n + Ce || l.left + e.scrollLeft >= o - Ce;
  });
  return a.length * 2 <= r.length && !a.some((s) => s.hasAttribute("data-status-column")) ? [] : a.map((s) => Array.from(s.textContent?.trim() || "(unnamed column)").slice(0, 256).join(""));
}
function Wl(e) {
  const t = e.querySelector(":scope > span:not(.dash-kpi__affix, .dash-kpi__sign)"), n = e.ownerDocument.createRange();
  for (const o of (t ?? e).childNodes) {
    const r = o.textContent?.trim();
    if (o.nodeType !== Node.TEXT_NODE || !r || getComputedStyle(o.parentElement).visibility === "hidden")
      continue;
    n.selectNodeContents(o);
    let a;
    for (const s of n.getClientRects())
      if (!(s.width <= 0 || s.height <= 0) && (a ??= s.top, Math.abs(s.top - a) > 1))
        return r;
  }
}
function Tt(e, t) {
  return Math.min(e.bottom, t.bottom) > Math.max(e.top, t.top);
}
const or = 34, Ul = 24, ql = 32;
function Jl(e, t, n) {
  const o = [];
  for (const r of e) {
    const a = e.filter((i) => i !== r && Tt(r.box, i.box) && (r.box.right <= i.box.left + 1 || i.box.right <= r.box.left + 1) && Math.abs(i.box.top - r.box.top) <= Ce), s = Math.max(r.paint.bottom, ...a.map((i) => i.paint.bottom));
    let l = 0;
    if (r.strip) {
      const i = e.filter((c) => c !== r && c.box.bottom <= r.box.top + Ce);
      if (i.length) {
        const c = Math.max(...i.map((p) => p.box.bottom)), u = i.filter((p) => p.box.bottom >= c - Ce), d = Math.max(...u.map((p) => p.end === void 0 ? p.paint.bottom : Math.min(p.paint.bottom, p.end + or)));
        l = r.paint.top - d - Ul;
      }
    } else if (r.end !== void 0 || r.paint.bottom < s - Ce) {
      const i = n && r.box.width <= t / 3 ? e.filter((p) => Math.abs(p.box.left - r.box.left) <= 1 && Math.abs(p.box.right - r.box.right) <= 1 && !p.strip) : [], c = e.filter((p) => p.box.left >= r.box.right - 1 && p.box.width > t / 2 && i.some((h) => Tt(h.box, p.box))), u = (p) => Math.max(...p.map((h) => h.box.bottom)) - Math.min(...p.map((h) => h.box.top));
      c.length > 0 && i.every((p) => p.box.bottom <= r.box.bottom) && u(i) * 2 >= u(c) || (l = s - (r.end ?? r.paint.bottom) - or);
    }
    l > ql && o.push({ tile: r.tile, rule: "hole", px: Math.ceil(l) });
  }
  return o;
}
const Yl = 240, Kl = 340;
function Xl(e, t = 0, n = !1, o) {
  const r = e.querySelector("[data-board-canvas]");
  if (!r)
    return [];
  if (!o) {
    const x = /* @__PURE__ */ new Map();
    ua(e, {}, x), o = x;
  }
  const a = vt(e), s = r.getBoundingClientRect().width, l = (t || s) >= 1e3, i = [], c = [], u = [], d = /* @__PURE__ */ new Set(), p = [];
  let h = !1;
  const f = [], w = /* @__PURE__ */ new Map(), C = [], E = [], j = [], R = [], b = [], y = /* @__PURE__ */ new Map();
  for (const x of r.querySelectorAll(".frame[data-tile-id]")) {
    const { tileId: v, tileType: T } = x.dataset;
    if (!v || x.closest('[data-wippy-panel-mount]:is([data-wippy-panel-active="false"], [inert])') || Ke(x, e, a))
      continue;
    const A = (x.closest("[data-wippy-panel-mount]") ?? x).getBoundingClientRect(), V = !!T && /^chart(\.|$)/.test(T);
    l && (T === "stats" ? u.push({ tile: v, box: A }) : Math.round(A.height) > (T === "kpi" ? Yl : T === "table" ? Kl : 164) && p.push(A));
    const N = x.getBoundingClientRect(), J = x.dataset.surfaceBase === "plain", G = {
      tile: v,
      box: A,
      paint: N,
      end: J ? o.get(v) : void 0,
      strip: T === "stats" && A.width >= s - Ce
    };
    E.push(G);
    for (const B of ac(x)) {
      const oe = B.toLowerCase(), ue = w.get(oe);
      ue && ue !== v ? C.push({ tile: v, other_tile: ue, value: B, rule: "repeated_sentence" }) : w.set(oe, v);
    }
    let g = !1, D, K = !1, q = !1;
    for (const { element: B } of Le(x)) {
      if (J && V && x.dataset.frameStatus === "ready" && B.matches(".dash-chart__canvas, .dash-chart__title, .dash-chart__legend, .dash-chart__total, .dash-chart__context, .dash-chart__scroll-cue")) {
        const z = B.getBoundingClientRect();
        z.height > 1 && z.width > 1 && !Ke(B, x, N) && (G.end = Math.max(G.end ?? -1 / 0, z.bottom));
      }
      if (l && V && !g && (g = B.matches(".dash-chart__viewport") && B.scrollWidth - B.clientWidth > Ce || B.matches(".dash-chart__scroll-cue") && !Ke(B, x, x.getBoundingClientRect())), B.matches(".dash-kpi") && (D = B, h ||= B.classList.contains("dash-kpi--hero")), B.matches(".dash-kpi__details") && (K = !0), B.matches(".dash-stats--list") && d.add(v), B.matches(".dash-kpi__comparison") && (q = !0), B.matches(".dash-kpi__value:not(.dash-kpi__value--none), .dash-stats__item > dd")) {
        const z = Number.parseFloat(getComputedStyle(B).fontSize);
        if (z > 0) {
          const W = B.matches(".dash-kpi--hero .dash-kpi__value");
          f.push({ tile: v, px: z, hero: W });
        }
        const H = Wl(B);
        H && c.push({
          tile: v,
          rule: "wrapped_figure",
          value: Array.from(H).slice(0, 256).join(""),
          ...A.width > 0 && A.width < s - Ce ? { narrower: !0 } : {}
        });
      }
      if (!B.matches(".dash-table"))
        continue;
      const oe = Hl(B);
      oe.length && c.push({ tile: v, rule: "columns_off_screen", columns: oe });
      const { rows: ue, visible: he } = fo(B);
      he.length >= 5 && Array.from(he[0].cells).forEach((z, H) => {
        const W = he.map((me) => Tn(me.cells[H]?.textContent ?? ""));
        W.every((me) => me === W[0]) && c.push({ tile: v, rule: "constant_column", column: H + 1 });
      });
      const M = B.querySelector("caption")?.textContent?.trim() ?? "", I = M.match(/^top\s+([1-9]\d{0,6})\s+\p{L}/iu)?.[1] ?? M.match(/^([1-9]\d{0,6})\s+(?:(?:most recent|recent|latest)\s+\p{L}|rows?\b|records?\b|sessions?\b)/iu)?.[1];
      I && Number(I) !== ue.length && Number(I) !== he.length && c.push({ tile: v, rule: "table_title_count", claimed: Number(I), shown: he.length });
    }
    g && i.push({ tile: v, rule: "chart_scroll_desktop" }), V ? j.push({ tile: v, box: A }) : x.dataset.compositionSide !== "true" && R.push(A);
    const Q = D?.classList.contains("dash-kpi--hero") ?? !1;
    if (l && (Q || T === "text") && A.width > 0 && A.width <= s / 3 && b.push({ tile: v, box: A, hero: Q }), x.dataset.compositionSide === "true")
      continue;
    const X = y.get(A.top) ?? [], Z = x.ownerDocument.createRange(), ne = Math.max(0, ...[...D?.children ?? []].flatMap((B) => (Z.selectNodeContents(B), Array.from(Z.getClientRects(), (oe) => oe.width))));
    X.push({ tile: v, bare: !!D && !Q && !K && !q, reading: !!D, details: K, contentWidth: ne, box: A }), y.set(A.top, X);
  }
  const _ = f.filter((x) => x.hero).sort((x, v) => v.px - x.px)[0];
  if (_ && (l || (t || s) < 700)) {
    const x = Math.max(0, ...f.filter((v) => v !== _).map((v) => v.px));
    x > 0 && _.px < x * (l ? 2 : 1.5) && c.push({ tile: _.tile, rule: "weak_focal_ratio", hero_px: _.px, peer_px: x });
  }
  c.push(...Jl(E, s, n)), c.push(...C.slice(0, da));
  for (const { tile: x, box: v } of u)
    !d.has(x) && p.some((T) => (v.right <= T.left + 1 || T.right <= v.left + 1) && Tt(v, T)) && i.push({ tile: x, rule: "stats_outside_strip" });
  if (t >= 1e3 && s > 0 && j.length && j.every((x) => x.box.width <= s / 2)) {
    const x = !n && R.some((v) => v.width <= s / 3 && R.some((T) => T.top >= v.bottom - 1 && Math.abs(v.left - T.left) <= 1 && Math.abs(v.right - T.right) <= 1 && ["left", "right"].some((A) => {
      const V = j.filter(({ box: N }) => A === "left" ? N.right <= v.left + 1 : N.left >= v.right - 1);
      return V.some(({ box: N }) => Tt(v, N)) && V.some(({ box: N }) => Tt(T, N));
    })));
    (n || x) && c.push({ tile: j[0].tile, rule: "no_lead_chart" });
  }
  if (l && !n)
    for (const { tile: x, box: v, hero: T } of b) {
      const A = ({ box: g }) => Math.abs(g.left - v.left) <= 1 && Math.abs(g.right - v.right) <= 1;
      if (!T && (!b.some((g) => g.tile !== x && A(g)) || b.some((g) => A(g) && g.box.top < v.top - 1)))
        continue;
      const V = b.filter((g) => A(g) && g.box.top >= v.top - 1), N = j.filter(({ box: g }) => g.top >= v.top - 1 && (g.left >= v.right - 1 || g.right <= v.left + 1));
      if (!N.some(({ box: g }) => Tt(v, g)))
        continue;
      const J = Math.round(Math.max(...V.map((g) => g.box.bottom)) - v.top), G = Math.round(Math.max(...N.map((g) => g.box.bottom)) - Math.min(...N.map((g) => g.box.top)));
      J > 0 && J * 2 < G && i.push({ tile: x, rule: "rail_short", rail_px: J, analysis_px: G });
    }
  for (const x of y.values())
    if (x.some((v) => v.details))
      for (const v of x.filter((T) => T.bare)) {
        const T = x.filter((A) => A.reading && !A.bare);
        c.push({ tile: v.tile, rule: "bare_kpi", tiles: [v.tile, ...T.map((A) => A.tile)] });
      }
  if (h)
    return [...i, ...c.filter((x) => x.rule !== "constant_column")];
  for (const x of y.values()) {
    const v = Math.max(...x.map((A) => A.box.right)) - Math.min(...x.map((A) => A.box.left)), T = x.reduce((A, V) => A + V.contentWidth, 0);
    v > 0 && T > 0 && T < v * 0.4 && x.every((A) => A.bare) && c.push({ tile: x[0].tile, rule: "lone_numbers", percent: Math.floor(T / v * 100), tiles: x.map((A) => A.tile) });
  }
  return [...i, ...c];
}
function Gl(e) {
  const t = e.slice(0, 6).map((o) => `${o.id} (${o.px} px${o.kind === "ellipsis" ? ", ellipsis" : ""})`), n = e.length > 6 ? `, and ${e.length - 6} more` : "";
  return `cut text: ${t.join(", ")}${n}`;
}
const Ql = 50;
function la(e) {
  for (const { element: t } of Le(e)) {
    if (!t.matches(".dash-table"))
      continue;
    const n = t.querySelector("table");
    return n ? { viewport: t, table: n, ...fo(t) } : void 0;
  }
}
function ca(e, t, n, o = Ql, r = !1) {
  const a = e.getBoundingClientRect(), s = t.getBoundingClientRect();
  let l = !1, i = 1 / 0, c = -1 / 0;
  const u = (f, w, C) => {
    f.width <= 1 || f.right <= a.left || f.left >= a.right || f.height <= 1 || (i = Math.min(i, f.top - w), c = Math.max(c, f.bottom + C));
  }, d = (f, w, C, E, j) => {
    if (f.nodeType === 3 && f.textContent?.trim()) {
      const T = e.ownerDocument.createRange();
      T.selectNodeContents(f);
      for (const A of T.getClientRects())
        u(A, E, j);
    }
    if (!(f instanceof Element))
      return;
    const R = getComputedStyle(f);
    if (R.display === "none" || R.visibility === "hidden" || Number.parseFloat(R.opacity) < 0.05 || f.matches("script, style, template"))
      return;
    const b = f.getBoundingClientRect();
    if (b.width <= 1 && b.height <= 1 && R.overflowY === "hidden")
      return;
    if (f.matches("canvas, svg, table") && b.width > 1 && b.bottom > w && b.top < C && b.right > a.left && b.left < a.right) {
      r ? u(b, E, j) : l = !0;
      return;
    }
    const y = f instanceof HTMLSlotElement ? f.assignedNodes({ flatten: !0 }) : [], _ = y.length ? y : (f.shadowRoot ?? f).childNodes;
    if (f !== t && !(f instanceof HTMLSlotElement) && !f.shadowRoot && [..._].every((T) => T.nodeType !== 1)) {
      u(b, E, j);
      return;
    }
    R.overflowY && R.overflowY !== "visible" && (w = Math.max(w, b.top), C = Math.min(C, b.bottom));
    const x = Number.parseFloat(R.paddingTop) || 0, v = Number.parseFloat(R.paddingBottom) || 0;
    for (const T of _)
      d(T, w, C, E + x, j + v);
  };
  let p;
  if (n) {
    const { viewport: f, table: w, rows: C } = n;
    i = s.top;
    const E = f instanceof HTMLElement ? Math.max(0, f.offsetHeight - f.clientHeight) : 0, j = f.scrollTop;
    if (c = w.getBoundingClientRect().bottom + j, f.scrollHeight > f.clientHeight) {
      const y = f.getBoundingClientRect().top + f.clientTop + f.scrollHeight;
      c = Math.max(c, y);
    }
    const R = f.parentElement?.querySelector(":scope > [data-table-scroll-cue]")?.offsetHeight ?? 0, b = f.parentElement && Number.parseFloat(getComputedStyle(f.parentElement).paddingBottom) || 0;
    if (c += E + R + b, C.length > o) {
      const y = C[o - 1].getBoundingClientRect();
      p = Math.max(0, Math.ceil(y.bottom + j + E + R + b - i));
    }
  } else
    d(t, a.top, a.bottom, 0, 0);
  let h = 0;
  if (!l)
    for (const { element: f, inScroller: w } of n ? [] : Le(t)) {
      const C = f.getBoundingClientRect();
      e.dataset.tileType === "text" && f.classList.contains("dash-text") && (h = Math.max(h, Math.ceil(C.bottom - s.top)));
      const E = ia(f, w, !0).px;
      E > Ce && (h = Math.max(h, Math.ceil(C.bottom + E - s.top)), i = Math.min(i, C.top), c = Math.max(c, C.bottom + E));
    }
  return { plot: l, content_px: Math.max(0, Math.ceil(c - i)), contentBottom: c, fitContent: h, ...p === void 0 ? {} : { tableFit: p } };
}
function ua(e, t = {}, n) {
  const o = [], r = [], a = [], s = vt(e);
  for (const l of e.querySelectorAll(".frame[data-tile-id]")) {
    const { tileId: i, tileType: c = "" } = l.dataset, u = l.querySelector(".frame__tile");
    if (!i || !u || l.closest('[data-wippy-panel-mount]:is([data-wippy-panel-active="false"], [inert])') || Ke(l, e, s))
      continue;
    const d = l.getBoundingClientRect(), p = Math.round(d.height);
    if (p <= 0)
      continue;
    const h = l.closest("[data-wippy-panel-mount]")?.getBoundingClientRect(), f = { tile: i, frame_px: p, content_px: null };
    l.closest("[data-header-controls]") || (f.top_px = Math.max(0, Math.round((h ?? d).top - s.top)), h && (f.slot_px = Math.round(h.height)));
    const w = c === "table" ? la(u) : void 0;
    if (w && (f.visible_rows_px = Math.round(w.visible.reduce((V, N) => V + N.getBoundingClientRect().height, 0))), /^chart(\.|$)/.test(c) || c === "table" && !w) {
      r.push(f), a.push({ tile: i, box: d, content: d.height, floor: d.height, intrinsic: !1 });
      continue;
    }
    const C = u.getBoundingClientRect(), { plot: E, content_px: j, contentBottom: R, fitContent: b, tableFit: y } = ca(l, u, w);
    if (E) {
      r.push(f), a.push({ tile: i, box: d, content: d.height, floor: d.height, intrinsic: !1 });
      continue;
    }
    const _ = getComputedStyle(l), x = Number.parseFloat(_.marginTop) + Number.parseFloat(_.marginBottom), v = d.height - C.height + x;
    if (Number.isFinite(R) && (!l.dataset.frameStatus || l.dataset.frameStatus === "ready") && n?.set(i, R), (l.dataset.frameStatus === "ready" || !l.dataset.frameStatus) && r.push({
      ...f,
      content_px: j,
      ...y !== void 0 ? { fit_content_px: y } : {},
      ...c === "text" && b > j ? { fit_content_px: b } : {},
      ...Number.isFinite(v) ? { padding_px: Math.max(0, Math.ceil(v)) } : {}
    }), w && w.visible.length < w.rows.length) {
      a.push({ tile: i, box: d, content: d.height, floor: d.height, intrinsic: !1 });
      continue;
    }
    const T = Math.max(0, d.height - C.height), A = c === "text" ? Math.max(b, j) : j;
    a.push({
      tile: i,
      box: d,
      content: A + T,
      floor: Math.max(A, t[i]?.min_content_height ?? 0) + T,
      intrinsic: !0,
      table: c === "table"
    });
  }
  for (const [l, i] of a.entries()) {
    if (!i.intrinsic)
      continue;
    const { box: c, tile: u } = i, d = a.filter(({ box: w }, C) => C !== l && (c.right <= w.left + 1 || w.right <= c.left + 1) && Math.min(c.bottom, w.bottom) - Math.max(c.top, w.top) >= Math.min(c.height, w.height) / 2), p = Math.max(i.floor, ...d.map((w) => w.content)), h = c.height - p, f = h / c.height;
    f <= 0.4 && h <= (i.table ? 80 : 160) || d.some((w) => w.box.height - p > Ce && (w.content > i.content || w.content === i.content && a.indexOf(w) < l)) || o.push({ tile: u, empty_px: Math.round(h), empty_share: f });
  }
  return { emptyTiles: o, measurements: r };
}
function Zl(e) {
  const t = e.slice(0, 6).map(({ tile: o, empty_px: r }) => `${o} ${r} px`), n = e.length > 6 ? `, and ${e.length - 6} more` : "";
  return `Empty: ${t.join(", ")}${n}`;
}
function ec(e, t) {
  const n = [...e].sort((i, c) => i.top - c.top), o = n[n.length - 1];
  o?.kind === "text" && o.top >= t && n.pop();
  const r = n.filter(({ kind: i, timeChart: c }) => i !== "stats" && !/^table(\.|$)/.test(i) && !c), a = n.findIndex(({ kind: i }) => i === "kpi"), s = n.findIndex(({ chart: i }) => i), l = a >= 0 && s > a && !n[s].timeChart;
  return r.length - (l ? 1 : 0);
}
function tc(e) {
  const t = e.querySelector("[data-board-canvas]"), n = vt(e), o = t?.getBoundingClientRect().width ?? 0;
  let r = 0, a;
  const s = [];
  let l = -1 / 0;
  for (const i of t?.querySelectorAll(".frame[data-tile-id]") ?? []) {
    const { tileId: c, tileType: u = "" } = i.dataset;
    if (!c || i.closest('[data-wippy-panel-mount]:is([data-wippy-panel-active="false"], [inert])') || Ke(i, e, n))
      continue;
    const d = /^chart(\.|$)/.test(u);
    let p = !1;
    if (u === "kpi" || d)
      for (const { element: w } of Le(i)) {
        if (d && w.getAttribute("data-time-chart") === "true") {
          p = !0;
          break;
        }
        if (u !== "kpi" || !w.matches(".dash-kpi__value:not(.dash-kpi__value--none)"))
          continue;
        const C = Number.parseFloat(getComputedStyle(w).fontSize);
        C > r && (r = C, a = c);
      }
    const f = (i.closest("[data-wippy-panel-mount]") ?? i).getBoundingClientRect();
    l = Math.max(l, f.top), o > 0 && f.width >= o - 2 && s.push({ top: f.top, kind: u, chart: d, timeChart: p });
  }
  return { focal_px: r, focal_tile: a, single_rows: ec(s, l) };
}
const da = 20, nc = /(?<=\p{Nd})[\u2009\u200A\u202F\u2006](?=\p{Nd})/gu;
function Tn(e) {
  return e.replace(nc, "").replace(/\u2212/g, "-").replace(/\s+/g, " ").trim();
}
function oc(e) {
  return e.length >= 3 && !(/^\d+$/.test(e) && Number(e) < 100);
}
function rc(e) {
  const t = [];
  for (const { element: n } of Le(e))
    for (const o of n.childNodes)
      o.nodeType === 3 && o.textContent && t.push(o.textContent);
  return Tn(t.join(" "));
}
function ac(e) {
  const t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Map();
  function o(a, s) {
    const l = getComputedStyle(a);
    if (a !== e && (ra(a) || oa.has(a.tagName.toUpperCase()) || aa(a) || l.display === "none" || l.visibility === "hidden" || Number.parseFloat(l.opacity) < 0.05 || a.matches("tbody, thead, tfoot")))
      return;
    a.matches('p, div, li, caption, figcaption, h1, h2, h3, h4, h5, h6, [class*="__caption"]') && (s = a);
    const i = a instanceof HTMLSlotElement ? a.assignedNodes({ flatten: !0 }) : [];
    for (const c of i.length ? i : (a.shadowRoot ?? a).childNodes)
      if (c instanceof Element)
        o(c, s);
      else if (c.nodeType === Node.TEXT_NODE && c.textContent) {
        const u = n.get(s) ?? [];
        u.push(c.textContent), n.set(s, u);
      }
  }
  o(e, e);
  const r = new TextEncoder();
  for (const a of n.values())
    for (const s of Tn(a.join("")).split(/(?<=[.!?])\s+/))
      /[.!?]$/.test(s) && /\p{L}.*\s.*\p{L}/u.test(s) && r.encode(s).length <= 1024 && t.add(s);
  return t;
}
function ic(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function sc(e, t) {
  return new RegExp(`(?<![\\w.,+-])${ic(t)}(?![\\w]|[.,]\\d)`).test(e);
}
function lc(e) {
  const t = e.querySelector("[data-board-canvas]"), n = vt(e), o = [];
  for (const l of t?.querySelectorAll(".frame[data-tile-id]") ?? []) {
    const { tileId: i, tileType: c = "" } = l.dataset;
    if (!i || l.closest('[data-wippy-panel-mount]:is([data-wippy-panel-active="false"], [inert])') || Ke(l, e, n))
      continue;
    let u;
    if (c === "kpi") {
      for (const { element: d } of Le(l))
        if (d.matches(".dash-kpi__value:not(.dash-kpi__value--none)")) {
          u = Tn(d.textContent ?? "");
          break;
        }
    }
    o.push({ id: i, kind: c, text: rc(l), value: u });
  }
  const r = [], a = /* @__PURE__ */ new Set(), s = new TextEncoder();
  for (const l of o) {
    if (!l.value || !oc(l.value) || s.encode(l.value).length > 64)
      continue;
    const i = o.filter((c) => c.id !== l.id && sc(c.text, l.value));
    i.sort((c, u) => +(u.kind === "text") - +(c.kind === "text"));
    for (const c of i) {
      const u = [l.value, ...[l.id, c.id].sort()].join("|");
      a.has(u) || r.length >= da || (a.add(u), r.push({ figure: l.value, tile: l.id, other_tile: c.id }));
    }
  }
  return r;
}
function cc(e) {
  const t = e.querySelector("[data-board-canvas]");
  if (!t)
    return 0;
  const n = t.getBoundingClientRect().top, o = vt(e);
  let r = n;
  for (const a of t.querySelectorAll(".frame[data-tile-id]")) {
    if (a.closest('[data-wippy-panel-mount]:is([data-wippy-panel-active="false"], [inert])') || Ke(a, e, o))
      continue;
    const s = a.closest("[data-wippy-panel-mount]") ?? a;
    r = Math.max(r, s.getBoundingClientRect().bottom);
  }
  return Math.round(r - n);
}
var pa = {
  name: "SpinnerIcon",
  extends: tl
};
function uc(e) {
  return hc(e) || fc(e) || pc(e) || dc();
}
function dc() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function pc(e, t) {
  if (e) {
    if (typeof e == "string") return Yn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Yn(e, t) : void 0;
  }
}
function fc(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function hc(e) {
  if (Array.isArray(e)) return Yn(e);
}
function Yn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function mc(e, t, n, o, r, a) {
  return S(), L("svg", ye({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), uc(t[0] || (t[0] = [ee("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
pa.render = mc;
var gc = `
    .p-badge {
        display: inline-flex;
        border-radius: dt('badge.border.radius');
        align-items: center;
        justify-content: center;
        padding: dt('badge.padding');
        background: dt('badge.primary.background');
        color: dt('badge.primary.color');
        font-size: dt('badge.font.size');
        font-weight: dt('badge.font.weight');
        min-width: dt('badge.min.width');
        height: dt('badge.height');
    }

    .p-badge-dot {
        width: dt('badge.dot.size');
        min-width: dt('badge.dot.size');
        height: dt('badge.dot.size');
        border-radius: 50%;
        padding: 0;
    }

    .p-badge-circle {
        padding: 0;
        border-radius: 50%;
    }

    .p-badge-secondary {
        background: dt('badge.secondary.background');
        color: dt('badge.secondary.color');
    }

    .p-badge-success {
        background: dt('badge.success.background');
        color: dt('badge.success.color');
    }

    .p-badge-info {
        background: dt('badge.info.background');
        color: dt('badge.info.color');
    }

    .p-badge-warn {
        background: dt('badge.warn.background');
        color: dt('badge.warn.color');
    }

    .p-badge-danger {
        background: dt('badge.danger.background');
        color: dt('badge.danger.color');
    }

    .p-badge-contrast {
        background: dt('badge.contrast.background');
        color: dt('badge.contrast.color');
    }

    .p-badge-sm {
        font-size: dt('badge.sm.font.size');
        min-width: dt('badge.sm.min.width');
        height: dt('badge.sm.height');
    }

    .p-badge-lg {
        font-size: dt('badge.lg.font.size');
        min-width: dt('badge.lg.min.width');
        height: dt('badge.lg.height');
    }

    .p-badge-xl {
        font-size: dt('badge.xl.font.size');
        min-width: dt('badge.xl.min.width');
        height: dt('badge.xl.height');
    }
`, vc = {
  root: function(t) {
    var n = t.props, o = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": ge(n.value) && String(n.value).length === 1,
      "p-badge-dot": gt(n.value) && !o.$slots.default,
      "p-badge-sm": n.size === "small",
      "p-badge-lg": n.size === "large",
      "p-badge-xl": n.size === "xlarge",
      "p-badge-info": n.severity === "info",
      "p-badge-success": n.severity === "success",
      "p-badge-warn": n.severity === "warn",
      "p-badge-danger": n.severity === "danger",
      "p-badge-secondary": n.severity === "secondary",
      "p-badge-contrast": n.severity === "contrast"
    }];
  }
}, bc = fe.extend({
  name: "badge",
  style: gc,
  classes: vc
}), yc = {
  name: "BaseBadge",
  extends: Cn,
  props: {
    value: {
      type: [String, Number],
      default: null
    },
    severity: {
      type: String,
      default: null
    },
    size: {
      type: String,
      default: null
    }
  },
  style: bc,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function Xt(e) {
  "@babel/helpers - typeof";
  return Xt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Xt(e);
}
function rr(e, t, n) {
  return (t = wc(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function wc(e) {
  var t = _c(e, "string");
  return Xt(t) == "symbol" ? t : t + "";
}
function _c(e, t) {
  if (Xt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (Xt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var fa = {
  name: "Badge",
  extends: yc,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return Dt(rr(rr({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, xc = ["data-p"];
function kc(e, t, n, o, r, a) {
  return S(), L("span", ye({
    class: e.cx("root"),
    "data-p": a.dataP
  }, e.ptmi("root")), [we(e.$slots, "default", {}, function() {
    return [Ga(Y(e.value), 1)];
  })], 16, xc);
}
fa.render = kc;
var Sc = `
    .p-button {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        color: dt('button.primary.color');
        background: dt('button.primary.background');
        border: 1px solid dt('button.primary.border.color');
        padding: dt('button.padding.y') dt('button.padding.x');
        font-size: 1rem;
        font-family: inherit;
        font-feature-settings: inherit;
        transition:
            background dt('button.transition.duration'),
            color dt('button.transition.duration'),
            border-color dt('button.transition.duration'),
            outline-color dt('button.transition.duration'),
            box-shadow dt('button.transition.duration');
        border-radius: dt('button.border.radius');
        outline-color: transparent;
        gap: dt('button.gap');
    }

    .p-button:disabled {
        cursor: default;
    }

    .p-button-icon-right {
        order: 1;
    }

    .p-button-icon-right:dir(rtl) {
        order: -1;
    }

    .p-button:not(.p-button-vertical) .p-button-icon:not(.p-button-icon-right):dir(rtl) {
        order: 1;
    }

    .p-button-icon-bottom {
        order: 2;
    }

    .p-button-icon-only {
        width: dt('button.icon.only.width');
        padding-inline-start: 0;
        padding-inline-end: 0;
        gap: 0;
    }

    .p-button-icon-only.p-button-rounded {
        border-radius: 50%;
        height: dt('button.icon.only.width');
    }

    .p-button-icon-only .p-button-label {
        visibility: hidden;
        width: 0;
    }

    .p-button-icon-only::after {
        content: " ";
        visibility: hidden;
        width: 0;
    }

    .p-button-sm {
        font-size: dt('button.sm.font.size');
        padding: dt('button.sm.padding.y') dt('button.sm.padding.x');
    }

    .p-button-sm .p-button-icon {
        font-size: dt('button.sm.font.size');
    }

    .p-button-sm.p-button-icon-only {
        width: dt('button.sm.icon.only.width');
    }

    .p-button-sm.p-button-icon-only.p-button-rounded {
        height: dt('button.sm.icon.only.width');
    }

    .p-button-lg {
        font-size: dt('button.lg.font.size');
        padding: dt('button.lg.padding.y') dt('button.lg.padding.x');
    }

    .p-button-lg .p-button-icon {
        font-size: dt('button.lg.font.size');
    }

    .p-button-lg.p-button-icon-only {
        width: dt('button.lg.icon.only.width');
    }

    .p-button-lg.p-button-icon-only.p-button-rounded {
        height: dt('button.lg.icon.only.width');
    }

    .p-button-vertical {
        flex-direction: column;
    }

    .p-button-label {
        font-weight: dt('button.label.font.weight');
    }

    .p-button-fluid {
        width: 100%;
    }

    .p-button-fluid.p-button-icon-only {
        width: dt('button.icon.only.width');
    }

    .p-button:not(:disabled):hover {
        background: dt('button.primary.hover.background');
        border: 1px solid dt('button.primary.hover.border.color');
        color: dt('button.primary.hover.color');
    }

    .p-button:not(:disabled):active {
        background: dt('button.primary.active.background');
        border: 1px solid dt('button.primary.active.border.color');
        color: dt('button.primary.active.color');
    }

    .p-button:focus-visible {
        box-shadow: dt('button.primary.focus.ring.shadow');
        outline: dt('button.focus.ring.width') dt('button.focus.ring.style') dt('button.primary.focus.ring.color');
        outline-offset: dt('button.focus.ring.offset');
    }

    .p-button .p-badge {
        min-width: dt('button.badge.size');
        height: dt('button.badge.size');
        line-height: dt('button.badge.size');
    }

    .p-button-raised {
        box-shadow: dt('button.raised.shadow');
    }

    .p-button-rounded {
        border-radius: dt('button.rounded.border.radius');
    }

    .p-button-secondary {
        background: dt('button.secondary.background');
        border: 1px solid dt('button.secondary.border.color');
        color: dt('button.secondary.color');
    }

    .p-button-secondary:not(:disabled):hover {
        background: dt('button.secondary.hover.background');
        border: 1px solid dt('button.secondary.hover.border.color');
        color: dt('button.secondary.hover.color');
    }

    .p-button-secondary:not(:disabled):active {
        background: dt('button.secondary.active.background');
        border: 1px solid dt('button.secondary.active.border.color');
        color: dt('button.secondary.active.color');
    }

    .p-button-secondary:focus-visible {
        outline-color: dt('button.secondary.focus.ring.color');
        box-shadow: dt('button.secondary.focus.ring.shadow');
    }

    .p-button-success {
        background: dt('button.success.background');
        border: 1px solid dt('button.success.border.color');
        color: dt('button.success.color');
    }

    .p-button-success:not(:disabled):hover {
        background: dt('button.success.hover.background');
        border: 1px solid dt('button.success.hover.border.color');
        color: dt('button.success.hover.color');
    }

    .p-button-success:not(:disabled):active {
        background: dt('button.success.active.background');
        border: 1px solid dt('button.success.active.border.color');
        color: dt('button.success.active.color');
    }

    .p-button-success:focus-visible {
        outline-color: dt('button.success.focus.ring.color');
        box-shadow: dt('button.success.focus.ring.shadow');
    }

    .p-button-info {
        background: dt('button.info.background');
        border: 1px solid dt('button.info.border.color');
        color: dt('button.info.color');
    }

    .p-button-info:not(:disabled):hover {
        background: dt('button.info.hover.background');
        border: 1px solid dt('button.info.hover.border.color');
        color: dt('button.info.hover.color');
    }

    .p-button-info:not(:disabled):active {
        background: dt('button.info.active.background');
        border: 1px solid dt('button.info.active.border.color');
        color: dt('button.info.active.color');
    }

    .p-button-info:focus-visible {
        outline-color: dt('button.info.focus.ring.color');
        box-shadow: dt('button.info.focus.ring.shadow');
    }

    .p-button-warn {
        background: dt('button.warn.background');
        border: 1px solid dt('button.warn.border.color');
        color: dt('button.warn.color');
    }

    .p-button-warn:not(:disabled):hover {
        background: dt('button.warn.hover.background');
        border: 1px solid dt('button.warn.hover.border.color');
        color: dt('button.warn.hover.color');
    }

    .p-button-warn:not(:disabled):active {
        background: dt('button.warn.active.background');
        border: 1px solid dt('button.warn.active.border.color');
        color: dt('button.warn.active.color');
    }

    .p-button-warn:focus-visible {
        outline-color: dt('button.warn.focus.ring.color');
        box-shadow: dt('button.warn.focus.ring.shadow');
    }

    .p-button-help {
        background: dt('button.help.background');
        border: 1px solid dt('button.help.border.color');
        color: dt('button.help.color');
    }

    .p-button-help:not(:disabled):hover {
        background: dt('button.help.hover.background');
        border: 1px solid dt('button.help.hover.border.color');
        color: dt('button.help.hover.color');
    }

    .p-button-help:not(:disabled):active {
        background: dt('button.help.active.background');
        border: 1px solid dt('button.help.active.border.color');
        color: dt('button.help.active.color');
    }

    .p-button-help:focus-visible {
        outline-color: dt('button.help.focus.ring.color');
        box-shadow: dt('button.help.focus.ring.shadow');
    }

    .p-button-danger {
        background: dt('button.danger.background');
        border: 1px solid dt('button.danger.border.color');
        color: dt('button.danger.color');
    }

    .p-button-danger:not(:disabled):hover {
        background: dt('button.danger.hover.background');
        border: 1px solid dt('button.danger.hover.border.color');
        color: dt('button.danger.hover.color');
    }

    .p-button-danger:not(:disabled):active {
        background: dt('button.danger.active.background');
        border: 1px solid dt('button.danger.active.border.color');
        color: dt('button.danger.active.color');
    }

    .p-button-danger:focus-visible {
        outline-color: dt('button.danger.focus.ring.color');
        box-shadow: dt('button.danger.focus.ring.shadow');
    }

    .p-button-contrast {
        background: dt('button.contrast.background');
        border: 1px solid dt('button.contrast.border.color');
        color: dt('button.contrast.color');
    }

    .p-button-contrast:not(:disabled):hover {
        background: dt('button.contrast.hover.background');
        border: 1px solid dt('button.contrast.hover.border.color');
        color: dt('button.contrast.hover.color');
    }

    .p-button-contrast:not(:disabled):active {
        background: dt('button.contrast.active.background');
        border: 1px solid dt('button.contrast.active.border.color');
        color: dt('button.contrast.active.color');
    }

    .p-button-contrast:focus-visible {
        outline-color: dt('button.contrast.focus.ring.color');
        box-shadow: dt('button.contrast.focus.ring.shadow');
    }

    .p-button-outlined {
        background: transparent;
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):hover {
        background: dt('button.outlined.primary.hover.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):active {
        background: dt('button.outlined.primary.active.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined.p-button-secondary {
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):hover {
        background: dt('button.outlined.secondary.hover.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):active {
        background: dt('button.outlined.secondary.active.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-success {
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):hover {
        background: dt('button.outlined.success.hover.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):active {
        background: dt('button.outlined.success.active.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-info {
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):hover {
        background: dt('button.outlined.info.hover.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):active {
        background: dt('button.outlined.info.active.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-warn {
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):hover {
        background: dt('button.outlined.warn.hover.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):active {
        background: dt('button.outlined.warn.active.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-help {
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):hover {
        background: dt('button.outlined.help.hover.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):active {
        background: dt('button.outlined.help.active.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-danger {
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):hover {
        background: dt('button.outlined.danger.hover.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):active {
        background: dt('button.outlined.danger.active.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-contrast {
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):hover {
        background: dt('button.outlined.contrast.hover.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):active {
        background: dt('button.outlined.contrast.active.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-plain {
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):hover {
        background: dt('button.outlined.plain.hover.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):active {
        background: dt('button.outlined.plain.active.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-text {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):hover {
        background: dt('button.text.primary.hover.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):active {
        background: dt('button.text.primary.active.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text.p-button-secondary {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):hover {
        background: dt('button.text.secondary.hover.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):active {
        background: dt('button.text.secondary.active.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-success {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):hover {
        background: dt('button.text.success.hover.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):active {
        background: dt('button.text.success.active.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-info {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):hover {
        background: dt('button.text.info.hover.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):active {
        background: dt('button.text.info.active.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-warn {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):hover {
        background: dt('button.text.warn.hover.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):active {
        background: dt('button.text.warn.active.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-help {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):hover {
        background: dt('button.text.help.hover.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):active {
        background: dt('button.text.help.active.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-danger {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):hover {
        background: dt('button.text.danger.hover.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):active {
        background: dt('button.text.danger.active.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-contrast {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):hover {
        background: dt('button.text.contrast.hover.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):active {
        background: dt('button.text.contrast.active.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-plain {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):hover {
        background: dt('button.text.plain.hover.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):active {
        background: dt('button.text.plain.active.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-link {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.color');
    }

    .p-button-link:not(:disabled):hover {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.hover.color');
    }

    .p-button-link:not(:disabled):hover .p-button-label {
        text-decoration: underline;
    }

    .p-button-link:not(:disabled):active {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.active.color');
    }
`;
function Gt(e) {
  "@babel/helpers - typeof";
  return Gt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Gt(e);
}
function He(e, t, n) {
  return (t = $c(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function $c(e) {
  var t = Cc(e, "string");
  return Gt(t) == "symbol" ? t : t + "";
}
function Cc(e, t) {
  if (Gt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (Gt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Tc = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-button p-component", He(He(He(He(He(He(He(He(He({
      "p-button-icon-only": n.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var n = t.props;
    return ["p-button-icon", He({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, Oc = fe.extend({
  name: "button",
  style: Sc,
  classes: Tc
}), Pc = {
  name: "BaseButton",
  extends: Cn,
  props: {
    label: {
      type: String,
      default: null
    },
    icon: {
      type: String,
      default: null
    },
    iconPos: {
      type: String,
      default: "left"
    },
    iconClass: {
      type: [String, Object],
      default: null
    },
    badge: {
      type: String,
      default: null
    },
    badgeClass: {
      type: [String, Object],
      default: null
    },
    badgeSeverity: {
      type: String,
      default: "secondary"
    },
    loading: {
      type: Boolean,
      default: !1
    },
    loadingIcon: {
      type: String,
      default: void 0
    },
    as: {
      type: [String, Object],
      default: "BUTTON"
    },
    asChild: {
      type: Boolean,
      default: !1
    },
    link: {
      type: Boolean,
      default: !1
    },
    severity: {
      type: String,
      default: null
    },
    raised: {
      type: Boolean,
      default: !1
    },
    rounded: {
      type: Boolean,
      default: !1
    },
    text: {
      type: Boolean,
      default: !1
    },
    outlined: {
      type: Boolean,
      default: !1
    },
    size: {
      type: String,
      default: null
    },
    variant: {
      type: String,
      default: null
    },
    plain: {
      type: Boolean,
      default: !1
    },
    fluid: {
      type: Boolean,
      default: null
    }
  },
  style: Oc,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function Qt(e) {
  "@babel/helpers - typeof";
  return Qt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Qt(e);
}
function Ee(e, t, n) {
  return (t = Ec(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ec(e) {
  var t = Ac(e, "string");
  return Qt(t) == "symbol" ? t : t + "";
}
function Ac(e, t) {
  if (Qt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (Qt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ze = {
  name: "Button",
  extends: Pc,
  inheritAttrs: !1,
  inject: {
    $pcFluid: {
      default: null
    }
  },
  methods: {
    getPTOptions: function(t) {
      var n = t === "root" ? this.ptmi : this.ptm;
      return n(t, {
        context: {
          disabled: this.disabled
        }
      });
    }
  },
  computed: {
    disabled: function() {
      return this.$attrs.disabled || this.$attrs.disabled === "" || this.loading;
    },
    defaultAriaLabel: function() {
      return this.label ? this.label + (this.badge ? " " + this.badge : "") : this.$attrs.ariaLabel;
    },
    hasIcon: function() {
      return this.icon || this.$slots.icon;
    },
    attrs: function() {
      return ye(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
    },
    asAttrs: function() {
      return this.as === "BUTTON" ? {
        type: "button",
        disabled: this.disabled
      } : void 0;
    },
    a11yAttrs: function() {
      return {
        "aria-label": this.defaultAriaLabel,
        "data-pc-name": "button",
        "data-p-disabled": this.disabled,
        "data-p-severity": this.severity
      };
    },
    hasFluid: function() {
      return gt(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return Dt(Ee(Ee(Ee(Ee(Ee(Ee(Ee(Ee(Ee(Ee({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return Dt(Ee(Ee({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return Dt(Ee(Ee({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: pa,
    Badge: fa
  },
  directives: {
    ripple: yl
  }
}, Nc = ["data-p"], zc = ["data-p"];
function Mc(e, t, n, o, r, a) {
  var s = Dn("SpinnerIcon"), l = Dn("Badge"), i = Qa("ripple");
  return e.asChild ? we(e.$slots, "default", {
    key: 1,
    class: Ne(e.cx("root")),
    a11yAttrs: a.a11yAttrs
  }) : Pr((S(), pe(mt(e.as), ye({
    key: 0,
    class: e.cx("root"),
    "data-p": a.dataP
  }, a.attrs), {
    default: De(function() {
      return [we(e.$slots, "default", {}, function() {
        return [e.loading ? we(e.$slots, "loadingicon", ye({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (S(), L("span", ye({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (S(), pe(s, ye({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : we(e.$slots, "icon", ye({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (S(), L("span", ye({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": a.dataIconP
          }, e.ptm("icon")), null, 16, Nc)) : U("", !0)];
        }), e.label ? (S(), L("span", ye({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": a.dataLabelP
        }), Y(e.label), 17, zc)) : U("", !0), e.badge ? (S(), pe(l, {
          key: 3,
          value: e.badge,
          class: Ne(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : U("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[i]]);
}
Ze.render = Mc;
let Lc = () => ({
  emit(e, ...t) {
    for (let n = this.events[e] || [], o = 0, r = n.length; o < r; o++)
      n[o](...t);
  },
  events: {},
  on(e, t) {
    return (this.events[e] ||= []).push(t), () => {
      this.events[e] = this.events[e]?.filter((n) => t !== n);
    };
  }
});
const jc = /* @__PURE__ */ Symbol("LayoutManager"), Rc = /* @__PURE__ */ Symbol("LayoutSlot"), ho = /* @__PURE__ */ Symbol("LayoutAnchorRegistry");
function Ic() {
  const e = en(jc);
  if (!e)
    throw new Error("[@wippy-fe/layout] useLayout() called outside a LayoutManager provider");
  return e;
}
function ha(e) {
  const t = e ?? Ic(), n = F(t.activeBreakpoint), o = t.on("breakpoint", ({ name: r }) => {
    n.value = r;
  });
  return nt(() => o()), n;
}
function ma(e) {
  return `--wippy-panel-${e.replace(/[^\w-]/g, "-")}`;
}
const Dc = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280
}, Bc = {
  separatorDrag: !0,
  panelDrag: !1,
  tabs: !1,
  floating: !0,
  modals: !0
};
class Oe extends Error {
  constructor(t) {
    super(`[@wippy-fe/layout] validation failed:
${t.map((n) => `  - ${n.message}`).join(`
`)}`), this.issues = t, this.name = "LayoutValidationError";
  }
  issues;
}
function et(e) {
  return typeof e.panel == "string";
}
function ga(e) {
  return Array.isArray(e.children);
}
const Vc = /* @__PURE__ */ new Set([
  "inline",
  "drawer-left",
  "drawer-right",
  "drawer-bottom"
]), Fc = /* @__PURE__ */ new Set(["default", "none", "line"]);
function va(e) {
  return e.display === void 0 || e.display === "inline";
}
function Hc(e, t) {
  const n = !!e && et(e) && !e.fixed && !e.collapsed, o = !!t && et(t) && !t.fixed && !t.collapsed;
  return n || o;
}
function vn(e) {
  return !va(e);
}
const Wc = /^(?:auto|\d+(?:\.\d+)?(?:fr|px|%))$/, Uc = /^\d+(?:\.\d+)?px$/;
function kn(e) {
  if (!e)
    return null;
  if (e === "auto")
    return { unit: "auto" };
  const t = /^(\d+(?:\.\d+)?)(fr|px|%)$/.exec(e);
  return t ? { unit: t[2], value: Number.parseFloat(t[1]) } : null;
}
function qc(e) {
  if (!e)
    return null;
  const t = /^(\d+(?:\.\d+)?)px$/.exec(e);
  return t ? Number.parseFloat(t[1]) : null;
}
function ar(e) {
  return Wc.test(e);
}
function hn(e) {
  return Uc.test(e);
}
function Je(e, t, n, o = []) {
  n?.(e, o), e.children.forEach((r, a) => {
    const s = [...o, a];
    et(r) ? t(r, s) : Je(r, t, n, s);
  });
}
function Jc(e) {
  const t = [];
  if (!e.layouts?.default)
    return t.push({
      kind: "empty-tree",
      message: "layouts.default is required"
    }), t;
  const n = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map();
  for (const [r, a] of Object.entries(e.layouts)) {
    if (!a)
      continue;
    if (a.children.length === 0) {
      t.push({
        kind: "empty-tree",
        message: `layouts.${r} has no children`
      });
      continue;
    }
    const s = /* @__PURE__ */ new Set(), l = [];
    Je(a, () => {
    }, (i, c) => {
      c.length > 0 && i.size !== void 0 && !ar(i.size) && t.push({
        kind: "bad-size",
        message: `nested tree at layouts.${r}[${c.join("][")}] has invalid size "${i.size}" (must be auto, Nfr, Npx, or N% — e.g. "1fr", "320px", "50%", "auto")`
      });
    }), Je(a, (i) => {
      n.add(i.panel), s.has(i.panel) ? l.push(i.panel) : s.add(i.panel);
      const c = i.display;
      c !== void 0 && !Vc.has(c) && t.push({
        kind: "bad-display",
        message: `panel "${i.panel}" in layouts.${r} has invalid display "${c}" (expected one of: inline, drawer-left, drawer-right, drawer-bottom)`,
        panelId: i.panel
      });
      const u = i.dividerBefore;
      u !== void 0 && !Fc.has(u) && t.push({
        kind: "bad-divider",
        message: `panel "${i.panel}" in layouts.${r} has invalid dividerBefore "${u}" (expected one of: default, none, line)`,
        panelId: i.panel
      }), i.borderBefore !== void 0 && typeof i.borderBefore != "boolean" && t.push({
        kind: "bad-border-before",
        message: `panel "${i.panel}" in layouts.${r} has invalid borderBefore "${i.borderBefore}" (expected boolean)`,
        panelId: i.panel
      }), va(i) ? (i.size === void 0 ? t.push({
        kind: "missing-size",
        message: `panel "${i.panel}" in layouts.${r} is missing required size (inline slots must declare size)`,
        panelId: i.panel
      }) : ar(i.size) || t.push({
        kind: "bad-size",
        message: `panel "${i.panel}" in layouts.${r} has invalid size "${i.size}" (must be auto, Nfr, Npx, or N% — e.g. "1fr", "200px", "50%", "auto")`,
        panelId: i.panel
      }), i.minSize && !hn(i.minSize) && t.push({
        kind: "bad-size",
        message: `panel "${i.panel}" in layouts.${r} has invalid minSize "${i.minSize}" (must be Npx, e.g. "200px")`,
        panelId: i.panel
      }), i.maxSize && !hn(i.maxSize) && t.push({
        kind: "bad-size",
        message: `panel "${i.panel}" in layouts.${r} has invalid maxSize "${i.maxSize}" (must be Npx, e.g. "800px")`,
        panelId: i.panel
      })) : (i.drawerSize?.width && !hn(i.drawerSize.width) && t.push({
        kind: "bad-size",
        message: `panel "${i.panel}" in layouts.${r} has invalid drawerSize.width "${i.drawerSize.width}" (must be Npx)`,
        panelId: i.panel
      }), i.drawerSize?.height && !hn(i.drawerSize.height) && t.push({
        kind: "bad-size",
        message: `panel "${i.panel}" in layouts.${r} has invalid drawerSize.height "${i.drawerSize.height}" (must be Npx)`,
        panelId: i.panel
      }));
    }), l.length > 0 && o.set(r, l);
  }
  for (const [r, a] of o)
    t.push({
      kind: "duplicate-id",
      message: `layouts.${r} references panels ${a.map((s) => `"${s}"`).join(", ")} more than once — each panel can only appear once per breakpoint layout`,
      panelIds: a
    });
  for (const r of n)
    e.panels[r] || t.push({
      kind: "orphan-ref",
      message: `panel id "${r}" is referenced in a layout but not declared in panels map`,
      panelId: r
    });
  if (e.breakpoints)
    for (const [r, a] of Object.entries(e.breakpoints))
      (typeof a != "number" || a <= 0) && t.push({
        kind: "unknown-breakpoint",
        message: `breakpoint "${r}" has invalid threshold "${String(a)}" — must be a positive number`
      });
  return t;
}
function ir(e) {
  const t = Jc(e);
  if (t.length > 0)
    throw new Oe(t);
}
function Mn(e, t) {
  const n = [];
  if (t === null || typeof t != "object" || Array.isArray(t) ? n.push({
    kind: "bad-modal-def",
    message: `[@wippy-fe/layout] modal "${e}": def must be a plain object`
  }) : t.component || n.push({
    kind: "bad-modal-def",
    message: `[@wippy-fe/layout] modal "${e}": def.component is required`
  }), n.length > 0)
    throw new Oe(n);
}
const mn = {
  width: "500px",
  height: "auto",
  maxWidth: "90vw",
  maxHeight: "90vh"
};
function Yc(e, t) {
  if (!e)
    return;
  if (typeof e.width == "string")
    return e;
  const n = e;
  return n[t] ?? n.default;
}
function ba(e, t) {
  const n = Yc(e, t);
  return {
    width: n?.width ?? mn.width,
    height: n?.height ?? mn.height,
    maxWidth: n?.maxWidth ?? mn.maxWidth,
    maxHeight: mn.maxHeight
  };
}
function Kc(e, t) {
  const n = { ...Dc, ...t.breakpoints ?? {} }, o = Object.entries(n).filter(([r]) => t.layouts[r]).sort((r, a) => a[1] - r[1]);
  for (const [r, a] of o)
    if (e >= a)
      return r;
  return "default";
}
function Xc(e) {
  let t = null;
  return Je(e.layouts.default, (n) => {
    t || (t = n);
  }), t ? {
    direction: "vertical",
    children: [
      { panel: t.panel, size: "1fr", fixed: !0 }
    ]
  } : { direction: "vertical", children: [] };
}
function it(e, t) {
  for (let n = 0; n < e.children.length; n++) {
    const o = e.children[n];
    if (et(o) && o.panel === t)
      return { parent: e, index: n };
    if (ga(o)) {
      const r = it(o, t);
      if (r)
        return r;
    }
  }
  return null;
}
function ya(e, t) {
  const n = it(e, t);
  if (!n)
    return null;
  const [o] = n.parent.children.splice(n.index, 1);
  return wa(e), o;
}
function wa(e) {
  e.children = e.children.filter((t) => ga(t) ? (wa(t), t.children.length > 0) : !0);
}
function _a(e, t, n) {
  if (!n.relativeTo) {
    e.children.push(t);
    return;
  }
  const o = it(e, n.relativeTo);
  if (!o) {
    e.children.push(t);
    return;
  }
  const { parent: r, index: a } = o, s = n.position;
  if (s === "center") {
    r.children.splice(a, 1, t);
    return;
  }
  const l = s === "left" || s === "right", i = s === "top" || s === "bottom", c = s === "left" || s === "top", u = r.direction === "horizontal", d = r.direction === "vertical";
  if (l && u || i && d) {
    const f = c ? a : a + 1;
    r.children.splice(f, 0, t);
    return;
  }
  const p = r.children[a], h = { direction: l ? "horizontal" : "vertical", children: c ? [t, p] : [p, t] };
  r.children.splice(a, 1, h);
}
function Gc(e, t, n) {
  if (n.relativeTo === t)
    throw new Error(`[@wippy-fe/layout] cannot move panel "${t}" relative to itself`);
  const o = ya(e, t);
  o && _a(e, o, n);
}
function Ln(e) {
  return {
    layouts: tu(e.layouts),
    breakpoints: e.breakpoints ? { ...e.breakpoints } : void 0,
    panels: Qc(e.panels),
    floating: e.floating ? Zc(e.floating) : void 0,
    modals: e.modals ? eu(e.modals) : void 0,
    dragEnabled: e.dragEnabled
  };
}
function Qc(e) {
  const t = {};
  for (const [n, o] of Object.entries(e))
    t[n] = {
      ...o,
      props: o.props ? { ...o.props } : void 0
    };
  return t;
}
function Zc(e) {
  const t = {};
  for (const [n, o] of Object.entries(e))
    t[n] = {
      ...o,
      position: { ...o.position },
      size: { ...o.size },
      minSize: o.minSize ? { ...o.minSize } : void 0,
      maxSize: o.maxSize ? { ...o.maxSize } : void 0,
      props: o.props ? { ...o.props } : void 0
    };
  return t;
}
function eu(e) {
  const t = {};
  for (const [n, o] of Object.entries(e)) {
    const r = o.size;
    let a;
    if (!r)
      a = void 0;
    else if ("width" in r && typeof r.width == "string")
      a = { ...r };
    else {
      const s = [];
      for (const [l, i] of Object.entries(r))
        s.push([l, { ...i }]);
      a = Object.fromEntries(s);
    }
    t[n] = {
      ...o,
      size: a,
      props: o.props ? { ...o.props } : void 0
    };
  }
  return t;
}
function tu(e) {
  const t = {};
  for (const [n, o] of Object.entries(e))
    t[n] = xa(o);
  return t;
}
function xa(e) {
  return {
    ...e,
    children: e.children.map((t) => et(t) ? nu(t) : xa(t))
  };
}
function nu(e) {
  return {
    ...e,
    drawerSize: e.drawerSize ? { ...e.drawerSize } : void 0
  };
}
class ou {
  decl;
  emitter;
  _activeBreakpoint = "default";
  capabilities;
  /**
   * Pre-registered modal templates. `openModal(id)` (no def) looks up
   * here; `openModal(id, def)` re-registers under the same id so
   * subsequent id-only opens reuse the latest shape.
   *
   * Initial declaration's `modals` block is hoisted into this registry
   * at construction — i.e. listing a modal in the declaration REGISTERS
   * it (closed) rather than opening it. Boot state always has zero
   * modals open; consumers call `openModal(id)` to actually display.
   */
  modalRegistry = /* @__PURE__ */ new Map();
  constructor(t, n) {
    if (this.capabilities = { ...Bc, ...n ?? {} }, this.capabilities.panelDrag)
      throw new Oe([{
        kind: "capability-reserved",
        message: "[@wippy-fe/layout] capabilities.panelDrag is reserved for a future release. Set it to false or omit it."
      }]);
    if (this.capabilities.tabs)
      throw new Oe([{
        kind: "capability-reserved",
        message: "[@wippy-fe/layout] capabilities.tabs is reserved for a future release. Set it to false or omit it."
      }]);
    if (ir(t), this.decl = Ln(t), this.decl.modals) {
      for (const [o, r] of Object.entries(this.decl.modals))
        Mn(o, r), this.modalRegistry.set(o, r);
      this.decl.modals = {};
    }
    this.emitter = Lc();
  }
  // ────────────────────────────────────────────────────────────────
  // Full-declaration accessors
  // ────────────────────────────────────────────────────────────────
  /**
   * Returns a deep clone of the current declaration. Safe to mutate
   * by the caller (won't affect manager state).
   */
  getLayout() {
    return Ln(this.decl);
  }
  /** Approved metadata for declared modal templates, including closed modals. */
  getRegisteredModals() {
    return [...this.modalRegistry].map(([t, n]) => ({ id: t, ...n.title ? { title: n.title } : {} }));
  }
  /**
   * Replace the full declaration atomically. Validates + clones +
   * emits `change` once.
   */
  setLayout(t) {
    ir(t), this.decl = Ln(t), this.emitChange();
  }
  /**
   * Active breakpoint name. Updated by the renderer via setActiveBreakpoint.
   */
  get activeBreakpoint() {
    return this._activeBreakpoint;
  }
  /**
   * Set by the renderer when the container width crosses a threshold.
   * Emits `breakpoint` if the name changed.
   */
  setActiveBreakpoint(t, n) {
    this._activeBreakpoint !== t && (this._activeBreakpoint = t, this.emitter.emit("breakpoint", { name: t, width: n }));
  }
  // ────────────────────────────────────────────────────────────────
  // Panel mutations (affect all breakpoint layouts that reference the id)
  // ────────────────────────────────────────────────────────────────
  /**
   * Add a panel to the layout. Inserts into the `default` breakpoint at
   * the specified target. Other breakpoint layouts are untouched — if
   * a breakpoint should include the new panel, the consumer should
   * subsequently edit that breakpoint layout via setLayout.
   */
  addPanel(t, n, o) {
    if (this.decl.panels[t])
      throw new Error(`[@wippy-fe/layout] panel "${t}" already exists`);
    const r = {
      panel: t,
      size: o.size ?? "1fr"
    };
    this.decl.panels[t] = n, _a(this.decl.layouts.default, r, o), this.emitChange();
  }
  /**
   * Remove a panel from every breakpoint layout + from the panels map.
   */
  removePanel(t) {
    if (this.decl.panels[t]) {
      for (const n of Object.values(this.decl.layouts))
        n && ya(n, t);
      delete this.decl.panels[t], this.emitChange();
    }
  }
  /**
   * Patch a panel's PanelDef (component / props / title / icon).
   * Replaces fields listed in the patch; other fields preserved.
   */
  updatePanel(t, n) {
    const o = this.decl.panels[t];
    if (!o)
      throw new Error(`[@wippy-fe/layout] panel "${t}" not found`);
    this.decl.panels[t] = { ...o, ...n }, this.emitChange();
  }
  /**
   * Change a panel's `size` in the active breakpoint layout.
   * Other breakpoints are untouched.
   *
   * **Errors:** throws `LayoutValidationError` if `id` doesn't exist
   * in the panels map (programmer error). If `id` exists but isn't
   * present in the active breakpoint's layout tree, this is a no-op
   * (valid runtime state — the mutation will take effect when that
   * breakpoint becomes active).
   */
  resizePanel(t, n) {
    if (!this.decl.panels[t])
      throw new Oe([{
        kind: "unknown-panel-id",
        message: `[@wippy-fe/layout] resizePanel: panel "${t}" does not exist`,
        panelId: t
      }]);
    const o = this.decl.layouts[this.getActiveLayoutName()];
    if (!o)
      return;
    const r = it(o, t);
    if (!r)
      return;
    const a = r.parent.children[r.index];
    a.size = n, this.emitChange(), this.emitter.emit("drag", {
      panel: t,
      delta: 0,
      direction: r.parent.direction
    });
  }
  /**
   * Atomically resize two panels in the active breakpoint layout, emitting
   * a single `change` event for the pair. Used by paired splitter drag
   * (Phase 6) where one neighbor grows while the other shrinks in lockstep.
   *
   * Both panels must exist and (for the mutation to take effect) be present
   * in the active layout's tree. If either id is missing from the panels
   * map, throws `LayoutValidationError`. If either id exists but isn't in
   * the active tree, this is a no-op for that side (matching `resizePanel`'s
   * runtime contract). When both sides hit no-op, no `change` is emitted.
   *
   * The caller is responsible for ensuring `sizeAPx + sizeBPx` equals the
   * combined size of the two panels' previous total (a constant-sum invariant)
   * and that each value already respects the panels' `minSize` / `maxSize`.
   * The manager does NOT re-clamp here — clamping is the splitter's job at
   * pointermove time, where it has both sides' min/max in scope. Doing it
   * twice would double-clamp and cause off-by-one drift across rapid moves.
   *
   * Sizes are written as `${px}px` strings to match `resizePanel`'s storage
   * shape. Fractional inputs are rounded.
   */
  resizePanelPair(t, n, o, r) {
    if (!this.decl.panels[t])
      throw new Oe([{
        kind: "unknown-panel-id",
        message: `[@wippy-fe/layout] resizePanelPair: panel "${t}" does not exist`,
        panelId: t
      }]);
    if (!this.decl.panels[o])
      throw new Oe([{
        kind: "unknown-panel-id",
        message: `[@wippy-fe/layout] resizePanelPair: panel "${o}" does not exist`,
        panelId: o
      }]);
    const a = this.decl.layouts[this.getActiveLayoutName()];
    if (!a)
      return;
    const s = it(a, t), l = it(a, o);
    if (!s && !l)
      return;
    let i = !1, c = null;
    if (s) {
      const u = s.parent.children[s.index];
      u.size = `${Math.round(n)}px`, c = s.parent.direction, i = !0;
    }
    if (l) {
      const u = l.parent.children[l.index];
      u.size = `${Math.round(r)}px`, c = c ?? l.parent.direction, i = !0;
    }
    i && (this.emitChange(), c && this.emitter.emit("drag", {
      panel: t,
      delta: 0,
      direction: c
    }));
  }
  /**
   * Collapse a panel (sets `collapsed: true` on its slot in the active layout).
   * Throws if `id` is unknown; no-op if the panel's slot is not
   * `collapsible` or already in the desired state.
   */
  collapsePanel(t) {
    this.setCollapsed(t, !0, "collapsePanel");
  }
  /**
   * Expand a collapsed panel. Same error contract as `collapsePanel`.
   */
  expandPanel(t) {
    this.setCollapsed(t, !1, "expandPanel");
  }
  setCollapsed(t, n, o) {
    if (!this.decl.panels[t])
      throw new Oe([{
        kind: "unknown-panel-id",
        message: `[@wippy-fe/layout] ${o}: panel "${t}" does not exist`,
        panelId: t
      }]);
    const r = this.decl.layouts[this.getActiveLayoutName()];
    if (!r)
      return;
    const a = it(r, t);
    if (!a)
      return;
    const s = a.parent.children[a.index];
    s.collapsible && s.collapsed !== n && (s.collapsed = n, this.emitChange());
  }
  /**
   * Move a panel to a new position within the active breakpoint layout.
   * Programmatic API — UI layer deferred to capabilities.panelDrag.
   *
   * Throws if `id` is unknown; no-op if the panel isn't in the active
   * breakpoint's tree.
   */
  movePanel(t, n) {
    if (!this.decl.panels[t])
      throw new Oe([{
        kind: "unknown-panel-id",
        message: `[@wippy-fe/layout] movePanel: panel "${t}" does not exist`,
        panelId: t
      }]);
    const o = this.decl.layouts[this.getActiveLayoutName()];
    o && (Gc(o, t, n), this.emitChange());
  }
  // ────────────────────────────────────────────────────────────────
  // Floating panels
  // ────────────────────────────────────────────────────────────────
  addFloating(t, n) {
    if (!this.capabilities.floating)
      throw new Error("[@wippy-fe/layout] capabilities.floating is disabled");
    if (this.decl.floating?.[t])
      throw new Oe([{
        kind: "duplicate-floating-id",
        message: `[@wippy-fe/layout] addFloating: floating panel "${t}" already exists; call updateFloating to patch it or removeFloating first`
      }]);
    this.decl.floating = this.decl.floating ?? {}, this.decl.floating[t] = n, this.emitChange();
  }
  removeFloating(t) {
    this.decl.floating?.[t] && (delete this.decl.floating[t], this.emitChange());
  }
  updateFloating(t, n) {
    const o = this.decl.floating?.[t];
    if (!o)
      throw new Error(`[@wippy-fe/layout] floating panel "${t}" not found`);
    this.decl.floating = this.decl.floating ?? {}, this.decl.floating[t] = { ...o, ...n }, this.emitChange();
  }
  // ────────────────────────────────────────────────────────────────
  // Drawer-mode panels
  // ────────────────────────────────────────────────────────────────
  /**
   * Open a panel's drawer overlay. Only meaningful when the panel's
   * active layout slot has `display: 'drawer-*'` — for inline slots,
   * the open state is set but has no visible effect (the renderer
   * ignores `drawerOpen` on inline slots).
   *
   * No-op if the panel id doesn't exist or if the drawer is already open.
   */
  openDrawer(t) {
    this.setDrawerOpen(t, !0, "openDrawer");
  }
  /**
   * Close a panel's drawer overlay. Same contract as `openDrawer`.
   */
  closeDrawer(t) {
    this.setDrawerOpen(t, !1, "closeDrawer");
  }
  /**
   * Flip a panel's drawer open state.
   */
  toggleDrawer(t) {
    const n = this.decl.panels[t];
    if (!n)
      throw new Oe([{
        kind: "unknown-panel-id",
        message: `[@wippy-fe/layout] toggleDrawer: panel "${t}" does not exist`,
        panelId: t
      }]);
    this.setDrawerOpen(t, !n.drawerOpen, "toggleDrawer");
  }
  setDrawerOpen(t, n, o) {
    const r = this.decl.panels[t];
    if (!r)
      throw new Oe([{
        kind: "unknown-panel-id",
        message: `[@wippy-fe/layout] ${o}: panel "${t}" does not exist`,
        panelId: t
      }]);
    r.drawerOpen !== n && (this.decl.panels[t] = { ...r, drawerOpen: n }, this.emitChange());
  }
  // ────────────────────────────────────────────────────────────────
  // Modals
  // ────────────────────────────────────────────────────────────────
  /**
   * Open a modal. Two call shapes:
   *
   * 1. `openModal(id)` — open a pre-registered modal by id. The modal
   *    must have been declared in the initial layout's `modals` block
   *    or registered via `registerModal(id, def)`. Throws
   *    `LayoutValidationError(unknown-modal-id)` if no template exists.
   *
   * 2. `openModal(id, def)` — open with an explicit def, also registering
   *    it as a template so subsequent id-only opens reuse the same shape.
   *    Pre-existing template under the same id is replaced.
   *
   * Both shapes throw `LayoutValidationError(duplicate-modal-id)` when
   * the id is already open. Close it first, or pick a different id.
   */
  openModal(t, n) {
    if (!this.capabilities.modals)
      throw new Error("[@wippy-fe/layout] capabilities.modals is disabled");
    if (this.decl.modals?.[t])
      throw new Oe([{
        kind: "duplicate-modal-id",
        message: `[@wippy-fe/layout] openModal: modal "${t}" already open; close it first or use a different id`
      }]);
    n && Mn(t, n);
    const o = n ?? this.modalRegistry.get(t);
    if (!o)
      throw new Oe([{
        kind: "unknown-modal-id",
        message: `[@wippy-fe/layout] openModal: no modal registered under "${t}". Pass a def or pre-register via the initial declaration's "modals" block / registerModal(id, def).`
      }]);
    n && this.modalRegistry.set(t, n), this.decl.modals = this.decl.modals ?? {}, this.decl.modals[t] = o, this.emitChange();
  }
  /**
   * Pre-register a modal template. After this, `openModal(id)` (no def)
   * will use the registered shape. Re-registering an id replaces the
   * previous template; existing open modals are NOT affected (they
   * continue rendering with the def they were opened with).
   */
  registerModal(t, n) {
    Mn(t, n), this.modalRegistry.set(t, n);
  }
  closeModal(t) {
    this.decl.modals?.[t] && (delete this.decl.modals[t], this.emitChange());
  }
  // ────────────────────────────────────────────────────────────────
  // Events
  // ────────────────────────────────────────────────────────────────
  on(t, n) {
    return this.emitter.on(t, n);
  }
  /**
   * Fire a `change` event without mutating state. For host layers that
   * maintain their own side-state (e.g. live panel routes, sessionIds)
   * on top of the declaration and want `change` subscribers to re-emit
   * the snapshot after a side-state write. Microtask-coalesced like
   * every other mutation — safe to call in rapid bursts.
   */
  touch() {
    this.emitChange();
  }
  emitChangeQueued = !1;
  emitChange() {
    this.emitChangeQueued || (this.emitChangeQueued = !0, queueMicrotask(() => {
      this.emitChangeQueued = !1, this.emitter.emit("change", this.getLayout());
    }));
  }
  // ────────────────────────────────────────────────────────────────
  // Internal helpers
  // ────────────────────────────────────────────────────────────────
  getActiveLayoutName() {
    return this.decl.layouts[this._activeBreakpoint] ? this._activeBreakpoint : "default";
  }
  /**
   * Iterate over every slot in the active layout (for rendering/debug).
   */
  forEachActiveSlot(t) {
    const n = this.decl.layouts[this.getActiveLayoutName()];
    n && Je(n, (o, r) => {
      const a = it(n, o.panel);
      a && t(o, a.parent);
    });
  }
}
const ru = ["aria-hidden", "data-wippy-panel", "data-wippy-drawer"], au = {
  key: 0,
  class: "wippy-layout-drawer__missing"
}, iu = "320px", su = "320px", lu = /* @__PURE__ */ Me({
  __name: "LayoutDrawerAnchor",
  props: {
    slotDef: {},
    manager: {}
  },
  setup(e) {
    const t = e, n = P(() => t.manager.getLayout().panels[t.slotDef.panel]), o = P(() => !!n.value?.drawerOpen), r = en(ho, null), a = F(null);
    le(
      () => [a.value, t.slotDef.panel],
      ([i, c], u, d) => {
        !r || !i || (r[c] = i, d(() => {
          r[c] === i && (r[c] = null);
        }));
      },
      { immediate: !0, flush: "post" }
    ), nt(() => {
      if (!r)
        return;
      const i = t.slotDef.panel;
      r[i] === a.value && (r[i] = null);
    });
    const s = P(() => {
      const i = t.slotDef.display ?? "inline", c = t.slotDef.drawerSize?.width ?? iu, u = t.slotDef.drawerSize?.height ?? su, d = {};
      return i === "drawer-left" || i === "drawer-right" ? (d.width = c, d.maxWidth = "100%", d.top = "0", d.bottom = "0", d[i === "drawer-left" ? "left" : "right"] = "0") : i === "drawer-bottom" && (d.height = u, d.maxHeight = "100%", d.left = "0", d.right = "0", d.bottom = "0"), d;
    }), l = P(() => t.slotDef.display ?? "inline");
    return (i, c) => (S(), L("div", {
      ref_key: "anchorEl",
      ref: a,
      class: Ne(["wippy-layout-drawer", [
        `wippy-layout-drawer--${l.value}`,
        o.value && "wippy-layout-drawer--open"
      ]]),
      style: Be(s.value),
      "aria-hidden": !o.value,
      "data-wippy-panel": e.slotDef.panel,
      "data-wippy-drawer": l.value,
      role: "dialog"
    }, [
      n.value ? U("", !0) : (S(), L("div", au, ' Missing panel: "' + Y(e.slotDef.panel) + '" ', 1))
    ], 14, ru));
  }
}), ct = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [o, r] of t)
    n[o] = r;
  return n;
}, cu = /* @__PURE__ */ ct(lu, [["__scopeId", "data-v-af748d99"]]);
function mo(e, t) {
  le(e, (n, o, r) => {
    const a = t();
    a?.(n), r(() => a?.(null));
  }, { immediate: !0, flush: "post" });
}
const Sn = "__wippyLayoutPriorPE";
let Bt = null, gn = null;
function uu() {
  if (Bt)
    return Bt;
  const e = document.createElement("style");
  return e.setAttribute("data-wippy-layout-cursor", ""), document.head.appendChild(e), Bt = e, e;
}
function du(e) {
  const t = uu();
  t.textContent = `* { cursor: ${e} !important; }`;
}
function pu() {
  Bt && (Bt.textContent = "");
}
function ka() {
  const e = [];
  function t(n) {
    for (const o of Array.from(n.querySelectorAll("iframe")))
      e.push(o);
    for (const o of Array.from(n.querySelectorAll("*"))) {
      const r = o.shadowRoot;
      r && t(r);
    }
  }
  return t(document), e;
}
function fu() {
  for (const e of ka()) {
    const t = e;
    t[Sn] === void 0 && (t[Sn] = t.style.pointerEvents), t.style.pointerEvents = "none";
  }
}
function hu() {
  for (const e of ka()) {
    const t = e, n = t[Sn];
    n !== void 0 && (t.style.pointerEvents = n, delete t[Sn]);
  }
}
function Kn(e) {
  gn && gn.endFn(), fu(), du(e.cursor);
  let t = !1;
  const n = (s) => {
    if (!t) {
      t = !0;
      try {
        e.captureTarget.setPointerCapture(e.pointerId);
      } catch {
      }
    }
    e.onMove(s);
  };
  let o = !1;
  function r() {
    if (!o) {
      if (o = !0, gn = null, document.removeEventListener("pointermove", n), document.removeEventListener("pointerup", a), document.removeEventListener("pointercancel", a), window.removeEventListener("blur", a), hu(), pu(), t)
        try {
          e.captureTarget.releasePointerCapture(e.pointerId);
        } catch {
        }
      e.onEnd();
    }
  }
  function a() {
    r();
  }
  return document.addEventListener("pointermove", n), document.addEventListener("pointerup", a), document.addEventListener("pointercancel", a), window.addEventListener("blur", a), gn = { endFn: r }, r;
}
const On = /* @__PURE__ */ Me({
  __name: "PanelSlotContext",
  props: {
    panelId: {},
    tree: {},
    manager: {},
    presented: { type: Boolean }
  },
  setup(e) {
    const t = e, n = P(() => {
      let o = null;
      return Je(t.tree, (r) => {
        r.panel === t.panelId && (o = r);
      }), o ?? { panel: t.panelId, size: "1fr" };
    });
    return ao(Rc, {
      slot: n,
      presented: P(() => t.presented ?? !0),
      manager: t.manager
    }), (o, r) => we(o.$slots, "default");
  }
}), mu = ["data-wippy-floating", "role", "aria-label"], gu = { class: "wippy-layout-floating__title" }, vu = { class: "wippy-layout-floating__content" }, jn = 40, bu = /* @__PURE__ */ Me({
  __name: "LayoutFloating",
  props: {
    id: {},
    def: {},
    manager: {},
    stackIndex: {},
    attentionElement: { type: Function }
  },
  setup(e) {
    const t = e, n = F(null);
    mo(n, () => t.attentionElement);
    const o = F(!1), r = F(t.def.position.x), a = F(t.def.position.y), s = F(t.def.size.width), l = F(t.def.size.height);
    function i(y, _, x, v) {
      const T = window.innerWidth - jn, A = window.innerHeight - jn, V = -(x - jn);
      return {
        x: Math.max(V, Math.min(T, y)),
        y: Math.max(0, Math.min(A, _))
      };
    }
    function c(y, _) {
      const x = t.def.minSize?.width ?? 160, v = t.def.minSize?.height ?? 100, T = t.def.maxSize?.width ?? window.innerWidth, A = t.def.maxSize?.height ?? window.innerHeight;
      return {
        width: Math.max(x, Math.min(T, y)),
        height: Math.max(v, Math.min(A, _))
      };
    }
    function u(y) {
      switch (y) {
        case "move":
          return "grabbing";
        case "n":
        case "s":
          return "ns-resize";
        case "e":
        case "w":
          return "ew-resize";
        case "ne":
        case "sw":
          return "nesw-resize";
        case "nw":
        case "se":
          return "nwse-resize";
      }
    }
    function d(y, _) {
      if (y.button !== 0)
        return;
      const x = y.currentTarget;
      y.preventDefault(), y.stopPropagation();
      const v = r.value, T = a.value, A = s.value, V = l.value, N = y.clientX, J = y.clientY;
      o.value = !0, Kn({
        cursor: u(_),
        captureTarget: x,
        pointerId: y.pointerId,
        onMove: (G) => {
          const g = G.clientX - N, D = G.clientY - J;
          let K = v, q = T, Q = A, X = V;
          if (_ === "move")
            K = v + g, q = T + D;
          else {
            (_ === "e" || _ === "ne" || _ === "se") && (Q = A + g), (_ === "w" || _ === "nw" || _ === "sw") && (Q = A - g, K = v + g), (_ === "s" || _ === "se" || _ === "sw") && (X = V + D), (_ === "n" || _ === "ne" || _ === "nw") && (X = V - D, q = T + D);
            const ne = c(Q, X);
            (_ === "w" || _ === "nw" || _ === "sw") && (K = v + A - ne.width), (_ === "n" || _ === "ne" || _ === "nw") && (q = T + V - ne.height), Q = ne.width, X = ne.height;
          }
          const Z = i(K, q, Q);
          r.value = Z.x, a.value = Z.y, s.value = Q, l.value = X;
        },
        onEnd: () => {
          o.value = !1, t.manager.updateFloating(t.id, {
            position: { x: r.value, y: a.value },
            size: { width: s.value, height: l.value }
          });
        }
      });
    }
    function p() {
      t.manager.removeFloating(t.id);
    }
    function h() {
      t.def.chrome !== !1 && t.manager.updateFloating(t.id, {
        zIndex: (t.def.zIndex ?? 1e3) + t.stackIndex + 1
      });
    }
    function f(y) {
      return typeof y == "number" ? `${y}px` : y;
    }
    const w = P(() => t.def.chrome !== !1), C = P(() => {
      const y = t.def.anchor;
      if (!y || w.value)
        return null;
      const _ = {};
      return y.top !== void 0 && (_.top = f(y.top)), y.right !== void 0 && (_.right = f(y.right)), y.bottom !== void 0 && (_.bottom = f(y.bottom)), y.left !== void 0 && (_.left = f(y.left)), y.panel && (_["--wippy-anchor-name"] = ma(y.panel), _["--wippy-anchor-area"] = y.area ?? "right center"), Object.keys(_).length > 0 ? _ : null;
    }), E = P(() => !!t.def.anchor?.panel && !w.value), j = P(() => {
      const y = {
        zIndex: String((t.def.zIndex ?? 1e3) + t.stackIndex)
      }, _ = C.value;
      if (!_)
        return y.width = `${s.value}px`, y.height = `${l.value}px`, y.left = `${r.value}px`, y.top = `${a.value}px`, y;
      const x = _.left !== void 0 && _.right !== void 0, v = _.top !== void 0 && _.bottom !== void 0;
      x || (y.width = `${s.value}px`), v || (y.height = `${l.value}px`);
      const T = { ..._ };
      _.left === void 0 && _.right === void 0 && (T.left = `${r.value}px`), _.top === void 0 && _.bottom === void 0 && (T.top = `${a.value}px`);
      let A = "";
      if (_.top === "50%" && _.bottom === void 0 && (A = "translateY(-50%)"), _.left === "50%" && _.right === void 0 && (A = `${A ? `${A} ` : ""}translateX(-50%)`), !E.value)
        return A && (y.transform = A), { ...y, ...T };
      y["--wippy-anchor-name"] = _["--wippy-anchor-name"], y["--wippy-anchor-area"] = _["--wippy-anchor-area"];
      for (const V of ["top", "right", "bottom", "left"])
        T[V] !== void 0 && (y[`--wippy-anchor-${V}`] = T[V]);
      return A && (y["--wippy-anchor-transform"] = A), y;
    }), R = P(() => t.def.title ?? t.id), b = P(() => t.def.dismissable !== !1);
    return le(
      () => [t.def.position.x, t.def.position.y, t.def.size.width, t.def.size.height],
      ([y, _, x, v]) => {
        o.value || (r.value = y, a.value = _, s.value = x, l.value = v);
      }
    ), (y, _) => (S(), L("div", {
      ref_key: "root",
      ref: n,
      class: Ne(["wippy-layout-floating", [o.value && "wippy-layout-floating--dragging", !w.value && "wippy-layout-floating--bare", E.value && "wippy-layout-floating--panel-anchored"]]),
      "data-wippy-floating": e.id,
      style: Be(j.value),
      role: w.value ? "dialog" : void 0,
      "aria-label": w.value ? R.value : void 0,
      tabindex: "-1",
      onMousedown: h
    }, [
      w.value ? (S(), L("div", {
        key: 0,
        class: "wippy-layout-floating__header",
        onPointerdown: _[0] || (_[0] = (x) => d(x, "move"))
      }, [
        ee("span", gu, Y(R.value), 1),
        b.value ? (S(), L("button", {
          key: 0,
          class: "wippy-layout-floating__close",
          type: "button",
          "aria-label": "Close",
          onClick: Er(p, ["stop"])
        }, " × ")) : U("", !0)
      ], 32)) : U("", !0),
      ee("div", vu, [
        Re(On, {
          "panel-id": e.id,
          tree: { direction: "vertical", children: [] },
          manager: e.manager
        }, {
          default: De(() => [
            (S(), pe(mt(e.def.component), io(so(e.def.props ?? {})), null, 16))
          ]),
          _: 1
        }, 8, ["panel-id", "manager"])
      ]),
      w.value ? (S(), L($e, { key: 1 }, [
        ee("div", {
          class: "wippy-layout-floating__grip wippy-layout-floating__grip--n",
          onPointerdown: _[1] || (_[1] = (x) => d(x, "n"))
        }, null, 32),
        ee("div", {
          class: "wippy-layout-floating__grip wippy-layout-floating__grip--s",
          onPointerdown: _[2] || (_[2] = (x) => d(x, "s"))
        }, null, 32),
        ee("div", {
          class: "wippy-layout-floating__grip wippy-layout-floating__grip--e",
          onPointerdown: _[3] || (_[3] = (x) => d(x, "e"))
        }, null, 32),
        ee("div", {
          class: "wippy-layout-floating__grip wippy-layout-floating__grip--w",
          onPointerdown: _[4] || (_[4] = (x) => d(x, "w"))
        }, null, 32),
        ee("div", {
          class: "wippy-layout-floating__grip wippy-layout-floating__grip--ne",
          onPointerdown: _[5] || (_[5] = (x) => d(x, "ne"))
        }, null, 32),
        ee("div", {
          class: "wippy-layout-floating__grip wippy-layout-floating__grip--nw",
          onPointerdown: _[6] || (_[6] = (x) => d(x, "nw"))
        }, null, 32),
        ee("div", {
          class: "wippy-layout-floating__grip wippy-layout-floating__grip--se",
          onPointerdown: _[7] || (_[7] = (x) => d(x, "se"))
        }, null, 32),
        ee("div", {
          class: "wippy-layout-floating__grip wippy-layout-floating__grip--sw",
          onPointerdown: _[8] || (_[8] = (x) => d(x, "sw"))
        }, null, 32)
      ], 64)) : U("", !0)
    ], 46, mu));
  }
}), yu = /* @__PURE__ */ ct(bu, [["__scopeId", "data-v-32bf50b5"]]), st = [];
function wu(e) {
  st.push(e);
}
function sr(e) {
  const t = st.indexOf(e);
  t >= 0 && st.splice(t, 1);
}
function _u() {
  if (st.length === 0)
    return -1;
  let e = st[0];
  for (let t = 1; t < st.length; t++)
    st[t] > e && (e = st[t]);
  return e;
}
const xu = ["aria-label"], ku = {
  key: 0,
  class: "wippy-layout-modal__header"
}, Su = { class: "wippy-layout-modal__title" }, $u = { class: "wippy-layout-modal__content" }, Cu = /* @__PURE__ */ Me({
  __name: "LayoutModal",
  props: {
    id: {},
    def: {},
    manager: {},
    stackIndex: {},
    attentionElement: { type: Function }
  },
  setup(e) {
    const t = e, n = F(null);
    mo(n, () => t.attentionElement);
    const o = P(() => t.def.dismissable !== !1), r = ha(t.manager), a = P(
      () => ba(t.def.size, r.value)
    ), s = P(() => ({
      zIndex: String(2e3 + t.stackIndex)
    }));
    function l() {
      o.value && t.manager.closeModal(t.id);
    }
    function i() {
      l();
    }
    function c(p) {
      p.key === "Escape" && (t.stackIndex < _u() || (p.stopPropagation(), l()));
    }
    let u = null;
    function d(p) {
      u !== p && (u !== null && sr(u), wu(p), u = p);
    }
    return le(() => t.stackIndex, d, { immediate: !1 }), At(() => {
      d(t.stackIndex), window.addEventListener("keydown", c);
    }), nt(() => {
      u !== null && (sr(u), u = null), window.removeEventListener("keydown", c);
    }), (p, h) => (S(), L("div", {
      class: "wippy-layout-modal-backdrop",
      style: Be(s.value),
      onClick: Er(i, ["self"])
    }, [
      ee("div", {
        ref_key: "attentionRoot",
        ref: n,
        class: "wippy-layout-modal",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e.def.title ?? e.id,
        style: Be(a.value),
        tabindex: "-1"
      }, [
        e.def.title ? (S(), L("header", ku, [
          ee("span", Su, Y(e.def.title), 1),
          o.value ? (S(), L("button", {
            key: 0,
            class: "wippy-layout-modal__close",
            type: "button",
            "aria-label": "Close",
            onClick: l
          }, " × ")) : U("", !0)
        ])) : U("", !0),
        ee("div", $u, [
          Re(On, {
            "panel-id": e.id,
            tree: { direction: "vertical", children: [] },
            manager: e.manager
          }, {
            default: De(() => [
              (S(), pe(mt(e.def.component), io(so(e.def.props ?? {})), null, 16))
            ]),
            _: 1
          }, 8, ["panel-id", "manager"])
        ])
      ], 12, xu)
    ], 4));
  }
}), Tu = /* @__PURE__ */ ct(Cu, [["__scopeId", "data-v-08cbf743"]]), Ou = ["aria-label", "data-stack-index"], Pu = {
  key: 0,
  class: "wippy-layout-modal-native__header"
}, Eu = { class: "wippy-layout-modal-native__title" }, Au = { class: "wippy-layout-modal-native__content" }, Nu = /* @__PURE__ */ Me({
  __name: "LayoutModalNative",
  props: {
    id: {},
    def: {},
    manager: {},
    stackIndex: {},
    attentionElement: { type: Function }
  },
  setup(e) {
    const t = e, n = F(null);
    mo(n, () => t.attentionElement);
    const o = P(() => t.def.dismissable !== !1), r = ha(t.manager), a = P(
      () => ba(t.def.size, r.value)
    );
    function s() {
      const p = n.value;
      if (p) {
        if (typeof p.showModal != "function") {
          t.manager.closeModal(t.id);
          return;
        }
        p.open || p.showModal();
      }
    }
    function l(p) {
      o.value || p.preventDefault();
    }
    let i = !1;
    function c() {
      i || t.manager.closeModal(t.id);
    }
    function u(p) {
      o.value && p.target === n.value && n.value?.close("backdrop-click");
    }
    function d() {
      o.value && n.value?.close("close-button");
    }
    return At(() => {
      s();
    }), nt(() => {
      const p = n.value;
      p && p.open && (i = !0, p.close("manager-close"));
    }), (p, h) => (S(), L("dialog", {
      ref_key: "dialogEl",
      ref: n,
      class: "wippy-layout-modal-native",
      "aria-label": e.def.title ?? e.id,
      style: Be(a.value),
      "data-stack-index": e.stackIndex,
      onCancel: l,
      onClose: c,
      onClick: u
    }, [
      e.def.title ? (S(), L("header", Pu, [
        ee("span", Eu, Y(e.def.title), 1),
        o.value ? (S(), L("button", {
          key: 0,
          class: "wippy-layout-modal-native__close",
          type: "button",
          "aria-label": "Close",
          onClick: d
        }, " × ")) : U("", !0)
      ])) : U("", !0),
      ee("div", Au, [
        Re(On, {
          "panel-id": e.id,
          tree: { direction: "vertical", children: [] },
          manager: e.manager
        }, {
          default: De(() => [
            (S(), pe(mt(e.def.component), io(so(e.def.props ?? {})), null, 16))
          ]),
          _: 1
        }, 8, ["panel-id", "manager"])
      ])
    ], 44, Ou));
  }
}), zu = /* @__PURE__ */ ct(Nu, [["__scopeId", "data-v-c0d44333"]]), Mu = ["aria-label", "data-wippy-panel"], Lu = {
  key: 0,
  class: "wippy-layout-slot__missing"
}, ju = /* @__PURE__ */ Me({
  __name: "LayoutPanelSlot",
  props: {
    slotDef: {},
    direction: {},
    manager: {}
  },
  setup(e) {
    const t = e, n = P(() => t.manager.getLayout().panels[t.slotDef.panel]), o = en(ho, null), r = F(null);
    le(
      () => [r.value, t.slotDef.panel],
      ([c, u], d, p) => {
        !o || !c || (o[u] = c, p(() => {
          o[u] === c && (o[u] = null);
        }));
      },
      { immediate: !0, flush: "post" }
    ), nt(() => {
      if (!o)
        return;
      const c = t.slotDef.panel;
      o[c] === r.value && (o[c] = null);
    });
    const a = P(() => t.slotDef.collapsed ? t.slotDef.collapseSize ?? "0px" : t.slotDef.size ?? "1fr"), s = P(() => ({
      anchorName: ma(t.slotDef.panel)
    })), l = P(() => {
      const c = a.value, u = kn(c), d = {};
      return !u || u.unit === "auto" ? d.flex = "0 0 auto" : u.unit === "fr" ? d.flex = `${u.value || 1} 1 0` : t.slotDef.fixed ? d.flex = `0 0 ${c}` : d.flex = `0 1 ${c}`, t.slotDef.minSize && !t.slotDef.collapsed && (d[t.direction === "horizontal" ? "minWidth" : "minHeight"] = t.slotDef.minSize), t.slotDef.maxSize && (d[t.direction === "horizontal" ? "maxWidth" : "maxHeight"] = t.slotDef.maxSize), d;
    }), i = P(() => n.value?.title ?? "");
    return (c, u) => (S(), L("div", {
      ref_key: "anchorEl",
      ref: r,
      class: Ne(["wippy-layout-slot", [
        e.slotDef.collapsed && "wippy-layout-slot--collapsed",
        e.slotDef.fixed && "wippy-layout-slot--fixed",
        e.slotDef.borderBefore && "wippy-layout-slot--border-before",
        `wippy-layout-slot--${e.direction}`
      ]]),
      style: Be([l.value, s.value]),
      "aria-label": i.value || e.slotDef.panel,
      "data-wippy-panel": e.slotDef.panel
    }, [
      n.value ? U("", !0) : (S(), L("div", Lu, ' Missing panel: "' + Y(e.slotDef.panel) + '" ', 1))
    ], 14, Mu));
  }
}), Ru = /* @__PURE__ */ ct(ju, [["__scopeId", "data-v-c3900a34"]]), Iu = ["data-direction", "data-before-panel", "data-after-panel", "aria-orientation", "tabindex", "aria-disabled", "aria-valuenow", "aria-valuemin", "aria-valuemax"], Du = /* @__PURE__ */ Me({
  __name: "LayoutSplitter",
  props: {
    direction: {},
    before: {},
    after: {},
    beforeEl: {},
    afterEl: {},
    paint: {},
    manager: {}
  },
  setup(e) {
    const t = e, n = F(null), o = F(!1), r = F(!1), a = F(0);
    function s() {
      a.value++;
    }
    let l = null, i = null, c = 0, u = 0, d = 1, p = null, h = null, f = 0, w = 0, C = 0, E = Number.POSITIVE_INFINITY, j = 0, R = Number.POSITIVE_INFINITY;
    function b(g, D) {
      return qc(g);
    }
    function y(g) {
      return !!g && typeof g.panel == "string";
    }
    function _(g) {
      return y(g) ? g.panel : void 0;
    }
    function x() {
      return y(t.before) && !t.before.fixed && !t.before.collapsed ? { slot: t.before, sign: 1 } : y(t.after) && !t.after.fixed && !t.after.collapsed ? { slot: t.after, sign: -1 } : null;
    }
    function v(g) {
      if (g.button !== 0 || !n.value)
        return;
      const D = y(t.before) && !t.before.fixed && !t.before.collapsed, K = y(t.after) && !t.after.fixed && !t.after.collapsed;
      if (D && K && t.beforeEl && t.afterEl) {
        T(g, t.before, t.after);
        return;
      }
      const q = x();
      if (!q)
        return;
      const Q = q.sign === 1 ? t.beforeEl : t.afterEl;
      if (!Q)
        return;
      g.preventDefault(), i = q.slot, l = q.slot.panel, d = q.sign;
      const X = Q.getBoundingClientRect();
      c = t.direction === "horizontal" ? X.width : X.height, u = t.direction === "horizontal" ? g.clientX : g.clientY, o.value = !0, Kn({
        cursor: t.direction === "horizontal" ? "col-resize" : "row-resize",
        captureTarget: n.value,
        pointerId: g.pointerId,
        onMove: (Z) => {
          if (!l || !i)
            return;
          const ne = (t.direction === "horizontal" ? Z.clientX : Z.clientY) - u;
          let B = Math.max(0, c + ne * d);
          const oe = b(i.minSize);
          oe !== null && (B = Math.max(B, oe));
          const ue = b(i.maxSize);
          ue !== null && (B = Math.min(B, ue)), t.manager.resizePanel(l, `${Math.round(B)}px`), s();
        },
        onEnd: () => {
          o.value = !1, l = null, i = null;
        }
      });
    }
    function T(g, D, K) {
      if (!n.value || !t.beforeEl || !t.afterEl)
        return;
      g.preventDefault();
      const q = t.direction === "horizontal", Q = t.beforeEl.getBoundingClientRect(), X = t.afterEl.getBoundingClientRect();
      p = D.panel, h = K.panel, f = q ? Q.width : Q.height, w = q ? X.width : X.height;
      const Z = b(D.minSize, t.beforeEl), ne = b(D.maxSize, t.beforeEl), B = b(K.minSize, t.afterEl), oe = b(K.maxSize, t.afterEl);
      C = Z ?? 0, E = ne ?? Number.POSITIVE_INFINITY, j = B ?? 0, R = oe ?? Number.POSITIVE_INFINITY, u = q ? g.clientX : g.clientY, o.value = !0, r.value = !1;
      const ue = f + w, he = kn(D.size)?.unit === "fr", M = kn(K.size)?.unit === "fr";
      Kn({
        cursor: q ? "col-resize" : "row-resize",
        captureTarget: n.value,
        pointerId: g.pointerId,
        onMove: (I) => {
          if (!p || !h)
            return;
          const z = (q ? I.clientX : I.clientY) - u;
          let H = f + z, W = w - z, me = !1;
          H < C ? (H = C, W = ue - H, me = !0) : H > E && (H = E, W = ue - H, me = !0), W < j ? (W = j, H = ue - W, me = !0) : W > R && (W = R, H = ue - W, me = !0), r.value = me;
          const Te = Math.round(H), ve = Math.round(W);
          he && !M ? t.manager.resizePanel(h, `${ve}px`) : M && !he ? t.manager.resizePanel(p, `${Te}px`) : t.manager.resizePanelPair(p, Te, h, ve), s();
        },
        onEnd: () => {
          o.value = !1, r.value = !1, p = null, h = null;
        }
      });
    }
    function A() {
      const g = y(t.before) ? t.before : y(t.after) ? t.after : null;
      g?.collapsible && (g.collapsed ? t.manager.expandPanel(g.panel) : t.manager.collapsePanel(g.panel), s());
    }
    const V = P(() => !!x()), N = P(() => {
      a.value;
      const g = x();
      if (!g)
        return null;
      const D = g.sign === 1 ? t.beforeEl : t.afterEl;
      if (!D)
        return null;
      const K = D.getBoundingClientRect(), q = t.direction === "horizontal" ? K.width : K.height, Q = b(g.slot.minSize), X = b(g.slot.maxSize);
      return {
        now: Math.round(q),
        min: Q !== null ? Math.round(Q) : void 0,
        max: X !== null ? Math.round(X) : void 0
      };
    });
    function J(g) {
      const D = x();
      if (!D)
        return;
      const K = t.direction === "horizontal";
      let q = 0;
      K ? g.key === "ArrowLeft" ? q = -1 : g.key === "ArrowRight" && (q = 1) : g.key === "ArrowUp" ? q = -1 : g.key === "ArrowDown" && (q = 1);
      const Q = g.key === "Home" || g.key === "End";
      if (q === 0 && !Q)
        return;
      g.preventDefault(), g.stopPropagation();
      const X = D.slot, Z = D.sign === 1 ? t.beforeEl : t.afterEl;
      if (!Z)
        return;
      const ne = Z.getBoundingClientRect(), B = K ? ne.width : ne.height;
      let oe = B;
      if (g.key === "Home") {
        if (X.collapsible) {
          t.manager.collapsePanel(X.panel), s();
          return;
        }
        oe = 0;
      } else if (g.key === "End")
        oe = Number.MAX_SAFE_INTEGER;
      else {
        const M = g.shiftKey ? 32 : 8;
        oe = B + q * M * D.sign;
      }
      const ue = b(X.minSize);
      ue !== null && (oe = Math.max(oe, ue));
      const he = b(X.maxSize);
      he !== null && (oe = Math.min(oe, he)), oe = Math.max(0, Math.round(oe)), t.manager.resizePanel(X.panel, `${oe}px`), s();
    }
    function G() {
      s();
    }
    return (g, D) => (S(), L("div", {
      ref_key: "root",
      ref: n,
      class: Ne(["wippy-layout-splitter", [
        `wippy-layout-splitter--${e.direction}`,
        o.value && "wippy-layout-splitter--dragging",
        r.value && "wippy-layout-splitter--clamped",
        !V.value && "wippy-layout-splitter--locked",
        `wippy-layout-splitter--paint-${e.paint ?? "default"}`
      ]]),
      "data-direction": e.direction,
      "data-before-panel": _(e.before),
      "data-after-panel": _(e.after),
      role: "separator",
      "aria-orientation": e.direction === "horizontal" ? "vertical" : "horizontal",
      tabindex: V.value ? 0 : -1,
      "aria-disabled": V.value ? void 0 : !0,
      "aria-valuenow": N.value?.now,
      "aria-valuemin": N.value?.min,
      "aria-valuemax": N.value?.max,
      onPointerdown: v,
      onDblclick: A,
      onKeydown: J,
      onFocus: G
    }, [...D[0] || (D[0] = [
      ee("span", {
        class: "wippy-layout-splitter__handle",
        "aria-hidden": "true"
      }, [
        ee("svg", {
          width: "11",
          height: "11",
          viewBox: "0 0 24 24",
          focusable: "false"
        }, [
          ee("path", {
            fill: "none",
            stroke: "currentColor",
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M7 8l-4 4l4 4M17 8l4 4l-4 4"
          })
        ])
      ], -1)
    ])], 42, Iu));
  }
}), Bu = /* @__PURE__ */ ct(Du, [["__scopeId", "data-v-72f8e7ce"]]), Vu = /* @__PURE__ */ Me({
  name: "LayoutTree",
  __name: "LayoutTree",
  props: {
    tree: {},
    manager: {},
    nested: { type: Boolean }
  },
  setup(e) {
    const t = e, n = P(() => {
      const u = t.tree.size;
      if (!t.nested || !u)
        return;
      const d = kn(u);
      if (d)
        return d.unit === "auto" ? { flex: "0 0 auto" } : d.unit === "fr" ? { flex: `${d.value || 1} 1 0` } : { flex: `0 0 ${u}` };
    }), o = P(() => t.manager.capabilities.separatorDrag), r = P(() => t.tree.children.filter((u) => !(et(u) && vn(u)))), a = We([]);
    function s(u, d) {
      const p = d && typeof d == "object" && "$el" in d ? d.$el : d;
      a[u] = p ?? null;
    }
    function l(u) {
      return r.value[u] ?? null;
    }
    function i(u) {
      return u && et(u) ? u.dividerBefore ?? "default" : "default";
    }
    function c(u, d) {
      return et(u) ? `slot:${u.panel}` : `tree:${d}:${u.direction}:${u.children.length}`;
    }
    return (u, d) => {
      const p = Dn("LayoutTree", !0);
      return S(), L("div", {
        class: Ne(["wippy-layout-tree", [`wippy-layout-tree--${e.tree.direction}`]]),
        style: Be(n.value)
      }, [
        (S(!0), L($e, null, qe(r.value, (h, f) => (S(), L($e, {
          key: c(h, f)
        }, [
          se(et)(h) ? (S(), pe(Ru, {
            key: 1,
            ref_for: !0,
            ref: (w) => s(f, w),
            "slot-def": h,
            direction: e.tree.direction,
            manager: e.manager
          }, null, 8, ["slot-def", "direction", "manager"])) : (S(), pe(p, {
            key: 0,
            ref_for: !0,
            ref: (w) => s(f, w),
            tree: h,
            manager: e.manager,
            nested: ""
          }, null, 8, ["tree", "manager"])),
          o.value && f < r.value.length - 1 && se(Hc)(l(f), l(f + 1)) ? (S(), pe(Bu, {
            key: 2,
            direction: e.tree.direction,
            before: l(f),
            after: l(f + 1),
            "before-el": a[f] ?? null,
            "after-el": a[f + 1] ?? null,
            paint: i(l(f + 1)),
            manager: e.manager
          }, null, 8, ["direction", "before", "after", "before-el", "after-el", "paint", "manager"])) : U("", !0)
        ], 64))), 128))
      ], 6);
    };
  }
}), Fu = /* @__PURE__ */ ct(Vu, [["__scopeId", "data-v-27c8643f"]]), Hu = ["data-breakpoint"], Wu = {
  class: "wippy-layout-panel-host",
  "aria-hidden": "false"
}, Uu = ["data-wippy-panel-mount", "data-wippy-panel-active", "data-wippy-panel-collapsed", "inert"], qu = /* @__PURE__ */ Me({
  __name: "LayoutManagerView",
  props: {
    manager: {}
  },
  setup(e) {
    const t = e, n = typeof window > "u" || typeof window.HTMLDialogElement < "u";
    function o(M) {
      return M === !1 || !n ? Tu : zu;
    }
    const r = F(null), a = ro(t.manager.getLayout()), s = F("default"), l = P(() => a.value.layouts[s.value] || (s.value !== "default" ? Xc(a.value) : a.value.layouts.default)), i = P(() => {
      const M = /* @__PURE__ */ new Set();
      return Je(l.value, (I) => {
        M.add(I.panel);
      }), M;
    }), c = P(() => {
      const M = {};
      function I(z) {
        for (const H of z.children)
          "panel" in H ? M[H.panel] = {
            borderBefore: H.borderBefore === !0,
            direction: z.direction
          } : I(H);
      }
      return I(l.value), M;
    }), u = P(() => Object.keys(a.value.panels)), d = P(() => {
      const M = [];
      return Je(l.value, (I) => {
        vn(I) && M.push(I);
      }), M;
    }), p = P(() => {
      for (const M of d.value)
        if (a.value.panels[M.panel]?.drawerOpen)
          return !0;
      return !1;
    }), h = P(() => {
      const M = /* @__PURE__ */ new Set();
      for (const I of d.value)
        a.value.panels[I.panel]?.drawerOpen && M.add(I.panel);
      return M;
    }), f = P(() => {
      const M = /* @__PURE__ */ new Set();
      return Je(l.value, (I) => {
        (!vn(I) || h.value.has(I.panel)) && M.add(I.panel);
      }), M;
    });
    function w(M) {
      return i.value.has(M) && !f.value.has(M);
    }
    function C() {
      for (const M of d.value)
        a.value.panels[M.panel]?.drawerOpen && t.manager.closeDrawer(M.panel);
    }
    const E = We({});
    ao(ho, E);
    const j = We({});
    function R(M) {
      if (!i.value.has(M))
        return !1;
      const I = j[M];
      return !!I && I.measured && !I.visible;
    }
    function b(M) {
      return R(M) || w(M);
    }
    const y = F(null), _ = /* @__PURE__ */ new WeakMap();
    function x(M) {
      const I = E[M], z = r.value;
      if (!I || !z)
        return { left: 0, top: 0, width: 0, height: 0, visible: !1, measured: !1 };
      const H = I.getBoundingClientRect(), W = z.getBoundingClientRect();
      return {
        left: H.left - W.left,
        top: H.top - W.top,
        width: H.width,
        height: H.height,
        // Zero-sized means collapsed; see `collapsedToNothing`. A closed drawer's
        // anchor keeps its real size, so it is hidden by `closedDrawer` instead.
        visible: H.width > 0 && H.height > 0,
        measured: !0
      };
    }
    function v(M) {
      j[M] = x(M);
    }
    function T() {
      for (const M of Object.keys(E))
        v(M);
    }
    le(
      () => Object.entries(E).map(([M, I]) => `${M}:${I ? "1" : "0"}`).join(","),
      () => {
        const M = y.value;
        if (M)
          for (const [I, z] of Object.entries(E))
            z ? (_.get(z) !== I && (_.set(z, I), M.observe(z)), v(I)) : j[I] = { left: 0, top: 0, width: 0, height: 0, visible: !1, measured: !1 };
      },
      { flush: "post" }
    );
    const A = P(() => Object.entries(a.value.floating ?? {})), V = P(() => Object.entries(a.value.modals ?? {}));
    let N = null, J = null, G = null, g = 0, D = 0, K = !1;
    function q(M) {
      const I = Kc(M, a.value);
      I !== s.value && (s.value = I, t.manager.setActiveBreakpoint(I, M)), X(M);
    }
    function Q(M) {
      D = M, !g && (g = requestAnimationFrame(() => {
        g = 0, q(D);
      }));
    }
    function X(M) {
      if (K)
        return;
      const { layouts: I, breakpoints: z } = a.value, H = z?.sm ?? 640;
      M < H && !I.sm && (K = !0, console.warn(
        `[@wippy-fe/layout] Container width (${Math.round(M)}px) is below the "sm" breakpoint threshold (${H}px) but no layouts.sm is declared. Falling back to deriveMobileLayout (single-slot). Declare a layouts.sm entry to take control of the narrow-viewport rendering.`
      ));
    }
    function Z() {
      T();
    }
    const ne = We({});
    let B;
    function oe(M, I) {
      ne[M] = I && I.nodeType === 1 ? I : null;
    }
    function ue(M) {
      const I = ne[`panel:${M}`], z = I?.getRootNode()?.activeElement;
      z instanceof HTMLElement && I?.contains(z) && z.blur();
    }
    le(h, (M, I) => {
      for (const z of I)
        w(z) && ue(z);
    });
    function he() {
      if (!r.value)
        return;
      const M = /* @__PURE__ */ new Map();
      Je(l.value, (W) => M.set(W.panel, W));
      const I = Object.entries(a.value.panels).map(([W, me]) => ({
        id: W,
        element: ne[`panel:${W}`],
        title: me.title || void 0,
        active: f.value.has(W),
        collapsed: M.get(W)?.collapsed === !0,
        drawer: !!(M.get(W) && vn(M.get(W))),
        floating: !1,
        modal: !1,
        placeholder: !ne[`panel:${W}`]
      }));
      for (const W of ["floating", "modals"])
        for (const [me, Te] of Object.entries(a.value[W] ?? {})) {
          const ve = ne[`${W}:${me}`];
          I.push({ id: me, element: ve, title: Te.title || void 0, active: !0, collapsed: !1, drawer: !1, floating: W === "floating", modal: W === "modals", placeholder: !ve });
        }
      for (const W of t.manager.getRegisteredModals())
        a.value.modals?.[W.id] || I.push({ id: W.id, title: W.title, active: !1, collapsed: !1, drawer: !1, floating: !1, modal: !0, placeholder: !0 });
      const z = { panels: I, breakpoint: s.value };
      if (B) {
        B.update(z);
        return;
      }
      const H = r.value.ownerDocument.defaultView?.__WIPPY_APP_API__?.attention;
      H?.enabled && H.registerLayoutProvider && (B = H.registerLayoutProvider({ ...z, root: r.value }));
    }
    return le([a, s, l, () => Object.entries(ne)], he, { flush: "post" }), At(() => {
      he(), typeof ResizeObserver < "u" && (y.value = new ResizeObserver((M) => {
        for (const I of M) {
          const z = _.get(I.target);
          z && v(z);
        }
      })), window.addEventListener("resize", Z), N = t.manager.on("change", (M) => {
        a.value = M, queueMicrotask(T);
      }), J = t.manager.on("breakpoint", ({ name: M }) => {
        s.value !== M && (s.value = M);
      }), t.manager.activeBreakpoint !== s.value && (s.value = t.manager.activeBreakpoint), r.value && typeof ResizeObserver < "u" && (G = new ResizeObserver((M) => {
        const I = M[0];
        I && Q(I.contentRect.width);
      }), G.observe(r.value), q(r.value.getBoundingClientRect().width));
    }), nt(() => {
      B?.dispose(), B = void 0, N?.(), J?.(), G?.disconnect(), y.value?.disconnect(), window.removeEventListener("resize", Z), g && cancelAnimationFrame(g);
    }), (M, I) => (S(), L("div", {
      ref_key: "root",
      ref: r,
      class: "wippy-layout-manager-view",
      "data-breakpoint": s.value
    }, [
      Re(Fu, {
        tree: l.value,
        manager: e.manager
      }, null, 8, ["tree", "manager"]),
      ee("div", Wu, [
        (S(!0), L($e, null, qe(u.value, (z) => (S(), L("div", {
          key: z,
          ref_for: !0,
          ref: (H) => oe(`panel:${z}`, H),
          class: Ne(["wippy-layout-panel-mount", [
            c.value[z]?.borderBefore && "wippy-layout-panel-mount--border-before",
            c.value[z] && `wippy-layout-panel-mount--${c.value[z].direction}`,
            h.value.has(z) && "wippy-layout-panel-mount--drawer-open"
          ]]),
          "data-wippy-panel-mount": z,
          "data-wippy-panel-active": i.value.has(z) ? "true" : "false",
          "data-wippy-panel-collapsed": R(z) ? "true" : void 0,
          inert: b(z) ? !0 : void 0,
          style: Be(i.value.has(z) ? {
            display: "flex",
            left: `${j[z]?.left ?? 0}px`,
            top: `${j[z]?.top ?? 0}px`,
            width: `${j[z]?.width ?? 0}px`,
            height: `${j[z]?.height ?? 0}px`,
            // Nothing to paint, so hide it rather than leave its content
            // focusable. Same treatment as the inactive branch below; see
            // `collapsedToNothing`. A descendant can set its own `visibility`
            // and `pointer-events`, and this mount sits over other panels,
            // so `clip-path` and `inert` cover the whole subtree. Hidden
            // content still counts as scrollable overflow, so the mount also
            // bounds it instead of keeping `overflow: visible`.
            visibility: b(z) ? "hidden" : void 0,
            pointerEvents: b(z) ? "none" : void 0,
            clipPath: b(z) ? "inset(100%)" : void 0,
            overflow: b(z) ? "clip" : void 0,
            // Only the open drawer is promoted (over its anchor at 900).
            // Inline mounts stay `auto`: `position: absolute` + a numeric
            // z-index makes a stacking context, trapping the panel's own
            // popovers inside its rect.
            zIndex: h.value.has(z) ? "901" : void 0
          } : {
            display: "flex",
            visibility: "hidden",
            pointerEvents: "none",
            left: "-9999px",
            top: "0",
            width: "0",
            height: "0"
          })
        }, [
          Re(On, {
            "panel-id": z,
            tree: l.value,
            manager: e.manager,
            presented: f.value.has(z)
          }, {
            default: De(() => [
              (S(), pe(mt(a.value.panels[z].component), ye({ ref_for: !0 }, a.value.panels[z].props ?? {}, { class: "wippy-layout-slot__content" }), null, 16))
            ]),
            _: 2
          }, 1032, ["panel-id", "tree", "manager", "presented"])
        ], 14, Uu))), 128))
      ]),
      (S(!0), L($e, null, qe(d.value, (z) => (S(), pe(cu, {
        key: `drawer:${z.panel}`,
        "slot-def": z,
        manager: e.manager
      }, null, 8, ["slot-def", "manager"]))), 128)),
      p.value ? (S(), L("div", {
        key: 0,
        class: "wippy-layout-drawer-backdrop",
        role: "presentation",
        onClick: C
      })) : U("", !0),
      (S(), pe(Vt, { to: "body" }, [
        (S(!0), L($e, null, qe(A.value, ([z, H], W) => (S(), pe(yu, {
          id: z,
          key: `floating:${z}`,
          "attention-element": (me) => oe(`floating:${z}`, me),
          def: H,
          manager: e.manager,
          "stack-index": W
        }, null, 8, ["id", "attention-element", "def", "manager", "stack-index"]))), 128))
      ])),
      (S(), pe(Vt, { to: "body" }, [
        (S(!0), L($e, null, qe(V.value, ([z, H], W) => (S(), pe(mt(o(H.useNativeDialog)), {
          id: z,
          key: `modal:${z}`,
          "attention-element": (me) => oe(`modals:${z}`, me),
          def: H,
          manager: e.manager,
          "stack-index": W
        }, null, 8, ["id", "attention-element", "def", "manager", "stack-index"]))), 128))
      ]))
    ], 8, Hu));
  }
}), Ju = /* @__PURE__ */ ct(qu, [["__scopeId", "data-v-6b407cbf"]]), Sa = 240;
function Yu(e, t) {
  const n = {};
  for (const o of e)
    n[o] = { component: t, props: { tileId: o } };
  return n;
}
function Ku(e, t) {
  const n = JSON.parse(JSON.stringify(e));
  return {
    layouts: n.layouts,
    ...n.breakpoints ? { breakpoints: n.breakpoints } : {},
    panels: t
  };
}
function tt(e) {
  return Array.isArray(e.children);
}
function Zt(e) {
  if (!e) return null;
  const t = /^(\d+(?:\.\d+)?)px$/.exec(e.trim());
  return t ? Number(t[1]) : null;
}
function Xu(e, t) {
  if (t === "vertical") {
    const n = Zt(e.size);
    if (n !== null) return n;
    const o = tt(e) ? Xn(e) : 0;
    return Math.max(o, Sa);
  }
  return tt(e) ? Xn(e) : 0;
}
function Xn(e) {
  const t = e.children.map((n) => Xu(n, e.direction));
  return e.direction === "vertical" ? t.reduce((n, o) => n + o, 0) : t.reduce((n, o) => Math.max(n, o), 0);
}
function Gu(e, t) {
  if (!e) return 0;
  const n = e.layouts[t] ?? e.layouts.default;
  if (!n || n.children.length === 0) return 0;
  const o = Xn(n);
  return o > 0 ? o : Sa;
}
const Qu = { x: 44, y: 68, padding: 10 }, $a = 0, Zu = 320;
function ed(e) {
  return Zu + e.x;
}
function td(e) {
  const t = e?.x, n = e?.y, o = e?.padding ?? 0;
  return typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || !Number.isFinite(o) || o < 0 || t < 2 * ($a + o) || n < t ? { ...Qu } : e?.padding === void 0 ? { x: t, y: n } : { x: t, y: n, padding: o };
}
function nd(e) {
  return (e.x - 2 * ($a + (e.padding ?? 0))) / 2;
}
function od(e) {
  return e.y - e.x;
}
function rd(e, t) {
  const n = t?.medium, o = t?.expanded, r = typeof n == "number" && Number.isFinite(n) && n > 0;
  return typeof o == "number" && Number.isFinite(o) && o > (r ? n : 0) && e >= o ? "expanded" : r && e >= n ? "medium" : "compact";
}
function ad(e, t) {
  if (e.breakpoints && Object.keys(e.breakpoints).length > 0)
    return e;
  const n = {};
  for (const [o, r] of Object.entries(t ?? {}))
    typeof r == "number" && Number.isFinite(r) && r > 0 && o in e.layouts && (n[o] = r);
  return Object.keys(n).length > 0 ? { ...e, breakpoints: n } : e;
}
const id = 1e4, sd = 6e4, Rn = 15e3, ld = 10, cd = /* @__PURE__ */ new Set(["ready", "empty", "denied", "error"]);
function lr(e) {
  return cd.has(e);
}
function go(e, t = "loading-component") {
  return {
    requestId: e,
    status: t,
    settled: !1,
    timedOutWhileComputing: !1,
    errorCode: null,
    errorMessage: null,
    errorField: null,
    computedAt: null,
    dataAsOf: null,
    dataAsOfBasis: null,
    updatedAt: null,
    live: null,
    sourceTitle: null,
    stale: !1,
    completeness: null,
    warnings: [],
    hasData: !1,
    missingInputs: []
  };
}
function cr(e, t, n) {
  const o = go(t, n);
  return e && (o.computedAt = e.computedAt, o.dataAsOf = e.dataAsOf, o.dataAsOfBasis = e.dataAsOfBasis, o.updatedAt = e.updatedAt, o.live = n === "loading" ? e.live : null, o.sourceTitle = e.sourceTitle, o.hasData = e.hasData && n === "loading"), o;
}
function ud(e) {
  return e === "source" || e === "live_read" || e === "fetched" ? e : null;
}
function dd(e) {
  if (!Array.isArray(e))
    return [];
  const t = [];
  for (const n of e) {
    if (t.length >= ld)
      break;
    if (!n || typeof n != "object")
      continue;
    const { code: o, message: r } = n;
    typeof r != "string" || r.trim() === "" || t.push({ code: typeof o == "string" ? o : "", message: r.trim() });
  }
  return t;
}
function Gn(e) {
  return e.dataAsOf ?? e.computedAt;
}
function pd(e) {
  return e.updatedAt ?? (e.dataAsOfBasis === "source" ? e.computedAt : null) ?? Gn(e);
}
function Ca(e, t) {
  const n = Math.max(0, Math.floor((t - e) / 6e4));
  return n === 0 ? "just now" : n < 60 ? `${n} min ago` : `${Math.floor(n / 60)} h ago`;
}
function fd(e) {
  switch (e) {
    case "source":
      return "Data as of";
    case "live_read":
      return "Live data, read";
    default:
      return "Updated";
  }
}
function hd(e) {
  switch (e) {
    case "source":
      return "the source gave the data time";
    case "live_read":
      return "the data was read from its source at that time";
    case "fetched":
      return "the time that the data was fetched";
    default:
      return "";
  }
}
function md(e, t) {
  if (!t || t.request_id !== e.requestId || e.status === "incompatible")
    return e;
  const n = t.status;
  if (n !== "loading" && n !== "refreshing" && n !== "computing" && !lr(n))
    return e;
  const o = t.data_as_of === void 0 && t.computed_at !== void 0 && t.computed_at !== e.computedAt;
  return {
    ...e,
    status: n,
    settled: e.settled || lr(n),
    timedOutWhileComputing: !1,
    errorCode: t.error?.code ?? null,
    errorMessage: t.error?.message ?? null,
    errorField: t.error?.field ?? null,
    computedAt: t.computed_at ?? e.computedAt,
    dataAsOf: t.data_as_of ?? (o ? null : e.dataAsOf),
    // The basis belongs to the time that came with it. A new time without a basis (an older tile package) has none.
    dataAsOfBasis: t.data_as_of_basis !== void 0 || t.data_as_of || o ? ud(t.data_as_of_basis) : e.dataAsOfBasis,
    updatedAt: t.updated_at ?? (t.data_as_of || o ? null : e.updatedAt),
    live: typeof t.live == "boolean" ? t.live : null,
    sourceTitle: t.source_title ?? e.sourceTitle,
    stale: t.stale === !0,
    completeness: t.completeness ?? null,
    warnings: dd(t.warnings),
    // A tile that predates `has_data` shows data while it refreshes; one that does not say is taken to show none.
    hasData: typeof t.has_data == "boolean" ? t.has_data : n === "refreshing",
    missingInputs: Array.isArray(t.missing_inputs) ? t.missing_inputs.filter((r) => typeof r == "string") : []
  };
}
function Ta(e) {
  return e === "computing" ? sd : id;
}
function gd(e, t) {
  return t + Ta(e);
}
function Oa(e) {
  return !e.settled && e.status !== "timeout" && e.status !== "load-failed" && e.status !== "incompatible";
}
function vd(e, t) {
  return e.requestId !== t || !Oa(e) ? e : { ...e, status: "timeout", timedOutWhileComputing: e.status === "computing" };
}
function bd(e, t, n) {
  return e.requestId !== t ? e : { ...e, status: "load-failed", live: null, errorCode: "component_load_failed", errorMessage: n };
}
function ur(e, t) {
  return {
    ...go(e, "incompatible"),
    settled: !0,
    errorCode: "incompatible_tile",
    errorMessage: t
  };
}
function Pa(e) {
  const t = (o) => o === "replace" ? "replace" : "keep", n = e?.state_display ?? {};
  return { refreshing: t(n.refreshing), computing: t(n.computing), error: t(n.error) };
}
const yd = /* @__PURE__ */ new Set(["load-failed", "timeout", "incompatible", "loading-component"]);
function wd(e, t, n) {
  const o = e.status;
  if (yd.has(o))
    return { panel: o, mark: null, bar: o === "loading-component" };
  if (n)
    return { panel: null, mark: null, bar: !1 };
  const r = o === "loading" || o === "refreshing" || o === "computing";
  switch (o) {
    case "ready":
      return { panel: null, mark: null, bar: !1 };
    case "denied":
    case "empty":
      return { panel: o, mark: null, bar: !1 };
    case "loading":
      return e.hasData ? dr("refreshing", t) : { panel: "loading", mark: null, bar: r };
    case "refreshing":
    case "computing":
    case "error":
      return e.hasData ? dr(o, t) : { panel: o === "refreshing" ? "loading" : o, mark: null, bar: r };
    default:
      return { panel: null, mark: null, bar: !1 };
  }
}
function dr(e, t) {
  const n = e !== "error";
  return t[e] === "replace" ? { panel: e, mark: null, bar: n } : { panel: null, mark: e, bar: n };
}
function _d(e) {
  return e.panel !== null;
}
function xd(e = "r") {
  let t = 0;
  return {
    next(n) {
      return t += 1, `${e}${t}:${n}`;
    }
  };
}
function pr(e) {
  const t = /^[^0-9]*(\d+):/.exec(e);
  return t ? Number(t[1]) : -1;
}
const kd = "action-done", Sd = /^(\d{4})-(\d{2})-(\d{2})$/;
function Ie(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function vo(e) {
  const t = {};
  for (const [n, o] of Object.entries(e ?? {}))
    t[n] = o.default ?? null;
  return t;
}
function $d(e) {
  const t = Sd.exec(e);
  if (!t)
    return !1;
  const [n, o, r] = [Number(t[1]), Number(t[2]), Number(t[3])], a = new Date(Date.UTC(n, o - 1, r));
  return a.getUTCFullYear() === n && a.getUTCMonth() === o - 1 && a.getUTCDate() === r;
}
function Ea(e, t) {
  if (!e)
    return !1;
  switch (e.type) {
    case "select":
      return t === null || typeof t == "string";
    case "date":
      return t === null || typeof t == "string" && $d(t);
    case "string":
      return typeof t == "string";
    case "number":
      return typeof t == "number" && Number.isFinite(t);
    case "boolean":
      return typeof t == "boolean";
    default:
      return !1;
  }
}
function Cd(e, t) {
  if (!e || !Number.isInteger(t) || t < 0)
    return null;
  const n = e.replace(/^\//, "").split("/")[t];
  if (n === void 0 || n === "")
    return null;
  try {
    return decodeURIComponent(n);
  } catch {
    return null;
  }
}
function Td(e, t) {
  return e === "number" ? t.trim() === "" ? t : Number(t) : e === "boolean" ? t === "true" ? !0 : t === "false" ? !1 : t : t;
}
function Qn(e, t) {
  const n = {};
  for (const [o, r] of Object.entries(e ?? {})) {
    if (typeof r.from_path != "number")
      continue;
    const a = Cd(t, r.from_path);
    if (a === null)
      continue;
    const s = Td(r.type, a);
    Ea(r, s) && (n[o] = s);
  }
  return n;
}
function Od(e, t = "", n = {}) {
  const o = { ...vo(e), ...Qn(e, t) };
  for (const r of Object.keys(o))
    Ie(n, r) && (o[r] = n[r]);
  return o;
}
function Aa(e, t) {
  return [.../* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)])].filter((o) => !Object.is(e[o] ?? null, t[o] ?? null));
}
function Pd(e, t, n, o) {
  const r = Qn(e, t), a = Qn(e, n), s = { ...o };
  for (const l of Aa(r, a))
    Reflect.deleteProperty(s, l);
  return s;
}
function fr(e, t, n) {
  const o = vo(e), r = { ...t };
  for (const a of n ?? Object.keys(o))
    Ie(o, a) && (r[a] = o[a]);
  return r;
}
function Ed(e, t, n = {}) {
  const o = vo(e), r = [];
  for (const [a, s] of Object.entries(e ?? {})) {
    const l = t[a] ?? null;
    if (Object.is(l, o[a]) || s.type === "select" && l === null)
      continue;
    const i = n[a], c = i && Ie(i, String(l)) ? i[String(l)] : String(l);
    r.push({ name: a, label: s.label || a, value: l, text: c });
  }
  return r;
}
function Ad(e, t, n) {
  if (e?.tile !== "control.select" || !e.param || !t || n.request_id !== t || n.name !== "options")
    return null;
  const o = n.detail, r = o !== null && typeof o == "object" ? o.options : null;
  return !Array.isArray(r) || !r.every((a) => a !== null && typeof a == "object" && typeof a.value == "string" && typeof a.label == "string") ? null : { param: e.param, labels: Object.fromEntries(r.map((a) => [a.value, a.label])) };
}
function Nd(e, t, n, o) {
  const r = n !== null && typeof n == "object" ? n : {}, a = {}, s = (c, u) => {
    o && Ie(o, c) && Ea(o[c], u) && (a[c] = u);
  };
  if (e.param && t === "change")
    return Ie(r, "value") && s(e.param, r.value), a;
  const l = e.on && Ie(e.on, t) ? e.on[t] : void 0, i = l !== null && typeof l == "object" ? l.set : void 0;
  if (i === null || typeof i != "object")
    return a;
  for (const [c, u] of Object.entries(i)) {
    if (u === null || typeof u != "object")
      continue;
    const d = u.$event;
    typeof d == "string" && Ie(r, d) && s(c, r[d]);
  }
  return a;
}
function zd(e, t, n, o) {
  return !e || !n || typeof n.name != "string" ? {} : !t || n.request_id !== t ? {} : Nd(e, n.name, n.detail, o);
}
function Md(e, t, n) {
  if (typeof n != "string")
    return !1;
  if (n === t)
    return !0;
  const o = pr(n);
  return o >= 0 && o < pr(t) && n.endsWith(`:${e}`);
}
function Ld(e, t, n, o) {
  const r = Ie(e, t) ? e[t] : void 0;
  if (!r || !o || o.name !== kd)
    return {};
  if (!n || !Md(t, n, o.request_id))
    return {};
  const a = o.detail !== null && typeof o.detail == "object" ? o.detail : {};
  if (a.status !== "done" || typeof a.action != "string")
    return {};
  const s = r.actions && Ie(r.actions, a.action) ? r.actions[a.action] : void 0, l = new Set((s?.refreshes ?? []).filter((c) => typeof c == "string"));
  if (l.size === 0)
    return {};
  const i = {};
  for (const [c, u] of Object.entries(e)) {
    const d = Object.entries(u.data ?? {}).filter(([, p]) => l.has(p.point)).map(([p]) => p);
    d.length > 0 && (i[c] = d);
  }
  return i;
}
function jd(e) {
  if (e === null || typeof e != "object" || Array.isArray(e))
    return !1;
  const t = Object.keys(e);
  return t.length === 1 && t[0] === "$param" && typeof e.$param == "string";
}
function Zn(e, t) {
  return jd(e) ? Ie(t, e.$param) ? t[e.$param] : null : Array.isArray(e) ? e.map((n) => Zn(n, t)) : e !== null && typeof e == "object" ? Object.fromEntries(
    Object.entries(e).map(([n, o]) => [n, Zn(o, t)])
  ) : e;
}
function Na(e) {
  if (e === null || typeof e != "object" || Array.isArray(e))
    return !1;
  const t = e;
  if (typeof t.$param != "string")
    return !1;
  const n = Object.keys(t);
  return n.length === 1 || n.length === 2 && t.when_empty === "no_rows";
}
function Ot(e, t) {
  if (Na(e)) {
    t.add(e.$param);
    return;
  }
  if (Array.isArray(e)) {
    for (const n of e) Ot(n, t);
    return;
  }
  if (e !== null && typeof e == "object")
    for (const n of Object.values(e)) Ot(n, t);
}
function Rd(e) {
  const t = /* @__PURE__ */ new Set();
  return Ot(e, t), [...t].sort();
}
function Id(e) {
  if (!e || !Ie(e, "query"))
    return !1;
  const t = e.query;
  if (t === null || typeof t != "object" || Na(t))
    return !1;
  const n = /* @__PURE__ */ new Set();
  return Ot(t, n), n.size > 0;
}
function za(e, t) {
  const n = {};
  for (const o of e)
    n[o] = Ie(t, o) ? t[o] ?? null : null;
  return n;
}
function Dd(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of Object.values(e.data ?? {}))
    Ot(n.args, t);
  return t;
}
function Bd(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of Object.values(e.data ?? {}))
    Ot(n.args, t);
  return [...t].sort();
}
function Vd(e, t) {
  return Dd(e).has(t);
}
function Fd(e, t) {
  return Object.entries(e).filter(([, n]) => t.some((o) => Vd(n, o))).map(([n]) => n);
}
function Hd(e) {
  return Object.keys(e?.data ?? {});
}
function Ma(e, t, n) {
  const o = t[n];
  if (!o)
    return [];
  const r = Hd(o);
  if (r.length === 0)
    return [];
  const a = e[n] ?? (e[n] = {});
  for (const s of r)
    a[s] = (a[s] ?? 0) + 1;
  return r;
}
function Wd(e, t) {
  const n = {};
  for (const o of Object.keys(t)) {
    const r = Ma(e, t, o);
    r.length > 0 && (n[o] = r);
  }
  return n;
}
function Ud(e, t) {
  const n = t?.options?.label;
  return typeof n == "string" && n.trim() !== "" ? n.trim() : e;
}
const qd = /^[a-z][a-z0-9_]*$/, Jd = /^[a-z][a-z0-9-]{0,40}$/;
function Yd(e, t) {
  return typeof e != "string" || e.length > 40 || !qd.test(e) ? { name: "card", base: "card" } : { name: e, base: t === "plain" ? "plain" : "card" };
}
function La(e, t) {
  return typeof e == "string" && Jd.test(e) ? e : typeof t == "string" && t !== "" ? t.replace(/_/g, "-") : void 0;
}
const hr = "dash-outline-request", Kd = 1, Xd = 12 * 1024, Gd = [
  "--p-text-color",
  "--p-text-muted-color",
  "--p-primary-color",
  "--p-primary-contrast-color",
  "--p-content-border-color",
  "--p-content-background",
  "--dash-status-good",
  "--dash-status-bad",
  "--dash-status-warning",
  "--dash-status-info",
  "--dash-status-neutral"
], eo = /^[\w-]+$/, Qd = new TextEncoder();
function Zd(e) {
  return Qd.encode(JSON.stringify(e)).length;
}
function ja(e) {
  const t = e.trim(), n = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(t);
  if (n) {
    const r = n[4] === void 0 ? 1 : n[4].endsWith("%") ? Number.parseFloat(n[4]) / 100 : Number(n[4]);
    return [Number(n[1]), Number(n[2]), Number(n[3]), r];
  }
  const o = /^color\(\s*srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\s*\)$/.exec(t);
  if (o) {
    const r = o[4] === void 0 ? 1 : o[4].endsWith("%") ? Number.parseFloat(o[4]) / 100 : Number(o[4]);
    return [Math.round(Number(o[1]) * 255), Math.round(Number(o[2]) * 255), Math.round(Number(o[3]) * 255), r];
  }
  return null;
}
function $n(e) {
  if (/^#[\da-f]{3,8}$/i.test(e.trim()))
    return e.trim().toLowerCase();
  const t = ja(e);
  if (!t)
    return e.replace(/\s+/g, "");
  const [n, o, r, a] = t, s = (l) => Math.max(0, Math.min(255, Math.round(l))).toString(16).padStart(2, "0");
  return `#${s(n)}${s(o)}${s(r)}${a < 1 ? s(a * 255) : ""}`;
}
function ep(e) {
  return (ja(e)?.[3] ?? 1) === 0;
}
function tp(e) {
  const t = e.createElement("canvas").getContext("2d");
  return (n) => {
    if (!t || n === "")
      return null;
    t.fillStyle = "#000000", t.fillStyle = n;
    const o = t.fillStyle;
    return t.fillStyle = "#ffffff", t.fillStyle = n, o === t.fillStyle ? o : null;
  };
}
function np(e, t) {
  const n = /* @__PURE__ */ new Map(), o = getComputedStyle(e);
  for (const r of Gd) {
    const a = t(o.getPropertyValue(r).trim());
    a !== null && !n.has($n(a)) && n.set($n(a), r);
  }
  return n;
}
function Ra(e) {
  return String(Math.round(e * 10) / 10);
}
function mr(e) {
  const t = e.map((s) => /^-?[\d.]+px$/.test(s) ? Ra(Number.parseFloat(s)) : s), [n, o, r, a] = t;
  if (t.length === 4) {
    if (n === o && o === r && r === a)
      return n;
    if (n === r && o === a)
      return `${n} ${o}`;
    if (o === a)
      return `${n} ${o} ${r}`;
  }
  return t.join(" ");
}
function gr(e) {
  const t = getComputedStyle(e);
  return {
    colour: $n(t.color),
    background: ep(t.backgroundColor) ? "" : $n(t.backgroundColor),
    size: Number.parseFloat(t.fontSize) || 0,
    weight: t.fontWeight,
    radius: (() => {
      const n = [t.borderTopLeftRadius, t.borderTopRightRadius, t.borderBottomRightRadius, t.borderBottomLeftRadius];
      return n.every((o) => /^0(px|%)?$/.test(o)) ? "" : mr(n);
    })(),
    padding: (() => {
      const n = [t.paddingTop, t.paddingRight, t.paddingBottom, t.paddingLeft];
      return n.every((o) => /^0(px)?$/.test(o)) ? "" : mr(n);
    })()
  };
}
function op(e, t, n) {
  const o = [];
  return e.colour !== t.colour && o.push(`c=${n.get(e.colour) ?? e.colour}`), e.background !== "" && e.background !== t.background && o.push(`bg=${n.get(e.background) ?? e.background}`), (e.size !== t.size || e.weight !== t.weight) && o.push(`fs=${Ra(e.size)}/${e.weight}`), e.radius !== "" && e.radius !== t.radius && o.push(`r=${e.radius}`), e.padding !== "" && e.padding !== t.padding && o.push(`p=${e.padding}`), o.join(" ");
}
function rp(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const o of (e.getAttribute("exportparts") ?? "").split(",")) {
    const [r, a = r] = o.split(":").map((s) => s.trim());
    r && eo.test(r) && eo.test(a) && n.set(r, [...n.get(r) ?? [], a]);
  }
  return (o) => (n.get(o) ?? []).flatMap(t);
}
function vr(e) {
  return e.assignedSlot ?? e.parentElement ?? e.parentNode?.host ?? null;
}
function ap(e, t) {
  for (let n = vr(t); n; n = vr(n))
    if (n === e)
      return !0;
  return !1;
}
function to(e) {
  return `${e.heads.join("+")}|${e.style}|${e.note}|${e.count}[${e.children.map(to).join(",")}]`;
}
function Ia(e) {
  const t = [];
  for (const n of e) {
    n.children = Ia(n.children);
    const o = t[t.length - 1];
    o && to({ ...o, count: 1 }) === to({ ...n, count: 1 }) ? o.count += n.count : t.push(n);
  }
  return t;
}
function ip(e, t, n) {
  const o = e.shadowRoot;
  if (!o || t.size === 0)
    return [];
  const r = Array.from(o.children).find((d) => d.localName !== "style" && !d.hasAttribute("part")) ?? e, a = np(r, n);
  let s;
  const l = /* @__PURE__ */ new Map([[o, (d) => [d]]]), i = /* @__PURE__ */ new Map(), c = [], u = [];
  for (const { element: d } of Le(e, !1, !0)) {
    if (d === e)
      continue;
    const p = d.getRootNode(), h = l.get(p);
    if (!h)
      continue;
    const f = d.shadowRoot;
    f && l.set(f, rp(d, h));
    const w = [...new Set((d.getAttribute("part") ?? "").split(/\s+/).filter((R) => eo.test(R)).flatMap(h).filter((R) => t.has(R)))];
    if (w.length === 0 && !f)
      continue;
    for (; u.length > 0 && !ap(u[u.length - 1].element, d); )
      u.pop();
    const C = u[u.length - 1], E = gr(d), j = {
      heads: w.length > 0 ? w.map((R) => `::part(${R})`) : [`nested ${d.localName}`],
      style: w.length > 0 ? op(E, C?.look ?? (s ??= gr(r)), a) : "",
      note: "",
      children: [],
      count: 1
    };
    if (w.length > 0)
      for (let R = p; R !== o; ) {
        const b = i.get(R);
        if (!b)
          break;
        b.holds = !0, R = b.element.getRootNode();
      }
    f && i.set(f, { node: j, element: d, holds: !1 }), (C?.node.children ?? c).push(j), u.push({ element: d, node: j, look: E });
  }
  for (const { node: d, element: p, holds: h } of i.values())
    h || (d.note = d.heads[0].startsWith("::part") ? `no parts inside (${p.localName})` : "no parts inside");
  return Ia(c);
}
function Da(e, t) {
  return e.flatMap((n) => {
    const o = "  ".repeat(t);
    return [...n.heads.map((a) => `${o}${[a, n.count > 1 ? `×${n.count}` : "", n.style, n.note].filter(Boolean).join(" ")}`), ...Da(n.children, t + 1)];
  });
}
function bn(e) {
  return e.replace(/[\u0000-\u001f\u007f]/g, " ");
}
function br(e) {
  return `"${bn(e).replace(/[\\"]/g, "\\$&")}"`;
}
function sp(e, t, n, o, r) {
  const a = e.getAttribute("data-tile-id") ?? "", s = e.getAttribute("data-tile-name") || a, l = e.getAttribute("data-tile-type") || "tile", i = e.classList.contains("frame--inline") || e.closest("[data-header-controls]") !== null, c = e.querySelector(".frame__tile")?.firstElementChild ?? null, u = (t.get(s) ?? 0) > 1 || bn(s) !== s, d = u ? `[data-tile-id=${br(a)}]` : `[data-tile-name=${br(s)}]`, p = bn(s).replace(/\s+/g, "_"), h = `${i ? "header" : "tile"} ${p} ${l} ${c ? `${d} ${c.localName}` : d}`, f = c ? Da(ip(c, new Set(o[a]?.css_parts ?? []), r), 1) : [], w = `${l}
${f.join(`
`)}`, C = f.length > 0 ? n.get(w) : void 0;
  return C !== void 0 ? `${h} same as ${C}` : (f.length > 0 && n.set(w, u ? bn(a).replace(/\s+/g, "_") : p), [h, ...f].join(`
`));
}
function lp(e, t, n = {}) {
  const o = Array.from(e.querySelectorAll(".frame[data-tile-id]")), r = /* @__PURE__ */ new Map();
  for (const u of o) {
    const d = u.getAttribute("data-tile-name") || u.getAttribute("data-tile-id") || "";
    r.set(d, (r.get(d) ?? 0) + 1);
  }
  const a = /* @__PURE__ */ new Map(), s = tp(e.ownerDocument), l = o.map((u) => sp(u, r, a, n, s)), i = { version: Kd, ...t, truncated: !1, text: "" }, c = `page ${t.width} ${t.theme} rev ${t.revision}`;
  for (; ; ) {
    if (i.text = [c, ...l].join(`
`), l.length === 0 || Zd(i) <= Xd)
      return i;
    l.pop(), i.truncated = !0;
  }
}
const Ba = 260, cp = 420, up = 320, dp = 640, Pt = 1, pp = 240;
function fp(e) {
  return e?.row_height !== "fixed";
}
function hp(e) {
  const t = {}, n = (o, r) => {
    if (!tt(o)) {
      t[o.panel] = r;
      return;
    }
    if (o.direction === "horizontal") {
      o.children.forEach((i) => n(i, r));
      return;
    }
    const a = o.children.map((i) => Zt(i.size)), s = a.filter((i) => i === null).length, l = r === null || s === 0 ? 0 : Math.max(0, r - a.reduce((i, c) => i + (c ?? 0), 0));
    o.children.forEach((i, c) => {
      const u = tt(i) ? null : Zt(i.minSize), d = l > 0 ? l / s : null;
      n(i, a[c] ?? (d === null ? u : Math.max(d, u ?? 0)));
    });
  };
  return n(e, null), t;
}
function mp(e, t, n) {
  if (!e)
    return t ?? pp;
  if (!e.chart)
    return Math.max(Pt, Math.ceil(e.height ?? t ?? e.fallback));
  if (e.height === 0)
    return Pt;
  const o = t ?? (n > 0 && n < dp ? Math.min(up, e.fallback) : e.fallback);
  return Math.ceil(Math.max(e.height ?? 0, Math.min(cp, Math.max(Ba, o))));
}
const Va = (e) => e.reduce((t, n) => t + n.need, 0);
function gp(e) {
  const [t] = e;
  e.length > 1 && e.every((o) => tt(o.node) && o.node.direction === "vertical" && o.children.length === t.children.length && o.children.length > 1 && o.children.every((r, a) => !tt(r.node) && r.fills === t.children[a].fills)) && (t.children.forEach((o, r) => {
    const a = Math.max(...e.map((s) => s.children[r].need));
    e.forEach((s) => {
      s.children[r].need = a;
    });
  }), e.forEach((o) => {
    o.need = Va(o.children);
  }));
}
function vp(e, t, n) {
  const o = e.map(({ node: i }) => tt(i) ? void 0 : { need: t[i.panel], stored: n[i.panel] ?? null });
  if (!o.every((i) => i?.need !== void 0))
    return;
  const r = e.filter((i) => !i.fills && i.need > Pt), a = o.every((i) => i.need.chart || i.need.height !== null), s = o.map((i) => i.need.fallback);
  if (r.length === 0 || !a || !o.every((i) => i.stored === null || s.includes(i.stored)))
    return;
  const l = Math.max(...r.map((i) => i.need));
  e.forEach((i, c) => {
    i.fills && i.need > Pt && (i.need = Math.min(i.need, Math.max(l, Ba, Math.ceil(o[c].need.height ?? 0))));
  });
}
function Fa(e, t, n, o) {
  if (!tt(e)) {
    const a = t[e.panel];
    return { node: e, need: mp(a, n[e.panel] ?? null, o), fills: a?.chart === !0, children: [] };
  }
  const r = e.children.map((a) => Fa(a, t, n, o));
  return e.direction === "horizontal" && (gp(r), vp(r, t, n)), {
    node: e,
    need: e.direction === "vertical" ? Va(r) : Math.max(Pt, ...r.map((a) => a.need)),
    fills: r.some((a) => a.fills),
    children: r
  };
}
function bp(e, t) {
  const n = e.filter((l) => l.fills), o = e.filter((l) => l.need > Pt), r = n.length ? n : o.length ? o : e, a = Math.floor(t / r.length);
  let s = t - a * r.length;
  return e.map((l) => l.need + (r.includes(l) ? a + (s-- > 0 ? 1 : 0) : 0));
}
function no(e, t, n) {
  const { node: o } = e, r = n === "vertical" ? `${t}px` : o.size;
  if (!tt(o)) {
    if (n !== "vertical")
      return { ...o, size: r ?? "1fr" };
    const { minSize: s, maxSize: l, ...i } = o;
    return { ...i, size: `${t}px` };
  }
  const a = o.direction === "vertical" ? bp(e.children, Math.max(0, t - e.need)) : e.children.map(() => t);
  return {
    ...o,
    ...r === void 0 ? {} : { size: r },
    children: e.children.map((s, l) => no(s, a[l], o.direction))
  };
}
function yp(e, t, n) {
  if (e.children.length === 0)
    return e;
  const o = Fa(e, t, hp(e), n);
  return e.direction === "vertical" ? no(o, o.need, null) : { direction: "vertical", children: [no(o, o.need, "vertical")] };
}
function wp(e, t, n) {
  return {
    ...e,
    layouts: Object.fromEntries(Object.entries(e.layouts).map(([o, r]) => [o, yp(r, t, n)]))
  };
}
const _p = 24, xp = 60, kp = 5e3, Sp = 2, yr = () => ({ height: null, flips: [], shrank: !1 });
function wr(e, t, n) {
  const o = Math.ceil(t);
  if (e.height === null)
    return { ...e, height: o };
  const r = n.resized ? [] : e.flips.filter((s) => n.now - s < kp);
  if (o > e.height)
    return { height: o, flips: e.shrank && !n.resized ? [...r, n.now] : r, shrank: !1 };
  const a = n.steady && !n.resized ? xp : _p;
  return e.height - o > a && r.length < Sp ? { height: o, flips: r, shrank: !0 } : e;
}
const $p = 40;
function Cp(e, t, n) {
  if (e.children.length !== t.children.length)
    return 0;
  let o = 0, r = 0;
  for (const [a, s] of e.children.entries()) {
    const l = Zt(s.size) ?? 0;
    if (o += l, n <= 0 || o - n >= $p)
      break;
    r += (Zt(t.children[a].size) ?? 0) - l;
  }
  return r;
}
const Ha = 12, Tp = 22, Op = 72, Pp = 320, _r = 2e3, Ep = 2, xr = 320, oo = (e) => /^chart(?:\.|$)/.test(e), Wa = (e) => ["text", "kpi", "stats", "table"].includes(e) || e.startsWith("control."), Ap = (e) => e === "kpi" || e === "stats";
function kr(e, t) {
  const n = e?.tile ?? "", o = typeof e?.min_content_height == "number" && e.min_content_height > 0 ? e.min_content_height + t : 0;
  return oo(n) ? { chart: !0, height: null, fallback: o || xr + t } : { height: null, fallback: Wa(n) && o ? o : Math.max(o, xr) };
}
const _e = (e) => Number.parseFloat(e) || 0;
function Et(e) {
  const t = getComputedStyle(e);
  return t.display === "none" || t.position === "absolute" || t.position === "fixed" ? 0 : e.getBoundingClientRect().height + _e(t.marginTop) + _e(t.marginBottom);
}
function Np(e, t) {
  let n = Et(e) - e.getBoundingClientRect().height;
  for (let o = t; o !== e && o.parentElement; o = o.parentElement) {
    const r = o.parentElement, a = getComputedStyle(r), s = [...r.children].filter((l) => l !== o).map(Et).filter((l) => l > 0);
    n += _e(a.paddingTop) + _e(a.paddingBottom) + _e(a.borderTopWidth) + _e(a.borderBottomWidth) + s.reduce((l, i) => l + i + _e(a.rowGap), 0);
  }
  return n;
}
function In(e, t) {
  let n = e.querySelector(":scope > *")?.shadowRoot?.querySelector("[data-tile-scroll]") ?? null, o = 0;
  for (; n; ) {
    const r = [...(n.shadowRoot ?? n).children].filter((s) => Et(s) > 0);
    if (n = (t === "Top" ? r[0] : r[r.length - 1]) ?? null, !n)
      break;
    const a = getComputedStyle(n);
    if (o = Math.max(o, _e(a[`margin${t}`])), _e(a[`padding${t}`]) > 0 || _e(a[`border${t}Width`]) > 0 || a.display !== "block")
      break;
  }
  return o;
}
function zp(e, t) {
  for (const { element: n } of Le(e))
    if (n.matches(t))
      return n;
}
function Mp(e) {
  const t = zp(e, ".dash-chart");
  if (!t || t.querySelector(".dash-chart__plot") === null)
    return null;
  const n = getComputedStyle(t);
  let o = _e(n.paddingTop) + _e(n.paddingBottom);
  for (const r of t.children) {
    if (!r.matches(".dash-chart__viewport-group")) {
      o += Et(r);
      continue;
    }
    const a = getComputedStyle(r);
    o += Math.max(_e(a.minHeight), _e(r.dataset.plotWanted ?? ""), a.flexGrow === "0" ? _e(a.flexBasis) : 0);
    for (const s of r.querySelectorAll(":scope > .dash-chart__scroll-cue"))
      o += Et(s);
  }
  return Math.ceil(o);
}
function Lp(e) {
  const t = getComputedStyle(e), n = [...e.children].map(Et), o = _e(t.paddingTop) + _e(t.paddingBottom) + n.reduce((r, a) => r + a, 0) + Math.max(0, n.length - 1) * _e(t.rowGap);
  return Math.min(Pp, Math.max(Op, Math.ceil(o)));
}
function Sr(e, t) {
  const n = e.dataset.tileType ?? "", o = n === "table" ? la(t) : void 0;
  if (n === "table" && !o)
    return null;
  const { plot: r, content_px: a, fitContent: s, tableFit: l } = ca(e, t, o, Ha, Wa(n));
  if (r || a <= 0)
    return null;
  if (!o)
    return n === "text" ? Math.max(a, s + In(t, "Bottom")) : a + In(t, "Top") + In(t, "Bottom");
  const i = o.viewport.parentElement?.querySelector("[data-table-scroll-cue]"), c = l !== void 0 || o.viewport.hasAttribute("data-table-horizontal-scroll");
  return (l ?? a) + (c ? i ? 0 : Tp : -(i?.offsetHeight ?? 0));
}
function jp(e, t) {
  const n = [];
  for (const { element: o } of Le(e)) {
    if (!(o instanceof HTMLElement))
      continue;
    const r = o.matches(".dash-kpi__value") && o.style.fontSize !== "", a = o.matches(".dash-kpi__course");
    !r && !a && !o.matches(".dash-kpi__trend") || (n.push([o, o.style.cssText]), r ? o.style.fontSize = "" : a ? Object.assign(o.style, { flex: "none", ...o.closest(".dash-kpi--hero, .dash-kpi--support") ? {} : { marginBlockStart: "0" } }) : Object.assign(o.style, { flex: "none", height: getComputedStyle(o).minHeight }));
  }
  try {
    return t();
  } finally {
    for (const [o, r] of n)
      o.style.cssText = r;
  }
}
function Rp(e, t, n) {
  const { flex: o } = e.style, r = [...Le(e)].flatMap(({ element: a }) => a.scrollTop > 0 ? [[a, a.scrollTop]] : []);
  e.style.flex = `0 0 ${t}px`;
  try {
    return n();
  } finally {
    e.style.flex = o;
    for (const [a, s] of r)
      a.scrollTop = s;
  }
}
function Ip(e, t) {
  const n = e.querySelector(".frame__tile");
  if (!n)
    return { kind: "unknown" };
  if (getComputedStyle(e).display === "none")
    return { kind: "height", px: 0 };
  if (e.getBoundingClientRect().width <= 1)
    return { kind: "unknown" };
  const r = oo(e.dataset.tileType ?? "") ? 0 : Math.min(0, _e(getComputedStyle(n).marginBottom)), a = Np(e, n) + r, s = (i) => ({ kind: "height", px: Math.min(_r, i + a) }), l = e.querySelector(".frame__state");
  if (l)
    return /^(?:loading|refreshing|computing)/.test(l.getAttribute("data-frame-panel") ?? "") ? { kind: "unknown" } : s(Lp(l));
  if (oo(e.dataset.tileType ?? "")) {
    const i = Mp(n);
    return i === null ? { kind: "unknown" } : s(i);
  }
  return jp(n, () => {
    const i = Sr(e, n);
    if (i === null)
      return e.dataset.frameStatus === "ready" ? { kind: "fills" } : { kind: "unknown" };
    if (!t(Math.min(_r, i + a)))
      return s(i);
    const [c, u] = [100, 300].map((d) => Rp(n, i + d, () => Sr(e, n)));
    return c === null || u === null || Math.abs(u - c) > Ep ? { kind: "fills" } : s(c);
  });
}
const Dp = /^wippy-(?:chartjs|echarts)$/;
function Bp(e) {
  const t = [], n = [], o = (r) => {
    n.push(...r.querySelectorAll(".dash-table__grid, .dash-text > *, .dash-kpi > *, .dash-kpi__details, .dash-stats, .dash-stats__title, .dash-chart__title, .dash-chart__legend, .dash-chart__total, .dash-chart__context, .dash-ring__denominator, .frame__state > *, .dash-artifact__frame"));
    for (const a of r.querySelectorAll("*"))
      !a.shadowRoot || Dp.test(a.localName) || (t.push(a.shadowRoot), o(a.shadowRoot), a.localName.startsWith("dash-") || n.push(...a.shadowRoot.children));
  };
  return o(e), { roots: t, boxes: n.filter((r) => r.localName !== "style" && r.localName !== "link") };
}
const Vp = 100;
function Fp({ board: e, tiles: t, enabled: n, frameY: o, apply: r }) {
  const a = ro({}), s = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set();
  let i = /* @__PURE__ */ new WeakSet();
  const c = /* @__PURE__ */ new WeakMap();
  let u, d, p = 0, h, f = !1;
  const w = () => [...e.value?.querySelectorAll("[data-board-canvas] .frame[data-tile-id]") ?? []];
  function C() {
    if (!n.value || p || h !== void 0 || f || l.size === 0)
      return;
    const v = () => {
      cancelAnimationFrame(p), clearTimeout(h), p = 0, h = void 0, _();
    };
    p = requestAnimationFrame(v), document.visibilityState === "hidden" && (h = setTimeout(v, Vp));
  }
  function E(v) {
    v && (l.add(v), C());
  }
  function j() {
    for (const v of w())
      l.add(v.dataset.tileId);
    C();
  }
  function R(v) {
    for (let T = v; T; T = T instanceof ShadowRoot ? T.host : T.parentNode) {
      if (T instanceof HTMLElement && T.matches(".frame[data-tile-id]"))
        return T.dataset.tileId;
      if (T === e.value)
        return;
    }
  }
  function b(v, T) {
    const { roots: A, boxes: V } = Bp(v), N = v.querySelector(".frame__tile");
    for (const J of A)
      i.has(J) || (i.add(J), d?.observe(J, { childList: !0, characterData: !0, subtree: !0 }));
    for (const J of [v, ...N ? [N] : [], ...V])
      i.has(J) || (i.add(J), c.set(J, T), u?.observe(J));
  }
  function y(v, T) {
    const A = t.value[T];
    if (!A)
      return !1;
    const V = Math.round(v.getBoundingClientRect().width), N = JSON.stringify([A.tile, A.options, A.fields]), J = s.get(T) ?? { hold: yr(), width: V, config: N }, G = { now: performance.now(), steady: Ap(A.tile ?? ""), resized: J.width !== V || J.config !== N }, g = Ip(v, (K) => wr(J.hold, K, G) !== J.hold);
    if (g.kind === "unknown")
      return !1;
    const D = g.kind === "fills" ? yr() : wr(J.hold, g.px, G);
    return s.set(T, { hold: D, width: V, config: N }), D.height === J.hold.height ? !1 : (a.value = { ...a.value, [T]: { ...kr(A, o()), height: D.height } }, !0);
  }
  async function _() {
    if (!(!n.value || !e.value)) {
      f = !0;
      try {
        let v = !1;
        for (const T of w()) {
          const A = T.dataset.tileId;
          !l.has(A) || T.closest('[data-wippy-panel-active="false"]') || (b(T, A), v = y(T, A) || v);
        }
        l.clear(), v && await r(a.value);
      } finally {
        f = !1, C();
      }
    }
  }
  function x() {
    cancelAnimationFrame(p), clearTimeout(h), p = 0, h = void 0, u?.disconnect(), d?.disconnect(), u = d = void 0;
  }
  return le(() => [t.value, n.value], () => {
    const v = {};
    for (const [T, A] of Object.entries(t.value))
      v[T] = { ...kr(A, o()), height: a.value[T]?.height ?? null };
    a.value = v;
    for (const T of [...s.keys()])
      T in v || s.delete(T);
    j();
  }, { immediate: !0 }), le([e, n], ([v, T], A, V) => {
    if (x(), !v || !T || typeof ResizeObserver > "u")
      return;
    i = /* @__PURE__ */ new WeakSet(), u = new ResizeObserver((G) => {
      for (const { target: g } of G)
        E(c.get(g));
    }), d = new MutationObserver((G) => {
      for (const { target: g, addedNodes: D } of G) {
        E(R(g));
        for (const K of D)
          if (K instanceof Element)
            for (const q of K.matches(".frame[data-tile-id]") ? [K] : K.querySelectorAll(".frame[data-tile-id]"))
              E(q.dataset.tileId);
      }
    }), d.observe(v, { childList: !0, subtree: !0 });
    const N = v.getRootNode();
    N.addEventListener("dash-page-colors", j);
    let J = !0;
    document.fonts?.ready.then(() => J && j()), j(), V(() => {
      J = !1, N.removeEventListener("dash-page-colors", j), x();
    });
  }, { flush: "post", immediate: !0 }), nt(x), { needs: a, remeasure: j };
}
var Hp = `
    .p-card {
        background: dt('card.background');
        color: dt('card.color');
        box-shadow: dt('card.shadow');
        border-radius: dt('card.border.radius');
        display: flex;
        flex-direction: column;
    }

    .p-card-caption {
        display: flex;
        flex-direction: column;
        gap: dt('card.caption.gap');
    }

    .p-card-body {
        padding: dt('card.body.padding');
        display: flex;
        flex-direction: column;
        gap: dt('card.body.gap');
    }

    .p-card-title {
        font-size: dt('card.title.font.size');
        font-weight: dt('card.title.font.weight');
    }

    .p-card-subtitle {
        color: dt('card.subtitle.color');
    }
`, Wp = {
  root: "p-card p-component",
  header: "p-card-header",
  body: "p-card-body",
  caption: "p-card-caption",
  title: "p-card-title",
  subtitle: "p-card-subtitle",
  content: "p-card-content",
  footer: "p-card-footer"
}, Up = fe.extend({
  name: "card",
  style: Hp,
  classes: Wp
}), qp = {
  name: "BaseCard",
  extends: Cn,
  style: Up,
  provide: function() {
    return {
      $pcCard: this,
      $parentInstance: this
    };
  }
}, Ua = {
  name: "Card",
  extends: qp,
  inheritAttrs: !1
};
function Jp(e, t, n, o, r, a) {
  return S(), L("div", ye({
    class: e.cx("root")
  }, e.ptmi("root")), [e.$slots.header ? (S(), L("div", ye({
    key: 0,
    class: e.cx("header")
  }, e.ptm("header")), [we(e.$slots, "header")], 16)) : U("", !0), ee("div", ye({
    class: e.cx("body")
  }, e.ptm("body")), [e.$slots.title || e.$slots.subtitle ? (S(), L("div", ye({
    key: 0,
    class: e.cx("caption")
  }, e.ptm("caption")), [e.$slots.title ? (S(), L("div", ye({
    key: 0,
    class: e.cx("title")
  }, e.ptm("title")), [we(e.$slots, "title")], 16)) : U("", !0), e.$slots.subtitle ? (S(), L("div", ye({
    key: 1,
    class: e.cx("subtitle")
  }, e.ptm("subtitle")), [we(e.$slots, "subtitle")], 16)) : U("", !0)], 16)) : U("", !0), ee("div", ye({
    class: e.cx("content")
  }, e.ptm("content")), [we(e.$slots, "content")], 16), e.$slots.footer ? (S(), L("div", ye({
    key: 1,
    class: e.cx("footer")
  }, e.ptm("footer")), [we(e.$slots, "footer")], 16)) : U("", !0)], 16)], 16);
}
Ua.render = Jp;
const Yp = {
  key: 0,
  class: "frame__content"
}, Kp = { key: 1 }, Xp = { class: "frame__body" }, Gp = { class: "frame__content" }, Qp = {
  key: 0,
  class: "frame__footer"
}, Zp = /* @__PURE__ */ Me({
  __name: "frame-surface",
  props: {
    inline: { type: Boolean, default: !1 },
    base: { default: "card" }
  },
  setup(e) {
    return (t, n) => e.inline ? (S(), L("div", Yp, [
      we(t.$slots, "default")
    ])) : e.base === "plain" ? (S(), L("div", Kp, [
      ee("div", Xp, [
        ee("div", Gp, [
          we(t.$slots, "default")
        ]),
        t.$slots.footer ? (S(), L("div", Qp, [
          we(t.$slots, "footer")
        ])) : U("", !0)
      ])
    ])) : (S(), pe(se(Ua), {
      key: 2,
      class: "frame__card",
      pt: { body: { class: "frame__body" }, content: { class: "frame__content" }, footer: { class: "frame__footer" } }
    }, {
      content: De(() => [
        we(t.$slots, "default")
      ]),
      footer: De(() => [
        we(t.$slots, "footer")
      ]),
      _: 3
    }));
  }
});
function qa(e) {
  return e.replace(/\/+$/, "");
}
const ef = new TextEncoder();
function tf(e) {
  let t = "";
  for (const n of ef.encode(e)) {
    const o = n >= 48 && n <= 57 || n >= 65 && n <= 90 || n >= 97 && n <= 122 || n === 45 || n === 46 || n === 95 || n === 126;
    t += o ? String.fromCharCode(n) : `%${n.toString(16).toUpperCase().padStart(2, "0")}`;
  }
  return t;
}
function Ja(e, t) {
  return `${e}${e.includes("?") ? "&" : "?"}params=${tf(t)}`;
}
function nf(e, t) {
  const n = e.subscribe, o = n !== null && typeof n == "object" ? n.url : void 0;
  return typeof o != "string" || o === "" ? e : { ...e, subscribe: { ...n, url: Ja(o, t) } };
}
function of(e, t, n) {
  const o = e.stream;
  if (n.stream === !1 || n.subscribe === void 0 || !o || o.input !== void 0 && o.input !== t)
    return n;
  const r = {};
  return Array.isArray(o.modes) && (r.modes = o.modes), typeof o.max_rate_hz == "number" && (r.max_rate_hz = o.max_rate_hz), { ...n, stream: r };
}
function rf(e, t, n, o = {}, r = {}) {
  const a = {};
  for (const [s, l] of Object.entries(t.data ?? {})) {
    const i = Id(l.args), c = i ? JSON.stringify(za(Rd(l.args), n)) : "", u = `${qa(e)}/points/${encodeURIComponent(l.point)}`, d = {
      url: i ? Ja(u, c) : u,
      args: i ? {} : Zn(l.args ?? {}, n)
    };
    if (l.live && typeof l.live == "object") {
      const p = of(t, s, l.live);
      d.live = i ? nf(p, c) : p;
    } else
      d.refresh_ms = l.refresh_ms ?? null, d.live_topic = l.live_topic ?? null;
    l.required === !1 && (d.required = !1), (o[s] ?? 0) > 0 && (d.epoch = o[s]), (r[s] ?? 0) > 0 && (d.refresh = r[s]), a[s] = d;
  }
  return a;
}
function af(e, t, n = {}) {
  const o = {};
  for (const [r, a] of Object.entries(t.actions ?? {})) {
    const s = typeof a.action == "string" && a.action !== "" ? a.action : r, l = {
      url: `${qa(e)}/actions/${encodeURIComponent(s)}`,
      confirm: a.confirm === !0,
      allowed: a.allowed === !0
    };
    a.tile_context === !0 && (l.params = za(Bd(t), n)), o[r] = l;
  }
  return o;
}
function Ya(e, t) {
  const n = {}, o = e.param ? [...e.params ?? [], e.param] : e.params ?? [];
  for (const r of o)
    n[r] = Object.prototype.hasOwnProperty.call(t, r) ? t[r] : null;
  return n;
}
function sf(e) {
  return Object.fromEntries(Object.entries(e.on ?? {}).flatMap(([t, n]) => {
    if (n === null || typeof n != "object")
      return [];
    const o = n.set;
    if (o === null || typeof o != "object")
      return [];
    const r = [...new Set(Object.values(o).flatMap((a) => {
      const s = a !== null && typeof a == "object" ? a.$event : void 0;
      return typeof s == "string" ? [s] : [];
    }))];
    return r.length ? [[t, r]] : [];
  }));
}
function lf(e) {
  const { pageUrl: t, tileId: n, tile: o, values: r, requestId: a } = e, s = [
    ["tile-id", n],
    ["data-sources", JSON.stringify(rf(t, o, r, e.epochs, e.refreshes))],
    ["actions", JSON.stringify(af(t, o, r))],
    ["fields", JSON.stringify(o.fields ?? {})],
    ["options", JSON.stringify(o.options ?? {})],
    ["params", JSON.stringify(Ya(o, r))],
    // Expose the fields read by each rule, without its parameter names or event values.
    ["event-bindings", JSON.stringify(sf(o))],
    ["mode", "view"],
    ["size-class", e.sizeClass ?? "compact"]
  ];
  return o.draws_states === !0 && s.push(["state-display", JSON.stringify(Pa(o))]), s.push(["request-id", a]), s;
}
class cf extends Error {
  constructor(t) {
    super(t), this.name = "DeadlineError";
  }
}
function uf(e, t, n) {
  return new Promise((o, r) => {
    const a = setTimeout(() => r(new cf(n)), t);
    let s;
    try {
      s = Promise.resolve(e());
    } catch (l) {
      clearTimeout(a), r(l);
      return;
    }
    s.then(
      (l) => {
        clearTimeout(a), o(l);
      },
      (l) => {
        clearTimeout(a), r(l);
      }
    );
  });
}
const df = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)+$/;
function pf(e) {
  return typeof e == "string" && df.test(e);
}
const ff = {
  key: 0,
  class: "frame__bar",
  role: "progressbar",
  "aria-label": "Loading"
}, hf = ["data-frame-mark"], mf = ["data-frame-panel", "role"], gf = { class: "frame__state-title" }, vf = {
  key: 0,
  class: "frame__state-detail"
}, bf = {
  key: 0,
  class: "frame__meta-text",
  "data-frame-updated": ""
}, yf = {
  key: 1,
  class: "frame__meta-text"
}, wf = ["data-as-of"], _f = ["id"], $r = /* @__PURE__ */ Me({
  __name: "tile-frame",
  props: {
    tileId: {},
    inline: { type: Boolean }
  },
  setup(e) {
    const t = e, n = en(ea);
    if (!n)
      throw new Error("tile-frame needs the board context");
    const o = n, r = o.layer, a = P(() => o.tiles.value[t.tileId]), s = P(() => o.requestIds[t.tileId] ?? ""), l = P(() => a.value?.incompatible !== void 0 && a.value.incompatible !== null), i = P(() => a.value?.draws_states === !0), c = P(() => a.value?.refreshing === "self"), u = P(() => Pa(a.value)), d = P(() => a.value?.emphasis ?? "default"), p = P(() => Yd(a.value?.surface, a.value?.surface_base)), h = P(() => p.value.name), f = P(() => p.value.base), w = P(() => La(a.value?.name, t.tileId)), C = P(() => o.footer.value !== "full"), E = P(() => o.footer.value === "report"), j = P(() => {
      const O = a.value?.tile ?? "";
      return ["text", "stats", "artifact"].includes(O) ? !1 : ["chart", "chart.echarts"].includes(O) ? !0 : (O === "table" ? ["label"] : ["label", "eyebrow"]).some((k) => typeof a.value?.options?.[k] == "string" && a.value.options[k].trim() !== "");
    }), R = Tr(), b = F(null), y = F(!1), _ = F({ top: "0px !important", left: "0px !important" });
    async function x(O) {
      if (!C.value || !r.value)
        return;
      const m = O.currentTarget.getBoundingClientRect();
      if (y.value = !0, await Rt(), !y.value || !b.value)
        return;
      b.value.showPopover?.();
      const k = b.value.getBoundingClientRect(), { clientWidth: $, clientHeight: ae } = b.value.ownerDocument.documentElement, ie = m.top - k.height - 4, ke = ie >= 8 ? ie : m.bottom + 4;
      _.value = {
        top: `${Math.max(8, Math.min(ke, ae - k.height - 8))}px !important`,
        left: `${Math.max(8, Math.min(m.right - k.width, $ - k.width - 8))}px !important`
      };
    }
    function v() {
      b.value?.hidePopover?.(), y.value = !1;
    }
    const T = F(Date.now());
    let A;
    const V = F(null), N = F(l.value ? ur(s.value, "") : go(s.value));
    le(
      () => N.value.hasData ? pd(N.value) ?? null : void 0,
      (O) => o.reportFreshness(t.tileId, O),
      { immediate: !0 }
    );
    const J = F(!1);
    le(() => N.value.status, (O) => {
      ["loading-component", "loading", "refreshing", "computing"].includes(O) || (J.value = ["error", "timeout", "load-failed", "incompatible"].includes(O));
    }, { immediate: !0, flush: "sync" }), le(() => [N.value.live, J.value], ([O, m]) => o.reportStatus(t.tileId, { live: O, failed: m }), { immediate: !0 }), le(d, () => {
      V.value?.getRootNode().dispatchEvent(new Event("dash-page-colors"));
    }, { flush: "post" });
    const G = F("compact");
    let g = null, D = "", K = "", q, Q = 0, X = !0, Z = 0, ne = null;
    function B() {
      q !== void 0 && (clearTimeout(q), q = void 0);
    }
    function oe() {
      if (B(), !Oa(N.value))
        return;
      const O = N.value.requestId, m = Math.max(0, gd(N.value.status, Q) - Date.now());
      q = setTimeout(() => {
        N.value = vd(N.value, O);
      }, m);
    }
    function ue() {
      const O = a.value;
      if (!(!g || !O)) {
        Q = Date.now(), K = s.value, N.value = cr(N.value, s.value, "loading");
        for (const [m, k] of lf({
          pageUrl: o.pageUrl.value,
          tileId: t.tileId,
          tile: O,
          values: o.values.value,
          requestId: s.value,
          sizeClass: G.value,
          epochs: o.epochs[t.tileId],
          refreshes: o.refreshes[t.tileId]
        }))
          g.setAttribute(m, k);
        g.setAttribute("refreshing", String(Pe.value)), oe();
      }
    }
    function he(O) {
      const m = O.detail;
      if (O.composedPath()[0] !== g)
        return;
      const k = md(N.value, m);
      k !== N.value && (k.status !== N.value.status && (Q = Date.now()), N.value = k, oe());
    }
    function M(O) {
      O.composedPath()[0] === g && o.tileEvent(t.tileId, O.detail);
    }
    function I(O) {
      const m = rd(O, a.value?.size_classes);
      m !== G.value && (G.value = m, g?.setAttribute("size-class", m));
    }
    function z(O) {
      ne?.disconnect(), I(O.clientWidth), !(typeof ResizeObserver > "u") && (ne = new ResizeObserver((m) => {
        const k = m[m.length - 1];
        k && I(k.contentRect.width);
      }), ne.observe(O));
    }
    function H() {
      ne?.disconnect(), ne = null, g?.removeEventListener("render-state", he), g?.removeEventListener("tile-event", M), g?.remove(), g = null, D = "";
    }
    function W(O, m) {
      B(), N.value = bd(N.value, O, m);
    }
    function me() {
      const O = a.value, m = O?.incompatible?.reason;
      if (typeof m == "string" && m !== "")
        return m;
      const k = O?.tile ?? "This tile", $ = O?.tile_major === void 0 ? "" : ` version ${O.tile_major}`;
      return `${k}${$} is not installed any more. Publish the page again to use the installed version.`;
    }
    async function Te() {
      const O = a.value;
      if (!O || !V.value)
        return;
      const m = s.value, k = ++Z;
      if (B(), H(), O.incompatible) {
        N.value = ur(m, me());
        return;
      }
      const $ = O.tag;
      if (Q = Date.now(), N.value = cr(N.value, m, "loading-component"), !pf($)) {
        W(m, `${String($)} is not a valid tile tag.`);
        return;
      }
      let ae;
      try {
        if (await uf(
          () => ci($, { timeoutMs: Rn }),
          Rn,
          `The component did not load within ${Rn / 1e3} seconds.`
        ), !X || k !== Z || !V.value || a.value?.tag !== $)
          return;
        ae = document.createElement($);
      } catch (ie) {
        X && k === Z && W(m, ie instanceof Error ? ie.message : String(ie));
        return;
      }
      g = ae, D = $, g.addEventListener("render-state", he), g.addEventListener("tile-event", M), V.value.appendChild(g), z(g), ue();
    }
    At(() => {
      Te(), A = setInterval(() => {
        T.value = Date.now();
      }, 6e4);
    }), le(s, (O, m) => {
      O === m || !g || ue();
    }), le(
      () => a.value ? JSON.stringify(Ya(a.value, o.values.value)) : "",
      (O) => {
        !g || !a.value || s.value !== K || g.getAttribute("params") !== O && g.setAttribute("params", O);
      }
    ), le(() => [a.value?.tag, l.value], ([O, m], [k, $]) => {
      (m !== $ || O && O !== D && O !== k) && Te();
    }), le(() => t.inline ? "inline" : f.value, (O, m) => {
      O !== m && g && Te();
    }, { flush: "post" }), le(() => JSON.stringify(a.value?.size_classes ?? {}), () => {
      g && I(g.clientWidth);
    }), nt(() => {
      X = !1, o.reportStatus(t.tileId, null), B(), clearInterval(A), H();
    });
    const ve = P(() => wd(N.value, u.value, i.value)), Pe = P(() => N.value.hasData && ["loading", "refreshing", "computing"].includes(N.value.status)), ot = P(() => Pe.value && !c.value && !i.value), je = P(() => ot.value ? N.value.status === "computing" ? "computing" : "refreshing" : Pe.value ? null : ve.value.mark);
    le([Pe, c], () => {
      g?.setAttribute("refreshing", String(Pe.value));
    }, { flush: "sync" });
    const Nt = P(() => _d(ve.value)), Xe = P(() => ve.value.bar && (!Pe.value || ot.value)), bt = P(() => Math.round(Ta(N.value.timedOutWhileComputing ? "computing" : "loading") / 1e3));
    function yt(O) {
      const m = new Date(O);
      return Number.isNaN(m.getTime()) ? O : m.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: !1 });
    }
    function Ge(O) {
      if (!O)
        return "";
      const m = new Date(O);
      return Number.isNaN(m.getTime()) ? O : m.toLocaleString();
    }
    const zt = P(() => {
      switch (ve.value.panel) {
        case "loading":
        case "loading-component":
          return "Loading";
        case "refreshing":
          return "Updating";
        case "computing":
          return "Computing";
        case "empty":
          return "No data";
        case "denied":
          return "Access denied";
        case "error":
          return N.value.errorCode === "invalid_options" ? "This tile has invalid options" : "This tile could not load its data";
        case "timeout":
          return "No response";
        case "load-failed":
          return "This tile could not be loaded";
        case "incompatible":
          return "This tile is not compatible";
        default:
          return "";
      }
    }), wt = P(() => {
      const O = N.value;
      switch (ve.value.panel) {
        case "timeout":
          return `The tile did not report a state within ${bt.value} seconds.`;
        case "load-failed":
          return `Tag ${a.value?.tag ?? ""}: ${O.errorMessage ?? "unknown error"}`;
        case "incompatible":
          return O.errorMessage ?? "";
        case "error":
        case "denied":
          return [O.errorMessage, O.errorCode ? `(${[O.errorCode, O.errorField ? `field ${O.errorField}` : ""].filter(Boolean).join(", ")})` : ""].filter(Boolean).join(" ");
        default:
          return "";
      }
    }), Mt = P(() => {
      switch (je.value) {
        case "refreshing":
          return "Updating";
        case "computing":
          return "Computing";
        case "error": {
          const O = Ge(N.value.dataAsOf ?? N.value.computedAt);
          return O ? `Could not refresh, showing data from ${O}` : "Could not refresh, showing the data from before";
        }
        default:
          return "";
      }
    }), _t = P(() => `Refresh ${Ud(t.tileId, a.value)}`), xt = P(() => ["timeout", "error", "load-failed"].includes(ve.value.panel ?? "")), nn = P(() => {
      const O = N.value, m = [];
      O.sourceTitle && m.push({ key: "source", text: O.sourceTitle });
      const k = Gn(O);
      if (k) {
        const $ = O.dataAsOfBasis === "source" && !O.dataAsOf ? null : O.dataAsOfBasis;
        m.push({ key: "time", text: `${fd($)} ${yt(k)}`, asOf: !0 });
      }
      return O.status === "computing" && m.push({ key: "computing", text: "Computing" }), O.stale && m.push({ key: "stale", text: "Stale" }), O.completeness === "partial" && m.push({ key: "partial", text: kt(O) }), m;
    }), on = P(() => nn.value.filter((O) => (!E.value || ["stale", "partial", "computing"].includes(O.key)) && (!Pe.value || O.key !== "computing"))), rn = P(() => !t.inline && E.value && on.value.length === 0 && /^(?:chart(?:\.|$)|(?:table|kpi|stats|text)$)/.test(a.value?.tile ?? ""));
    function kt(O, m = !0) {
      const k = [
        ...O.missingInputs.length > 0 ? [`${O.missingInputs.join(", ")} missing`] : [],
        ...m ? O.warnings.map(($) => $.message) : []
      ];
      return k.length > 0 ? `Partial: ${k.join("; ")}` : "Partial";
    }
    const an = P(() => {
      const O = Gn(N.value), m = O ? Date.parse(O) : Number.NaN;
      return Number.isFinite(m) ? `Updated ${Ca(m, T.value)}` : "Updated unknown";
    }), rt = P(() => {
      const O = N.value, m = hd(O.dataAsOfBasis);
      return [
        `Source: ${O.sourceTitle || "unknown"}.`,
        `Computed: ${O.computedAt || "unknown"}.`,
        `Data as of ${O.dataAsOf || "unknown"}.`,
        m ? `Data time basis: ${O.dataAsOfBasis}, ${m}.` : "",
        ...nn.value.filter(($) => ["stale", "computing"].includes($.key)).map(($) => `${$.text}.`),
        O.completeness === "partial" ? `${kt(O, !1)}.` : "",
        ...O.warnings.map(($) => `Warning: ${$.message}.`)
      ].filter(Boolean).join(" ");
    });
    async function ut() {
      if (N.value.status === "load-failed") {
        o.retry(t.tileId), Te();
        return;
      }
      o.retry(t.tileId);
    }
    return (O, m) => (S(), L($e, null, [
      Re(Zp, {
        class: Ne(["frame", [`frame--${N.value.status}`, `frame--emphasis-${d.value}`, `frame--surface-${h.value}`, { "frame--inline": e.inline, "frame--report": E.value, "frame--titled": j.value, "frame--to-edge": rn.value }]]),
        inline: e.inline,
        base: f.value,
        "data-tile-id": e.tileId,
        "data-tile-name": w.value,
        "data-surface": h.value,
        "data-surface-base": f.value,
        "data-tile-type": a.value?.tile,
        "data-composition-side": a.value?.composition_side ? "true" : void 0,
        "data-emphasis": d.value,
        "data-frame-status": N.value.status,
        "data-frame-error-code": N.value.errorCode ?? void 0,
        "data-size-class": G.value,
        "aria-busy": Xe.value || Pe.value
      }, Za({
        default: De(() => [
          Xe.value ? (S(), L("div", ff)) : U("", !0),
          ee("div", {
            ref_key: "slot",
            ref: V,
            class: Ne(["frame__tile", { "frame__tile--covered": Nt.value && !Pe.value, "frame__tile--updating": ot.value }])
          }, null, 2),
          je.value ? (S(), L("div", {
            key: 1,
            class: Ne(["frame__mark", `frame__mark--${je.value}`]),
            "data-frame-mark": je.value,
            role: "status"
          }, [
            ee("span", null, Y(Mt.value), 1),
            je.value === "error" ? (S(), pe(se(Ze), {
              key: 0,
              label: "Retry",
              size: "small",
              severity: "secondary",
              text: "",
              onClick: ut
            })) : U("", !0)
          ], 10, hf)) : U("", !0),
          ve.value.panel && !Pe.value ? (S(), L("div", {
            key: 2,
            class: "frame__state",
            "data-frame-panel": ve.value.panel,
            role: ve.value.panel === "empty" || ve.value.panel === "loading" || ve.value.panel === "refreshing" || ve.value.panel === "computing" ? "status" : "alert"
          }, [
            ee("span", gf, Y(zt.value), 1),
            wt.value ? (S(), L("span", vf, Y(wt.value), 1)) : U("", !0),
            xt.value ? (S(), pe(se(Ze), {
              key: 1,
              label: "Retry",
              size: "small",
              severity: "secondary",
              onClick: ut
            })) : U("", !0)
          ], 8, mf)) : U("", !0)
        ]),
        _: 2
      }, [
        e.inline ? void 0 : {
          name: "footer",
          fn: De(() => [
            ee("footer", {
              class: Ne(["frame__meta", { "frame__meta--quiet": C.value }]),
              "data-frame-footer": ""
            }, [
              C.value && !E.value ? (S(), L("span", bf, Y(an.value), 1)) : (S(), L("span", yf, [
                (S(!0), L($e, null, qe(on.value, (k) => (S(), L("span", {
                  key: k.key,
                  class: "frame__meta-part",
                  "data-as-of": k.asOf ? "" : void 0
                }, Y(k.text), 9, wf))), 128))
              ])),
              !l.value && (!E.value || j.value) ? (S(), pe(se(Ze), {
                key: 2,
                class: "frame__refresh",
                size: "small",
                severity: "secondary",
                text: "",
                rounded: "",
                "aria-label": _t.value,
                "aria-describedby": C.value && se(r) && (E.value || y.value) ? se(R) : void 0,
                title: rt.value,
                "data-tile-refresh": "",
                onFocus: x,
                onBlur: v,
                onKeydown: ei(v, ["esc"]),
                onClick: m[0] || (m[0] = (k) => se(o).refreshTile(e.tileId))
              }, {
                icon: De(() => [...m[1] || (m[1] = [
                  ee("svg", {
                    class: "refresh-icon",
                    viewBox: "0 0 16 16",
                    width: "12",
                    height: "12",
                    "aria-hidden": "true",
                    focusable: "false"
                  }, [
                    ee("path", {
                      d: "M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 2.5v3h-3",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "1.5",
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round"
                    })
                  ], -1)
                ])]),
                _: 1
              }, 8, ["aria-label", "aria-describedby", "title"])) : U("", !0)
            ], 2)
          ]),
          key: "0"
        }
      ]), 1032, ["inline", "base", "class", "data-tile-id", "data-tile-name", "data-surface", "data-surface-base", "data-tile-type", "data-composition-side", "data-emphasis", "data-frame-status", "data-frame-error-code", "data-size-class", "aria-busy"]),
      C.value && se(r) ? (S(), pe(Vt, {
        key: 0,
        to: se(r)
      }, [
        Pr(ee("span", {
          id: se(R),
          ref_key: "tooltip",
          ref: b,
          role: "tooltip",
          popover: "manual",
          class: "frame__refresh-details",
          style: Be(_.value)
        }, Y(rt.value), 13, _f), [
          [ti, y.value]
        ])
      ], 8, ["to"])) : U("", !0)
    ], 64));
  }
}), xf = {
  class: "board__inspect-text",
  "data-inspect-text": ""
}, kf = {
  key: 0,
  class: "board__inspect-cut",
  "data-inspect-error": ""
}, Sf = {
  key: 1,
  class: "board__inspect-cut",
  "data-inspect-cut": ""
}, $f = {
  key: 2,
  class: "board__inspect-cut",
  "data-inspect-hidden": ""
}, Cf = {
  key: 3,
  class: "board__inspect-cut",
  "data-inspect-empty": ""
}, Tf = {
  key: 0,
  class: "board__inspect-cut",
  "data-inspect-wrapped-figure": ""
}, Of = {
  key: 1,
  class: "board__inspect-cut",
  "data-inspect-chart-scroll": ""
}, Pf = {
  key: 2,
  class: "board__inspect-cut",
  "data-inspect-stats-outside-strip": ""
}, Ef = {
  key: 3,
  class: "board__inspect-cut",
  "data-inspect-hole": ""
}, Af = {
  key: 4,
  class: "board__inspect-text",
  "data-inspect-repeated-sentence": ""
}, Nf = {
  key: 5,
  class: "board__inspect-text",
  "data-inspect-weak-focal-ratio": ""
}, zf = {
  key: 6,
  class: "board__inspect-text",
  "data-inspect-no-lead-chart": ""
}, Mf = ["data-row-height", "data-board-theme", "data-page-url", "data-page-id", "data-page-name", "data-inspect-width", "data-page-revision", "data-cut-tiles", "data-focal-px", "data-focal-tile", "data-single-rows", "data-board-px", "data-band-findings", "data-repeated-figures", "data-panel-measurements", "data-empty-tiles", "data-hidden-tiles"], Lf = {
  key: 0,
  class: "board__heading"
}, jf = {
  key: 0,
  class: "board__eyebrow"
}, Rf = { class: "board__title" }, If = {
  key: 1,
  class: "board__subtitle",
  "data-header-subtitle": ""
}, Df = {
  key: 1,
  class: "board__disclosure"
}, Bf = {
  key: 0,
  class: "board__badge",
  "data-header-badge": ""
}, Vf = {
  key: 1,
  class: "board__badge-note"
}, Ff = {
  key: 2,
  class: "board__controls",
  "data-header-controls": ""
}, Hf = ["title"], Wf = ["data-selection"], Uf = {
  key: 3,
  class: "board__toolbar"
}, qf = ["aria-hidden"], Jf = { class: "selections__list" }, Yf = ["data-selection"], Kf = { class: "selections__label" }, Xf = {
  class: "selections__value",
  "data-selection-value": ""
}, Gf = {
  key: 0,
  class: "board__notice board__notice--error",
  role: "alert"
}, Qf = ["data-breakpoint"], Zf = {
  key: 2,
  class: "board__notice"
}, eh = {
  key: 3,
  class: "board__report-footer",
  "data-report-updated": ""
}, th = 1e3, Cr = /* @__PURE__ */ Me({
  __name: "dashboard-board",
  props: {
    boardLayer: {}
  },
  setup(e) {
    const t = Zr(), n = e, o = ro(null), r = F(""), a = F("default"), s = We({}), l = We({}), i = We({}), c = xd(), u = P(() => t.value.tiles ?? {}), d = P(() => t.value.header !== null && t.value.header !== void 0), p = P(() => t.value.header?.controls ?? []), h = P(() => Object.keys(u.value).filter((m) => !p.value.includes(m))), f = We({}), w = F(Date.now());
    let C;
    const E = P(() => {
      const m = h.value.filter((k) => k in f).map((k) => Date.parse(f[k] ?? ""));
      return !m.length || m.some((k) => !Number.isFinite(k)) ? null : Math.min(...m);
    }), j = P(() => E.value === null ? "Updated unknown" : `Updated ${Ca(E.value, w.value)}`), R = We({}), b = P(() => {
      const m = h.value.flatMap(($) => R[$] ? [R[$]] : []), k = m.filter(($) => $.live !== null);
      return JSON.stringify({
        updated_at: E.value === null ? null : new Date(E.value).toISOString(),
        live: k.length > 0 && k.every(($) => $.live),
        failed: m.filter(($) => $.failed).length
      });
    });
    let y, _ = "";
    function x() {
      y = void 0, !(!t.value.hostHeader || !z.value || b.value === _) && (_ = b.value, z.value.dispatchEvent(new CustomEvent("dashboard-status", { detail: JSON.parse(_), bubbles: !0, composed: !0 })), y = setTimeout(x, th));
    }
    const v = F({}), T = P(() => Od(t.value.params, t.value.subPath ?? "", v.value)), A = P(() => (t.value.header?.subtitle ?? "").replace(/\{([^{}]+)\}/g, (m, k) => {
      const $ = T.value[k];
      return $ == null ? "" : String($);
    })), V = F({}), N = P(() => Ed(t.value.params, T.value, V.value)), J = P(() => d.value && (!t.value.hostHeader || t.value.header?.badge || t.value.header?.badge_note || p.value.length || N.value.length)), G = P(() => td(t.value.frame)), g = P(() => na(t.value.inspectWidth)), D = P(() => g.value !== null), K = F(0), q = F("light"), Q = F([]), X = F([]), Z = F(), ne = F([]), B = F([]), oe = P(() => t.value.pageId || "unknown"), ue = P(() => typeof t.value.inspectError == "string" ? t.value.inspectError.trim() : ""), he = P(() => ue.value === "" ? Ml(t.value.pageRevision) : "unknown"), M = P(() => ({
      "--dash-frame-margin": `${nd(G.value)}px`,
      "--dash-frame-footer": `${od(G.value)}px`,
      "--dash-frame-padding": `${G.value.padding ?? 0}px`,
      // The narrowest canvas: a tile alone on its row is still MIN_TILE_WIDTH wide (tile contract section 5.5).
      "--dash-board-min": `${ed(G.value)}px`,
      ...g.value === null ? {} : { width: `${g.value + K.value}px` }
    })), I = P(() => La(t.value.pageName, t.value.pageId)), z = F(null), H = F("light"), W = F(null), me = {
      layer: P(() => n.boardLayer ?? null),
      pageUrl: P(() => t.value.pageUrl ?? ""),
      tiles: u,
      values: T,
      requestIds: s,
      epochs: l,
      refreshes: i,
      frame: G,
      footer: P(() => t.value.footer === "quiet" || t.value.footer === "report" ? t.value.footer : "full"),
      reportFreshness(m, k) {
        k === void 0 ? Reflect.deleteProperty(f, m) : f[m] = k;
      },
      reportStatus(m, k) {
        k === null ? Reflect.deleteProperty(R, m) : R[m] = k;
      },
      refreshTile(m) {
        m in s && (Ma(i, u.value, m), s[m] = c.next(m));
      },
      retry(m) {
        if (!(m in s))
          return;
        const k = l[m] ?? (l[m] = {});
        for (const $ of Object.keys(u.value[m]?.data ?? {}))
          k[$] = (k[$] ?? 0) + 1;
        s[m] = c.next(m);
      },
      tileEvent(m, k) {
        const $ = Ad(u.value[m], s[m], k);
        if ($) {
          V.value = { ...V.value, [$.param]: $.labels };
          return;
        }
        const ae = zd(u.value[m], s[m], k, t.value.params);
        Object.keys(ae).length > 0 && (v.value = { ...v.value, ...ae });
        for (const [ie, ke] of Object.entries(Ld(u.value, m, s[m], k))) {
          if (!(ie in s))
            continue;
          const dt = l[ie] ?? (l[ie] = {});
          for (const pt of ke)
            dt[pt] = (dt[pt] ?? 0) + 1;
          s[ie] = c.next(ie);
        }
      }
    };
    ao(ea, me), le(T, (m, k) => {
      const $ = Aa(k, m);
      if ($.length !== 0)
        for (const ae of Fd(u.value, $))
          ae in s && (s[ae] = c.next(ae));
    }), le(() => t.value.subPath ?? "", (m, k) => {
      v.value = Pd(t.value.params, k, m, v.value);
    });
    function Te() {
      for (const m of Object.keys(Wd(i, u.value)))
        m in s && (s[m] = c.next(m));
    }
    async function ve() {
      await Rt(), (W.value?.querySelector("button") ?? z.value)?.focus();
    }
    function Pe(m) {
      v.value = fr(t.value.params, v.value, [m]), ve();
    }
    function ot() {
      v.value = fr(t.value.params, v.value), ve();
    }
    const je = /* @__PURE__ */ new Map();
    function Nt() {
      const m = new Set(Object.keys(u.value));
      for (const k of m) {
        const $ = JSON.stringify([t.value.pageUrl ?? "", u.value[k]]);
        je.get(k) !== $ && (je.set(k, $), s[k] = c.next(k));
      }
      for (const k of [...je.keys()])
        m.has(k) || (je.delete(k), Reflect.deleteProperty(s, k), Reflect.deleteProperty(f, k));
    }
    const Xe = P(() => fp(t.value.layout)), bt = F(0), yt = Fp({ board: z, tiles: u, enabled: Xe, frameY: () => G.value.y, apply: wt }), Ge = P(() => {
      const m = t.value.layout;
      return m?.layouts?.default && Xe.value ? wp(m, yt.needs.value, bt.value) : m;
    });
    function zt(m) {
      let k = m;
      for (; k; ) {
        if (k instanceof Element && k.scrollHeight > k.clientHeight + 1 && ["auto", "scroll"].includes(getComputedStyle(k).overflowY))
          return k;
        k = k instanceof ShadowRoot ? k.host : k.parentNode;
      }
      return m.ownerDocument.scrollingElement;
    }
    async function wt() {
      const m = z.value, k = m?.querySelector("[data-board-canvas]"), $ = () => Ge.value?.layouts[a.value] ?? Ge.value?.layouts.default, ae = Mt?.layouts[a.value] ?? Mt?.layouts.default, ie = m && zt(m), ke = ie?.scrollTop ?? 0, dt = ie && ie !== m?.ownerDocument.scrollingElement ? ie.getBoundingClientRect().top : 0, pt = k ? dt - k.getBoundingClientRect().top : 0;
      for (let yo = 0; yo < 8; yo++)
        await Rt();
      const sn = $(), bo = ae && sn && ke > 0 ? Cp(ae, sn, pt) : 0;
      ie && bo !== 0 && (ie.scrollTop = ke + bo), D.value && kt();
    }
    let Mt, _t = "", xt = null;
    function nn() {
      const m = Ge.value, k = h.value;
      if (!m?.layouts?.default || k.length === 0) {
        _t = "", o.value = null, r.value = "";
        return;
      }
      const $ = JSON.stringify([m, t.value.widths ?? null, k]);
      if ($ !== _t)
        try {
          const ae = Ku(ad(m, t.value.widths), Yu(k, ni($r)));
          if (o.value)
            o.value.setLayout(ae);
          else {
            const ie = new ou(ae, { separatorDrag: !1 });
            xt?.(), xt = ie.on("breakpoint", ({ name: ke }) => {
              a.value = ke;
            }), a.value = ie.activeBreakpoint, o.value = ie;
          }
          _t = $, Mt = m, r.value = "";
        } catch (ae) {
          o.value = null, _t = "", r.value = ae instanceof Oe ? ae.issues.map((ie) => ie.message).join("; ") : ae instanceof Error ? ae.message : String(ae);
        }
    }
    le(() => [t.value.tiles, t.value.pageUrl], Nt, { immediate: !0, deep: !0 }), le(() => [Ge.value, t.value.widths, t.value.tiles, t.value.header], nn, { immediate: !0, deep: !0 });
    const on = P(() => {
      const m = Gu(Ge.value, a.value);
      return m > 0 ? `${m}px` : void 0;
    });
    le([a, H], yt.remeasure, { flush: "post" });
    function rn() {
      const m = z.value;
      if (!m || m.offsetWidth === 0)
        return;
      bt.value = m.clientWidth;
      const k = Math.max(0, m.offsetWidth - m.clientWidth - 2 * m.clientLeft);
      k !== K.value && (K.value = k);
    }
    function kt() {
      const m = z.value;
      if (!m)
        return;
      q.value = zn(m);
      const k = Rl(m);
      JSON.stringify(k) !== JSON.stringify(Q.value) && (Q.value = k);
      const $ = Vl(m, Xe.value ? Ha : void 0);
      JSON.stringify($) !== JSON.stringify(X.value) && (X.value = $);
      const ae = /* @__PURE__ */ new Map(), ie = ua(m, u.value, ae), ke = { ...tc(m), board_px: cc(m), band_findings: Xl(m, g.value ?? 0, t.value.compositionPattern === "story_rail", ae), repeated_figures: lc(m) };
      JSON.stringify(ke) !== JSON.stringify(Z.value) && (Z.value = ke), JSON.stringify(ie.emptyTiles) !== JSON.stringify(B.value) && (B.value = ie.emptyTiles), JSON.stringify(ie.measurements) !== JSON.stringify(ne.value) && (ne.value = ie.measurements);
    }
    function an(m) {
      const k = m.currentTarget;
      k.removeAttribute("data-page-outline");
      const $ = Number(he.value), ae = g.value;
      if (!(ae === null || !Number.isInteger($)))
        try {
          const ie = lp(k, { width: ae, theme: zn(k), revision: $ }, u.value);
          k.setAttribute("data-page-outline", JSON.stringify(ie));
        } catch {
        }
    }
    let rt;
    le(z, (m, k, $) => {
      if (rt?.disconnect(), rt = void 0, !m)
        return;
      m.addEventListener(hr, an), $(() => m.removeEventListener(hr, an));
      const ae = m.getRootNode(), ie = ae instanceof ShadowRoot ? ae.host : null;
      ie?.addEventListener("dash-refresh-request", Te);
      const ke = () => {
        H.value = zn(m);
      }, dt = typeof matchMedia == "function" ? matchMedia("(prefers-color-scheme: dark)") : null, pt = new MutationObserver(ke);
      for (const sn of ta(m))
        pt.observe(sn, { attributes: !0, attributeFilter: ["class"] });
      dt?.addEventListener("change", ke), ke(), $(() => {
        ie?.removeEventListener("dash-refresh-request", Te), pt.disconnect(), dt?.removeEventListener("change", ke);
      }), rn(), typeof ResizeObserver < "u" && (rt = new ResizeObserver(rn), rt.observe(m));
    }, { flush: "post" });
    let ut;
    le(D, (m) => {
      if (clearInterval(ut), ut = void 0, !m) {
        Q.value = [], X.value = [], B.value = [], ne.value = [], Z.value = void 0;
        return;
      }
      Rt(kt), ut = setInterval(kt, 500);
    }, { immediate: !0 });
    function O() {
      const k = z.value?.getRootNode()?.host;
      if (!k)
        return;
      k.dispatchEvent(new CustomEvent("inspect-exit", { bubbles: !0, composed: !0, cancelable: !0 })) && k.removeAttribute("inspect-width");
    }
    return At(() => {
      C = setInterval(() => {
        w.value = Date.now();
      }, 6e4);
    }), le(() => [b.value, t.value.hostHeader, z.value], () => {
      t.value.hostHeader || (_ = ""), y === void 0 && x();
    }, { flush: "post" }), nt(() => {
      clearTimeout(y), clearInterval(C), clearInterval(ut), rt?.disconnect(), xt?.(), xt = null, o.value = null;
    }), (m, k) => (S(), L($e, null, [
      D.value ? (S(), L("div", {
        key: 0,
        class: "board__inspect-bar",
        "data-inspect-bar": "",
        style: Be({ maxInlineSize: `${g.value}px` })
      }, [
        ee("span", xf, "Inspect: " + Y(oe.value) + ", revision " + Y(he.value) + ", " + Y(g.value) + " px, " + Y(q.value), 1),
        ue.value ? (S(), L("span", kf, Y(ue.value), 1)) : U("", !0),
        Q.value.length ? (S(), L("span", Sf, Y(se(Gl)(Q.value)), 1)) : U("", !0),
        X.value.length ? (S(), L("span", $f, Y(se(Fl)(X.value)), 1)) : U("", !0),
        B.value.length ? (S(), L("span", Cf, Y(se(Zl)(B.value)), 1)) : U("", !0),
        (S(!0), L($e, null, qe(Z.value?.band_findings, ($, ae) => (S(), L($e, { key: ae }, [
          $.rule === "wrapped_figure" ? (S(), L("span", Tf, "Wrapped figure in " + Y($.tile) + " at " + Y(g.value) + " px: " + Y($.value), 1)) : $.rule === "chart_scroll_desktop" ? (S(), L("span", Of, "Chart " + Y($.tile) + " needs horizontal scrolling at " + Y(g.value) + " px", 1)) : $.rule === "stats_outside_strip" ? (S(), L("span", Pf, "Stats tile " + Y($.tile) + " shares a tall band at " + Y(g.value) + " px", 1)) : $.rule === "hole" ? (S(), L("span", Ef, "Gap of " + Y($.px) + " px at " + Y($.tile), 1)) : $.rule === "repeated_sentence" ? (S(), L("span", Af, Y($.tile) + " and " + Y($.other_tile) + " repeat “" + Y($.value) + "”", 1)) : $.rule === "weak_focal_ratio" ? (S(), L("span", Nf, "Hero figure in " + Y($.tile) + " is " + Y($.hero_px) + " px. The next figure is " + Y($.peer_px) + " px.", 1)) : $.rule === "no_lead_chart" ? (S(), L("span", zf, "No lead chart at " + Y(g.value) + " px", 1)) : U("", !0)
        ], 64))), 128)),
        Re(se(Ze), {
          class: "board__inspect-leave",
          label: "Leave inspect mode",
          size: "small",
          severity: "secondary",
          text: "",
          "data-inspect-leave": "",
          onClick: O
        })
      ], 4)) : U("", !0),
      ee("div", {
        ref_key: "board",
        ref: z,
        class: "board",
        "data-board": "",
        "data-row-height": Xe.value ? "content" : "fixed",
        "data-board-theme": H.value,
        "data-page-url": se(t).pageUrl,
        "data-page-id": se(t).pageId || void 0,
        "data-page-name": I.value,
        "data-inspect-width": g.value ?? void 0,
        "data-page-revision": D.value ? he.value : void 0,
        "data-cut-tiles": D.value ? Q.value.map(($) => $.id).join(" ") : void 0,
        "data-focal-px": D.value ? Z.value?.focal_px : void 0,
        "data-focal-tile": D.value ? Z.value?.focal_tile : void 0,
        "data-single-rows": D.value ? Z.value?.single_rows : void 0,
        "data-board-px": D.value ? Z.value?.board_px : void 0,
        "data-band-findings": D.value ? JSON.stringify(Z.value?.band_findings ?? []) : void 0,
        "data-repeated-figures": D.value ? JSON.stringify(Z.value?.repeated_figures ?? []) : void 0,
        "data-panel-measurements": D.value ? JSON.stringify(ne.value) : void 0,
        "data-empty-tiles": D.value ? JSON.stringify(B.value) : void 0,
        "data-hidden-tiles": D.value ? JSON.stringify(X.value) : void 0,
        tabindex: "-1",
        style: Be(M.value)
      }, [
        (S(), pe(mt(J.value ? "header" : "div"), {
          class: Ne(["board__top", { board__header: J.value }]),
          "data-board-header": J.value ? "" : void 0
        }, {
          default: De(() => [
            d.value && !se(t).hostHeader ? (S(), L("div", Lf, [
              se(t).header?.eyebrow ? (S(), L("p", jf, Y(se(t).header.eyebrow), 1)) : U("", !0),
              ee("h1", Rf, Y(se(t).pageTitle), 1),
              A.value ? (S(), L("p", If, Y(A.value), 1)) : U("", !0)
            ])) : U("", !0),
            d.value && (se(t).header?.badge || se(t).header?.badge_note) ? (S(), L("div", Df, [
              se(t).header?.badge ? (S(), L("span", Bf, Y(se(t).header.badge), 1)) : U("", !0),
              se(t).header?.badge_note ? (S(), L("span", Vf, Y(se(t).header.badge_note), 1)) : U("", !0)
            ])) : U("", !0),
            p.value.length ? (S(), L("div", Ff, [
              (S(!0), L($e, null, qe(p.value, ($) => (S(), pe($r, {
                key: $,
                "tile-id": $,
                inline: ""
              }, null, 8, ["tile-id"]))), 128)),
              N.value.length ? (S(), L("div", {
                key: 0,
                ref_key: "selectionsBar",
                ref: W,
                class: "board__selection-summary",
                "data-selections": "",
                "aria-label": "Active selections"
              }, [
                ee("span", {
                  title: N.value.map(($) => `${$.label}: ${$.text}`).join(", ")
                }, [
                  (S(!0), L($e, null, qe(N.value, ($) => (S(), L("span", {
                    key: $.name,
                    "data-selection": $.name,
                    "data-selection-value": ""
                  }, Y($.text), 9, Wf))), 128))
                ], 8, Hf),
                Re(se(Ze), {
                  label: "Clear all",
                  size: "small",
                  severity: "secondary",
                  text: "",
                  "data-selections-clear-all": "",
                  onClick: ot
                })
              ], 512)) : U("", !0)
            ])) : U("", !0),
            !se(t).hostHeader && (o.value || p.value.length) && !r.value ? (S(), L("div", Uf, [
              Re(se(Ze), {
                class: "board__refresh",
                label: "Refresh page",
                size: "small",
                severity: "secondary",
                text: "",
                "data-page-refresh": "",
                onClick: Te
              }, {
                icon: De(() => [...k[0] || (k[0] = [
                  ee("svg", {
                    class: "refresh-icon",
                    viewBox: "0 0 16 16",
                    width: "14",
                    height: "14",
                    "aria-hidden": "true",
                    focusable: "false"
                  }, [
                    ee("path", {
                      d: "M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 2.5v3h-3",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "1.5",
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round"
                    })
                  ], -1)
                ])]),
                _: 1
              })
            ])) : U("", !0),
            (!d.value || !p.value.length) && N.value.length > 0 ? (S(), L("section", {
              key: 4,
              ref_key: "selectionsBar",
              ref: W,
              class: "selections",
              "aria-label": "Active selections",
              "data-selections": "",
              "aria-hidden": N.value.length === 0 ? !0 : void 0
            }, [
              ee("ul", Jf, [
                (S(!0), L($e, null, qe(N.value, ($) => (S(), L("li", {
                  key: $.name,
                  class: "selections__chip",
                  "data-selection": $.name
                }, [
                  ee("span", Kf, Y($.label) + ":", 1),
                  ee("span", Xf, Y($.text), 1),
                  Re(se(Ze), {
                    class: "selections__clear",
                    label: "Clear",
                    size: "small",
                    severity: "secondary",
                    text: "",
                    "aria-label": `Clear ${$.label}: ${$.text}`,
                    "data-selection-clear": $.name,
                    onClick: (ae) => Pe($.name)
                  }, null, 8, ["aria-label", "data-selection-clear", "onClick"])
                ], 8, Yf))), 128))
              ]),
              N.value.length > 0 ? (S(), pe(se(Ze), {
                key: 0,
                class: "selections__clear-all",
                label: "Clear all",
                size: "small",
                severity: "secondary",
                "data-selections-clear-all": "",
                onClick: ot
              })) : U("", !0)
            ], 8, qf)) : U("", !0)
          ]),
          _: 1
        }, 8, ["class", "data-board-header"])),
        r.value ? (S(), L("p", Gf, " This page layout is not valid: " + Y(r.value), 1)) : o.value ? (S(), L("div", {
          key: 1,
          class: "board__canvas",
          "data-board-canvas": "",
          "data-breakpoint": a.value,
          style: Be({ height: on.value })
        }, [
          Re(se(Ju), { manager: o.value }, null, 8, ["manager"])
        ], 12, Qf)) : p.value.length ? U("", !0) : (S(), L("p", Zf, " This page has no tiles yet. ")),
        se(t).footer === "report" && h.value.length ? (S(), L("footer", eh, Y(j.value), 1)) : U("", !0)
      ], 12, Mf)
    ], 64));
  }
}), nh = {
  key: 0,
  class: "board-inspect",
  "data-inspect-shell": ""
}, oh = /* @__PURE__ */ Me({
  __name: "board-shell",
  setup(e) {
    const t = Zr(), n = F(null), o = P(() => na(t.value.inspectWidth) !== null), r = P(() => {
      const s = t.value.pageCss;
      return typeof s == "string" && s.trim() !== "" ? s : "";
    });
    le([r, () => t.value.pageRevision], () => {
      n.value?.getRootNode().dispatchEvent(new Event("dash-page-colors"));
    }, { flush: "post" });
    const a = (s) => Or("style", { "data-page-css": "" }, s.css);
    return a.props = ["css"], (s, l) => (S(), L($e, null, [
      o.value ? (S(), L("div", nh, [
        Re(Cr, { "board-layer": n.value }, null, 8, ["board-layer"])
      ])) : (S(), pe(Cr, {
        key: 1,
        "board-layer": n.value
      }, null, 8, ["board-layer"])),
      r.value ? (S(), pe(a, {
        key: 2,
        css: r.value
      }, null, 8, ["css"])) : U("", !0),
      ee("div", {
        ref_key: "boardLayer",
        ref: n,
        class: "board-layer"
      }, null, 512)
    ], 64));
  }
}), rh = ':root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}.container{width:100%}@media(min-width:640px){.container{max-width:640px}}@media(min-width:768px){.container{max-width:768px}}@media(min-width:1024px){.container{max-width:1024px}}@media(min-width:1280px){.container{max-width:1280px}}@media(min-width:1536px){.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.\\!visible{visibility:visible!important}.visible{visibility:visible}.collapse{visibility:collapse}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.block{display:block}.\\!inline{display:inline!important}.inline{display:inline}.flex{display:flex}.\\!table{display:table!important}.table{display:table}.grid{display:grid}.contents{display:contents}.hidden{display:none}.shrink{flex-shrink:1}.grow{flex-grow:1}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.resize{resize:both}.rounded{border-radius:.25rem}.border{border-width:1px}.lowercase{text-transform:lowercase}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline{outline-style:solid}.ring{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.blur{--tw-blur: blur(8px);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-filter{backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}@keyframes enter{0%{opacity:var(--p-enter-opacity, 1);transform:translate3d(var(--p-enter-translate-x, 0),var(--p-enter-translate-y, 0),0) scale3d(var(--p-enter-scale, 1),var(--p-enter-scale, 1),var(--p-enter-scale, 1)) rotate(var(--p-enter-rotate, 0))}}@keyframes leave{to{opacity:var(--p-leave-opacity, 1);transform:translate3d(var(--p-leave-translate-x, 0),var(--p-leave-translate-y, 0),0) scale3d(var(--p-leave-scale, 1),var(--p-leave-scale, 1),var(--p-leave-scale, 1)) rotate(var(--p-leave-rotate, 0))}}.scrollbar::-webkit-scrollbar-track{background-color:var(--scrollbar-track);border-radius:var(--scrollbar-track-radius)}.scrollbar::-webkit-scrollbar-track:hover{background-color:var(--scrollbar-track-hover, var(--scrollbar-track))}.scrollbar::-webkit-scrollbar-track:active{background-color:var(--scrollbar-track-active, var(--scrollbar-track-hover, var(--scrollbar-track)))}.scrollbar::-webkit-scrollbar-thumb{background-color:var(--scrollbar-thumb);border-radius:var(--scrollbar-thumb-radius)}.scrollbar::-webkit-scrollbar-thumb:hover{background-color:var(--scrollbar-thumb-hover, var(--scrollbar-thumb))}.scrollbar::-webkit-scrollbar-thumb:active{background-color:var(--scrollbar-thumb-active, var(--scrollbar-thumb-hover, var(--scrollbar-thumb)))}.scrollbar::-webkit-scrollbar-corner{background-color:var(--scrollbar-corner);border-radius:var(--scrollbar-corner-radius)}.scrollbar::-webkit-scrollbar-corner:hover{background-color:var(--scrollbar-corner-hover, var(--scrollbar-corner))}.scrollbar::-webkit-scrollbar-corner:active{background-color:var(--scrollbar-corner-active, var(--scrollbar-corner-hover, var(--scrollbar-corner)))}@supports (-moz-appearance:none){.scrollbar{scrollbar-width:auto;scrollbar-color:var(--scrollbar-thumb, initial) var(--scrollbar-track, initial)}}.scrollbar::-webkit-scrollbar{display:block;width:var(--scrollbar-width, 16px);height:var(--scrollbar-height, 16px)}:host{display:block;width:100%;height:100%;box-sizing:border-box;--kx-ink-end: black;--kx-ink-darkest: 0;--kx-ink-lightest: .43;--kx-ink-danger: color-mix(in srgb, var(--p-danger-500) 40%, var(--kx-ink-end));--kx-ink-warn: color-mix(in srgb, var(--p-warn-500) 40%, var(--kx-ink-end));--kx-primary-darkest: 0;--kx-primary-lightest: .132;--kx-ink-primary: var(--p-primary-color);contain:paint}@supports (color: oklch(from red clamp(0,l,1) c h)){:host{--kx-ink-danger: oklch(from var(--p-danger-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-warn: oklch(from var(--p-warn-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h)}}@supports (color: color(from red xyz-d65 calc(x*min(1,1 / max(y,.1))) y z)){:host{--kx-ink-primary: color(from var(--p-primary-color) xyz-d65 calc(.9505 - ((.9505 - (x*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) calc(1 - ((1 - (y*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) calc(1.0891 - ((1.0891 - (z*min(1, var(--kx-primary-lightest) / max(y, .0001))))*min(1, (1 - var(--kx-primary-darkest)) / max(1 - y, .0001)))) )}}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)){--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1;--kx-primary-darkest: .298;--kx-primary-lightest: 1}}:host(.w-theme-dark),:host-context(.w-theme-dark){--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1;--kx-primary-darkest: .298;--kx-primary-lightest: 1}:host>div{width:100%;height:100%}.board{container:board / inline-size;width:100%;height:100%;overflow-x:auto;overflow-y:auto;scrollbar-gutter:stable;box-sizing:border-box;color:var(--p-text-color);display:flex;flex-direction:column}.board>*{flex:0 0 auto}.board-inspect{width:100%;height:100%;box-sizing:border-box;overflow-x:auto;overflow-y:hidden;display:flex;flex-direction:column}.board-inspect>.board{display:flex!important;position:relative!important;z-index:0!important;isolation:isolate!important;max-width:none;min-height:0;flex:1 1 auto}.board-layer{display:contents}.board__inspect-bar{display:flex!important;position:relative!important;z-index:1!important;flex:none;flex-wrap:wrap;align-items:center;gap:.25rem 1rem;padding:.25rem .75rem;box-sizing:border-box;background:var(--p-highlight-background);color:var(--p-highlight-color);font-size:.875rem;font-weight:600;line-height:1.4}.board__inspect-bar,.board__inspect-leave{visibility:visible!important;opacity:1!important;inset:auto!important;transform:none!important;width:auto!important;height:auto!important;clip-path:none!important}.board__inspect-cut{color:var(--kx-ink-danger);font-weight:600}.board__inspect-leave{display:inline-flex!important;position:relative!important;margin-inline-start:auto}.board__report-footer{padding:.75rem calc(var(--dash-frame-margin, 12px) + var(--dash-frame-padding, 10px));font-size:.75rem;color:var(--p-text-muted-color)}.board>.board__canvas{flex:1 0 auto}.board__canvas{position:relative;width:100%;min-width:var(--dash-board-min, 364px)}.board__header{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:1rem 1.5rem;padding:1.5rem calc(var(--dash-frame-margin, 12px) + var(--dash-frame-padding, 10px) + .75rem) .75rem}.board__top:not(.board__header){display:contents}.board__heading{flex:1 1 20rem;min-width:0;overflow-wrap:anywhere}.board__eyebrow,.board__title,.board__subtitle{margin:0}.board__eyebrow{margin-block-end:.5rem;color:var(--p-text-muted-color);font-size:.875rem}.board__title{font-size:var(--dash-header-title-size, 1.75rem);font-weight:600;line-height:1.2}.board__subtitle{font-size:var(--dash-header-subtitle-size, inherit);margin-block-start:.5rem;color:var(--p-text-muted-color)}.board__disclosure{display:flex;flex-direction:column;align-items:flex-start;gap:.5rem;max-width:24rem;overflow-wrap:anywhere}.board__badge{color:var(--p-text-muted-color);cursor:default;font-size:.875rem;font-weight:600}.board__badge-note{color:var(--p-text-muted-color);font-size:.875rem}.board__controls{position:relative;display:flex;flex:1 1 16rem;flex-wrap:wrap;align-items:flex-end;gap:1rem;min-width:0}.board__selection-summary{position:absolute;inset-block-start:0;inset-inline:4rem 0;display:flex;align-items:baseline;gap:.375rem;font-size:.75rem;line-height:1.25;color:var(--p-text-muted-color)}.board__selection-summary>span{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.board__selection-summary [data-selection]+[data-selection]:before{content:", "}.board__selection-summary button{flex:0 0 auto;padding:0;min-height:0;font:inherit}.board__header .board__toolbar{align-self:end;padding:0}@container board (max-width: 639px){.board__header{grid-template-columns:minmax(0,1fr);gap:.75rem}.board__header .board__toolbar{justify-content:flex-start}}.selections{position:sticky;top:0;z-index:10;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem 1rem;padding:.5rem .75rem;box-sizing:border-box;background:var(--p-content-background);color:var(--p-text-color);border-bottom:1px solid var(--p-content-border-color);font-size:.875rem}.selections__list{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem;margin:0;padding:0;list-style:none}.selections__chip{display:inline-flex;align-items:center;gap:.375rem;padding:.125rem .25rem .125rem .625rem;background:var(--p-highlight-background);color:var(--p-highlight-color);border-radius:var(--p-content-border-radius)}.selections__value{font-weight:600}.board__toolbar{display:flex;justify-content:flex-end;padding:.25rem .5rem 0}.refresh-icon{display:block;flex:0 0 auto}.board__notice{padding:1rem;color:var(--p-text-muted-color);font-size:.875rem}.board__notice--error{color:var(--kx-ink-danger)}.frame{position:relative;display:flex;flex:1 1 auto;flex-direction:column;min-width:0;min-height:0;margin:var(--dash-frame-margin, 12px);overflow:hidden;box-sizing:border-box}.frame__card{border-radius:var(--dash-frame-radius, .75rem);border:var(--dash-frame-border, none)}.board[data-board-theme=dark] .frame__card{border:var(--dash-frame-border, 1px solid var(--p-content-border-color))}.frame[data-surface-base=plain]:not(.frame--inline){background:none!important;border-color:transparent!important;box-shadow:none!important;backdrop-filter:none!important}.frame[data-surface-base=plain]:not(.frame--inline):before,.frame[data-surface-base=plain]:not(.frame--inline):after{background:none;border-color:transparent;box-shadow:none;backdrop-filter:none}.frame .frame__body{display:flex;flex:1 1 auto;flex-direction:column;gap:0;min-height:0;padding:var(--dash-frame-padding, 10px)}.board__controls .frame--inline{flex:0 1 20rem;margin:0;min-height:68px;padding:0;border:0;border-radius:0;box-shadow:none;background:transparent;--dash-control-padding: 0}.frame--inline .frame__state{position:static;padding:.25rem 0;align-items:flex-start;text-align:start}.frame--inline .frame__tile--covered{position:absolute;visibility:hidden}.frame--inline .frame__mark{white-space:normal}.frame .frame__content{position:relative;display:flex;flex:1 1 auto;flex-direction:column;min-height:0;padding:0}.frame .frame__footer{flex:0 0 auto;margin:0;padding:0}.frame__bar{position:absolute;top:0;left:0;right:0;height:3px;overflow:hidden;z-index:2}.frame__bar:after{content:"";display:block;width:40%;height:100%;background:var(--p-primary-color);animation:frame-bar 1.2s ease-in-out infinite}@keyframes frame-bar{0%{transform:translate(-100%)}to{transform:translate(250%)}}@media(prefers-reduced-motion:reduce){.frame__bar:after{width:100%;animation:none;opacity:.5}}.frame[data-emphasis=hero]{--dash-hero-accent: var(--p-primary-color)}.frame__tile{--dash-kpi-hero-limit: 112px;position:relative;flex:1 1 auto;min-width:0;min-height:0;overflow:hidden}.frame--to-edge .frame__tile{margin-block-end:calc(-1 * var(--dash-frame-footer, 24px))}@container board (max-width: 1023px){.frame__tile{--dash-kpi-hero-limit: 92px}}@container board (max-width: 639px){.frame__tile{--dash-kpi-hero-limit: 90px}}.frame__tile>*{display:block;width:100%;height:100%;margin:0;padding:0;border:0;box-sizing:border-box;overflow:hidden}.frame__tile--covered>*{visibility:hidden}.frame__state{position:absolute;inset:0;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;padding:.75rem;text-align:center;background:var(--p-card-background, var(--p-content-background))}.frame__state-title{font-weight:600}.frame__state-detail{color:var(--p-text-muted-color);font-size:.8125rem}.frame--error .frame__state-title,.frame--load-failed .frame__state-title,.frame--denied .frame__state-title{color:var(--kx-ink-danger)}.frame--timeout .frame__state-title{color:var(--kx-ink-warn)}.frame__meta{display:flex;flex:0 0 auto;align-items:center;gap:.25rem;height:var(--dash-frame-footer, 24px);box-sizing:border-box;padding:0 .75rem;overflow:visible;line-height:var(--dash-frame-footer, 24px);color:var(--p-text-muted-color);font-size:.75rem}.frame__meta-text{flex:1 1 auto;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.frame__refresh-details{position:fixed!important;inset:auto!important;width:-moz-fit-content!important;width:fit-content!important;height:-moz-fit-content!important;height:fit-content!important;max-width:min(24rem,calc(100vw - 16px))!important;max-height:none!important;transform:none!important;margin:0!important;padding:.5rem .75rem!important;overflow:auto!important;border:1px solid var(--p-content-border-color);border-radius:.375rem;background:var(--p-content-background);color:var(--p-text-color);font-size:.75rem;line-height:1.5;white-space:normal;overflow-wrap:anywhere}.frame .frame__meta .frame__refresh{flex:0 0 auto;width:24px;height:24px;min-width:24px;min-height:24px;max-width:24px;max-height:24px;padding:0;box-sizing:border-box;outline-offset:calc(-1 * var(--p-focus-ring-width))}.frame__meta-part+.frame__meta-part:before{content:"·";margin:0 .4rem}.frame--report .frame__refresh{opacity:0}.frame--report.frame--titled{--dash-tile-action-space: 28px}.frame--report .frame__meta .frame__refresh{position:absolute;inset-block-start:calc(var(--dash-frame-padding, 10px) + .75rem);inset-inline-end:var(--dash-frame-padding, 10px);z-index:4}.frame--report:is([data-tile-type=stats],[data-tile-type=text]) .frame__meta .frame__refresh{inset-block-start:0}.frame--report:hover .frame__refresh,.frame--report:focus-within .frame__refresh{opacity:1}@media(hover:none){.frame--report .frame__refresh{opacity:1}}.frame__mark{position:absolute;top:.375rem;right:.5rem;z-index:2;display:inline-flex;align-items:center;gap:.25rem;max-width:calc(100% - 1rem);padding:.125rem .5rem;box-sizing:border-box;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:var(--p-text-muted-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--p-content-border-radius);font-size:.75rem}.frame__mark--error{color:var(--kx-ink-danger)}.frame__tile--updating{opacity:.65}.frame__mark--refreshing,.frame__mark--computing{right:calc(.5rem + var(--dash-tile-action-space, 0px))}', ah = '.wippy-layout-drawer[data-v-af748d99]{position:absolute;display:flex;flex-direction:column;overflow:visible;color:var(--wippy-layout-drawer-fg, inherit);z-index:900;visibility:hidden;pointer-events:none}.wippy-layout-drawer--open[data-v-af748d99]{visibility:visible;pointer-events:auto}.wippy-layout-drawer[data-v-af748d99]:before{content:"";position:absolute;inset:0;background:var(--wippy-layout-drawer-bg, var(--wippy-layout-floating-bg, #fff));box-shadow:0 10px 30px #0003,0 2px 6px #00000014;visibility:visible}@media(prefers-reduced-motion:no-preference){.wippy-layout-drawer[data-v-af748d99]:before{transition:transform .2s ease}}.wippy-layout-drawer--drawer-left[data-v-af748d99]:before{transform:scaleX(0);transform-origin:left}.wippy-layout-drawer--drawer-right[data-v-af748d99]:before{transform:scaleX(0);transform-origin:right}.wippy-layout-drawer--drawer-bottom[data-v-af748d99]:before{transform:scaleY(0);transform-origin:bottom}.wippy-layout-drawer--open[data-v-af748d99]:before{transform:none}.wippy-layout-drawer__missing[data-v-af748d99]{position:relative;flex:1 1 auto;display:grid;place-items:center;color:var(--wippy-layout-error-color, #b00);font:500 .875rem/1.4 system-ui,sans-serif}.wippy-layout-floating[data-v-32bf50b5]{position:fixed;display:flex;flex-direction:column;background:var(--wippy-layout-floating-bg, #fff);color:var(--wippy-layout-floating-fg, inherit);border:1px solid var(--wippy-layout-border-color, rgba(0, 0, 0, .1));border-radius:6px;box-shadow:0 10px 30px #00000026,0 2px 6px #00000014;overflow:visible;-webkit-user-select:none;-moz-user-select:none;user-select:none;touch-action:none}.wippy-layout-floating--panel-anchored[data-v-32bf50b5]{top:var(--wippy-anchor-top, auto);right:var(--wippy-anchor-right, auto);bottom:var(--wippy-anchor-bottom, auto);left:var(--wippy-anchor-left, auto);transform:var(--wippy-anchor-transform, none)}@supports (position-area: center){.wippy-layout-floating--panel-anchored[data-v-32bf50b5]{position-anchor:var(--wippy-anchor-name);position-area:var(--wippy-anchor-area, right center);inset:auto;transform:none}}.wippy-layout-floating--dragging[data-v-32bf50b5]{opacity:.95}.wippy-layout-floating--bare[data-v-32bf50b5]{background:transparent;border:none;border-radius:0;box-shadow:none}.wippy-layout-floating--bare .wippy-layout-floating__content[data-v-32bf50b5]{overflow:visible;-webkit-user-select:auto;-moz-user-select:auto;user-select:auto}.wippy-layout-floating__header[data-v-32bf50b5]{display:flex;align-items:center;justify-content:space-between;gap:.5rem;padding:.5rem .75rem;background:var(--wippy-layout-floating-header-bg, #f7f7f8);border-bottom:1px solid var(--wippy-layout-border-color, rgba(0, 0, 0, .08));cursor:grab;touch-action:none;font:600 .875rem/1.2 system-ui,sans-serif}.wippy-layout-floating__header[data-v-32bf50b5]:active{cursor:grabbing}.wippy-layout-floating__title[data-v-32bf50b5]{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wippy-layout-floating__close[data-v-32bf50b5]{background:none;border:none;font-size:1.25rem;line-height:1;padding:0 .25rem;cursor:pointer;color:inherit;opacity:.6}.wippy-layout-floating__close[data-v-32bf50b5]:hover{opacity:1}.wippy-layout-floating__content[data-v-32bf50b5]{flex:1 1 auto;overflow:auto;-webkit-user-select:text;-moz-user-select:text;user-select:text}.wippy-layout-floating__grip[data-v-32bf50b5]{position:absolute;z-index:1;--grip: 6px}@media(pointer:coarse){.wippy-layout-floating__grip[data-v-32bf50b5]{--grip: 16px}}.wippy-layout-floating__grip--n[data-v-32bf50b5]{top:calc(-1 * var(--grip) / 2);left:var(--grip);right:var(--grip);height:var(--grip);cursor:ns-resize}.wippy-layout-floating__grip--s[data-v-32bf50b5]{bottom:calc(-1 * var(--grip) / 2);left:var(--grip);right:var(--grip);height:var(--grip);cursor:ns-resize}.wippy-layout-floating__grip--e[data-v-32bf50b5]{top:var(--grip);bottom:var(--grip);right:calc(-1 * var(--grip) / 2);width:var(--grip);cursor:ew-resize}.wippy-layout-floating__grip--w[data-v-32bf50b5]{top:var(--grip);bottom:var(--grip);left:calc(-1 * var(--grip) / 2);width:var(--grip);cursor:ew-resize}.wippy-layout-floating__grip--ne[data-v-32bf50b5]{top:calc(-1 * var(--grip) / 2);right:calc(-1 * var(--grip) / 2);width:calc(var(--grip) * 2);height:calc(var(--grip) * 2);cursor:nesw-resize}.wippy-layout-floating__grip--nw[data-v-32bf50b5]{top:calc(-1 * var(--grip) / 2);left:calc(-1 * var(--grip) / 2);width:calc(var(--grip) * 2);height:calc(var(--grip) * 2);cursor:nwse-resize}.wippy-layout-floating__grip--se[data-v-32bf50b5]{bottom:calc(-1 * var(--grip) / 2);right:calc(-1 * var(--grip) / 2);width:calc(var(--grip) * 2);height:calc(var(--grip) * 2);cursor:nwse-resize}.wippy-layout-floating__grip--sw[data-v-32bf50b5]{bottom:calc(-1 * var(--grip) / 2);left:calc(-1 * var(--grip) / 2);width:calc(var(--grip) * 2);height:calc(var(--grip) * 2);cursor:nesw-resize}.wippy-layout-modal-backdrop[data-v-08cbf743]{position:fixed;inset:0;background:var(--wippy-layout-modal-backdrop, rgba(0, 0, 0, .45));display:grid;place-items:center;padding:2rem 1rem}.wippy-layout-modal[data-v-08cbf743]{display:flex;flex-direction:column;background:var(--wippy-layout-modal-bg, #fff);color:var(--wippy-layout-modal-fg, inherit);border-radius:8px;box-shadow:0 20px 60px #0000004d;overflow:visible}.wippy-layout-modal__header[data-v-08cbf743]{display:flex;align-items:center;justify-content:space-between;gap:.5rem;padding:.75rem 1rem;border-bottom:1px solid var(--wippy-layout-border-color, rgba(0, 0, 0, .08));font:600 .9375rem/1.2 system-ui,sans-serif}.wippy-layout-modal__title[data-v-08cbf743]{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wippy-layout-modal__close[data-v-08cbf743]{background:none;border:none;font-size:1.5rem;line-height:1;padding:0 .25rem;cursor:pointer;color:inherit;opacity:.6}.wippy-layout-modal__close[data-v-08cbf743]:hover{opacity:1}.wippy-layout-modal__content[data-v-08cbf743]{flex:1 1 auto;overflow:auto;padding:1rem}.wippy-layout-modal-native[data-v-c0d44333]{border:none;padding:0;display:flex;flex-direction:column;background:var(--wippy-layout-modal-bg, #fff);color:var(--wippy-layout-modal-fg, inherit);border-radius:8px;box-shadow:0 20px 60px #0000004d;overflow:visible}.wippy-layout-modal-native[data-v-c0d44333]::backdrop{background:var(--wippy-layout-modal-backdrop, rgba(0, 0, 0, .45))}@media(prefers-reduced-motion:no-preference){.wippy-layout-modal-native[open][data-v-c0d44333]{animation:wippy-layout-modal-native-in-c0d44333 .2s ease}.wippy-layout-modal-native[data-v-c0d44333]::backdrop{animation:wippy-layout-modal-native-backdrop-in-c0d44333 .2s ease}@keyframes wippy-layout-modal-native-in-c0d44333{0%{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}@keyframes wippy-layout-modal-native-backdrop-in-c0d44333{0%{opacity:0}to{opacity:1}}}.wippy-layout-modal-native__header[data-v-c0d44333]{display:flex;align-items:center;justify-content:space-between;gap:.5rem;padding:.75rem 1rem;border-bottom:1px solid var(--wippy-layout-border-color, rgba(0, 0, 0, .08));font:600 .9375rem/1.2 system-ui,sans-serif}.wippy-layout-modal-native__title[data-v-c0d44333]{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wippy-layout-modal-native__close[data-v-c0d44333]{background:none;border:none;font-size:1.5rem;line-height:1;padding:0 .25rem;cursor:pointer;color:inherit;opacity:.6}.wippy-layout-modal-native__close[data-v-c0d44333]:hover{opacity:1}.wippy-layout-modal-native__content[data-v-c0d44333]{flex:1 1 auto;overflow:auto;padding:1rem}.wippy-layout-slot[data-v-c3900a34]{display:flex;flex-direction:column;overflow:visible;position:relative;min-width:0;min-height:0}.wippy-layout-slot--collapsed[data-v-c3900a34]>*{overflow:visible}.wippy-layout-slot__missing[data-v-c3900a34]{flex:1 1 auto;display:grid;place-items:center;color:var(--wippy-layout-error-color, #b00);font:500 .875rem/1.4 system-ui,sans-serif}.wippy-layout-splitter[data-v-72f8e7ce]{position:relative;flex-shrink:0;background:var(--wippy-layout-splitter-bg, transparent);touch-action:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;z-index:var(--wippy-layout-splitter-z-index, 700)}.wippy-layout-splitter[data-v-72f8e7ce]:before{content:"";position:absolute}.wippy-layout-splitter--horizontal[data-v-72f8e7ce]{width:var(--wippy-layout-splitter-size, 1px);cursor:col-resize}.wippy-layout-splitter--horizontal[data-v-72f8e7ce]:before{top:0;bottom:0;left:calc(50% - var(--wippy-layout-splitter-hit-size, 10px) / 2);width:var(--wippy-layout-splitter-hit-size, 10px)}.wippy-layout-splitter--vertical[data-v-72f8e7ce]{height:var(--wippy-layout-splitter-size, 1px);cursor:row-resize}.wippy-layout-splitter--vertical[data-v-72f8e7ce]:before{left:0;right:0;top:calc(50% - var(--wippy-layout-splitter-hit-size, 10px) / 2);height:var(--wippy-layout-splitter-hit-size, 10px)}.wippy-layout-splitter__handle[data-v-72f8e7ce]{position:absolute;display:grid;place-items:center;width:var(--wippy-layout-splitter-handle-size, 0);height:var(--wippy-layout-splitter-handle-size, 0);border-radius:50%;background:var(--wippy-layout-splitter-handle-bg, transparent);border:var(--wippy-layout-splitter-handle-border, 0 solid transparent);box-shadow:var(--wippy-layout-splitter-handle-shadow, none);color:var(--wippy-layout-splitter-handle-icon-color, transparent);opacity:0;transition:opacity .12s ease-in-out;pointer-events:none}.wippy-layout-splitter__handle svg[data-v-72f8e7ce]{display:block}.wippy-layout-splitter--horizontal .wippy-layout-splitter__handle[data-v-72f8e7ce]{top:50%;left:50%;transform:translate(-50%,-50%)}.wippy-layout-splitter--vertical .wippy-layout-splitter__handle[data-v-72f8e7ce]{top:50%;left:50%;transform:translate(-50%,-50%) rotate(90deg)}.wippy-layout-splitter:not(.wippy-layout-splitter--locked):hover .wippy-layout-splitter__handle[data-v-72f8e7ce],.wippy-layout-splitter--dragging .wippy-layout-splitter__handle[data-v-72f8e7ce],.wippy-layout-splitter:focus-visible .wippy-layout-splitter__handle[data-v-72f8e7ce]{opacity:1}.wippy-layout-splitter--locked .wippy-layout-splitter__handle[data-v-72f8e7ce]{display:none}@media(prefers-reduced-motion:reduce){.wippy-layout-splitter__handle[data-v-72f8e7ce]{transition:none}}.wippy-layout-splitter[data-v-72f8e7ce]:not(.wippy-layout-splitter--locked):hover,.wippy-layout-splitter--dragging[data-v-72f8e7ce],.wippy-layout-splitter[data-v-72f8e7ce]:focus-visible{background:var(--wippy-layout-splitter-hover-bg, rgba(0, 0, 0, .25))}.wippy-layout-splitter.wippy-layout-splitter--clamped[data-v-72f8e7ce],.wippy-layout-splitter.wippy-layout-splitter--clamped[data-v-72f8e7ce]:hover,.wippy-layout-splitter.wippy-layout-splitter--clamped.wippy-layout-splitter--dragging[data-v-72f8e7ce]{background:var(--wippy-layout-splitter-clamped-bg, rgba(255, 165, 0, .55))}.wippy-layout-splitter[data-v-72f8e7ce]:focus{outline:none}.wippy-layout-splitter[data-v-72f8e7ce]:focus-visible{outline:2px solid var(--wippy-layout-splitter-focus, currentColor);outline-offset:1px}.wippy-layout-splitter--locked[data-v-72f8e7ce]{cursor:default;pointer-events:none}.wippy-layout-splitter--paint-line[data-v-72f8e7ce]:not(:hover):not(.wippy-layout-splitter--dragging):not(.wippy-layout-splitter--clamped){background:var(--wippy-layout-boundary-color, var(--p-surface-200, #e5e7eb))}.wippy-layout-splitter--paint-none[data-v-72f8e7ce]:not(:hover):not(.wippy-layout-splitter--dragging):not(.wippy-layout-splitter--clamped){background:transparent}.wippy-layout-splitter--paint-none.wippy-layout-splitter--horizontal[data-v-72f8e7ce]{margin-inline-end:calc(-1 * var(--wippy-layout-splitter-size, 1px))}.wippy-layout-splitter--paint-none.wippy-layout-splitter--vertical[data-v-72f8e7ce]{margin-block-end:calc(-1 * var(--wippy-layout-splitter-size, 1px))}@media(pointer:coarse){.wippy-layout-splitter--horizontal[data-v-72f8e7ce]:before,.wippy-layout-splitter--vertical[data-v-72f8e7ce]:before{--wippy-layout-splitter-hit-size: 24px}}.wippy-layout-tree[data-v-27c8643f]{display:flex;overflow:visible;min-width:0;min-height:0;flex:1 1 auto}.wippy-layout-tree--horizontal[data-v-27c8643f]{flex-direction:row}.wippy-layout-tree--vertical[data-v-27c8643f]{flex-direction:column}.wippy-layout-manager-view[data-v-6b407cbf]{display:flex;flex-direction:column;width:100%;height:100%;min-width:0;min-height:0;overflow:visible;position:relative;isolation:isolate}.wippy-layout-panel-host[data-v-6b407cbf]{position:absolute;inset:0;pointer-events:none}.wippy-layout-panel-mount[data-v-6b407cbf]{position:absolute;box-sizing:border-box;display:flex;pointer-events:auto;overflow:visible}.wippy-layout-panel-mount--border-before.wippy-layout-panel-mount--horizontal[data-v-6b407cbf]{border-inline-start:1px solid var(--wippy-layout-panel-boundary-color, var(--p-surface-200, #e5e7eb))}.wippy-layout-panel-mount--border-before.wippy-layout-panel-mount--vertical[data-v-6b407cbf]{border-block-start:1px solid var(--wippy-layout-panel-boundary-color, var(--p-surface-200, #e5e7eb))}.wippy-layout-manager-view[data-v-6b407cbf] .wippy-layout-slot__content{flex:1 1 auto;min-width:0;min-height:0;overflow:visible}.wippy-layout-drawer-backdrop[data-v-6b407cbf]{position:absolute;inset:0;background:var(--wippy-layout-drawer-backdrop, rgba(0, 0, 0, .35));z-index:800}@media(prefers-reduced-motion:no-preference){.wippy-layout-panel-mount--drawer-open[data-v-6b407cbf]{transition:visibility 0ms .2s}.wippy-layout-drawer-backdrop[data-v-6b407cbf]{animation:wippy-layout-drawer-backdrop-in-6b407cbf .2s ease}@keyframes wippy-layout-drawer-backdrop-in-6b407cbf{0%{opacity:0}to{opacity:1}}}', ih = { props: { type: "object", properties: { "composition-pattern": { type: "string", default: "", description: "The composition pattern of the page, used in inspect mode to check story rails." }, "page-css": { type: "string", default: "", description: "Scoped CSS for the dashboard page." }, "page-title": { type: "string", default: "", description: "The page title displayed when the optional header is present." }, header: { type: "object", default: null, description: "Optional page header with eyebrow, subtitle ({param} placeholders), badge, badge_note and controls (tile ids outside the layouts)." }, footer: { type: "string", enum: ["full", "quiet", "report"], default: "full", description: "Full tile freshness, quiet relative tile times, or one report time from the oldest content read. Quiet and report keep exact source details on each refresh control; report keeps stale and partial marks visible. All modes retain frame geometry." }, "sub-path": { type: "string", default: "", description: "The path below the page's mount route, without the query." }, "page-url": { type: "string", default: "", description: "Base URL of the page's endpoints, for example /api/v1/dashboards/pages/llm_usage." }, "page-id": { type: "string", default: "", description: "Optional plain string (not JSON): the page id. The board carries it as data-page-id, so CSS can select exactly one page. Without it the board has no data-page-id." }, "page-name": { type: "string", default: "", description: "Optional plain string (not JSON): the readable page name, of the form ^[a-z][a-z0-9-]{0,40}$. The board carries it as data-page-name. When it is missing or not of that form, the board uses the page id with each _ written as -." }, "page-revision": { type: "string", default: "", description: "Optional plain string (not JSON): the page revision. Inspect mode shows it in the inspect bar and in data-page-revision." }, "host-header": { type: "boolean", default: !1, description: "Hide the board title, subtitle and page refresh button when the host draws them. Page header controls and badges remain visible." }, "inspect-width": { type: "string", default: "", description: "Optional plain string (not JSON): a whole number of pixels from 364 to 3840. The board is then drawn at that width inside a wrapper that keeps the host width and scrolls sideways, with an inspect bar that names the page, the revision, the width and the theme, and lists the tiles whose content is cut. The width is the width that the layout engine measures. Another value, or none, means no inspect mode. The board carries data-inspect-width, data-page-revision and data-cut-tiles while the mode is on, and sends the cancelable event inspect-exit when the viewer leaves it." }, "inspect-error": { type: "string", default: "", description: "Optional plain string (not JSON), set by the page app when the page could not be read again on entry into inspect mode. The inspect bar then shows the revision as unknown and shows this text." }, layout: { type: "object", default: {}, description: "The breakpoints and layouts of the @wippy-fe/layout declaration. Panel ids are tile ids. row_height is content (the default: each row takes the height of its content) or fixed (each row keeps its size)." }, tiles: { type: "object", default: {}, description: "Map from tile id to its compiled form: name, surface, surface_base, tag, fields, options, data, actions, params, param, on, and the claim data: tile, tile_major, size_classes, state_display, draws_states, stream, incompatible." }, params: { type: "object", default: {}, description: "Parameter declarations: type, label, default and optional from_path." }, frame: { type: "object", default: {}, description: "The frame around each grid tile: { x: 44, y: 68, padding: 10 }. Includes 12 px margins, 10 px inner padding and a 24 px footer. Older { x, y } props have no extra padding." }, widths: { type: "object", default: {}, description: "The board widths at which the layouts md, lg and xl start, for example { md: 640, lg: 1024, xl: 1440 }. They become the breakpoints when the layout names none." } } } }, sh = {
  wippy: ih
};
class lh extends Bi {
  static get wippyConfig() {
    return {
      propsSchema: sh.wippy.props,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl", "iframeCssUrl"],
      inlineCss: ah + rh
    };
  }
  static get vueConfig() {
    return {
      rootComponent: oh,
      plugins: [Al]
    };
  }
}
ui(import.meta.url, lh);
