import { ref as le, readonly as mt, getCurrentInstance as ve, onMounted as pt, nextTick as ht, watch as gt } from "vue";
function yt(e, t) {
  return e ? e.classList ? e.classList.contains(t) : new RegExp("(^| )" + t + "( |$)", "gi").test(e.className) : !1;
}
function cn(e, t) {
  if (e && t) {
    let n = (r) => {
      yt(e, r) || (e.classList ? e.classList.add(r) : e.className += " " + r);
    };
    [t].flat().filter(Boolean).forEach((r) => r.split(" ").forEach(n));
  }
}
function dn(e, t) {
  if (e && t) {
    let n = (r) => {
      e.classList ? e.classList.remove(r) : e.className = e.className.replace(new RegExp("(^|\\b)" + r.split(" ").join("|") + "(\\b|$)", "gi"), " ");
    };
    [t].flat().filter(Boolean).forEach((r) => r.split(" ").forEach(n));
  }
}
function de(e) {
  for (let t of document?.styleSheets) try {
    for (let n of t?.cssRules) for (let r of n?.style) if (e.test(r)) return { name: r, value: n.style.getPropertyValue(r).trim() };
  } catch {
  }
  return null;
}
function Ae(e) {
  let t = { width: 0, height: 0 };
  if (e) {
    let [n, r] = [e.style.visibility, e.style.display], o = e.getBoundingClientRect();
    e.style.visibility = "hidden", e.style.display = "block", t.width = o.width || e.offsetWidth, t.height = o.height || e.offsetHeight, e.style.display = r, e.style.visibility = n;
  }
  return t;
}
function De() {
  let e = window, t = document, n = t.documentElement, r = t.getElementsByTagName("body")[0], o = e.innerWidth || n.clientWidth || r.clientWidth, s = e.innerHeight || n.clientHeight || r.clientHeight;
  return { width: o, height: s };
}
function fe(e) {
  return e ? Math.abs(e.scrollLeft) : 0;
}
function vt() {
  let e = document.documentElement;
  return (window.pageXOffset || fe(e)) - (e.clientLeft || 0);
}
function bt() {
  let e = document.documentElement;
  return (window.pageYOffset || e.scrollTop) - (e.clientTop || 0);
}
function St(e) {
  return e ? getComputedStyle(e).direction === "rtl" : !1;
}
function fn(e, t, n = !0) {
  var r, o, s, a;
  if (e) {
    let l = e.offsetParent ? { width: e.offsetWidth, height: e.offsetHeight } : Ae(e), i = l.height, u = l.width, c = t.offsetHeight, m = t.offsetWidth, d = t.getBoundingClientRect(), f = bt(), p = vt(), y = De(), h, v, b = "top";
    d.top + c + i > y.height ? (h = d.top + f - i, b = "bottom", h < 0 && (h = f)) : h = c + d.top + f, d.left + u > y.width ? v = Math.max(0, d.left + p + m - u) : v = d.left + p, St(e) ? e.style.insetInlineEnd = v + "px" : e.style.insetInlineStart = v + "px", e.style.top = h + "px", e.style.transformOrigin = b, n && (e.style.marginTop = b === "bottom" ? `calc(${(o = (r = de(/-anchor-gutter$/)) == null ? void 0 : r.value) != null ? o : "2px"} * -1)` : (a = (s = de(/-anchor-gutter$/)) == null ? void 0 : s.value) != null ? a : "");
  }
}
function mn(e, t) {
  e && (typeof t == "string" ? e.style.cssText = t : Object.entries(t || {}).forEach(([n, r]) => e.style[n] = r));
}
function pn(e, t) {
  return e instanceof HTMLElement ? e.offsetWidth : 0;
}
function hn(e, t, n = !0, r = void 0) {
  var o;
  if (e) {
    let s = e.offsetParent ? { width: e.offsetWidth, height: e.offsetHeight } : Ae(e), a = t.offsetHeight, l = t.getBoundingClientRect(), i = De(), u, c, m = r ?? "top";
    if (!r && l.top + a + s.height > i.height ? (u = -1 * s.height, m = "bottom", l.top + u < 0 && (u = -1 * l.top)) : u = a, s.width > i.width ? c = l.left * -1 : l.left + s.width > i.width ? c = (l.left + s.width - i.width) * -1 : c = 0, e.style.top = u + "px", e.style.insetInlineStart = c + "px", e.style.transformOrigin = m, n) {
      let d = (o = de(/-anchor-gutter$/)) == null ? void 0 : o.value;
      e.style.marginTop = m === "bottom" ? `calc(${d ?? "2px"} * -1)` : d ?? "";
    }
  }
}
function Re(e) {
  if (e) {
    let t = e.parentNode;
    return t && t instanceof ShadowRoot && t.host && (t = t.host), t;
  }
  return null;
}
function $t(e) {
  return !!(e !== null && typeof e < "u" && e.nodeName && Re(e));
}
function ne(e) {
  return typeof Element < "u" ? e instanceof Element : e !== null && typeof e == "object" && e.nodeType === 1 && typeof e.nodeName == "string";
}
function ie(e, t = {}) {
  if (ne(e)) {
    let n = (r, o) => {
      var s, a;
      let l = (s = e?.$attrs) != null && s[r] ? [(a = e?.$attrs) == null ? void 0 : a[r]] : [];
      return [o].flat().reduce((i, u) => {
        if (u != null) {
          let c = typeof u;
          if (c === "string" || c === "number") i.push(u);
          else if (c === "object") {
            let m = Array.isArray(u) ? n(r, u) : Object.entries(u).map(([d, f]) => r === "style" && (f || f === 0) ? `${d.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()}:${f}` : f ? d : void 0);
            i = m.length ? i.concat(m.filter((d) => !!d)) : i;
          }
        }
        return i;
      }, l);
    };
    Object.entries(t).forEach(([r, o]) => {
      if (o != null) {
        let s = r.match(/^on(.+)/);
        s ? e.addEventListener(s[1].toLowerCase(), o) : r === "p-bind" || r === "pBind" ? ie(e, o) : (o = r === "class" ? [...new Set(n("class", o))].join(" ").trim() : r === "style" ? n("style", o).join(";").trim() : o, (e.$attrs = e.$attrs || {}) && (e.$attrs[r] = o), e.setAttribute(r, o));
      }
    });
  }
}
function gn(e, t = {}, ...n) {
  {
    let r = document.createElement(e);
    return ie(r, t), r.append(...n), r;
  }
}
function wt(e, t) {
  return ne(e) ? Array.from(e.querySelectorAll(t)) : [];
}
function xt(e, t) {
  return ne(e) ? e.matches(t) ? e : e.querySelector(t) : null;
}
function yn(e, t) {
  e && document.activeElement !== e && e.focus(t);
}
function vn(e, t) {
  if (ne(e)) {
    let n = e.getAttribute(t);
    return isNaN(n) ? n === "true" || n === "false" ? n === "true" : n : +n;
  }
}
function Fe(e, t = "") {
  let n = wt(e, `button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
            [href]:not([tabindex = "-1"]):not([style*="display:none"]):not([hidden])${t},
            input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
            select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
            textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
            [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
            [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t}`), r = [];
  for (let o of n) getComputedStyle(o).display != "none" && getComputedStyle(o).visibility != "hidden" && r.push(o);
  return r;
}
function bn(e, t) {
  let n = Fe(e, t);
  return n.length > 0 ? n[0] : null;
}
function Sn(e) {
  if (e) {
    let t = e.offsetHeight, n = getComputedStyle(e);
    return t -= parseFloat(n.paddingTop) + parseFloat(n.paddingBottom) + parseFloat(n.borderTopWidth) + parseFloat(n.borderBottomWidth), t;
  }
  return 0;
}
function $n(e, t) {
  let n = Fe(e, t);
  return n.length > 0 ? n[n.length - 1] : null;
}
function wn(e) {
  if (e) {
    let t = e.getBoundingClientRect();
    return { top: t.top + (window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0), left: t.left + (window.pageXOffset || fe(document.documentElement) || fe(document.body) || 0) };
  }
  return { top: "auto", left: "auto" };
}
function xn(e, t) {
  return e ? e.offsetHeight : 0;
}
function Be(e, t = []) {
  let n = Re(e);
  return n === null ? t : Be(n, t.concat([n]));
}
function kn(e) {
  let t = [];
  if (e) {
    let n = Be(e), r = /(auto|scroll)/, o = (s) => {
      try {
        let a = window.getComputedStyle(s, null);
        return r.test(a.getPropertyValue("overflow")) || r.test(a.getPropertyValue("overflowX")) || r.test(a.getPropertyValue("overflowY"));
      } catch {
        return !1;
      }
    };
    for (let s of n) {
      let a = s.nodeType === 1 && s.dataset.scrollselectors;
      if (a) {
        let l = a.split(",");
        for (let i of l) {
          let u = xt(s, i);
          u && o(u) && t.push(u);
        }
      }
      s.nodeType !== 9 && o(s) && t.push(s);
    }
  }
  return t;
}
function On(e) {
  if (e) {
    let t = e.offsetWidth, n = getComputedStyle(e);
    return t -= parseFloat(n.paddingLeft) + parseFloat(n.paddingRight) + parseFloat(n.borderLeftWidth) + parseFloat(n.borderRightWidth), t;
  }
  return 0;
}
function Cn() {
  return /(android)/i.test(navigator.userAgent);
}
function kt() {
  return !!(typeof window < "u" && window.document && window.document.createElement);
}
function jn(e) {
  return !!(e && e.offsetParent != null);
}
function _n() {
  return "ontouchstart" in window || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0;
}
function Ot(e, t = "", n) {
  ne(e) && n !== null && n !== void 0 && e.setAttribute(t, n);
}
function Ct() {
  let e = /* @__PURE__ */ new Map();
  return { on(t, n) {
    let r = e.get(t);
    return r ? r.push(n) : r = [n], e.set(t, r), this;
  }, off(t, n) {
    let r = e.get(t);
    return r && r.splice(r.indexOf(n) >>> 0, 1), this;
  }, emit(t, n) {
    let r = e.get(t);
    r && r.forEach((o) => {
      o(n);
    });
  }, clear() {
    e.clear();
  } };
}
var jt = Object.defineProperty, be = Object.getOwnPropertySymbols, _t = Object.prototype.hasOwnProperty, Et = Object.prototype.propertyIsEnumerable, Se = (e, t, n) => t in e ? jt(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Pt = (e, t) => {
  for (var n in t || (t = {})) _t.call(t, n) && Se(e, n, t[n]);
  if (be) for (var n of be(t)) Et.call(t, n) && Se(e, n, t[n]);
  return e;
};
function he(e) {
  return e == null || e === "" || Array.isArray(e) && e.length === 0 || !(e instanceof Date) && typeof e == "object" && Object.keys(e).length === 0;
}
function me(e, t, n = /* @__PURE__ */ new WeakSet()) {
  if (e === t) return !0;
  if (!e || !t || typeof e != "object" || typeof t != "object" || n.has(e) || n.has(t)) return !1;
  n.add(e).add(t);
  let r = Array.isArray(e), o = Array.isArray(t), s, a, l;
  if (r && o) {
    if (a = e.length, a != t.length) return !1;
    for (s = a; s-- !== 0; ) if (!me(e[s], t[s], n)) return !1;
    return !0;
  }
  if (r != o) return !1;
  let i = e instanceof Date, u = t instanceof Date;
  if (i != u) return !1;
  if (i && u) return e.getTime() == t.getTime();
  let c = e instanceof RegExp, m = t instanceof RegExp;
  if (c != m) return !1;
  if (c && m) return e.toString() == t.toString();
  let d = Object.keys(e);
  if (a = d.length, a !== Object.keys(t).length) return !1;
  for (s = a; s-- !== 0; ) if (!Object.prototype.hasOwnProperty.call(t, d[s])) return !1;
  for (s = a; s-- !== 0; ) if (l = d[s], !me(e[l], t[l], n)) return !1;
  return !0;
}
function Lt(e, t) {
  return me(e, t);
}
function Ie(e) {
  return typeof e == "function" && "call" in e && "apply" in e;
}
function g(e) {
  return !he(e);
}
function $e(e, t) {
  if (!e || !t) return null;
  try {
    let n = e[t];
    if (g(n)) return n;
  } catch {
  }
  if (Object.keys(e).length) {
    if (Ie(t)) return t(e);
    if (t.indexOf(".") === -1) return e[t];
    {
      let n = t.split("."), r = e;
      for (let o = 0, s = n.length; o < s; ++o) {
        if (r == null) return null;
        r = r[n[o]];
      }
      return r;
    }
  }
  return null;
}
function En(e, t, n) {
  return n ? $e(e, n) === $e(t, n) : Lt(e, t);
}
function T(e, t = !0) {
  return e instanceof Object && e.constructor === Object && (t || Object.keys(e).length !== 0);
}
function Ve(e = {}, t = {}) {
  let n = Pt({}, e);
  return Object.keys(t).forEach((r) => {
    let o = r;
    T(t[o]) && o in e && T(e[o]) ? n[o] = Ve(e[o], t[o]) : n[o] = t[o];
  }), n;
}
function Tt(...e) {
  return e.reduce((t, n, r) => r === 0 ? n : Ve(t, n), {});
}
function Pn(e, t) {
  let n = -1;
  if (g(e)) try {
    n = e.findLastIndex(t);
  } catch {
    n = e.lastIndexOf([...e].reverse().find(t));
  }
  return n;
}
function k(e, ...t) {
  return Ie(e) ? e(...t) : e;
}
function N(e, t = !0) {
  return typeof e == "string" && (t || e !== "");
}
function we(e) {
  return N(e) ? e.replace(/(-|_)/g, "").toLowerCase() : e;
}
function Nt(e, t = "", n = {}) {
  let r = we(t).split("."), o = r.shift();
  if (o) {
    if (T(e)) {
      let s = Object.keys(e).find((a) => we(a) === o) || "";
      return Nt(k(e[s], n), r.join("."), n);
    }
    return;
  }
  return k(e, n);
}
function Ln(e, t = !0) {
  return Array.isArray(e) && (t || e.length !== 0);
}
function At(e) {
  return g(e) && !isNaN(e);
}
function Tn(e = "") {
  return g(e) && e.length === 1 && !!e.match(/\S| /);
}
function H(e, t) {
  if (t) {
    let n = t.test(e);
    return t.lastIndex = 0, n;
  }
  return !1;
}
function Nn(...e) {
  return Tt(...e);
}
function J(e) {
  return e && e.replace(/\/\*(?:(?!\*\/)[\s\S])*\*\/|[\r\n\t]+/g, "").replace(/ {2,}/g, " ").replace(/ ([{:}]) /g, "$1").replace(/([;,]) /g, "$1").replace(/ !/g, "!").replace(/: /g, ":").trim();
}
function An(e) {
  if (e && /[\xC0-\xFF\u0100-\u017E]/.test(e)) {
    let t = { A: /[\xC0-\xC5\u0100\u0102\u0104]/g, AE: /[\xC6]/g, C: /[\xC7\u0106\u0108\u010A\u010C]/g, D: /[\xD0\u010E\u0110]/g, E: /[\xC8-\xCB\u0112\u0114\u0116\u0118\u011A]/g, G: /[\u011C\u011E\u0120\u0122]/g, H: /[\u0124\u0126]/g, I: /[\xCC-\xCF\u0128\u012A\u012C\u012E\u0130]/g, IJ: /[\u0132]/g, J: /[\u0134]/g, K: /[\u0136]/g, L: /[\u0139\u013B\u013D\u013F\u0141]/g, N: /[\xD1\u0143\u0145\u0147\u014A]/g, O: /[\xD2-\xD6\xD8\u014C\u014E\u0150]/g, OE: /[\u0152]/g, R: /[\u0154\u0156\u0158]/g, S: /[\u015A\u015C\u015E\u0160]/g, T: /[\u0162\u0164\u0166]/g, U: /[\xD9-\xDC\u0168\u016A\u016C\u016E\u0170\u0172]/g, W: /[\u0174]/g, Y: /[\xDD\u0176\u0178]/g, Z: /[\u0179\u017B\u017D]/g, a: /[\xE0-\xE5\u0101\u0103\u0105]/g, ae: /[\xE6]/g, c: /[\xE7\u0107\u0109\u010B\u010D]/g, d: /[\u010F\u0111]/g, e: /[\xE8-\xEB\u0113\u0115\u0117\u0119\u011B]/g, g: /[\u011D\u011F\u0121\u0123]/g, i: /[\xEC-\xEF\u0129\u012B\u012D\u012F\u0131]/g, ij: /[\u0133]/g, j: /[\u0135]/g, k: /[\u0137,\u0138]/g, l: /[\u013A\u013C\u013E\u0140\u0142]/g, n: /[\xF1\u0144\u0146\u0148\u014B]/g, p: /[\xFE]/g, o: /[\xF2-\xF6\xF8\u014D\u014F\u0151]/g, oe: /[\u0153]/g, r: /[\u0155\u0157\u0159]/g, s: /[\u015B\u015D\u015F\u0161]/g, t: /[\u0163\u0165\u0167]/g, u: /[\xF9-\xFC\u0169\u016B\u016D\u016F\u0171\u0173]/g, w: /[\u0175]/g, y: /[\xFD\xFF\u0177]/g, z: /[\u017A\u017C\u017E]/g };
    for (let n in t) e = e.replace(t[n], n);
  }
  return e;
}
function Dn(e) {
  return N(e, !1) ? e[0].toUpperCase() + e.slice(1) : e;
}
function Me(e) {
  return N(e) ? e.replace(/(_)/g, "-").replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase() : e;
}
var Dt = Object.defineProperty, Rt = Object.defineProperties, Ft = Object.getOwnPropertyDescriptors, se = Object.getOwnPropertySymbols, We = Object.prototype.hasOwnProperty, ze = Object.prototype.propertyIsEnumerable, xe = (e, t, n) => t in e ? Dt(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, w = (e, t) => {
  for (var n in t || (t = {})) We.call(t, n) && xe(e, n, t[n]);
  if (se) for (var n of se(t)) ze.call(t, n) && xe(e, n, t[n]);
  return e;
}, ue = (e, t) => Rt(e, Ft(t)), C = (e, t) => {
  var n = {};
  for (var r in e) We.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && se) for (var r of se(e)) t.indexOf(r) < 0 && ze.call(e, r) && (n[r] = e[r]);
  return n;
}, Bt = Ct(), z = Bt, Q = /{([^}]*)}/g, He = /(\d+\s+[\+\-\*\/]\s+\d+)/g, Ke = /var\([^)]+\)/g;
function ke(e) {
  return N(e) ? e.replace(/[A-Z]/g, (t, n) => n === 0 ? t : "." + t.toLowerCase()).toLowerCase() : e;
}
function It(e) {
  return T(e) && e.hasOwnProperty("$value") && e.hasOwnProperty("$type") ? e.$value : e;
}
function Vt(e) {
  return e.replaceAll(/ /g, "").replace(/[^\w]/g, "-");
}
function pe(e = "", t = "") {
  return Vt(`${N(e, !1) && N(t, !1) ? `${e}-` : e}${t}`);
}
function Ue(e = "", t = "") {
  return `--${pe(e, t)}`;
}
function Mt(e = "") {
  let t = (e.match(/{/g) || []).length, n = (e.match(/}/g) || []).length;
  return (t + n) % 2 !== 0;
}
function Ye(e, t = "", n = "", r = [], o) {
  if (N(e)) {
    let s = e.trim();
    if (Mt(s)) return;
    if (H(s, Q)) {
      let a = s.replaceAll(Q, (l) => {
        let i = l.replace(/{|}/g, "").split(".").filter((u) => !r.some((c) => H(u, c)));
        return `var(${Ue(n, Me(i.join("-")))}${g(o) ? `, ${o}` : ""})`;
      });
      return H(a.replace(Ke, "0"), He) ? `calc(${a})` : a;
    }
    return s;
  } else if (At(e)) return e;
}
function Wt(e, t, n) {
  N(t, !1) && e.push(`${t}:${n};`);
}
function G(e, t) {
  return e ? `${e}{${t}}` : "";
}
function Ze(e, t) {
  if (e.indexOf("dt(") === -1) return e;
  function n(a, l) {
    let i = [], u = 0, c = "", m = null, d = 0;
    for (; u <= a.length; ) {
      let f = a[u];
      if ((f === '"' || f === "'" || f === "`") && a[u - 1] !== "\\" && (m = m === f ? null : f), !m && (f === "(" && d++, f === ")" && d--, (f === "," || u === a.length) && d === 0)) {
        let p = c.trim();
        p.startsWith("dt(") ? i.push(Ze(p, l)) : i.push(r(p)), c = "", u++;
        continue;
      }
      f !== void 0 && (c += f), u++;
    }
    return i;
  }
  function r(a) {
    let l = a[0];
    if ((l === '"' || l === "'" || l === "`") && a[a.length - 1] === l) return a.slice(1, -1);
    let i = Number(a);
    return isNaN(i) ? a : i;
  }
  let o = [], s = [];
  for (let a = 0; a < e.length; a++) if (e[a] === "d" && e.slice(a, a + 3) === "dt(") s.push(a), a += 2;
  else if (e[a] === ")" && s.length > 0) {
    let l = s.pop();
    s.length === 0 && o.push([l, a]);
  }
  if (!o.length) return e;
  for (let a = o.length - 1; a >= 0; a--) {
    let [l, i] = o[a], u = e.slice(l + 3, i), c = n(u, t), m = t(...c);
    e = e.slice(0, l) + m + e.slice(i + 1);
  }
  return e;
}
var K = (...e) => zt(S.getTheme(), ...e), zt = (e = {}, t, n, r) => {
  if (t) {
    let { variable: o, options: s } = S.defaults || {}, { prefix: a, transform: l } = e?.options || s || {}, i = H(t, Q) ? t : `{${t}}`;
    return r === "value" || he(r) && l === "strict" ? S.getTokenValue(t) : Ye(i, void 0, a, [o.excludedKeyRegex], n);
  }
  return "";
};
function oe(e, ...t) {
  if (e instanceof Array) {
    let n = e.reduce((r, o, s) => {
      var a;
      return r + o + ((a = k(t[s], { dt: K })) != null ? a : "");
    }, "");
    return Ze(n, K);
  }
  return k(e, { dt: K });
}
function Ht(e, t = {}) {
  let n = S.defaults.variable, { prefix: r = n.prefix, selector: o = n.selector, excludedKeyRegex: s = n.excludedKeyRegex } = t, a = [], l = [], i = [{ node: e, path: r }];
  for (; i.length; ) {
    let { node: c, path: m } = i.pop();
    for (let d in c) {
      let f = c[d], p = It(f), y = H(d, s) ? pe(m) : pe(m, Me(d));
      if (T(p)) i.push({ node: p, path: y });
      else {
        let h = Ue(y), v = Ye(p, y, r, [s]);
        Wt(l, h, v);
        let b = y;
        r && b.startsWith(r + "-") && (b = b.slice(r.length + 1)), a.push(b.replace(/-/g, "."));
      }
    }
  }
  let u = l.join("");
  return { value: l, tokens: a, declarations: u, css: G(o, u) };
}
var $ = { regex: { rules: { class: { pattern: /^\.([a-zA-Z][\w-]*)$/, resolve(e) {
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
    var r;
    return (r = t.map((o) => o.resolve(n)).find((o) => o.matched)) != null ? r : this.rules.custom.resolve(n);
  });
} }, _toVariables(e, t) {
  return Ht(e, { prefix: t?.prefix });
}, getCommon({ name: e = "", theme: t = {}, params: n, set: r, defaults: o }) {
  var s, a, l, i, u, c, m;
  let { preset: d, options: f } = t, p, y, h, v, b, A, D;
  if (g(d) && f.transform !== "strict") {
    let { primitive: U, semantic: R, extend: j } = d, _ = R || {}, { colorScheme: E } = _, F = C(_, ["colorScheme"]), P = j || {}, { colorScheme: B } = P, I = C(P, ["colorScheme"]), L = E || {}, { dark: V } = L, Y = C(L, ["dark"]), M = B || {}, { dark: Z } = M, q = C(M, ["dark"]), O = g(U) ? this._toVariables({ primitive: U }, f) : {}, x = g(F) ? this._toVariables({ semantic: F }, f) : {}, W = g(Y) ? this._toVariables({ light: Y }, f) : {}, re = g(V) ? this._toVariables({ dark: V }, f) : {}, X = g(I) ? this._toVariables({ semantic: I }, f) : {}, ge = g(q) ? this._toVariables({ light: q }, f) : {}, ye = g(Z) ? this._toVariables({ dark: Z }, f) : {}, [qe, Xe] = [(s = O.declarations) != null ? s : "", O.tokens], [Ge, Je] = [(a = x.declarations) != null ? a : "", x.tokens || []], [Qe, et] = [(l = W.declarations) != null ? l : "", W.tokens || []], [tt, nt] = [(i = re.declarations) != null ? i : "", re.tokens || []], [rt, ot] = [(u = X.declarations) != null ? u : "", X.tokens || []], [at, it] = [(c = ge.declarations) != null ? c : "", ge.tokens || []], [st, lt] = [(m = ye.declarations) != null ? m : "", ye.tokens || []];
    p = this.transformCSS(e, qe, "light", "variable", f, r, o), y = Xe;
    let ut = this.transformCSS(e, `${Ge}${Qe}`, "light", "variable", f, r, o), ct = this.transformCSS(e, `${tt}`, "dark", "variable", f, r, o);
    h = `${ut}${ct}`, v = [.../* @__PURE__ */ new Set([...Je, ...et, ...nt])];
    let dt = this.transformCSS(e, `${rt}${at}color-scheme:light`, "light", "variable", f, r, o), ft = this.transformCSS(e, `${st}color-scheme:dark`, "dark", "variable", f, r, o);
    b = `${dt}${ft}`, A = [.../* @__PURE__ */ new Set([...ot, ...it, ...lt])], D = k(d.css, { dt: K });
  }
  return { primitive: { css: p, tokens: y }, semantic: { css: h, tokens: v }, global: { css: b, tokens: A }, style: D };
}, getPreset({ name: e = "", preset: t = {}, options: n, params: r, set: o, defaults: s, selector: a }) {
  var l, i, u;
  let c, m, d;
  if (g(t) && n.transform !== "strict") {
    let f = e.replace("-directive", ""), p = t, { colorScheme: y, extend: h, css: v } = p, b = C(p, ["colorScheme", "extend", "css"]), A = h || {}, { colorScheme: D } = A, U = C(A, ["colorScheme"]), R = y || {}, { dark: j } = R, _ = C(R, ["dark"]), E = D || {}, { dark: F } = E, P = C(E, ["dark"]), B = g(b) ? this._toVariables({ [f]: w(w({}, b), U) }, n) : {}, I = g(_) ? this._toVariables({ [f]: w(w({}, _), P) }, n) : {}, L = g(j) ? this._toVariables({ [f]: w(w({}, j), F) }, n) : {}, [V, Y] = [(l = B.declarations) != null ? l : "", B.tokens || []], [M, Z] = [(i = I.declarations) != null ? i : "", I.tokens || []], [q, O] = [(u = L.declarations) != null ? u : "", L.tokens || []], x = this.transformCSS(f, `${V}${M}`, "light", "variable", n, o, s, a), W = this.transformCSS(f, q, "dark", "variable", n, o, s, a);
    c = `${x}${W}`, m = [.../* @__PURE__ */ new Set([...Y, ...Z, ...O])], d = k(v, { dt: K });
  }
  return { css: c, tokens: m, style: d };
}, getPresetC({ name: e = "", theme: t = {}, params: n, set: r, defaults: o }) {
  var s;
  let { preset: a, options: l } = t, i = (s = a?.components) == null ? void 0 : s[e];
  return this.getPreset({ name: e, preset: i, options: l, params: n, set: r, defaults: o });
}, getPresetD({ name: e = "", theme: t = {}, params: n, set: r, defaults: o }) {
  var s, a;
  let l = e.replace("-directive", ""), { preset: i, options: u } = t, c = ((s = i?.components) == null ? void 0 : s[l]) || ((a = i?.directives) == null ? void 0 : a[l]);
  return this.getPreset({ name: l, preset: c, options: u, params: n, set: r, defaults: o });
}, applyDarkColorScheme(e) {
  return !(e.darkModeSelector === "none" || e.darkModeSelector === !1);
}, getColorSchemeOption(e, t) {
  var n;
  return this.applyDarkColorScheme(e) ? this.regex.resolve(e.darkModeSelector === !0 ? t.options.darkModeSelector : (n = e.darkModeSelector) != null ? n : t.options.darkModeSelector) : [];
}, getLayerOrder(e, t = {}, n, r) {
  let { cssLayer: o } = t;
  return o ? `@layer ${k(o.order || o.name || "primeui", n)}` : "";
}, getCommonStyleSheet({ name: e = "", theme: t = {}, params: n, props: r = {}, set: o, defaults: s }) {
  let a = this.getCommon({ name: e, theme: t, params: n, set: o, defaults: s }), l = Object.entries(r).reduce((i, [u, c]) => i.push(`${u}="${c}"`) && i, []).join(" ");
  return Object.entries(a || {}).reduce((i, [u, c]) => {
    if (T(c) && Object.hasOwn(c, "css")) {
      let m = J(c.css), d = `${u}-variables`;
      i.push(`<style type="text/css" data-primevue-style-id="${d}" ${l}>${m}</style>`);
    }
    return i;
  }, []).join("");
}, getStyleSheet({ name: e = "", theme: t = {}, params: n, props: r = {}, set: o, defaults: s }) {
  var a;
  let l = { name: e, theme: t, params: n, set: o, defaults: s }, i = (a = e.includes("-directive") ? this.getPresetD(l) : this.getPresetC(l)) == null ? void 0 : a.css, u = Object.entries(r).reduce((c, [m, d]) => c.push(`${m}="${d}"`) && c, []).join(" ");
  return i ? `<style type="text/css" data-primevue-style-id="${e}-variables" ${u}>${J(i)}</style>` : "";
}, createTokens(e = {}, t, n = "", r = "", o = {}) {
  let s = function(l, i = {}, u = []) {
    if (u.includes(this.path)) return console.warn(`Circular reference detected at ${this.path}`), { colorScheme: l, path: this.path, paths: i, value: void 0 };
    u.push(this.path), i.name = this.path, i.binding || (i.binding = {});
    let c = this.value;
    if (typeof this.value == "string" && Q.test(this.value)) {
      let m = this.value.trim().replace(Q, (d) => {
        var f;
        let p = d.slice(1, -1), y = this.tokens[p];
        if (!y) return console.warn(`Token not found for path: ${p}`), "__UNRESOLVED__";
        let h = y.computed(l, i, u);
        return Array.isArray(h) && h.length === 2 ? `light-dark(${h[0].value},${h[1].value})` : (f = h?.value) != null ? f : "__UNRESOLVED__";
      });
      c = He.test(m.replace(Ke, "0")) ? `calc(${m})` : m;
    }
    return he(i.binding) && delete i.binding, u.pop(), { colorScheme: l, path: this.path, paths: i, value: c.includes("__UNRESOLVED__") ? void 0 : c };
  }, a = (l, i, u) => {
    Object.entries(l).forEach(([c, m]) => {
      let d = H(c, t.variable.excludedKeyRegex) ? i : i ? `${i}.${ke(c)}` : ke(c), f = u ? `${u}.${c}` : c;
      T(m) ? a(m, d, f) : (o[d] || (o[d] = { paths: [], computed: (p, y = {}, h = []) => {
        if (o[d].paths.length === 1) return o[d].paths[0].computed(o[d].paths[0].scheme, y.binding, h);
        if (p && p !== "none") for (let v = 0; v < o[d].paths.length; v++) {
          let b = o[d].paths[v];
          if (b.scheme === p) return b.computed(p, y.binding, h);
        }
        return o[d].paths.map((v) => v.computed(v.scheme, y[v.scheme], h));
      } }), o[d].paths.push({ path: f, value: m, scheme: f.includes("colorScheme.light") ? "light" : f.includes("colorScheme.dark") ? "dark" : "none", computed: s, tokens: o }));
    });
  };
  return a(e, n, r), o;
}, getTokenValue(e, t, n) {
  var r;
  let o = ((l) => l.split(".").filter((i) => !H(i.toLowerCase(), n.variable.excludedKeyRegex)).join("."))(t), s = t.includes("colorScheme.light") ? "light" : t.includes("colorScheme.dark") ? "dark" : void 0, a = [(r = e[o]) == null ? void 0 : r.computed(s)].flat().filter((l) => l);
  return a.length === 1 ? a[0].value : a.reduce((l = {}, i) => {
    let u = i, { colorScheme: c } = u, m = C(u, ["colorScheme"]);
    return l[c] = m, l;
  }, void 0);
}, getSelectorRule(e, t, n, r) {
  return n === "class" || n === "attr" ? G(g(t) ? `${e}${t},${e} ${t}` : e, r) : G(e, G(t ?? ":root,:host", r));
}, transformCSS(e, t, n, r, o = {}, s, a, l) {
  if (g(t)) {
    let { cssLayer: i } = o;
    if (r !== "style") {
      let u = this.getColorSchemeOption(o, a);
      t = n === "dark" ? u.reduce((c, { type: m, selector: d }) => (g(d) && (c += d.includes("[CSS]") ? d.replace("[CSS]", t) : this.getSelectorRule(d, l, m, t)), c), "") : G(l ?? ":root,:host", t);
    }
    if (i) {
      let u = { name: "primeui" };
      T(i) && (u.name = k(i.name, { name: e, type: r })), g(u.name) && (t = G(`@layer ${u.name}`, t), s?.layerNames(u.name));
    }
    return t;
  }
  return "";
} }, S = { defaults: { variable: { prefix: "p", selector: ":root,:host", excludedKeyRegex: /^(primitive|semantic|components|directives|variables|colorscheme|light|dark|common|root|states|extend|css)$/gi }, options: { prefix: "p", darkModeSelector: "system", cssLayer: !1 } }, _theme: void 0, _layerNames: /* @__PURE__ */ new Set(), _loadedStyleNames: /* @__PURE__ */ new Set(), _loadingStyles: /* @__PURE__ */ new Set(), _tokens: {}, update(e = {}) {
  let { theme: t } = e;
  t && (this._theme = ue(w({}, t), { options: w(w({}, this.defaults.options), t.options) }), this._tokens = $.createTokens(this.preset, this.defaults), this.clearLoadedStyleNames());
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
  this.update({ theme: e }), z.emit("theme:change", e);
}, getPreset() {
  return this.preset;
}, setPreset(e) {
  this._theme = ue(w({}, this.theme), { preset: e }), this._tokens = $.createTokens(e, this.defaults), this.clearLoadedStyleNames(), z.emit("preset:change", e), z.emit("theme:change", this.theme);
}, getOptions() {
  return this.options;
}, setOptions(e) {
  this._theme = ue(w({}, this.theme), { options: e }), this.clearLoadedStyleNames(), z.emit("options:change", e), z.emit("theme:change", this.theme);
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
  return $.getTokenValue(this.tokens, e, this.defaults);
}, getCommon(e = "", t) {
  return $.getCommon({ name: e, theme: this.theme, params: t, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } });
}, getComponent(e = "", t) {
  let n = { name: e, theme: this.theme, params: t, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } };
  return $.getPresetC(n);
}, getDirective(e = "", t) {
  let n = { name: e, theme: this.theme, params: t, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } };
  return $.getPresetD(n);
}, getCustomPreset(e = "", t, n, r) {
  let o = { name: e, preset: t, options: this.options, selector: n, params: r, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } };
  return $.getPreset(o);
}, getLayerOrderCSS(e = "") {
  return $.getLayerOrder(e, this.options, { names: this.getLayerNames() }, this.defaults);
}, transformCSS(e = "", t, n = "style", r) {
  return $.transformCSS(e, t, r, n, this.options, { layerNames: this.setLayerNames.bind(this) }, this.defaults);
}, getCommonStyleSheet(e = "", t, n = {}) {
  return $.getCommonStyleSheet({ name: e, theme: this.theme, params: t, props: n, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } });
}, getStyleSheet(e, t, n = {}) {
  return $.getStyleSheet({ name: e, theme: this.theme, params: t, props: n, defaults: this.defaults, set: { layerNames: this.setLayerNames.bind(this) } });
}, onStyleMounted(e) {
  this._loadingStyles.add(e);
}, onStyleUpdated(e) {
  this._loadingStyles.add(e);
}, onStyleLoaded(e, { name: t }) {
  this._loadingStyles.size && (this._loadingStyles.delete(t), z.emit(`theme:${t}:load`, e), !this._loadingStyles.size && z.emit("theme:load"));
} }, Kt = `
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
function ee(e) {
  "@babel/helpers - typeof";
  return ee = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ee(e);
}
function Oe(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(o) {
      return Object.getOwnPropertyDescriptor(e, o).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function Ce(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Oe(Object(n), !0).forEach(function(r) {
      Ut(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Oe(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function Ut(e, t, n) {
  return (t = Yt(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Yt(e) {
  var t = Zt(e, "string");
  return ee(t) == "symbol" ? t : t + "";
}
function Zt(e, t) {
  if (ee(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t);
    if (ee(r) != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function qt(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  ve() && ve().components ? pt(e) : t ? e() : ht(e);
}
var Xt = 0;
function Gt(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, n = le(!1), r = le(e), o = le(null), s = kt() ? window.document : void 0, a = t.document, l = a === void 0 ? s : a, i = t.immediate, u = i === void 0 ? !0 : i, c = t.manual, m = c === void 0 ? !1 : c, d = t.name, f = d === void 0 ? "style_".concat(++Xt) : d, p = t.id, y = p === void 0 ? void 0 : p, h = t.media, v = h === void 0 ? void 0 : h, b = t.nonce, A = b === void 0 ? void 0 : b, D = t.first, U = D === void 0 ? !1 : D, R = t.onMounted, j = R === void 0 ? void 0 : R, _ = t.onUpdated, E = _ === void 0 ? void 0 : _, F = t.onLoad, P = F === void 0 ? void 0 : F, B = t.props, I = B === void 0 ? {} : B, L = function() {
  }, V = function(Z) {
    var q = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    if (l) {
      var O = Ce(Ce({}, I), q), x = O.name || f, W = O.id || y, re = O.nonce || A;
      o.value = l.querySelector('style[data-primevue-style-id="'.concat(x, '"]')) || l.getElementById(W) || l.createElement("style"), o.value.isConnected || (r.value = Z || e, ie(o.value, {
        type: "text/css",
        id: W,
        media: v,
        nonce: re
      }), U ? l.head.prepend(o.value) : l.head.appendChild(o.value), Ot(o.value, "data-primevue-style-id", x), ie(o.value, O), o.value.onload = function(X) {
        return P?.(X, {
          name: x
        });
      }, j?.(x)), !n.value && (L = gt(r, function(X) {
        o.value.textContent = X, E?.(x);
      }, {
        immediate: !0
      }), n.value = !0);
    }
  }, Y = function() {
    !l || !n.value || (L(), $t(o.value) && l.head.removeChild(o.value), n.value = !1, o.value = null);
  };
  return u && !m && qt(V), {
    id: y,
    name: f,
    el: o,
    css: r,
    unload: Y,
    load: V,
    isLoaded: mt(n)
  };
}
function te(e) {
  "@babel/helpers - typeof";
  return te = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, te(e);
}
var je, _e, Ee, Pe;
function Le(e, t) {
  return tn(e) || en(e, t) || Qt(e, t) || Jt();
}
function Jt() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Qt(e, t) {
  if (e) {
    if (typeof e == "string") return Te(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Te(e, t) : void 0;
  }
}
function Te(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function en(e, t) {
  var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (n != null) {
    var r, o, s, a, l = [], i = !0, u = !1;
    try {
      if (s = (n = n.call(e)).next, t !== 0) for (; !(i = (r = s.call(n)).done) && (l.push(r.value), l.length !== t); i = !0) ;
    } catch (c) {
      u = !0, o = c;
    } finally {
      try {
        if (!i && n.return != null && (a = n.return(), Object(a) !== a)) return;
      } finally {
        if (u) throw o;
      }
    }
    return l;
  }
}
function tn(e) {
  if (Array.isArray(e)) return e;
}
function Ne(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    t && (r = r.filter(function(o) {
      return Object.getOwnPropertyDescriptor(e, o).enumerable;
    })), n.push.apply(n, r);
  }
  return n;
}
function ce(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ne(Object(n), !0).forEach(function(r) {
      nn(e, r, n[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ne(Object(n)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(n, r));
    });
  }
  return e;
}
function nn(e, t, n) {
  return (t = rn(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function rn(e) {
  var t = on(e, "string");
  return te(t) == "symbol" ? t : t + "";
}
function on(e, t) {
  if (te(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t);
    if (te(r) != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function ae(e, t) {
  return t || (t = e.slice(0)), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var an = function(t) {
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
}, sn = {}, ln = {}, Rn = {
  name: "base",
  css: an,
  style: Kt,
  classes: sn,
  inlineStyles: ln,
  load: function(t) {
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : function(s) {
      return s;
    }, o = r(oe(je || (je = ae(["", ""])), t));
    return g(o) ? Gt(J(o), ce({
      name: this.name
    }, n)) : {};
  },
  loadCSS: function() {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    return this.load(this.css, t);
  },
  loadStyle: function() {
    var t = this, n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
    return this.load(this.style, n, function() {
      var o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
      return S.transformCSS(n.name || t.name, "".concat(o).concat(oe(_e || (_e = ae(["", ""])), r)));
    });
  },
  getCommonTheme: function(t) {
    return S.getCommon(this.name, t);
  },
  getComponentTheme: function(t) {
    return S.getComponent(this.name, t);
  },
  getDirectiveTheme: function(t) {
    return S.getDirective(this.name, t);
  },
  getPresetTheme: function(t, n, r) {
    return S.getCustomPreset(this.name, t, n, r);
  },
  getLayerOrderThemeCSS: function() {
    return S.getLayerOrderCSS(this.name);
  },
  getStyleSheet: function() {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "", n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    if (this.css) {
      var r = k(this.css, {
        dt: K
      }) || "", o = J(oe(Ee || (Ee = ae(["", "", ""])), r, t)), s = Object.entries(n).reduce(function(a, l) {
        var i = Le(l, 2), u = i[0], c = i[1];
        return a.push("".concat(u, '="').concat(c, '"')) && a;
      }, []).join(" ");
      return g(o) ? '<style type="text/css" data-primevue-style-id="'.concat(this.name, '" ').concat(s, ">").concat(o, "</style>") : "";
    }
    return "";
  },
  getCommonThemeStyleSheet: function(t) {
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    return S.getCommonStyleSheet(this.name, t, n);
  },
  getThemeStyleSheet: function(t) {
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = [S.getStyleSheet(this.name, t, n)];
    if (this.style) {
      var o = this.name === "base" ? "global-style" : "".concat(this.name, "-style"), s = oe(Pe || (Pe = ae(["", ""])), k(this.style, {
        dt: K
      })), a = J(S.transformCSS(o, s)), l = Object.entries(n).reduce(function(i, u) {
        var c = Le(u, 2), m = c[0], d = c[1];
        return i.push("".concat(m, '="').concat(d, '"')) && i;
      }, []).join(" ");
      g(a) && r.push('<style type="text/css" data-primevue-style-id="'.concat(o, '" ').concat(l, ">").concat(a, "</style>"));
    }
    return r.join("");
  },
  extend: function(t) {
    return ce(ce({}, this), {}, {
      css: void 0,
      style: void 0
    }, t);
  }
};
export {
  Cn as $,
  kn as A,
  Rn as B,
  Ln as C,
  fn as D,
  Nt as F,
  Nn as H,
  hn as I,
  Tn as J,
  wn as K,
  $n as L,
  Pn as M,
  z as N,
  dn as P,
  vn as Q,
  On as R,
  S,
  Sn as T,
  gn as U,
  cn as W,
  An as X,
  _n as Y,
  N as a,
  xn as b,
  Ie as c,
  g as d,
  jn as e,
  Fe as f,
  we as g,
  yn as h,
  T as i,
  mn as j,
  En as k,
  he as l,
  k as m,
  Dn as n,
  bn as o,
  $e as p,
  ne as q,
  Ct as s,
  kt as t,
  pn as v,
  xt as z
};
//# sourceMappingURL=index-D5D5TPBV.js.map
