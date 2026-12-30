import { config as O, addIcons as Z, on as Q, applyThemeMode as p, host as X, hostCss as tt, loadCss as et, define as st, api as nt } from "@wippy-fe/proxy";
const it = (t, e, s, n = "") => {
  const i = t.split(":");
  if (t.slice(0, 1) === "@") {
    if (i.length < 2 || i.length > 3) return null;
    n = i.shift().slice(1);
  }
  if (i.length > 3 || !i.length) return null;
  if (i.length > 1) {
    const a = i.pop(), c = i.pop(), u = {
      provider: i.length > 0 ? i[0] : n,
      prefix: c,
      name: a
    };
    return m(u) ? u : null;
  }
  const r = i[0], o = r.split("-");
  if (o.length > 1) {
    const a = {
      provider: n,
      prefix: o.shift(),
      name: o.join("-")
    };
    return m(a) ? a : null;
  }
  if (s && n === "") {
    const a = {
      provider: n,
      prefix: "",
      name: r
    };
    return m(a, s) ? a : null;
  }
  return null;
}, m = (t, e) => t ? !!((e && t.prefix === "" || t.prefix) && t.name) : !1, R = Object.freeze({
  left: 0,
  top: 0,
  width: 16,
  height: 16
}), y = Object.freeze({
  rotate: 0,
  vFlip: !1,
  hFlip: !1
}), M = Object.freeze({
  ...R,
  ...y
}), E = Object.freeze({
  ...M,
  body: "",
  hidden: !1
});
function rt(t, e) {
  const s = {};
  !t.hFlip != !e.hFlip && (s.hFlip = !0), !t.vFlip != !e.vFlip && (s.vFlip = !0);
  const n = ((t.rotate || 0) + (e.rotate || 0)) % 4;
  return n && (s.rotate = n), s;
}
function T(t, e) {
  const s = rt(t, e);
  for (const n in E) n in y ? n in t && !(n in s) && (s[n] = y[n]) : n in e ? s[n] = e[n] : n in t && (s[n] = t[n]);
  return s;
}
function ot(t, e) {
  const s = t.icons, n = t.aliases || /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null);
  function r(o) {
    if (s[o]) return i[o] = [];
    if (!(o in i)) {
      i[o] = null;
      const a = n[o] && n[o].parent, c = a && r(a);
      c && (i[o] = [a].concat(c));
    }
    return i[o];
  }
  return Object.keys(s).concat(Object.keys(n)).forEach(r), i;
}
function at(t, e, s) {
  const n = t.icons, i = t.aliases || /* @__PURE__ */ Object.create(null);
  let r = {};
  function o(a) {
    r = T(n[a] || i[a], r);
  }
  return o(e), s.forEach(o), T(t, r);
}
function $(t, e) {
  const s = [];
  if (typeof t != "object" || typeof t.icons != "object") return s;
  t.not_found instanceof Array && t.not_found.forEach((i) => {
    e(i, null), s.push(i);
  });
  const n = ot(t);
  for (const i in n) {
    const r = n[i];
    r && (e(i, at(t, i, r)), s.push(i));
  }
  return s;
}
const ct = {
  provider: "",
  aliases: {},
  not_found: {},
  ...R
};
function w(t, e) {
  for (const s in e) if (s in t && typeof t[s] != typeof e[s]) return !1;
  return !0;
}
function q(t) {
  if (typeof t != "object" || t === null) return null;
  const e = t;
  if (typeof e.prefix != "string" || !t.icons || typeof t.icons != "object" || !w(t, ct)) return null;
  const s = e.icons;
  for (const i in s) {
    const r = s[i];
    if (!i || typeof r.body != "string" || !w(r, E)) return null;
  }
  const n = e.aliases || /* @__PURE__ */ Object.create(null);
  for (const i in n) {
    const r = n[i], o = r.parent;
    if (!i || typeof o != "string" || !s[o] && !n[o] || !w(r, E)) return null;
  }
  return e;
}
const j = /* @__PURE__ */ Object.create(null);
function lt(t, e) {
  return {
    provider: t,
    prefix: e,
    icons: /* @__PURE__ */ Object.create(null),
    missing: /* @__PURE__ */ new Set()
  };
}
function D(t, e) {
  const s = j[t] || (j[t] = /* @__PURE__ */ Object.create(null));
  return s[e] || (s[e] = lt(t, e));
}
function ut(t, e) {
  return q(e) ? $(e, (s, n) => {
    n ? t.icons[s] = n : t.missing.add(s);
  }) : [];
}
function ht(t, e, s) {
  try {
    if (typeof s.body == "string")
      return t.icons[e] = { ...s }, !0;
  } catch {
  }
  return !1;
}
let b = !1;
function ft(t) {
  return b = t, b;
}
function dt(t, e) {
  const s = it(t, !0, b);
  if (!s) return !1;
  const n = D(s.provider, s.prefix);
  return e ? ht(n, s.name, e) : (n.missing.add(s.name), !0);
}
function H(t, e) {
  if (typeof t != "object") return !1;
  if (typeof e != "string" && (e = t.provider || ""), b && !e && !t.prefix) {
    let i = !1;
    return q(t) && (t.prefix = "", $(t, (r, o) => {
      dt(r, o) && (i = !0);
    })), i;
  }
  const s = t.prefix;
  if (!m({
    prefix: s,
    name: "a"
  })) return !1;
  const n = D(e, s);
  return !!ut(n, t);
}
const pt = Object.freeze({
  width: null,
  height: null
}), mt = Object.freeze({
  ...pt,
  ...y
}), _t = /* @__PURE__ */ Object.create(null);
function yt(t, e) {
  _t[t] = e;
}
function K(t) {
  let e;
  if (typeof t.resources == "string") e = [t.resources];
  else if (e = t.resources, !(e instanceof Array) || !e.length) return null;
  return {
    resources: e,
    path: t.path || "/",
    maxURL: t.maxURL || 500,
    rotate: t.rotate || 2e3,
    timeout: t.timeout || 1e4,
    random: t.random === !0,
    index: t.index || 0,
    dataAfterTimeout: t.dataAfterTimeout !== !1
  };
}
const P = /* @__PURE__ */ Object.create(null);
P[""] = K({ resources: ["https://api.iconify.design", "https://api2.iconify.design"] });
function bt(t, e) {
  const s = K(e);
  return s === null ? !1 : (P[t] = s, !0);
}
function B(t) {
  return P[t];
}
const gt = () => {
  let t;
  try {
    if (t = fetch, typeof t == "function") return t;
  } catch {
  }
};
let A = gt();
function vt(t, e) {
  const s = B(t);
  if (!s) return 0;
  let n;
  if (!s.maxURL) n = 0;
  else {
    let i = 0;
    s.resources.forEach((o) => {
      i = Math.max(i, o.length);
    });
    const r = e + ".json?icons=";
    n = s.maxURL - i - s.path.length - r.length;
  }
  return n;
}
function Ct(t) {
  return t === 404;
}
const wt = (t, e, s) => {
  const n = [], i = vt(t, e), r = "icons";
  let o = {
    type: r,
    provider: t,
    prefix: e,
    icons: []
  }, a = 0;
  return s.forEach((c, u) => {
    a += c.length + 1, a >= i && u > 0 && (n.push(o), o = {
      type: r,
      provider: t,
      prefix: e,
      icons: []
    }, a = c.length), o.icons.push(c);
  }), n.push(o), n;
};
function St(t) {
  if (typeof t == "string") {
    const e = B(t);
    if (e) return e.path;
  }
  return "/";
}
const It = (t, e, s) => {
  if (!A) {
    s("abort", 424);
    return;
  }
  let n = St(e.provider);
  switch (e.type) {
    case "icons": {
      const r = e.prefix, o = e.icons.join(","), a = new URLSearchParams({ icons: o });
      n += r + ".json?" + a.toString();
      break;
    }
    case "custom": {
      const r = e.uri;
      n += r.slice(0, 1) === "/" ? r.slice(1) : r;
      break;
    }
    default:
      s("abort", 400);
      return;
  }
  let i = 503;
  A(t + n).then((r) => {
    const o = r.status;
    if (o !== 200) {
      setTimeout(() => {
        s(Ct(o) ? "abort" : "next", o);
      });
      return;
    }
    return i = 501, r.json();
  }).then((r) => {
    if (typeof r != "object" || r === null) {
      setTimeout(() => {
        r === 404 ? s("abort", r) : s("next", i);
      });
      return;
    }
    setTimeout(() => {
      s("success", r);
    });
  }).catch(() => {
    s("next", i);
  });
}, Et = {
  prepare: wt,
  send: It
};
({
  ...mt
});
const k = {
  backgroundColor: "currentColor"
}, xt = {
  backgroundColor: "transparent"
}, N = {
  Image: "var(--svg)",
  Repeat: "no-repeat",
  Size: "100% 100%"
}, F = {
  webkitMask: k,
  mask: k,
  background: xt
};
for (const t in F) {
  const e = F[t];
  for (const s in N)
    e[t + s] = N[s];
}
const S = {};
["horizontal", "vertical"].forEach((t) => {
  const e = t.slice(0, 1) + "Flip";
  S[t + "-flip"] = e, S[t.slice(0, 1) + "-flip"] = e, S[t + "Flip"] = e;
});
ft(!0);
yt("", Et);
if (typeof document < "u" && typeof window < "u") {
  const t = window;
  if (t.IconifyPreload !== void 0) {
    const e = t.IconifyPreload, s = "Invalid IconifyPreload syntax.";
    typeof e == "object" && e !== null && (e instanceof Array ? e : [e]).forEach((n) => {
      try {
        // Check if item is an object and not null/array
        (typeof n != "object" || n === null || n instanceof Array || // Check for 'icons' and 'prefix'
        typeof n.icons != "object" || typeof n.prefix != "string" || // Add icon set
        !H(n)) && console.error(s);
      } catch {
        console.error(s);
      }
    });
  }
  if (t.IconifyProviders !== void 0) {
    const e = t.IconifyProviders;
    if (typeof e == "object" && e !== null)
      for (let s in e) {
        const n = "IconifyProviders[" + s + "] is invalid.";
        try {
          const i = e[s];
          if (typeof i != "object" || !i || i.resources === void 0)
            continue;
          bt(s, i) || console.error(n);
        } catch {
          console.error(n);
        }
      }
  }
}
({
  ...M
});
var x = "data-wippy-visible";
function U(t) {
  const e = t.getAttribute(x);
  return e === "true" ? !0 : e === "false" ? !1 : null;
}
var Pt = Object.defineProperty, W = (t) => {
  throw TypeError(t);
}, Vt = (t, e, s) => e in t ? Pt(t, e, { enumerable: !0, configurable: !0, writable: !0, value: s }) : t[e] = s, l = (t, e, s) => Vt(t, typeof e != "symbol" ? e + "" : e, s), J = (t, e, s) => e.has(t) || W("Cannot " + s), Lt = (t, e, s) => (J(t, e, "read from private field"), s ? s.call(t) : e.get(t)), Ot = (t, e, s) => e.has(t) ? W("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, s), Tt = (t, e, s, n) => (J(t, e, "write to private field"), e.set(t, s), s), jt = [
  "themeConfigUrl",
  "primeVueCssUrl",
  "markdownCssUrl",
  "iframeCssUrl"
], At = [
  ":where([data-wippy-theme-root]).w-theme-light",
  ":where([data-wippy-theme-root]).w-theme-dark"
].join(`,
`);
function z(t) {
  const e = t.startsWith("--") ? t : `--${t}`;
  return /^--[-\w\u0080-\uFFFF]+$/.test(e) ? e : null;
}
function kt(...t) {
  const e = /* @__PURE__ */ new Set();
  for (const s of t)
    if (s)
      for (const [n, i] of Object.entries(s)) {
        if ((n === "@light" || n === "@dark") && i && typeof i == "object") {
          for (const [o, a] of Object.entries(i)) {
            const c = typeof a == "string" ? z(o) : null;
            c && e.add(c);
          }
          continue;
        }
        const r = typeof i == "string" ? z(n) : null;
        r && e.add(r);
      }
  return [...e].sort();
}
function Nt(t) {
  if (t.length === 0)
    return "";
  const e = t.map((s) => `  ${s}: inherit;`).join(`
`);
  return `${At} {
${e}
}`;
}
function Ft(t, e) {
  const s = Nt(e);
  s && G(t, s, "@wippy-fe/css-variables-bridge");
}
function Ut(t, e) {
  const n = (e ?? jt).map(async (i) => {
    const r = tt[i];
    if (!r)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${i}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await et(r);
    } catch (o) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${i}" (${r}):`, o), null;
    }
  });
  return Promise.all(n).then((i) => {
    for (const r of i) {
      if (!r)
        continue;
      const o = document.createElement("style");
      o.textContent = r, o.setAttribute("role", "@wippy-fe/host-css"), t.appendChild(o);
    }
  });
}
function zt(t, e) {
  const s = document.createElement("style");
  s.textContent = e, t.appendChild(s);
}
function G(t, e, s) {
  if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype) {
    const i = new CSSStyleSheet();
    i.replaceSync(e), t.adoptedStyleSheets = [...t.adoptedStyleSheets, i];
    return;
  }
  const n = document.createElement("style");
  n.setAttribute("role", s), n.textContent = e, t.appendChild(n);
}
function Rt(t, e) {
  G(t, e, "@wippy-fe/custom-css");
}
function Mt(t) {
  return t.__wippyHost ?? null;
}
function $t(t) {
  return t.replace(/-([a-z])/g, (e, s) => s.toUpperCase());
}
function qt(t, e, s) {
  switch (s.type) {
    case "string":
      return { value: e };
    case "number": {
      const n = Number.parseFloat(e);
      return Number.isNaN(n) ? { value: void 0, error: `Invalid ${t}: expected a number` } : { value: n };
    }
    case "integer": {
      const n = Number.parseInt(e, 10);
      return Number.isNaN(n) ? { value: void 0, error: `Invalid ${t}: expected an integer` } : { value: n };
    }
    case "boolean":
      return { value: e !== "false" };
    case "array":
    case "object":
      try {
        const n = JSON.parse(e);
        return s.type === "array" && !Array.isArray(n) ? { value: void 0, error: `Invalid ${t}: expected a JSON array` } : { value: n };
      } catch {
        return { value: void 0, error: `Invalid ${t}: must be valid JSON` };
      }
    default:
      return { value: e };
  }
}
function I(t, e) {
  const s = {}, n = [];
  for (const [i, r] of Object.entries(e.properties)) {
    const o = t.getAttribute(i), a = $t(i);
    if (o === null) {
      r.default !== void 0 && (s[a] = r.default);
      continue;
    }
    const c = qt(i, o, r);
    c.error ? n.push(c.error) : s[a] = c.value;
  }
  return { props: s, errors: n };
}
var Dt = class {
  constructor(t, e) {
    l(this, "_props"), l(this, "_errors"), l(this, "_content"), l(this, "_hostVisibility"), l(this, "_propsListeners", /* @__PURE__ */ new Set()), l(this, "_contentListeners", /* @__PURE__ */ new Set()), l(this, "_hostVisibilityListeners", /* @__PURE__ */ new Set()), l(this, "_disposed", !1), l(this, "_emitToDom"), l(this, "props"), l(this, "events"), l(this, "content"), l(this, "hostVisibility"), this._props = t.props, this._errors = t.errors, this._content = t.content, this._hostVisibility = t.hostVisibility, this._emitToDom = e;
    const s = this;
    this.props = {
      get value() {
        return s._props;
      },
      get errors() {
        return s._errors;
      },
      subscribe(n, i) {
        return s._subscribeProps(n, i);
      }
    }, this.events = {
      emit(n, i) {
        s._disposed || s._emitToDom(n, i);
      }
    }, this.content = t.hasContent ? {
      get value() {
        return s._content;
      },
      subscribe(n, i) {
        return s._subscribeContent(n, i);
      }
    } : null, this.hostVisibility = {
      get value() {
        return s._hostVisibility;
      },
      subscribe(n, i) {
        return s._subscribeHostVisibility(n, i);
      }
    };
  }
  /** @internal */
  notifyProps(t, e) {
    if (!this._disposed) {
      this._props = t, this._errors = e;
      for (const s of this._propsListeners)
        s(t, e);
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
      for (const s of this._hostVisibilityListeners)
        s(t, e);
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
    const s = () => {
      this._propsListeners.delete(t), e?.signal?.removeEventListener("abort", s);
    };
    return e?.signal?.addEventListener("abort", s, { once: !0 }), s;
  }
  _subscribeContent(t, e) {
    if (this._disposed || e?.signal?.aborted)
      return () => {
      };
    this._contentListeners.add(t), e?.immediate && t(this._content);
    const s = () => {
      this._contentListeners.delete(t), e?.signal?.removeEventListener("abort", s);
    };
    return e?.signal?.addEventListener("abort", s, { once: !0 }), s;
  }
  _subscribeHostVisibility(t, e) {
    if (this._disposed || e?.signal?.aborted)
      return () => {
      };
    this._hostVisibilityListeners.add(t), e?.immediate && t(this._hostVisibility, this._hostVisibility);
    const s = () => {
      this._hostVisibilityListeners.delete(t), e?.signal?.removeEventListener("abort", s);
    };
    return e?.signal?.addEventListener("abort", s, { once: !0 }), s;
  }
}, _, Ht = class extends HTMLElement {
  constructor() {
    super(), l(this, "_internals"), l(this, "_contentObserver", null), l(this, "_initialized", !1), l(this, "_container", null), Ot(this, _, null), l(this, "_attachment", 0), l(this, "_reactive", null), l(this, "_lastProps", null), l(this, "_lastErrors", []), l(this, "_lastContent", null), l(this, "_themeUnsub", null), l(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = U(this);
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
    const t = this.wippyConfig, e = Object.keys(t.propsSchema.properties), s = t.extraObservedAttributes ?? [];
    return [.../* @__PURE__ */ new Set([...e, ...s, x])];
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
    return Mt(this);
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
      let s, n;
      if (this._lastProps !== null)
        s = this._lastProps, n = this._lastErrors;
      else {
        const r = I(this, t.propsSchema);
        t.validateProps && r.errors.push(...t.validateProps(r.props)), s = r.props, n = r.errors, this._lastProps = s, this._lastErrors = n;
      }
      const i = e ? this._lastContent ?? this._extractContent(t.contentTemplate) : null;
      e && this._lastContent === null && (this._lastContent = i), this._reactive = new Dt(
        { props: s, errors: n, content: i, hasContent: e, hostVisibility: this._hostVisible },
        this.emitEvent.bind(this)
      );
    }
    return this._reactive;
  }
  // ── Lifecycle ──────────────────────────────────────────────
  connectedCallback() {
    const t = ++this._attachment;
    this._internals.states.add("loading");
    try {
      const e = this.constructor.wippyConfig, s = this._initialized, n = Lt(this, _) ?? Tt(this, _, this.shadowRoot ?? this.attachShadow({ mode: e.shadowMode ?? "open" }));
      let i;
      if (this._container)
        i = this._container;
      else {
        if (this.onInit(n), t !== this._attachment)
          return;
        e.inlineCss && zt(n, e.inlineCss);
        try {
          const d = O?.theming, h = kt(
            d?.global?.cssVariables,
            d?.children?.cssVariables
          );
          Ft(n, h);
        } catch {
        }
        if (e.customCss !== !1)
          try {
            const d = O?.theming, h = [d?.global?.customCSS, d?.children?.customCSS].filter(Boolean).join(`
`);
            h && Rt(n, h);
          } catch {
          }
        (e.hostCssKeys === void 0 || e.hostCssKeys.length > 0) && Ut(n, e.hostCssKeys), i = document.createElement("div"), i.setAttribute("data-wippy-theme-root", "");
        const u = e.containerClasses ?? [];
        u.length > 0 && i.classList.add(...u), n.appendChild(i), this._container = i, Z(H);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = Q("@theme", (u) => this._applyTheme(u)));
      const { props: r, errors: o } = I(this, e.propsSchema);
      e.validateProps && o.push(...e.validateProps(r));
      const a = r;
      this._lastProps = a, this._lastErrors = o;
      let c = null;
      if (e.contentTemplate && (c = this._extractContent(e.contentTemplate), this._lastContent = c, this._contentObserver = new MutationObserver(() => {
        const u = this._extractContent(e.contentTemplate);
        this._lastContent = u, this._reactive?.notifyContent(u), this.onContentChanged(u);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(n, i, a, o, c, s), t !== this._attachment)
        return;
      this._internals.states.delete("loading"), this._internals.states.add("ready"), s || (this._initialized = !0), this.onReady(), t === this._attachment && this.emitEvent("load");
    } catch (e) {
      if (t !== this._attachment || (this.onError(e), t !== this._attachment))
        return;
      this._internals.states.delete("loading"), this._internals.states.add("error"), this.emitEvent("error", {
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
  _applyTheme(t = X.getThemeMode?.()) {
    p(t, this), this._container && p(t, this._container);
  }
  disconnectedCallback() {
    const t = ++this._attachment;
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), p("auto", this), this._container && p("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), t === this._attachment && (this.emitEvent("unload"), t === this._attachment && (this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus));
  }
  attributeChangedCallback(t, e, s) {
    if (e === s)
      return;
    if (t === x) {
      const a = this._hostVisible, c = U(this);
      if (c === a)
        return;
      this._hostVisible = c, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(c, a), this.onHostVisibilityChanged(c, a));
      return;
    }
    const n = this.constructor.wippyConfig, { props: i, errors: r } = I(this, n.propsSchema);
    n.validateProps && r.push(...n.validateProps(i));
    const o = i;
    this._lastProps = o, this._lastErrors = r, this._reactive?.notifyProps(o, r), this.onPropsChanged(o, r);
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
   *
   * A template keeps its children in one of two places. Parsed HTML (page
   * markup, `innerHTML`) puts them in `template.content`, a DocumentFragment.
   * DOM APIs add them as the template element's own child nodes and leave
   * `template.content` empty: that is how a Vue SFC sets
   * `<template data-type="...">{{ text }}</template>`. The content fragment is
   * read first, then the element's own children. Only text is returned, never
   * markup, in both cases.
   */
  _extractContent(t) {
    const e = this.querySelector(`template[data-type="${t}"]`);
    return e ? e.content.textContent?.trim() || e.textContent?.trim() || "" : null;
  }
  /** Called when child `<template>` content changes. Override to update framework state. */
  onContentChanged(t) {
  }
};
_ = /* @__PURE__ */ new WeakMap();
const Kt = { props: { type: "object", properties: { "form-id": { type: "string", description: "Published workspace form ID.", default: "" }, "request-id": { type: "string", description: "Stable key shared by authorized views of one request.", default: "" }, revision: { type: "string", description: "Expected published revision.", default: "" }, "item-id": { type: "string", description: "Inbox item ID.", default: "" }, "data-meta": { type: "string", description: "Inbox metadata with form_id, revision and optional request_id.", default: "" }, status: { type: "string", description: "Inbox resolution state.", default: "" } } } }, Bt = {
  wippy: Kt
};
class Y extends Ht {
  static get wippyConfig() {
    return {
      propsSchema: Bt.wippy.props,
      hostCssKeys: [],
      inlineCss: ":host{display:block;overflow:auto;min-width:0}kickside-form{max-width:760px;margin:auto}"
    };
  }
  target;
  identity = "";
  generation = 0;
  onMount(e, s, n) {
    this.target = s, this.load(n);
  }
  onPropsChanged(e) {
    this.load(e);
  }
  onUnmount() {
    this.target = void 0, this.identity = "", this.generation++;
  }
  async load(e) {
    const s = this.target;
    if (!s) return;
    const n = JSON.stringify([e.formId, e.requestId, e.itemId, e.dataMeta, e.revision, e.status]);
    if (this.identity === n) return;
    this.identity = n;
    const i = ++this.generation;
    s.textContent = "Loading form…";
    try {
      const r = e.dataMeta ? JSON.parse(e.dataMeta) : {};
      if (!r || typeof r != "object") throw Error("Invalid form metadata.");
      const o = { ...r }, a = e.formId || (typeof o.form_id == "string" ? o.form_id : void 0), c = e.requestId || (typeof o.request_id == "string" ? o.request_id : void 0) || e.itemId, u = Number(e.revision || o.revision || 0);
      if (!a) throw Error("Missing form ID.");
      if (c && !/^[a-zA-Z0-9_-]{24,96}$/.test(c)) throw Error("Invalid request ID.");
      if ((e.revision || o.revision != null) && (!Number.isSafeInteger(u) || u < 1))
        throw Error("Invalid revision.");
      if (e.status === "resolved") {
        s.textContent = "Response received.";
        return;
      }
      const d = async (f) => {
        try {
          return (await nt.post("/api/v1/forms/respond", {
            ...f,
            id: a,
            request: c || f.request
          })).data;
        } catch (v) {
          const C = v.response;
          if (!C || C.status >= 500) throw v;
          const L = C.data;
          if (L) return L;
          throw v;
        }
      }, [h] = await Promise.all([d({ action: "open" }), import("/kickside-forms/element.js")]);
      if (this.generation !== i) return;
      const V = (f) => {
        this.generation === i && e.itemId && this.dispatchEvent(
          new CustomEvent("inbox-resolve", {
            detail: { action: "submitted", form: { receipt: f } },
            bubbles: !0,
            composed: !0
          })
        );
      };
      if (h.receipt) {
        if (s.textContent = "Response received.", e.itemId) {
          const f = document.createElement("button");
          f.textContent = "Finish Inbox item", f.onclick = () => V(h.receipt), s.append(f);
        }
        return;
      }
      if (!h.definition || u && u !== h.revision) {
        s.textContent = h.message || "This form revision is unavailable.";
        return;
      }
      const g = document.createElement("kickside-form");
      g.addEventListener("completed", (f) => V(f.detail.receipt)), g.mount(h.definition, { send: (f) => d({ ...f, revision: h.revision }) }), s.replaceChildren(g);
    } catch {
      this.generation === i && (s.textContent = "This form is unavailable.");
    }
  }
}
async function Jt() {
  return Y;
}
st(import.meta.url, Y);
export {
  Jt as webComponent
};
