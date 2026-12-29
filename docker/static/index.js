import { ref as C, createApp as M } from "vue";
import { addCollection as B } from "@iconify/vue";
import { config as L, addIcons as q, on as W, applyThemeMode as z, host as F, hostCss as K, loadCss as Y, define as J } from "@wippy-fe/proxy";
import { getActivePinia as G, createPinia as Q, setActivePinia as X } from "pinia";
var R = "data-wippy-visible";
function I(r) {
  const o = r.getAttribute(R);
  return o === "true" ? !0 : o === "false" ? !1 : null;
}
var Z = Object.defineProperty, D = (r) => {
  throw TypeError(r);
}, rr = (r, o, e) => o in r ? Z(r, o, { enumerable: !0, configurable: !0, writable: !0, value: e }) : r[o] = e, l = (r, o, e) => rr(r, typeof o != "symbol" ? o + "" : o, e), H = (r, o, e) => o.has(r) || D("Cannot " + e), or = (r, o, e) => (H(r, o, "read from private field"), e ? e.call(r) : o.get(r)), er = (r, o, e) => o.has(r) ? D("Cannot add the same private member more than once") : o instanceof WeakSet ? o.add(r) : o.set(r, e), tr = (r, o, e, t) => (H(r, o, "write to private field"), o.set(r, e), e), ar = [
  "themeConfigUrl",
  "primeVueCssUrl",
  "markdownCssUrl",
  "iframeCssUrl"
], ir = [
  ":where([data-wippy-theme-root]).w-theme-light",
  ":where([data-wippy-theme-root]).w-theme-dark"
].join(`,
`);
function T(r) {
  const o = r.startsWith("--") ? r : `--${r}`;
  return /^--[-\w\u0080-\uFFFF]+$/.test(o) ? o : null;
}
function nr(...r) {
  const o = /* @__PURE__ */ new Set();
  for (const e of r)
    if (e)
      for (const [t, a] of Object.entries(e)) {
        if ((t === "@light" || t === "@dark") && a && typeof a == "object") {
          for (const [c, n] of Object.entries(a)) {
            const d = typeof n == "string" ? T(c) : null;
            d && o.add(d);
          }
          continue;
        }
        const i = typeof a == "string" ? T(t) : null;
        i && o.add(i);
      }
  return [...o].sort();
}
function sr(r) {
  if (r.length === 0)
    return "";
  const o = r.map((e) => `  ${e}: inherit;`).join(`
`);
  return `${ir} {
${o}
}`;
}
function pr(r, o) {
  const e = sr(o);
  e && N(r, e, "@wippy-fe/css-variables-bridge");
}
function cr(r, o) {
  const t = (o ?? ar).map(async (a) => {
    const i = K[a];
    if (!i)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${a}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await Y(i);
    } catch (c) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${a}" (${i}):`, c), null;
    }
  });
  return Promise.all(t).then((a) => {
    for (const i of a) {
      if (!i)
        continue;
      const c = document.createElement("style");
      c.textContent = i, c.setAttribute("role", "@wippy-fe/host-css"), r.appendChild(c);
    }
  });
}
function lr(r, o) {
  const e = document.createElement("style");
  e.textContent = o, r.appendChild(e);
}
function N(r, o, e) {
  if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype) {
    const a = new CSSStyleSheet();
    a.replaceSync(o), r.adoptedStyleSheets = [...r.adoptedStyleSheets, a];
    return;
  }
  const t = document.createElement("style");
  t.setAttribute("role", e), t.textContent = o, r.appendChild(t);
}
function dr(r, o) {
  N(r, o, "@wippy-fe/custom-css");
}
function U(r) {
  return r.__wippyHost ?? null;
}
function hr(r) {
  return r.replace(/-([a-z])/g, (o, e) => e.toUpperCase());
}
function xr(r, o, e) {
  switch (e.type) {
    case "string":
      return { value: o };
    case "number": {
      const t = Number.parseFloat(o);
      return Number.isNaN(t) ? { value: void 0, error: `Invalid ${r}: expected a number` } : { value: t };
    }
    case "integer": {
      const t = Number.parseInt(o, 10);
      return Number.isNaN(t) ? { value: void 0, error: `Invalid ${r}: expected an integer` } : { value: t };
    }
    case "boolean":
      return { value: o !== "false" };
    case "array":
    case "object":
      try {
        const t = JSON.parse(o);
        return e.type === "array" && !Array.isArray(t) ? { value: void 0, error: `Invalid ${r}: expected a JSON array` } : { value: t };
      } catch {
        return { value: void 0, error: `Invalid ${r}: must be valid JSON` };
      }
    default:
      return { value: o };
  }
}
function P(r, o) {
  const e = {}, t = [];
  for (const [a, i] of Object.entries(o.properties)) {
    const c = r.getAttribute(a), n = hr(a);
    if (c === null) {
      i.default !== void 0 && (e[n] = i.default);
      continue;
    }
    const d = xr(a, c, i);
    d.error ? t.push(d.error) : e[n] = d.value;
  }
  return { props: e, errors: t };
}
var ur = class {
  constructor(r, o) {
    l(this, "_props"), l(this, "_errors"), l(this, "_content"), l(this, "_hostVisibility"), l(this, "_propsListeners", /* @__PURE__ */ new Set()), l(this, "_contentListeners", /* @__PURE__ */ new Set()), l(this, "_hostVisibilityListeners", /* @__PURE__ */ new Set()), l(this, "_disposed", !1), l(this, "_emitToDom"), l(this, "props"), l(this, "events"), l(this, "content"), l(this, "hostVisibility"), this._props = r.props, this._errors = r.errors, this._content = r.content, this._hostVisibility = r.hostVisibility, this._emitToDom = o;
    const e = this;
    this.props = {
      get value() {
        return e._props;
      },
      get errors() {
        return e._errors;
      },
      subscribe(t, a) {
        return e._subscribeProps(t, a);
      }
    }, this.events = {
      emit(t, a) {
        e._disposed || e._emitToDom(t, a);
      }
    }, this.content = r.hasContent ? {
      get value() {
        return e._content;
      },
      subscribe(t, a) {
        return e._subscribeContent(t, a);
      }
    } : null, this.hostVisibility = {
      get value() {
        return e._hostVisibility;
      },
      subscribe(t, a) {
        return e._subscribeHostVisibility(t, a);
      }
    };
  }
  /** @internal */
  notifyProps(r, o) {
    if (!this._disposed) {
      this._props = r, this._errors = o;
      for (const e of this._propsListeners)
        e(r, o);
    }
  }
  /** @internal */
  notifyContent(r) {
    if (!this._disposed) {
      this._content = r;
      for (const o of this._contentListeners)
        o(r);
    }
  }
  /** @internal */
  notifyHostVisibility(r, o) {
    if (!(this._disposed || r === o)) {
      this._hostVisibility = r;
      for (const e of this._hostVisibilityListeners)
        e(r, o);
    }
  }
  /** @internal */
  dispose() {
    this._disposed || (this._disposed = !0, this._propsListeners.clear(), this._contentListeners.clear(), this._hostVisibilityListeners.clear());
  }
  _subscribeProps(r, o) {
    if (this._disposed || o?.signal?.aborted)
      return () => {
      };
    this._propsListeners.add(r), o?.immediate && r(this._props, this._errors);
    const e = () => {
      this._propsListeners.delete(r), o?.signal?.removeEventListener("abort", e);
    };
    return o?.signal?.addEventListener("abort", e, { once: !0 }), e;
  }
  _subscribeContent(r, o) {
    if (this._disposed || o?.signal?.aborted)
      return () => {
      };
    this._contentListeners.add(r), o?.immediate && r(this._content);
    const e = () => {
      this._contentListeners.delete(r), o?.signal?.removeEventListener("abort", e);
    };
    return o?.signal?.addEventListener("abort", e, { once: !0 }), e;
  }
  _subscribeHostVisibility(r, o) {
    if (this._disposed || o?.signal?.aborted)
      return () => {
      };
    this._hostVisibilityListeners.add(r), o?.immediate && r(this._hostVisibility, this._hostVisibility);
    const e = () => {
      this._hostVisibilityListeners.delete(r), o?.signal?.removeEventListener("abort", e);
    };
    return o?.signal?.addEventListener("abort", e, { once: !0 }), e;
  }
}, E, gr = class extends HTMLElement {
  constructor() {
    super(), l(this, "_internals"), l(this, "_contentObserver", null), l(this, "_initialized", !1), l(this, "_container", null), er(this, E, null), l(this, "_attachment", 0), l(this, "_reactive", null), l(this, "_lastProps", null), l(this, "_lastErrors", []), l(this, "_lastContent", null), l(this, "_themeUnsub", null), l(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = I(this);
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
    const r = this.wippyConfig, o = Object.keys(r.propsSchema.properties), e = r.extraObservedAttributes ?? [];
    return [.../* @__PURE__ */ new Set([...o, ...e, R])];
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
    return U(this);
  }
  /**
   * Emit a CustomEvent that bubbles and crosses shadow DOM boundaries.
   */
  emitEvent(r, o) {
    this.dispatchEvent(new CustomEvent(r, {
      bubbles: !0,
      composed: !0,
      detail: o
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
      const r = this.constructor.wippyConfig, o = !!r.contentTemplate;
      let e, t;
      if (this._lastProps !== null)
        e = this._lastProps, t = this._lastErrors;
      else {
        const i = P(this, r.propsSchema);
        r.validateProps && i.errors.push(...r.validateProps(i.props)), e = i.props, t = i.errors, this._lastProps = e, this._lastErrors = t;
      }
      const a = o ? this._lastContent ?? this._extractContent(r.contentTemplate) : null;
      o && this._lastContent === null && (this._lastContent = a), this._reactive = new ur(
        { props: e, errors: t, content: a, hasContent: o, hostVisibility: this._hostVisible },
        this.emitEvent.bind(this)
      );
    }
    return this._reactive;
  }
  // ── Lifecycle ──────────────────────────────────────────────
  connectedCallback() {
    const r = ++this._attachment;
    this._internals.states.add("loading");
    try {
      const o = this.constructor.wippyConfig, e = this._initialized, t = or(this, E) ?? tr(this, E, this.shadowRoot ?? this.attachShadow({ mode: o.shadowMode ?? "open" }));
      let a;
      if (this._container)
        a = this._container;
      else {
        if (this.onInit(t), r !== this._attachment)
          return;
        o.inlineCss && lr(t, o.inlineCss);
        try {
          const g = L?.theming, s = nr(
            g?.global?.cssVariables,
            g?.children?.cssVariables
          );
          pr(t, s);
        } catch {
        }
        if (o.customCss !== !1)
          try {
            const g = L?.theming, s = [g?.global?.customCSS, g?.children?.customCSS].filter(Boolean).join(`
`);
            s && dr(t, s);
          } catch {
          }
        (o.hostCssKeys === void 0 || o.hostCssKeys.length > 0) && cr(t, o.hostCssKeys), a = document.createElement("div"), a.setAttribute("data-wippy-theme-root", "");
        const h = o.containerClasses ?? [];
        h.length > 0 && a.classList.add(...h), t.appendChild(a), this._container = a, q(B);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = W("@theme", (h) => this._applyTheme(h)));
      const { props: i, errors: c } = P(this, o.propsSchema);
      o.validateProps && c.push(...o.validateProps(i));
      const n = i;
      this._lastProps = n, this._lastErrors = c;
      let d = null;
      if (o.contentTemplate && (d = this._extractContent(o.contentTemplate), this._lastContent = d, this._contentObserver = new MutationObserver(() => {
        const h = this._extractContent(o.contentTemplate);
        this._lastContent = h, this._reactive?.notifyContent(h), this.onContentChanged(h);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(t, a, n, c, d, e), r !== this._attachment)
        return;
      this._internals.states.delete("loading"), this._internals.states.add("ready"), e || (this._initialized = !0), this.onReady(), r === this._attachment && this.emitEvent("load");
    } catch (o) {
      if (r !== this._attachment || (this.onError(o), r !== this._attachment))
        return;
      this._internals.states.delete("loading"), this._internals.states.add("error"), this.emitEvent("error", {
        message: o instanceof Error ? o.message : String(o),
        error: o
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
  _applyTheme(r = F.getThemeMode?.()) {
    z(r, this), this._container && z(r, this._container);
  }
  disconnectedCallback() {
    const r = ++this._attachment;
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), z("auto", this), this._container && z("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), r === this._attachment && (this.emitEvent("unload"), r === this._attachment && (this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus));
  }
  attributeChangedCallback(r, o, e) {
    if (o === e)
      return;
    if (r === R) {
      const n = this._hostVisible, d = I(this);
      if (d === n)
        return;
      this._hostVisible = d, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(d, n), this.onHostVisibilityChanged(d, n));
      return;
    }
    const t = this.constructor.wippyConfig, { props: a, errors: i } = P(this, t.propsSchema);
    t.validateProps && i.push(...t.validateProps(a));
    const c = a;
    this._lastProps = c, this._lastErrors = i, this._reactive?.notifyProps(c, i), this.onPropsChanged(c, i);
  }
  // ── Hooks ──────────────────────────────────────────────────
  /** Called right after shadow DOM is attached, before CSS or container. */
  onInit(r) {
  }
  /** Called after internals state is set to ready, before the `load` event. */
  onReady() {
  }
  /** Called when connectedCallback throws. Default logs to console. */
  onError(r) {
    console.error(`${this.constructor.name} initialization failed:`, r);
  }
  /** Called when observed attributes change. Override to update framework state. */
  onPropsChanged(r, o) {
  }
  /**
   * Called when the host changes logical activity. `null` means unmanaged.
   * This does not imply a DOM remount or a CSS/viewport visibility change.
   */
  onHostVisibilityChanged(r, o) {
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
  _extractContent(r) {
    const o = this.querySelector(`template[data-type="${r}"]`);
    return o ? o.content.textContent?.trim() || o.textContent?.trim() || "" : null;
  }
  /** Called when child `<template>` content changes. Override to update framework state. */
  onContentChanged(r) {
  }
};
E = /* @__PURE__ */ new WeakMap();
function mr(r) {
  return r.__wippyHostBus ?? null;
}
function vr(r) {
  return r.dataset.wippyPanelId ?? null;
}
var br = Object.defineProperty, fr = (r, o, e) => o in r ? br(r, o, { enumerable: !0, configurable: !0, writable: !0, value: e }) : r[o] = e, v = (r, o, e) => fr(r, typeof o != "symbol" ? o + "" : o, e);
function kr(r, o) {
  return { lazyConfig: r, mountLifecycle: !0, lazyUi: o };
}
function O(r, o, e) {
  const t = r.createElement("div"), a = e ? o.failed : o.loading;
  t.dataset.lazyState = e ? "failed" : "loading", t.setAttribute("role", e ? "alert" : "status"), t.setAttribute("aria-label", a), t.style.cssText = "display:grid;place-items:center;text-align:center;";
  const i = o.surface === "page";
  if (t.style.cssText += i ? "block-size:100%;min-block-size:0;" : "min-block-size:2rem;font-size:.875rem;", e)
    t.style.color = "var(--p-danger-500, currentColor)", t.textContent = !i && o.iconOnly ? "⚠" : a, !i && o.iconOnly && (t.title = a);
  else {
    const c = r.createElement("style");
    c.textContent = '@media (prefers-reduced-motion: no-preference) { [data-lazy-state="loading"] > [data-wippy-spinner] { animation: wippy-lazy-spin 1s linear infinite; } } @keyframes wippy-lazy-spin { to { transform: rotate(1turn); } }';
    const n = r.createElement("span");
    n.dataset.wippySpinner = "", n.setAttribute("aria-hidden", "true"), n.style.cssText = "display:block;box-sizing:border-box;inline-size:1em;block-size:1em;border:2px solid var(--p-surface-300, currentColor);border-top-color:var(--p-primary-color, currentColor);border-radius:50%;", n.style.fontSize = i ? "2rem" : "1em", t.append(c, n);
  }
  return t;
}
var yr = /* @__PURE__ */ Symbol("wippy:emit"), wr = /* @__PURE__ */ Symbol("wippy:props"), _r = /* @__PURE__ */ Symbol("wippy:props_error"), Cr = /* @__PURE__ */ Symbol("wippy:content"), zr = /* @__PURE__ */ Symbol("wippy:panel-id"), Sr = /* @__PURE__ */ Symbol("wippy:layout-bus"), Er = /* @__PURE__ */ Symbol("wippy:host"), Vr = /* @__PURE__ */ Symbol("wippy:host-visibility"), S = /* @__PURE__ */ new WeakMap();
function j(r, o) {
  const e = S.get(r);
  if (e)
    return e;
  const t = Promise.resolve().then(o);
  return S.set(r, t), t.catch(() => {
    S.get(r) === t && S.delete(r);
  }), t;
}
var Pr = class extends gr {
  constructor() {
    super(...arguments), v(this, "_vueApp", null), v(this, "_mountingApp", !1), v(this, "_mountState", "idle"), v(this, "_feedback", null), v(this, "_propsRef", C({})), v(this, "_errorsRef", C([])), v(this, "_contentRef", C(null)), v(this, "_hostVisibilityRef", C(null)), v(this, "_bridgeAbort", null);
  }
  /**
   * Override to provide Vue-specific configuration.
   */
  static get vueConfig() {
    throw new Error("WippyVueElement subclass must override static get vueConfig()");
  }
  /** Prepare the implementation without creating a Vue or Pinia instance. */
  static async preloadImplementation() {
    const r = this.vueConfig;
    r.mountLifecycle && !r.rootComponent && r.lazyConfig && await j(this, r.lazyConfig);
  }
  /** Undefined on configurations that use only the legacy load event. */
  get wippyMountState() {
    return this.constructor.vueConfig.mountLifecycle ? this._mountState : void 0;
  }
  onMount(r, o, e, t, a, i) {
    const c = this.constructor, n = c.vueConfig, d = new AbortController();
    this._bridgeAbort = d;
    const h = () => !d.signal.aborted && this._bridgeAbort === d;
    this._mountState = "mounting", this._propsRef.value = e, this._errorsRef.value = t, this._contentRef.value = a ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const s of t)
      if (this.emitEvent("invalid", { message: s }), !h())
        return;
    this.reactive.props.subscribe((s, x) => {
      this._propsRef.value = s, this._errorsRef.value = [...x];
      for (const p of x)
        this.emitEvent("invalid", { message: p });
    }, { signal: d.signal }), this.reactive.content && this.reactive.content.subscribe((s) => {
      this._contentRef.value = s;
    }, { signal: d.signal }), this.reactive.hostVisibility.subscribe((s) => {
      this._hostVisibilityRef.value = s;
    }, { signal: d.signal });
    const g = (s) => {
      if (!h())
        return;
      const x = G(), p = M(s.rootComponent);
      let f = !1, b = !1, k, y;
      this._mountingApp = !0;
      try {
        const w = Q();
        if (s.piniaPlugins)
          for (const m of s.piniaPlugins)
            w.use(m);
        p.use(w);
        for (const m of s.plugins ?? [])
          p.use(m);
        if (p.provide(wr, this._propsRef), p.provide(_r, this._errorsRef), p.provide(yr, this.emitEvent.bind(this)), p.provide(Cr, this._contentRef), p.provide(Vr, this._hostVisibilityRef), p.provide(zr, vr(this)), p.provide(Sr, mr(this)), p.provide(Er, U(this)), s.providers?.(p, this), !h())
          return;
        if (y = p.config.errorHandler, n.mountLifecycle && (p.config.errorHandler = (m, A, u) => {
          b || (k = m), b = !0, y?.(m, A, u);
        }), p.mount(o), f = !0, b)
          throw k;
        h() && (this._vueApp = p);
      } finally {
        n.mountLifecycle && f && (p.config.errorHandler = y);
        try {
          f && (b || !h()) && p.unmount();
        } finally {
          X(x), this._mountingApp = !1;
        }
      }
      n.mountLifecycle && queueMicrotask(() => {
        h() && this.isConnected && (this._mountState = "mounted", this.dispatchEvent(new Event("wippy-mounted")));
      });
    };
    if (n.rootComponent) {
      if (this._mountingApp && n.mountLifecycle) {
        queueMicrotask(() => {
          try {
            g(n);
          } catch (s) {
            h() && (this._mountState = "failed", this.emitEvent("error", { message: s instanceof Error ? s.message : String(s), error: s }));
          }
        });
        return;
      }
      try {
        g(n);
      } catch (s) {
        if (h())
          throw this._mountState = "failed", s;
      }
    } else if (n.lazyConfig) {
      const s = o.ownerDocument, x = n.lazyUi;
      x?.surface === "page" && (o.style.blockSize = "100%", o.style.minBlockSize = "0");
      let p = !1, f, b;
      const k = () => {
        clearTimeout(f), clearTimeout(b), this._feedback?.remove(), this._feedback = null;
      };
      d.signal.addEventListener("abort", k, { once: !0 });
      const y = () => {
        if (!h() || p)
          return;
        const u = x ? O(s, x, !1) : s.createElement("wippy-loading");
        u.setAttribute("no-bg", ""), this._feedback = u, o.appendChild(u);
      }, w = (u) => {
        if (!h())
          return;
        p = !0, k(), this._mountState = "failed";
        const V = x?.failed ?? (u instanceof Error ? u.message : String(u)), _ = x ? O(s, x, !0) : s.createElement("wippy-error");
        x || (_.setAttribute("title", "Failed to load"), _.setAttribute("message", V)), this._feedback = _, o.appendChild(_), this.emitEvent("error", x ? { message: V, error: u } : { message: V });
      }, m = x?.delay ?? (x?.surface === "compact" ? 200 : 0);
      m > 0 ? f = setTimeout(y, m) : y(), x && (b = setTimeout(() => w(new Error("The component did not load in time.")), x.timeout ?? 3e4)), (n.mountLifecycle ? j(c, n.lazyConfig) : n.lazyConfig()).then((u) => {
        !h() || p || (p = !0, k(), g(u));
      }, (u) => {
        p || w(u);
      }).catch(w);
    } else
      throw this._mountState = "failed", new Error("WippyVueElement vueConfig must provide rootComponent or lazyConfig");
  }
  onUnmount() {
    this._bridgeAbort?.abort(), this._bridgeAbort = null, this._mountState = "idle", this._feedback?.remove(), this._feedback = null;
    const r = this._vueApp;
    this._vueApp = null, r?.unmount();
  }
};
const Rr = `:root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-ink-end: black;--kx-ink-darkest: 0;--kx-ink-lightest: .43;--kx-ink-danger: color-mix(in srgb, var(--p-danger-500) 40%, var(--kx-ink-end));--kx-ink-warn: color-mix(in srgb, var(--p-warn-500) 40%, var(--kx-ink-end));--kx-ink-success: color-mix(in srgb, var(--p-success-500) 40%, var(--kx-ink-end));--kx-ink-info: color-mix(in srgb, var(--p-info-500) 40%, var(--kx-ink-end));--kx-ink-help: color-mix(in srgb, var(--p-help-500) 40%, var(--kx-ink-end));--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@supports (color: oklch(from red clamp(0,l,1) c h)){:host,:root{--kx-ink-danger: oklch(from var(--p-danger-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-warn: oklch(from var(--p-warn-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-success: oklch(from var(--p-success-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-info: oklch(from var(--p-info-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h);--kx-ink-help: oklch(from var(--p-help-500) clamp(var(--kx-ink-darkest), l, var(--kx-ink-lightest)) c h)}}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6);--kx-ink-end: white;--kx-ink-darkest: .76;--kx-ink-lightest: 1}.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset);box-shadow:none}.p-button.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color)!important;outline:none!important;box-shadow:var(--p-focus-ring-shadow)!important}.p-button.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color)!important;outline-offset:var(--p-focus-ring-offset)!important;box-shadow:none!important}.kx-head{display:flex;align-items:center;gap:12px;padding:20px 24px 14px;flex-wrap:wrap}.kx-head-icon{width:40px;height:40px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-head-icon svg{width:22px;height:22px}.kx-head-text{flex:1 1 12rem;min-width:0}.kx-title{font-size:17px;font-weight:700;color:var(--p-text-color);margin:0}.kx-head-sub{font-size:13px;color:var(--p-text-muted-color);margin:2px 0 0}.kx-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}@media(max-width:767px){.kx-head{padding:12px 16px;gap:8px}.kx-head-icon,.kx-head-text{display:none}.kx-head-actions{flex:1 1 100%;margin-left:0}.kx-head-actions .kx-search{flex:1 1 140px;min-width:0;width:auto;max-width:none}.kx-head-actions .kx-count-muted{display:none}}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--kx-ink-danger)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 18%,transparent)}.kx-btn-danger{background:var(--p-danger-600);color:var(--p-danger-contrast-color);border-color:var(--p-danger-600)}.kx-btn-danger:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-600) 88%,var(--p-surface-950));border-color:color-mix(in srgb,var(--p-danger-600) 88%,var(--p-surface-950))}.p-button:not(.p-button-icon-only):not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height)}.p-button.p-button-icon-only:not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height);width:var(--kx-control-height);padding:0}.p-button.p-button-sm:not(.p-button-icon-only){height:var(--kx-control-height-sm)}.p-button.p-button-icon-only.p-button-sm{height:var(--kx-control-height-sm);width:var(--kx-control-height-sm);padding:0}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input::-webkit-search-cancel-button{display:none}.kx-search-bar{width:220px;max-width:40vw}@media(max-width:640px){.kx-search-bar{flex:1 1 156px;width:auto;min-width:min(156px,100%);max-width:none}}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:color-mix(in srgb,var(--p-primary-color) 75%,var(--p-text-color))}.kx-btn-quiet{background:transparent;color:var(--kx-ink-danger);border-color:transparent}.kx-btn-quiet:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);border-color:color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-tabs{display:flex;align-items:stretch;gap:2px;flex-wrap:wrap;width:100%;border-bottom:1px solid var(--p-content-border-color)}.kx-tab{position:relative;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 13px;margin-bottom:-1px;border:none;border-bottom:2px solid transparent;cursor:pointer;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:13px;font-weight:600;transition:color .14s,border-color .14s}.kx-tab:hover{color:var(--p-text-color)}.kx-tab.on{color:var(--p-primary-color);border-bottom-color:var(--p-primary-color)}.kx-tab:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow);border-radius:var(--kx-radius-8)}.kx-tab svg{width:15px;height:15px}.kx-formfield{min-width:0;display:flex;flex-direction:column;gap:5px}.kx-formfield-label{color:var(--p-text-muted-color);font-size:11.5px;font-weight:680}.kx-formfield-help{color:var(--p-text-muted-color);font-size:11.5px;line-height:1.35}.kx-textinput{width:100%;min-width:0;height:var(--kx-control-height);padding:0 10px;border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background);color:var(--p-text-color);font:inherit;font-size:13px}.kx-textinput:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-textinput:read-only{color:var(--p-text-muted-color);background:var(--kx-overlay-subtle)}.kx-textinput:disabled{opacity:.6}.kx-textinput.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}textarea.kx-textinput{height:auto;min-height:120px;padding:9px 10px;line-height:1.45;resize:vertical}.kx-ctx-overlay{position:fixed;inset:0;z-index:1200}.kx-ctx{position:absolute;min-width:168px;padding:4px;display:flex;flex-direction:column;background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-10);box-shadow:0 10px 30px color-mix(in srgb,var(--p-text-color) 20%,transparent)}.kx-ctx-item{height:var(--kx-control-height-sm);padding:0 10px;border:0;border-radius:var(--kx-radius-6);text-align:start;background:transparent;color:var(--p-text-color);font:inherit;font-size:13px;cursor:pointer}.kx-ctx-item:hover:not(:disabled),.kx-ctx-item:focus-visible{background:var(--kx-surface-2);outline:none}.kx-ctx-item:disabled{color:var(--p-text-muted-color);cursor:default}.kx-ctx-item.danger{color:var(--kx-ink-danger)}.kx-seg{display:inline-flex;padding:2px;gap:2px;border-radius:var(--kx-radius-8);background:var(--kx-surface-2);border:1px solid var(--p-content-border-color)}.kx-seg-opt{display:inline-flex;align-items:center;gap:6px;height:calc(var(--kx-control-height) - 8px);padding:0 12px;border:0;border-radius:var(--kx-radius-6);background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;cursor:pointer}.kx-seg-opt:hover{color:var(--p-text-color)}.kx-seg-opt.on{background:var(--p-content-background);color:var(--p-text-color);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 14%,transparent)}.kx-seg-opt:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-seg-opt svg{width:15px;height:15px}.kx-seg-count{min-width:17px;height:17px;padding:0 4px;border-radius:var(--kx-radius-6);display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700;color:color-mix(in srgb,var(--p-primary-color) 75%,var(--p-text-color));background:color-mix(in srgb,var(--p-primary-color) 16%,transparent)}.kx-nativeselect{appearance:none;height:var(--kx-control-height);padding:0 30px 0 10px;font:inherit;font-size:13px;color:var(--p-text-color);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background) url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%239aa0a6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6 -6'/></svg>") no-repeat right 8px center / 16px}.kx-nativeselect:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-nativeselect:disabled{opacity:.6}.kx-switch{display:inline-flex;align-items:center;gap:9px;cursor:pointer;user-select:none}.kx-switch.disabled{opacity:.5;cursor:default}.kx-switch-track{position:relative;width:34px;height:20px;padding:0;border:0;border-radius:999px;cursor:inherit;background:color-mix(in srgb,var(--p-text-color) 22%,transparent);transition:background .14s}.kx-switch-track[aria-checked=true]{background:var(--p-primary-color)}.kx-switch-track:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-switch-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--p-content-background);transition:transform .14s}.kx-switch-track[aria-checked=true] .kx-switch-thumb{transform:translate(14px)}.kx-switch-label{font-size:13px;color:var(--p-text-color)}.kx-notice{display:flex;align-items:flex-start;gap:9px;padding:11px 14px;border-radius:var(--kx-radius-14);font-size:13px;line-height:1.5;background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-notice svg{width:16px;height:16px;flex:none;margin-top:1px}.kx-notice.info svg{color:var(--p-primary-color)}.kx-notice.warn{background:color-mix(in srgb,var(--p-warn-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-warn-500) 30%,transparent)}.kx-notice.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-notice.help{background:color-mix(in srgb,var(--p-help-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-help-500) 30%,transparent)}.kx-notice.success{background:color-mix(in srgb,var(--p-success-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-success-500) 30%,transparent)}.kx-notice.success svg{color:var(--p-success-500)}.kx-notice-text{flex:1;min-width:0}.kx-notice.warn svg{color:var(--p-warn-500)}.kx-notice.error svg{color:var(--p-danger-500)}.kx-notice.help svg{color:var(--p-help-500)}.kx-notice-action{margin-left:8px;padding:2px 10px;border-radius:var(--kx-radius-8);font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:inherit;border:1px solid currentColor}.kx-notice-action:hover:not(:disabled){background:color-mix(in srgb,currentColor 10%,transparent)}.kx-notice-action:disabled{opacity:.6;cursor:default}:is(.kx-drawer-mask,.kx-modal-mask):focus{outline:none;box-shadow:none}.kx-drawer-mask{position:fixed;inset:0;z-index:1000;display:flex;justify-content:flex-end;overflow:clip;background:color-mix(in srgb,var(--p-text-color) 32%,transparent);backdrop-filter:blur(2px)}.kx-drawer{width:min(560px,100%);min-width:0;box-sizing:border-box;height:100%;display:flex;flex-direction:column;background:var(--p-content-background);border-left:1px solid var(--p-content-border-color);box-shadow:-16px 0 50px -12px color-mix(in srgb,var(--p-text-color) 40%,transparent)}.kx-drawer-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid var(--p-content-border-color);flex:none}.kx-drawer-title{display:inline-flex;align-items:center;gap:9px;font-size:15px;font-weight:700;color:var(--p-text-color)}.kx-drawer-title svg{width:18px;height:18px;color:var(--p-primary-color)}.kx-drawer-b{flex:1;min-height:0;overflow-y:auto;padding:20px 20px 36px}.kx-drawer-enter-active,.kx-drawer-leave-active{transition:opacity .22s ease}.kx-drawer-enter-active .kx-drawer,.kx-drawer-leave-active .kx-drawer{transition:transform .26s cubic-bezier(.4,0,.2,1)}.kx-drawer-enter-from,.kx-drawer-leave-to{opacity:0}.kx-drawer-enter-from .kx-drawer,.kx-drawer-leave-to .kx-drawer{transform:translate(100%)}.kx-modal-mask{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;padding:20px;background:color-mix(in srgb,var(--p-text-color) 45%,transparent)}.kx-modal{width:min(460px,100%);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-14);overflow:hidden;box-shadow:0 20px 60px color-mix(in srgb,var(--p-text-color) 28%,transparent)}.kx-modal-h{display:flex;align-items:center;gap:11px;padding:14px 16px 4px}.kx-modal-h-ico{width:34px;height:34px;flex:none;display:grid;place-items:center;border-radius:var(--kx-radius-14);background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-modal.danger .kx-modal-h-ico{background:color-mix(in srgb,var(--p-danger-500) 14%,transparent);color:var(--p-danger-500)}.kx-modal-h-ico svg{width:17px;height:17px}.kx-modal-h-text{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}.kx-modal-h-title{font-size:14px;font-weight:700;color:var(--p-text-color)}.kx-modal-h-sub{font-size:12px;color:var(--p-text-muted-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-modal-body{padding:8px 16px 14px;font-size:13px;line-height:1.55;color:var(--p-text-muted-color)}.kx-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-modal-enter-active,.kx-modal-leave-active{transition:opacity .18s ease}.kx-modal-enter-from,.kx-modal-leave-to{opacity:0}.kx-drawer.wide{width:min(720px,100%)}.kx-drawer-f{flex:none;display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}:host,.docker-mount,wippy-loading,wippy-error{display:block;height:100%;min-height:0;min-width:0}.shell{position:relative;container:docker / inline-size;height:100%;min-height:0;overflow:hidden;font:13px var(--kx-font-body);color:var(--p-text-color);background:var(--p-content-background)}main{height:100%;overflow:auto}section{padding:18px 24px 32px}.resources{display:flex;gap:24px;padding:0 24px;overflow:auto;border-bottom:1px solid var(--p-content-border-color)}.resources button{border-radius:0;height:44px;color:var(--p-text-muted-color);border-bottom:2px solid transparent;padding:0 2px}.resources button[aria-pressed=true]{color:var(--p-primary-color);border-color:currentColor;font-weight:620}.host small{color:var(--kx-ink-primary);background:var(--kx-wash-primary);padding:2px 6px;border-radius:5px;font-size:10px}.host .popup{width:100%}.rel{position:relative}.icons button{color:var(--p-text-muted-color)}*{box-sizing:border-box}button,input,textarea,select{font:inherit;letter-spacing:inherit;color:inherit}button,.metric,.bar,.tabs,.tools,.title,.name,.icons,.bulk,.end,.pair,.numbers{display:flex;align-items:center;gap:9px}button{background:none;border:0;padding:8px;cursor:pointer;border-radius:7px;font-weight:520;white-space:nowrap;justify-content:center}button:hover,tr:not(.plain):hover,button.pair:hover{background:var(--kx-surface-1);color:var(--p-text-color)}button:disabled{opacity:.4;cursor:default}button:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible{outline:2px solid var(--p-primary-color);outline-offset:1px}.lucide{width:17px;height:17px;stroke-width:1.8;flex:none}h1,h2,h3,p{margin:0}h2{font-size:18px;letter-spacing:-.45px;overflow-wrap:anywhere}p{color:var(--p-text-muted-color);line-height:1.7;margin:16px 0}b{font-weight:600}small,code{font-size:12px;color:var(--p-text-muted-color)}code{font-family:ui-monospace,monospace;letter-spacing:.15px;font-size:11.5px}.spacer{flex:1}i{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--p-success-500)}.Stopped i,i.Stopped{background:var(--p-text-muted-color)}.Paused i,i.Paused{background:var(--p-warn-500)}.popup label{display:block;text-transform:uppercase;letter-spacing:1px;color:var(--p-text-muted-color);font-size:10px;font-weight:650;margin:29px 12px 11px}.active,.active:hover{color:var(--p-primary-color);background:var(--kx-wash-primary);font-weight:610}.title{margin-bottom:24px;gap:12px}.charts,.two{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-bottom:24px}article{border-radius:13px;background:var(--p-content-background);border:1px solid var(--p-content-border-color);box-shadow:0 2px 4px #14234a04,0 1px 2px #14234a03}.charts article{padding:17px 19px 0;overflow:hidden;position:relative}.metric{font-weight:540;color:var(--p-text-muted-color);gap:9px}.metric span{display:grid;place-items:center;width:29px;height:29px;border-radius:8px}.numbers{font-size:26px;font-weight:640;letter-spacing:-.9px;gap:5px;margin:10px 0 0;align-items:baseline}.numbers em{font-style:normal;font-size:18px;letter-spacing:-.5px}.numbers small{margin-left:4px;font-weight:440;letter-spacing:0}.tools{padding:0 18px;min-height:69px;gap:10px;flex-wrap:wrap}.tabs{gap:17px;align-self:stretch}.tabs button{color:var(--p-text-muted-color);border-radius:0;padding:0 2px;gap:7px;border-bottom:2px solid transparent;min-height:46px}.tabs button.current{border-color:var(--p-primary-color);color:var(--p-primary-color);font-weight:620}.tabs small,.ports small{background:var(--kx-surface-1);font-size:11px;padding:2px 5px;border-radius:5px}.current small{background:var(--kx-wash-primary);color:var(--p-primary-color)}input:not([type=checkbox],.kx-search-input),select,textarea{border:1px solid var(--p-content-border-color);border-radius:7px;padding:9px 11px;background:var(--p-content-background);color:var(--p-text-color);width:100%;min-width:0}.kx-search.search{width:220px;height:36px}input::placeholder{color:var(--p-text-muted-color)}input[type=checkbox]{width:15px;height:15px;margin:0;cursor:pointer;accent-color:var(--p-primary-color);vertical-align:middle}.scroll{overflow:auto;border-radius:0 0 12px 12px}table{width:100%;border-collapse:collapse;text-align:left;white-space:nowrap;font-variant-numeric:tabular-nums}td,th{border-top:1px solid var(--p-content-border-color);padding:0 12px;height:65px}td:first-child,th:first-child{padding-left:21px}td:last-child,th:last-child{padding-right:19px}td{font-size:13px;color:color-mix(in srgb,var(--p-text-color) 81%,var(--p-text-muted-color))}th{color:var(--p-text-muted-color);font-size:12px;font-weight:550;background:var(--kx-surface-1);height:42px}th button,button.text{padding:0;gap:6px;font:inherit}th svg.lucide{width:13px;opacity:.7}tr:not(.plain){cursor:pointer}.name{gap:12px;color:var(--p-text-color);font-weight:590;font-size:13.5px}.name code{display:block;margin-top:4px;font-weight:400}.logo{width:35px;height:35px;flex:none;background:#fff;display:grid;place-items:center;border:1px solid #e7eaf0;border-radius:9px;color:#647089}.badge{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;line-height:22px;padding:0 9px;font-weight:540;border-radius:20px;background:var(--kx-surface-1);color:var(--p-text-muted-color)}.badge.Running{background:var(--kx-wash-success);color:var(--kx-ink-success)}.badge.Paused{color:var(--kx-ink-warn);background:var(--kx-wash-warn)}.badge i{width:6px;height:6px}.clip{display:block;max-width:15cqw;text-overflow:ellipsis;overflow:hidden}.link{color:var(--p-primary-color);font-weight:500}.icons{gap:2px}.icons button{padding:6px}.popup{position:absolute;z-index:6;top:calc(100% + 6px);background:var(--p-content-background);padding:6px;border-radius:10px;border:1px solid var(--p-content-border-color);box-shadow:0 8px 28px #17204318;min-width:170px}.popup button{width:100%;justify-content:flex-start;padding:10px;gap:12px}.popup label{margin:10px}.right{right:0}footer,.bulk{color:var(--p-text-muted-color);font-size:12px;padding:16px 21px;border-top:1px solid var(--p-content-border-color)}.picked,.bulk{background:var(--kx-wash-primary)}.bulk{padding-block:6px;overflow:auto}.empty{display:grid;place-items:center;padding:36px;color:var(--p-text-muted-color)}.dialog{padding:25px;background:var(--p-content-background);overflow:auto;width:min(490px,96%);border-radius:15px}.dialog .title{margin:0}.dialog label{display:grid;gap:7px;margin-top:16px;font-weight:570;min-width:0}.dialog label>:is(input,select,textarea){font-weight:430}.dialog .two{margin:0}.end{margin-top:23px;justify-content:flex-end}.danger,.popup button.danger{color:var(--kx-ink-danger)}.bar{margin:16px 0;flex-wrap:wrap}.bar input{flex:1}.pair{width:100%;border-bottom:1px solid var(--p-content-border-color);justify-content:space-between;min-height:48px;padding:12px 0;color:var(--p-text-muted-color);overflow-wrap:anywhere}.pair b{color:var(--p-text-color);font-weight:520;max-width:68%;white-space:pre-wrap}.drawer .tabs{border-bottom:1px solid var(--p-content-border-color);margin-bottom:20px;overflow:auto}.two{grid-template-columns:repeat(2,minmax(0,1fr))}pre,textarea,.console input{font:12px/1.7 ui-monospace,monospace}pre,.console{white-space:pre-wrap;overflow-wrap:anywhere;padding:18px;background:#151a27;color:#ddf6ee;border-radius:9px}.console pre{padding:0;margin:0}.console input:not([type=checkbox]){background:none;color:inherit;border:none;outline:none;width:90%}.toast{position:absolute;bottom:22px;left:50%;transform:translate(-50%);background:var(--p-text-color);color:var(--p-content-background);padding:12px 18px;border-radius:10px;z-index:1400}@container docker (max-width: 1230px){.tabs{gap:11px}.tools{padding:8px 12px}.kx-search.search{width:185px}td,th{padding:0 7px}.icons{gap:0}.icons button{padding:4px}.name{gap:8px}.clip{max-width:13cqw}}@container docker (max-width: 900px){.charts{gap:10px}.numbers{font-size:21px}.numbers small{font-size:10px}.charts article{padding:12px 12px 0}.tools{gap:6px}}@container docker (max-width: 680px){section{padding:18px 12px}.title{margin-bottom:17px;gap:6px}.charts{margin-bottom:16px;gap:6px}.charts article{padding:10px 8px 0}.metric{font-size:11px;display:block}.metric span{margin-bottom:6px;width:24px;height:24px}.numbers{font-size:17px;gap:3px}.numbers em{font-size:11px}.numbers small{display:none}.tools{padding:6px 10px 12px}.tabs{width:100%;gap:10px;overflow:auto}.tabs button{font-size:12px;gap:4px}.tools .spacer{display:none}.search{flex:1;min-width:100px}.kx-search.search{width:100%}.two{grid-template-columns:1fr}.dialog .two{grid-template-columns:1fr 1fr}.drawer,.dialog{padding:16px}.clip{max-width:160px}td,th{padding:0 10px}td:first-child,th:first-child{padding-left:12px}.badge{padding:0 6px}.drawer .title{flex-wrap:wrap}.bar{gap:5px}.bar .kx-btn{padding:0 9px}}summary{cursor:pointer;color:var(--p-primary-color);margin:20px 0}h3{margin:22px 0 12px}@container docker (max-width: 680px){.containers :is(th,td):nth-child(n+4):nth-child(-n+7),.containers .icons button:not(:last-child){display:none}.containers :is(td,th):last-child{padding:0 6px;font-size:0}.containers :is(td,th){padding:0 4px}.containers :is(td,th):first-child{padding-left:10px}.containers .name button{display:block;max-width:30cqw;overflow:hidden;text-overflow:ellipsis}.containers .logo{width:30px;height:30px}.containers .name{font-size:12px;gap:6px}.containers code{font-size:10px}.containers .popup button{font-size:13px}}@container docker (max-width: 365px){.containers .logo,.count,.tabs small{display:none}.numbers{font-size:15px}.metric{font-size:10px}.tabs button{font-size:11px}}.kx-btn-primary,.kx-btn-primary:hover:not(:disabled){color:var(--p-button-primary-color, var(--p-primary-contrast-color))}.shell{font-family:"Inter Variable",var(--kx-font-body)}@container docker (max-width: 720px){.resources{padding:0 14px;gap:17px}.resources svg{display:none}.kx-head-actions{justify-content:space-between;gap:5px}.kx-head-actions .kx-btn{padding-inline:9px;gap:5px;font-size:12px}.host>button svg:first-child{display:none}.host small{padding:2px 4px}.kx-head-actions>.rel:last-child{margin-left:0}.host{margin-right:auto}}@container docker (max-width: 430px){.kx-head-actions>.kx-btn-primary{font-size:0;gap:0;width:34px}.kx-head-actions>.kx-btn-primary svg{width:18px;height:18px}.resources{gap:16px}.resources button{font-size:12px}}.charts article{padding:14px 16px}.numbers{font-size:21px}.clip,.name button.text{max-width:16cqw;display:block;overflow:hidden;text-overflow:ellipsis}.drawer .bar{flex-wrap:wrap}@container docker (max-width: 680px){.numbers{font-size:16px;flex-wrap:wrap}.charts article{padding:10px}.metric svg{display:none}.containers .name button.text{max-width:30cqw}}.host{min-width:0;max-width:min(40cqw,320px)}.host>button{max-width:100%}.host>button span{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.host .popup{width:max-content;max-width:min(360px,88cqw);max-height:45vh;overflow:auto}.host .popup button,.kx-modal-body,.kx-drawer-title,.dialog p,.empty,.toast{white-space:normal;overflow-wrap:anywhere}.host .popup button{text-align:left}.kx-drawer-title{min-width:0}.drawer .bar:first-child{margin-top:0}.drawer .tabs{overflow-x:auto}.empty{gap:10px;text-align:center}.empty strong{color:var(--p-text-color);font-size:15px}.kx-modal-mask{z-index:1100}.dialog{max-height:100%;box-shadow:0 14px 56px color-mix(in srgb,var(--p-text-color) 15%,transparent)}.ports{font-variant-numeric:tabular-nums}@container docker (max-width:720px){.host{max-width:40cqw}.kx-search.search{width:auto}.dialog .two{grid-template-columns:repeat(2,minmax(0,1fr))}}.log-options,.log-options label,.console label{display:flex;align-items:center;gap:6px}.log-options{justify-content:space-between;flex-wrap:wrap;color:var(--p-text-muted-color);font-size:12px}.log-options input{margin:0}.plan{margin-top:16px;overflow-wrap:anywhere}.failure-list{white-space:pre-wrap}.console input:not([type=checkbox]){min-width:0;flex:1}.console label:focus-within{outline:1px solid currentColor;outline-offset:3px;border-radius:4px}.console button{border:1px solid currentColor}`, Ar = { props: { type: "object", properties: {} } }, Lr = {
  wippy: Ar
};
class $ extends Pr {
  static get wippyConfig() {
    return {
      propsSchema: Lr.wippy.props,
      hostCssKeys: ["themeConfigUrl"],
      containerClasses: ["docker-mount"],
      inlineCss: Rr
    };
  }
  static get vueConfig() {
    return kr(
      () => import("./App-yKzRTXRm.js").then(({ default: o }) => ({
        rootComponent: o
      })),
      {
        surface: "page",
        loading: "Loading Docker…",
        failed: "Could not load Docker. Reload to try again.",
        timeout: 3e4
      }
    );
  }
}
async function Dr() {
  return $;
}
J(import.meta.url, $);
export {
  Dr as webComponent
};
