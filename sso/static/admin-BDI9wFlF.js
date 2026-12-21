import { openBlock as v, createElementBlock as y, mergeProps as k, createElementVNode as V, renderSlot as j, resolveComponent as Y, Fragment as N, renderList as ne, createCommentVNode as B, createVNode as H, resolveDirective as jt, createTextVNode as J, toDisplayString as D, normalizeClass as ue, createBlock as Q, resolveDynamicComponent as rt, withCtx as fe, Transition as Kt, normalizeProps as Rt, createSlots as Ht, withDirectives as Ut, withModifiers as Nt, defineComponent as Ot, ref as te, onMounted as It, watch as Gt, onBeforeUnmount as Wt, useId as qt, computed as G, reactive as Me, unref as E } from "vue";
import { Icon as X } from "@iconify/vue";
import { s as ze, B as xe, a as Re, b as Zt, f as $e, t as Fe, h as oe } from "./setting-text-C01xGNxv.js";
import { A as Yt, B as W, l as wt, s as Jt, F as Qt, c as Xt, n as en, N as ot, S as he, a as Ee, g as Be, i as st, m as tn, C as nn, Q as rn, P as De, T as le, R as ae, v as kt, b as on, K as sn, W as ln, U as an, z as Ct, e as Ae, d as _e, M as lt, k as un, f as dn, h as ee, Y as cn, I as pn, D as fn, j as hn, L as vn, o as mn, $ as gn, J as yn, p as ve } from "./index-D5D5TPBV.js";
import { P as Te, s as bn, F as Sn } from "./index-DdMsjUUS.js";
import { loadByTagName as On, api as je } from "@wippy-fe/proxy";
import { u as In } from "./wc-runtime-CuuaQDIp.js";
var Pe = {};
function wn(t = "pui_id_") {
  return Object.hasOwn(Pe, t) || (Pe[t] = 0), Pe[t]++, `${t}${Pe[t]}`;
}
function kn() {
  let t = [], e = (l, a, s = 999) => {
    let u = o(l, a, s), p = u.value + (u.key === l ? 0 : s) + 1;
    return t.push({ key: l, value: p }), p;
  }, n = (l) => {
    t = t.filter((a) => a.value !== l);
  }, i = (l, a) => o(l).value, o = (l, a, s = 0) => [...t].reverse().find((u) => !0) || { key: l, value: s }, r = (l) => l && parseInt(l.style.zIndex, 10) || 0;
  return { get: r, set: (l, a, s) => {
    a && (a.style.zIndex = String(e(l, !0, s)));
  }, clear: (l) => {
    l && (n(r(l)), l.style.zIndex = "");
  }, getCurrent: (l) => i(l) };
}
var Ke = kn();
function be(t) {
  "@babel/helpers - typeof";
  return be = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, be(t);
}
function Cn(t, e) {
  if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
}
function Ln(t, e) {
  for (var n = 0; n < e.length; n++) {
    var i = e[n];
    i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(t, _n(i.key), i);
  }
}
function $n(t, e, n) {
  return e && Ln(t.prototype, e), Object.defineProperty(t, "prototype", { writable: !1 }), t;
}
function _n(t) {
  var e = Tn(t, "string");
  return be(e) == "symbol" ? e : e + "";
}
function Tn(t, e) {
  if (be(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(t, e);
    if (be(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(t);
}
var Pn = /* @__PURE__ */ (function() {
  function t(e) {
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : function() {
    };
    Cn(this, t), this.element = e, this.listener = n;
  }
  return $n(t, [{
    key: "bindScrollListener",
    value: function() {
      this.scrollableParents = Yt(this.element);
      for (var n = 0; n < this.scrollableParents.length; n++)
        this.scrollableParents[n].addEventListener("scroll", this.listener);
    }
  }, {
    key: "unbindScrollListener",
    value: function() {
      if (this.scrollableParents)
        for (var n = 0; n < this.scrollableParents.length; n++)
          this.scrollableParents[n].removeEventListener("scroll", this.listener);
    }
  }, {
    key: "destroy",
    value: function() {
      this.unbindScrollListener(), this.element = null, this.listener = null, this.scrollableParents = null;
    }
  }]);
})(), An = `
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
`, zn = W.extend({
  name: "baseicon",
  css: An
});
function Se(t) {
  "@babel/helpers - typeof";
  return Se = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Se(t);
}
function at(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(t);
    e && (i = i.filter(function(o) {
      return Object.getOwnPropertyDescriptor(t, o).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function ut(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? at(Object(n), !0).forEach(function(i) {
      Vn(t, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : at(Object(n)).forEach(function(i) {
      Object.defineProperty(t, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return t;
}
function Vn(t, e, n) {
  return (e = Mn(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Mn(t) {
  var e = xn(t, "string");
  return Se(e) == "symbol" ? e : e + "";
}
function xn(t, e) {
  if (Se(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(t, e);
    if (Se(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var me = {
  name: "BaseIcon",
  extends: ze,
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
  style: zn,
  provide: function() {
    return {
      $pcIcon: this,
      $parentInstance: this
    };
  },
  methods: {
    pti: function() {
      var e = wt(this.label);
      return ut(ut({}, !this.isUnstyled && {
        class: ["p-icon", {
          "p-icon-spin": this.spin
        }]
      }), {}, {
        role: e ? void 0 : "img",
        "aria-label": e ? void 0 : this.label,
        "aria-hidden": e
      });
    }
  }
}, Lt = {
  name: "BlankIcon",
  extends: me
};
function Fn(t) {
  return jn(t) || Dn(t) || Bn(t) || En();
}
function En() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Bn(t, e) {
  if (t) {
    if (typeof t == "string") return He(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? He(t, e) : void 0;
  }
}
function Dn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function jn(t) {
  if (Array.isArray(t)) return He(t);
}
function He(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, i = Array(e); n < e; n++) i[n] = t[n];
  return i;
}
function Kn(t, e, n, i, o, r) {
  return v(), y("svg", k({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Fn(e[0] || (e[0] = [V("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
Lt.render = Kn;
var $t = {
  name: "CheckIcon",
  extends: me
};
function Rn(t) {
  return Gn(t) || Nn(t) || Un(t) || Hn();
}
function Hn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Un(t, e) {
  if (t) {
    if (typeof t == "string") return Ue(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ue(t, e) : void 0;
  }
}
function Nn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Gn(t) {
  if (Array.isArray(t)) return Ue(t);
}
function Ue(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, i = Array(e); n < e; n++) i[n] = t[n];
  return i;
}
function Wn(t, e, n, i, o, r) {
  return v(), y("svg", k({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Rn(e[0] || (e[0] = [V("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
$t.render = Wn;
var _t = {
  name: "ChevronDownIcon",
  extends: me
};
function qn(t) {
  return Qn(t) || Jn(t) || Yn(t) || Zn();
}
function Zn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Yn(t, e) {
  if (t) {
    if (typeof t == "string") return Ne(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ne(t, e) : void 0;
  }
}
function Jn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Qn(t) {
  if (Array.isArray(t)) return Ne(t);
}
function Ne(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, i = Array(e); n < e; n++) i[n] = t[n];
  return i;
}
function Xn(t, e, n, i, o, r) {
  return v(), y("svg", k({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), qn(e[0] || (e[0] = [V("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
_t.render = Xn;
var Tt = {
  name: "SearchIcon",
  extends: me
};
function ei(t) {
  return ri(t) || ii(t) || ni(t) || ti();
}
function ti() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ni(t, e) {
  if (t) {
    if (typeof t == "string") return Ge(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ge(t, e) : void 0;
  }
}
function ii(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function ri(t) {
  if (Array.isArray(t)) return Ge(t);
}
function Ge(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, i = Array(e); n < e; n++) i[n] = t[n];
  return i;
}
function oi(t, e, n, i, o, r) {
  return v(), y("svg", k({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), ei(e[0] || (e[0] = [V("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Tt.render = oi;
var Xe = {
  name: "SpinnerIcon",
  extends: me
};
function si(t) {
  return di(t) || ui(t) || ai(t) || li();
}
function li() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ai(t, e) {
  if (t) {
    if (typeof t == "string") return We(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? We(t, e) : void 0;
  }
}
function ui(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function di(t) {
  if (Array.isArray(t)) return We(t);
}
function We(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, i = Array(e); n < e; n++) i[n] = t[n];
  return i;
}
function ci(t, e, n, i, o, r) {
  return v(), y("svg", k({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), si(e[0] || (e[0] = [V("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Xe.render = ci;
var Pt = {
  name: "TimesIcon",
  extends: me
};
function pi(t) {
  return mi(t) || vi(t) || hi(t) || fi();
}
function fi() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function hi(t, e) {
  if (t) {
    if (typeof t == "string") return qe(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? qe(t, e) : void 0;
  }
}
function vi(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function mi(t) {
  if (Array.isArray(t)) return qe(t);
}
function qe(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, i = Array(e); n < e; n++) i[n] = t[n];
  return i;
}
function gi(t, e, n, i, o, r) {
  return v(), y("svg", k({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), pi(e[0] || (e[0] = [V("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Pt.render = gi;
var yi = `
    .p-iconfield {
        position: relative;
        display: block;
    }

    .p-inputicon {
        position: absolute;
        top: 50%;
        margin-top: calc(-1 * (dt('icon.size') / 2));
        color: dt('iconfield.icon.color');
        line-height: 1;
        z-index: 1;
    }

    .p-iconfield .p-inputicon:first-child {
        inset-inline-start: dt('form.field.padding.x');
    }

    .p-iconfield .p-inputicon:last-child {
        inset-inline-end: dt('form.field.padding.x');
    }

    .p-iconfield .p-inputtext:not(:first-child),
    .p-iconfield .p-inputwrapper:not(:first-child) .p-inputtext {
        padding-inline-start: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-iconfield .p-inputtext:not(:last-child) {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-iconfield:has(.p-inputfield-sm) .p-inputicon {
        font-size: dt('form.field.sm.font.size');
        width: dt('form.field.sm.font.size');
        height: dt('form.field.sm.font.size');
        margin-top: calc(-1 * (dt('form.field.sm.font.size') / 2));
    }

    .p-iconfield:has(.p-inputfield-lg) .p-inputicon {
        font-size: dt('form.field.lg.font.size');
        width: dt('form.field.lg.font.size');
        height: dt('form.field.lg.font.size');
        margin-top: calc(-1 * (dt('form.field.lg.font.size') / 2));
    }
`, bi = {
  root: "p-iconfield"
}, Si = W.extend({
  name: "iconfield",
  style: yi,
  classes: bi
}), Oi = {
  name: "BaseIconField",
  extends: ze,
  style: Si,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, At = {
  name: "IconField",
  extends: Oi,
  inheritAttrs: !1
};
function Ii(t, e, n, i, o, r) {
  return v(), y("div", k({
    class: t.cx("root")
  }, t.ptmi("root")), [j(t.$slots, "default")], 16);
}
At.render = Ii;
var wi = {
  root: "p-inputicon"
}, ki = W.extend({
  name: "inputicon",
  classes: wi
}), Ci = {
  name: "BaseInputIcon",
  extends: ze,
  style: ki,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, zt = {
  name: "InputIcon",
  extends: Ci,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Li(t, e, n, i, o, r) {
  return v(), y("span", k({
    class: r.containerClass
  }, t.ptmi("root"), {
    "aria-hidden": "true"
  }), [j(t.$slots, "default")], 16);
}
zt.render = Li;
var $i = Jt();
function Oe(t) {
  "@babel/helpers - typeof";
  return Oe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Oe(t);
}
function dt(t, e) {
  return Ai(t) || Pi(t, e) || Ti(t, e) || _i();
}
function _i() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ti(t, e) {
  if (t) {
    if (typeof t == "string") return ct(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ct(t, e) : void 0;
  }
}
function ct(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, i = Array(e); n < e; n++) i[n] = t[n];
  return i;
}
function Pi(t, e) {
  var n = t == null ? null : typeof Symbol < "u" && t[Symbol.iterator] || t["@@iterator"];
  if (n != null) {
    var i, o, r, l, a = [], s = !0, u = !1;
    try {
      if (r = (n = n.call(t)).next, e !== 0) for (; !(s = (i = r.call(n)).done) && (a.push(i.value), a.length !== e); s = !0) ;
    } catch (p) {
      u = !0, o = p;
    } finally {
      try {
        if (!s && n.return != null && (l = n.return(), Object(l) !== l)) return;
      } finally {
        if (u) throw o;
      }
    }
    return a;
  }
}
function Ai(t) {
  if (Array.isArray(t)) return t;
}
function pt(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(t);
    e && (i = i.filter(function(o) {
      return Object.getOwnPropertyDescriptor(t, o).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function A(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? pt(Object(n), !0).forEach(function(i) {
      Ze(t, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : pt(Object(n)).forEach(function(i) {
      Object.defineProperty(t, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return t;
}
function Ze(t, e, n) {
  return (e = zi(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function zi(t) {
  var e = Vi(t, "string");
  return Oe(e) == "symbol" ? e : e + "";
}
function Vi(t, e) {
  if (Oe(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(t, e);
    if (Oe(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var $ = {
  _getMeta: function() {
    return [st(arguments.length <= 0 ? void 0 : arguments[0]) || arguments.length <= 0 ? void 0 : arguments[0], tn(st(arguments.length <= 0 ? void 0 : arguments[0]) ? arguments.length <= 0 ? void 0 : arguments[0] : arguments.length <= 1 ? void 0 : arguments[1])];
  },
  _getConfig: function(e, n) {
    var i, o, r;
    return (i = (e == null || (o = e.instance) === null || o === void 0 ? void 0 : o.$primevue) || (n == null || (r = n.ctx) === null || r === void 0 || (r = r.appContext) === null || r === void 0 || (r = r.config) === null || r === void 0 || (r = r.globalProperties) === null || r === void 0 ? void 0 : r.$primevue)) === null || i === void 0 ? void 0 : i.config;
  },
  _getOptionValue: Qt,
  _getPTValue: function() {
    var e, n, i = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "", l = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {}, a = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : !0, s = function() {
      var z = $._getOptionValue.apply($, arguments);
      return Ee(z) || nn(z) ? {
        class: z
      } : z;
    }, u = ((e = i.binding) === null || e === void 0 || (e = e.value) === null || e === void 0 ? void 0 : e.ptOptions) || ((n = i.$primevueConfig) === null || n === void 0 ? void 0 : n.ptOptions) || {}, p = u.mergeSections, c = p === void 0 ? !0 : p, g = u.mergeProps, w = g === void 0 ? !1 : g, I = a ? $._useDefaultPT(i, i.defaultPT(), s, r, l) : void 0, _ = $._usePT(i, $._getPT(o, i.$name), s, r, A(A({}, l), {}, {
      global: I || {}
    })), O = $._getPTDatasets(i, r);
    return c || !c && _ ? w ? $._mergeProps(i, w, I, _, O) : A(A(A({}, I), _), O) : A(A({}, _), O);
  },
  _getPTDatasets: function() {
    var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "", i = "data-pc-";
    return A(A({}, n === "root" && Ze({}, "".concat(i, "name"), Be(e.$name))), {}, Ze({}, "".concat(i, "section"), Be(n)));
  },
  _getPT: function(e) {
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "", i = arguments.length > 2 ? arguments[2] : void 0, o = function(l) {
      var a, s = i ? i(l) : l, u = Be(n);
      return (a = s?.[u]) !== null && a !== void 0 ? a : s;
    };
    return e && Object.hasOwn(e, "_usept") ? {
      _usept: e._usept,
      originalValue: o(e.originalValue),
      value: o(e.value)
    } : o(e);
  },
  _usePT: function() {
    var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, n = arguments.length > 1 ? arguments[1] : void 0, i = arguments.length > 2 ? arguments[2] : void 0, o = arguments.length > 3 ? arguments[3] : void 0, r = arguments.length > 4 ? arguments[4] : void 0, l = function(O) {
      return i(O, o, r);
    };
    if (n && Object.hasOwn(n, "_usept")) {
      var a, s = n._usept || ((a = e.$primevueConfig) === null || a === void 0 ? void 0 : a.ptOptions) || {}, u = s.mergeSections, p = u === void 0 ? !0 : u, c = s.mergeProps, g = c === void 0 ? !1 : c, w = l(n.originalValue), I = l(n.value);
      return w === void 0 && I === void 0 ? void 0 : Ee(I) ? I : Ee(w) ? w : p || !p && I ? g ? $._mergeProps(e, g, w, I) : A(A({}, w), I) : I;
    }
    return l(n);
  },
  _useDefaultPT: function() {
    var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = arguments.length > 2 ? arguments[2] : void 0, o = arguments.length > 3 ? arguments[3] : void 0, r = arguments.length > 4 ? arguments[4] : void 0;
    return $._usePT(e, n, i, o, r);
  },
  _loadStyles: function() {
    var e, n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, i = arguments.length > 1 ? arguments[1] : void 0, o = arguments.length > 2 ? arguments[2] : void 0, r = $._getConfig(i, o), l = {
      nonce: r == null || (e = r.csp) === null || e === void 0 ? void 0 : e.nonce
    };
    $._loadCoreStyles(n, l), $._loadThemeStyles(n, l), $._loadScopedThemeStyles(n, l), $._removeThemeListeners(n), n.$loadStyles = function() {
      return $._loadThemeStyles(n, l);
    }, $._themeChangeListener(n.$loadStyles);
  },
  _loadCoreStyles: function() {
    var e, n, i = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, o = arguments.length > 1 ? arguments[1] : void 0;
    if (!xe.isStyleNameLoaded((e = i.$style) === null || e === void 0 ? void 0 : e.name) && (n = i.$style) !== null && n !== void 0 && n.name) {
      var r;
      W.loadCSS(o), (r = i.$style) === null || r === void 0 || r.loadCSS(o), xe.setLoadedStyleName(i.$style.name);
    }
  },
  _loadThemeStyles: function() {
    var e, n, i, o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, r = arguments.length > 1 ? arguments[1] : void 0;
    if (!(o != null && o.isUnstyled() || (o == null || (e = o.theme) === null || e === void 0 ? void 0 : e.call(o)) === "none")) {
      if (!he.isStyleNameLoaded("common")) {
        var l, a, s = ((l = o.$style) === null || l === void 0 || (a = l.getCommonTheme) === null || a === void 0 ? void 0 : a.call(l)) || {}, u = s.primitive, p = s.semantic, c = s.global, g = s.style;
        W.load(u?.css, A({
          name: "primitive-variables"
        }, r)), W.load(p?.css, A({
          name: "semantic-variables"
        }, r)), W.load(c?.css, A({
          name: "global-variables"
        }, r)), W.loadStyle(A({
          name: "global-style"
        }, r), g), he.setLoadedStyleName("common");
      }
      if (!he.isStyleNameLoaded((n = o.$style) === null || n === void 0 ? void 0 : n.name) && (i = o.$style) !== null && i !== void 0 && i.name) {
        var w, I, _, O, S = ((w = o.$style) === null || w === void 0 || (I = w.getDirectiveTheme) === null || I === void 0 ? void 0 : I.call(w)) || {}, z = S.css, P = S.style;
        (_ = o.$style) === null || _ === void 0 || _.load(z, A({
          name: "".concat(o.$style.name, "-variables")
        }, r)), (O = o.$style) === null || O === void 0 || O.loadStyle(A({
          name: "".concat(o.$style.name, "-style")
        }, r), P), he.setLoadedStyleName(o.$style.name);
      }
      if (!he.isStyleNameLoaded("layer-order")) {
        var f, C, b = (f = o.$style) === null || f === void 0 || (C = f.getLayerOrderThemeCSS) === null || C === void 0 ? void 0 : C.call(f);
        W.load(b, A({
          name: "layer-order",
          first: !0
        }, r)), he.setLoadedStyleName("layer-order");
      }
    }
  },
  _loadScopedThemeStyles: function() {
    var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, n = arguments.length > 1 ? arguments[1] : void 0, i = e.preset();
    if (i && e.$attrSelector) {
      var o, r, l, a = ((o = e.$style) === null || o === void 0 || (r = o.getPresetTheme) === null || r === void 0 ? void 0 : r.call(o, i, "[".concat(e.$attrSelector, "]"))) || {}, s = a.css, u = (l = e.$style) === null || l === void 0 ? void 0 : l.load(s, A({
        name: "".concat(e.$attrSelector, "-").concat(e.$style.name)
      }, n));
      e.scopedStyleEl = u.el;
    }
  },
  _themeChangeListener: function() {
    var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : function() {
    };
    xe.clearLoadedStyleNames(), ot.on("theme:change", e);
  },
  _removeThemeListeners: function() {
    var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    ot.off("theme:change", e.$loadStyles), e.$loadStyles = void 0;
  },
  _hook: function(e, n, i, o, r, l) {
    var a, s, u = "on".concat(en(n)), p = $._getConfig(o, r), c = i?.$instance, g = $._usePT(c, $._getPT(o == null || (a = o.value) === null || a === void 0 ? void 0 : a.pt, e), $._getOptionValue, "hooks.".concat(u)), w = $._useDefaultPT(c, p == null || (s = p.pt) === null || s === void 0 || (s = s.directives) === null || s === void 0 ? void 0 : s[e], $._getOptionValue, "hooks.".concat(u)), I = {
      el: i,
      binding: o,
      vnode: r,
      prevVnode: l
    };
    g?.(c, I), w?.(c, I);
  },
  /* eslint-disable-next-line no-unused-vars */
  _mergeProps: function() {
    for (var e = arguments.length > 1 ? arguments[1] : void 0, n = arguments.length, i = new Array(n > 2 ? n - 2 : 0), o = 2; o < n; o++)
      i[o - 2] = arguments[o];
    return Xt(e) ? e.apply(void 0, i) : k.apply(void 0, i);
  },
  _extend: function(e) {
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = function(a, s, u, p, c) {
      var g, w, I, _;
      s._$instances = s._$instances || {};
      var O = $._getConfig(u, p), S = s._$instances[e] || {}, z = wt(S) ? A(A({}, n), n?.methods) : {};
      s._$instances[e] = A(A({}, S), {}, {
        /* new instance variables to pass in directive methods */
        $name: e,
        $host: s,
        $binding: u,
        $modifiers: u?.modifiers,
        $value: u?.value,
        $el: S.$el || s || void 0,
        $style: A({
          classes: void 0,
          inlineStyles: void 0,
          load: function() {
          },
          loadCSS: function() {
          },
          loadStyle: function() {
          }
        }, n?.style),
        $primevueConfig: O,
        $attrSelector: (g = s.$pd) === null || g === void 0 || (g = g[e]) === null || g === void 0 ? void 0 : g.attrSelector,
        /* computed instance variables */
        defaultPT: function() {
          return $._getPT(O?.pt, void 0, function(f) {
            var C;
            return f == null || (C = f.directives) === null || C === void 0 ? void 0 : C[e];
          });
        },
        isUnstyled: function() {
          var f, C;
          return ((f = s._$instances[e]) === null || f === void 0 || (f = f.$binding) === null || f === void 0 || (f = f.value) === null || f === void 0 ? void 0 : f.unstyled) !== void 0 ? (C = s._$instances[e]) === null || C === void 0 || (C = C.$binding) === null || C === void 0 || (C = C.value) === null || C === void 0 ? void 0 : C.unstyled : O?.unstyled;
        },
        theme: function() {
          var f;
          return (f = s._$instances[e]) === null || f === void 0 || (f = f.$primevueConfig) === null || f === void 0 ? void 0 : f.theme;
        },
        preset: function() {
          var f;
          return (f = s._$instances[e]) === null || f === void 0 || (f = f.$binding) === null || f === void 0 || (f = f.value) === null || f === void 0 ? void 0 : f.dt;
        },
        /* instance's methods */
        ptm: function() {
          var f, C = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "", b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          return $._getPTValue(s._$instances[e], (f = s._$instances[e]) === null || f === void 0 || (f = f.$binding) === null || f === void 0 || (f = f.value) === null || f === void 0 ? void 0 : f.pt, C, A({}, b));
        },
        ptmo: function() {
          var f = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, C = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "", b = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
          return $._getPTValue(s._$instances[e], f, C, b, !1);
        },
        cx: function() {
          var f, C, b = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "", T = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          return (f = s._$instances[e]) !== null && f !== void 0 && f.isUnstyled() ? void 0 : $._getOptionValue((C = s._$instances[e]) === null || C === void 0 || (C = C.$style) === null || C === void 0 ? void 0 : C.classes, b, A({}, T));
        },
        sx: function() {
          var f, C = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "", b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0, T = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
          return b ? $._getOptionValue((f = s._$instances[e]) === null || f === void 0 || (f = f.$style) === null || f === void 0 ? void 0 : f.inlineStyles, C, A({}, T)) : void 0;
        }
      }, z), s.$instance = s._$instances[e], (w = (I = s.$instance)[a]) === null || w === void 0 || w.call(I, s, u, p, c), s["$".concat(e)] = s.$instance, $._hook(e, a, s, u, p, c), s.$pd || (s.$pd = {}), s.$pd[e] = A(A({}, (_ = s.$pd) === null || _ === void 0 ? void 0 : _[e]), {}, {
        name: e,
        instance: s._$instances[e]
      });
    }, o = function(a) {
      var s, u, p, c = a._$instances[e], g = c?.watch, w = function(O) {
        var S, z = O.newValue, P = O.oldValue;
        return g == null || (S = g.config) === null || S === void 0 ? void 0 : S.call(c, z, P);
      }, I = function(O) {
        var S, z = O.newValue, P = O.oldValue;
        return g == null || (S = g["config.ripple"]) === null || S === void 0 ? void 0 : S.call(c, z, P);
      };
      c.$watchersCallback = {
        config: w,
        "config.ripple": I
      }, g == null || (s = g.config) === null || s === void 0 || s.call(c, c?.$primevueConfig), Te.on("config:change", w), g == null || (u = g["config.ripple"]) === null || u === void 0 || u.call(c, c == null || (p = c.$primevueConfig) === null || p === void 0 ? void 0 : p.ripple), Te.on("config:ripple:change", I);
    }, r = function(a) {
      var s = a._$instances[e].$watchersCallback;
      s && (Te.off("config:change", s.config), Te.off("config:ripple:change", s["config.ripple"]), a._$instances[e].$watchersCallback = void 0);
    };
    return {
      created: function(a, s, u, p) {
        a.$pd || (a.$pd = {}), a.$pd[e] = {
          name: e,
          attrSelector: wn("pd")
        }, i("created", a, s, u, p);
      },
      beforeMount: function(a, s, u, p) {
        var c;
        $._loadStyles((c = a.$pd[e]) === null || c === void 0 ? void 0 : c.instance, s, u), i("beforeMount", a, s, u, p), o(a);
      },
      mounted: function(a, s, u, p) {
        var c;
        $._loadStyles((c = a.$pd[e]) === null || c === void 0 ? void 0 : c.instance, s, u), i("mounted", a, s, u, p);
      },
      beforeUpdate: function(a, s, u, p) {
        i("beforeUpdate", a, s, u, p);
      },
      updated: function(a, s, u, p) {
        var c;
        $._loadStyles((c = a.$pd[e]) === null || c === void 0 ? void 0 : c.instance, s, u), i("updated", a, s, u, p);
      },
      beforeUnmount: function(a, s, u, p) {
        var c;
        r(a), $._removeThemeListeners((c = a.$pd[e]) === null || c === void 0 ? void 0 : c.instance), i("beforeUnmount", a, s, u, p);
      },
      unmounted: function(a, s, u, p) {
        var c;
        (c = a.$pd[e]) === null || c === void 0 || (c = c.instance) === null || c === void 0 || (c = c.scopedStyleEl) === null || c === void 0 || (c = c.value) === null || c === void 0 || c.remove(), i("unmounted", a, s, u, p);
      }
    };
  },
  extend: function() {
    var e = $._getMeta.apply($, arguments), n = dt(e, 2), i = n[0], o = n[1];
    return A({
      extend: function() {
        var l = $._getMeta.apply($, arguments), a = dt(l, 2), s = a[0], u = a[1];
        return $.extend(s, A(A(A({}, o), o?.methods), u));
      }
    }, $._extend(i, o));
  }
}, Mi = `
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
`, xi = {
  root: "p-ink"
}, Fi = W.extend({
  name: "ripple-directive",
  style: Mi,
  classes: xi
}), Ei = $.extend({
  style: Fi
});
function Ie(t) {
  "@babel/helpers - typeof";
  return Ie = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Ie(t);
}
function Bi(t) {
  return Ri(t) || Ki(t) || ji(t) || Di();
}
function Di() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ji(t, e) {
  if (t) {
    if (typeof t == "string") return Ye(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ye(t, e) : void 0;
  }
}
function Ki(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Ri(t) {
  if (Array.isArray(t)) return Ye(t);
}
function Ye(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, i = Array(e); n < e; n++) i[n] = t[n];
  return i;
}
function ft(t, e, n) {
  return (e = Hi(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Hi(t) {
  var e = Ui(t, "string");
  return Ie(e) == "symbol" ? e : e + "";
}
function Ui(t, e) {
  if (Ie(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(t, e);
    if (Ie(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Ni = Ei.extend("ripple", {
  watch: {
    "config.ripple": function(e) {
      e ? (this.createRipple(this.$host), this.bindEvents(this.$host), this.$host.setAttribute("data-pd-ripple", !0), this.$host.style.overflow = "hidden", this.$host.style.position = "relative") : (this.remove(this.$host), this.$host.removeAttribute("data-pd-ripple"));
    }
  },
  unmounted: function(e) {
    this.remove(e);
  },
  timeout: void 0,
  methods: {
    bindEvents: function(e) {
      e.addEventListener("mousedown", this.onMouseDown.bind(this));
    },
    unbindEvents: function(e) {
      e.removeEventListener("mousedown", this.onMouseDown.bind(this));
    },
    createRipple: function(e) {
      var n = this.getInk(e);
      n || (n = an("span", ft(ft({
        role: "presentation",
        "aria-hidden": !0,
        "data-p-ink": !0,
        "data-p-ink-active": !1,
        class: !this.isUnstyled() && this.cx("root"),
        onAnimationEnd: this.onAnimationEnd.bind(this)
      }, this.$attrSelector, ""), "p-bind", this.ptm("root"))), e.appendChild(n), this.$el = n);
    },
    remove: function(e) {
      var n = this.getInk(e);
      n && (this.$host.style.overflow = "", this.$host.style.position = "", this.unbindEvents(e), n.removeEventListener("animationend", this.onAnimationEnd), n.remove());
    },
    onMouseDown: function(e) {
      var n = this, i = e.currentTarget, o = this.getInk(i);
      if (!(!o || getComputedStyle(o, null).display === "none")) {
        if (!this.isUnstyled() && De(o, "p-ink-active"), o.setAttribute("data-p-ink-active", "false"), !le(o) && !ae(o)) {
          var r = Math.max(kt(i), on(i));
          o.style.height = r + "px", o.style.width = r + "px";
        }
        var l = sn(i), a = e.pageX - l.left + document.body.scrollTop - ae(o) / 2, s = e.pageY - l.top + document.body.scrollLeft - le(o) / 2;
        o.style.top = s + "px", o.style.left = a + "px", !this.isUnstyled() && ln(o, "p-ink-active"), o.setAttribute("data-p-ink-active", "true"), this.timeout = setTimeout(function() {
          o && (!n.isUnstyled() && De(o, "p-ink-active"), o.setAttribute("data-p-ink-active", "false"));
        }, 401);
      }
    },
    onAnimationEnd: function(e) {
      this.timeout && clearTimeout(this.timeout), !this.isUnstyled() && De(e.currentTarget, "p-ink-active"), e.currentTarget.setAttribute("data-p-ink-active", "false");
    },
    getInk: function(e) {
      return e && e.children ? Bi(e.children).find(function(n) {
        return rn(n, "data-pc-name") === "ripple";
      }) : void 0;
    }
  }
}), Gi = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, Wi = `
.p-virtualscroller {
    position: relative;
    overflow: auto;
    contain: strict;
    transform: translateZ(0);
    will-change: scroll-position;
    outline: 0 none;
}

.p-virtualscroller-content {
    position: absolute;
    top: 0;
    left: 0;
    min-height: 100%;
    min-width: 100%;
    will-change: transform;
}

.p-virtualscroller-spacer {
    position: absolute;
    top: 0;
    left: 0;
    height: 1px;
    width: 1px;
    transform-origin: 0 0;
    pointer-events: none;
}

.p-virtualscroller-loader {
    position: sticky;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}

.p-virtualscroller-loader-mask {
    display: flex;
    align-items: center;
    justify-content: center;
}

.p-virtualscroller-horizontal > .p-virtualscroller-content {
    display: flex;
}

.p-virtualscroller-inline .p-virtualscroller-content {
    position: static;
}

.p-virtualscroller .p-virtualscroller-loading {
    transform: none !important;
    min-height: 0;
    position: sticky;
    inset-block-start: 0;
    inset-inline-start: 0;
}
`, ht = W.extend({
  name: "virtualscroller",
  css: Wi,
  style: Gi
}), qi = {
  name: "BaseVirtualScroller",
  extends: ze,
  props: {
    id: {
      type: String,
      default: null
    },
    style: null,
    class: null,
    items: {
      type: Array,
      default: null
    },
    itemSize: {
      type: [Number, Array],
      default: 0
    },
    scrollHeight: null,
    scrollWidth: null,
    orientation: {
      type: String,
      default: "vertical"
    },
    numToleratedItems: {
      type: Number,
      default: null
    },
    delay: {
      type: Number,
      default: 0
    },
    resizeDelay: {
      type: Number,
      default: 10
    },
    lazy: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    loaderDisabled: {
      type: Boolean,
      default: !1
    },
    columns: {
      type: Array,
      default: null
    },
    loading: {
      type: Boolean,
      default: !1
    },
    showSpacer: {
      type: Boolean,
      default: !0
    },
    showLoader: {
      type: Boolean,
      default: !1
    },
    tabindex: {
      type: Number,
      default: 0
    },
    inline: {
      type: Boolean,
      default: !1
    },
    step: {
      type: Number,
      default: 0
    },
    appendOnly: {
      type: Boolean,
      default: !1
    },
    autoSize: {
      type: Boolean,
      default: !1
    }
  },
  style: ht,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var e;
    ht.loadCSS({
      nonce: (e = this.$primevueConfig) === null || e === void 0 || (e = e.csp) === null || e === void 0 ? void 0 : e.nonce
    });
  }
};
function we(t) {
  "@babel/helpers - typeof";
  return we = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, we(t);
}
function vt(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(t);
    e && (i = i.filter(function(o) {
      return Object.getOwnPropertyDescriptor(t, o).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function ye(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? vt(Object(n), !0).forEach(function(i) {
      Vt(t, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : vt(Object(n)).forEach(function(i) {
      Object.defineProperty(t, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return t;
}
function Vt(t, e, n) {
  return (e = Zi(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Zi(t) {
  var e = Yi(t, "string");
  return we(e) == "symbol" ? e : e + "";
}
function Yi(t, e) {
  if (we(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(t, e);
    if (we(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Mt = {
  name: "VirtualScroller",
  extends: qi,
  inheritAttrs: !1,
  emits: ["update:numToleratedItems", "scroll", "scroll-index-change", "lazy-load"],
  data: function() {
    var e = this.isBoth();
    return {
      first: e ? {
        rows: 0,
        cols: 0
      } : 0,
      last: e ? {
        rows: 0,
        cols: 0
      } : 0,
      page: e ? {
        rows: 0,
        cols: 0
      } : 0,
      numItemsInViewport: e ? {
        rows: 0,
        cols: 0
      } : 0,
      lastScrollPos: e ? {
        top: 0,
        left: 0
      } : 0,
      d_numToleratedItems: this.numToleratedItems,
      d_loading: this.loading,
      loaderArr: [],
      spacerStyle: {},
      contentStyle: {}
    };
  },
  element: null,
  content: null,
  lastScrollPos: null,
  scrollTimeout: null,
  resizeTimeout: null,
  defaultWidth: 0,
  defaultHeight: 0,
  defaultContentWidth: 0,
  defaultContentHeight: 0,
  isRangeChanged: !1,
  lazyLoadState: {},
  resizeListener: null,
  resizeObserver: null,
  initialized: !1,
  watch: {
    numToleratedItems: function(e) {
      this.d_numToleratedItems = e;
    },
    loading: function(e, n) {
      this.lazy && e !== n && e !== this.d_loading && (this.d_loading = e);
    },
    items: {
      handler: function(e, n) {
        (!n || n.length !== (e || []).length) && (this.init(), this.calculateAutoSize());
      },
      deep: !0
    },
    itemSize: function() {
      this.init(), this.calculateAutoSize();
    },
    orientation: function() {
      this.lastScrollPos = this.isBoth() ? {
        top: 0,
        left: 0
      } : 0;
    },
    scrollHeight: function() {
      this.init(), this.calculateAutoSize();
    },
    scrollWidth: function() {
      this.init(), this.calculateAutoSize();
    }
  },
  mounted: function() {
    this.viewInit(), this.lastScrollPos = this.isBoth() ? {
      top: 0,
      left: 0
    } : 0, this.lazyLoadState = this.lazyLoadState || {};
  },
  updated: function() {
    !this.initialized && this.viewInit();
  },
  unmounted: function() {
    this.unbindResizeListener(), this.initialized = !1;
  },
  methods: {
    viewInit: function() {
      Ae(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = ae(this.element), this.defaultHeight = le(this.element), this.defaultContentWidth = ae(this.content), this.defaultContentHeight = le(this.content), this.initialized = !0), this.element && this.bindResizeListener();
    },
    init: function() {
      this.disabled || (this.setSize(), this.calculateOptions(), this.setSpacerSize());
    },
    isVertical: function() {
      return this.orientation === "vertical";
    },
    isHorizontal: function() {
      return this.orientation === "horizontal";
    },
    isBoth: function() {
      return this.orientation === "both";
    },
    scrollTo: function(e) {
      this.element && this.element.scrollTo(e);
    },
    scrollToIndex: function(e) {
      var n = this, i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "auto", o = this.isBoth(), r = this.isHorizontal(), l = o ? e.every(function(T) {
        return T > -1;
      }) : e > -1;
      if (l) {
        var a = this.first, s = this.element, u = s.scrollTop, p = u === void 0 ? 0 : u, c = s.scrollLeft, g = c === void 0 ? 0 : c, w = this.calculateNumItems(), I = w.numToleratedItems, _ = this.getContentPosition(), O = this.itemSize, S = function() {
          var M = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, q = arguments.length > 1 ? arguments[1] : void 0;
          return M <= q ? 0 : M;
        }, z = function(M, q, x) {
          return M * q + x;
        }, P = function() {
          var M = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, q = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: M,
            top: q,
            behavior: i
          });
        }, f = o ? {
          rows: 0,
          cols: 0
        } : 0, C = !1, b = !1;
        o ? (f = {
          rows: S(e[0], I[0]),
          cols: S(e[1], I[1])
        }, P(z(f.cols, O[1], _.left), z(f.rows, O[0], _.top)), b = this.lastScrollPos.top !== p || this.lastScrollPos.left !== g, C = f.rows !== a.rows || f.cols !== a.cols) : (f = S(e, I), r ? P(z(f, O, _.left), p) : P(g, z(f, O, _.top)), b = this.lastScrollPos !== (r ? g : p), C = f !== a), this.isRangeChanged = C, b && (this.first = f);
      }
    },
    scrollInView: function(e, n) {
      var i = this, o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var r = this.isBoth(), l = this.isHorizontal(), a = r ? e.every(function(O) {
          return O > -1;
        }) : e > -1;
        if (a) {
          var s = this.getRenderedRange(), u = s.first, p = s.viewport, c = function() {
            var S = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, z = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return i.scrollTo({
              left: S,
              top: z,
              behavior: o
            });
          }, g = n === "to-start", w = n === "to-end";
          if (g) {
            if (r)
              p.first.rows - u.rows > e[0] ? c(p.first.cols * this.itemSize[1], (p.first.rows - 1) * this.itemSize[0]) : p.first.cols - u.cols > e[1] && c((p.first.cols - 1) * this.itemSize[1], p.first.rows * this.itemSize[0]);
            else if (p.first - u > e) {
              var I = (p.first - 1) * this.itemSize;
              l ? c(I, 0) : c(0, I);
            }
          } else if (w) {
            if (r)
              p.last.rows - u.rows <= e[0] + 1 ? c(p.first.cols * this.itemSize[1], (p.first.rows + 1) * this.itemSize[0]) : p.last.cols - u.cols <= e[1] + 1 && c((p.first.cols + 1) * this.itemSize[1], p.first.rows * this.itemSize[0]);
            else if (p.last - u <= e + 1) {
              var _ = (p.first + 1) * this.itemSize;
              l ? c(_, 0) : c(0, _);
            }
          }
        }
      } else
        this.scrollToIndex(e, o);
    },
    getRenderedRange: function() {
      var e = function(c, g) {
        return Math.floor(c / (g || c));
      }, n = this.first, i = 0;
      if (this.element) {
        var o = this.isBoth(), r = this.isHorizontal(), l = this.element, a = l.scrollTop, s = l.scrollLeft;
        if (o)
          n = {
            rows: e(a, this.itemSize[0]),
            cols: e(s, this.itemSize[1])
          }, i = {
            rows: n.rows + this.numItemsInViewport.rows,
            cols: n.cols + this.numItemsInViewport.cols
          };
        else {
          var u = r ? s : a;
          n = e(u, this.itemSize), i = n + this.numItemsInViewport;
        }
      }
      return {
        first: this.first,
        last: this.last,
        viewport: {
          first: n,
          last: i
        }
      };
    },
    calculateNumItems: function() {
      var e = this.isBoth(), n = this.isHorizontal(), i = this.itemSize, o = this.getContentPosition(), r = this.element ? this.element.offsetWidth - o.left : 0, l = this.element ? this.element.offsetHeight - o.top : 0, a = function(g, w) {
        return Math.ceil(g / (w || g));
      }, s = function(g) {
        return Math.ceil(g / 2);
      }, u = e ? {
        rows: a(l, i[0]),
        cols: a(r, i[1])
      } : a(n ? r : l, i), p = this.d_numToleratedItems || (e ? [s(u.rows), s(u.cols)] : s(u));
      return {
        numItemsInViewport: u,
        numToleratedItems: p
      };
    },
    calculateOptions: function() {
      var e = this, n = this.isBoth(), i = this.first, o = this.calculateNumItems(), r = o.numItemsInViewport, l = o.numToleratedItems, a = function(p, c, g) {
        var w = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return e.getLast(p + c + (p < g ? 2 : 3) * g, w);
      }, s = n ? {
        rows: a(i.rows, r.rows, l[0]),
        cols: a(i.cols, r.cols, l[1], !0)
      } : a(i, r, l);
      this.last = s, this.numItemsInViewport = r, this.d_numToleratedItems = l, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = n ? Array.from({
        length: r.rows
      }).map(function() {
        return Array.from({
          length: r.cols
        });
      }) : Array.from({
        length: r
      })), this.lazy && Promise.resolve().then(function() {
        var u;
        e.lazyLoadState = {
          first: e.step ? n ? {
            rows: 0,
            cols: i.cols
          } : 0 : i,
          last: Math.min(e.step ? e.step : s, ((u = e.items) === null || u === void 0 ? void 0 : u.length) || 0)
        }, e.$emit("lazy-load", e.lazyLoadState);
      });
    },
    calculateAutoSize: function() {
      var e = this;
      this.autoSize && !this.d_loading && Promise.resolve().then(function() {
        if (e.content) {
          var n = e.isBoth(), i = e.isHorizontal(), o = e.isVertical();
          e.content.style.minHeight = e.content.style.minWidth = "auto", e.content.style.position = "relative", e.element.style.contain = "none";
          var r = [ae(e.element), le(e.element)], l = r[0], a = r[1];
          (n || i) && (e.element.style.width = l < e.defaultWidth ? l + "px" : e.scrollWidth || e.defaultWidth + "px"), (n || o) && (e.element.style.height = a < e.defaultHeight ? a + "px" : e.scrollHeight || e.defaultHeight + "px"), e.content.style.minHeight = e.content.style.minWidth = "", e.content.style.position = "", e.element.style.contain = "";
        }
      });
    },
    getLast: function() {
      var e, n, i = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, o = arguments.length > 1 ? arguments[1] : void 0;
      return this.items ? Math.min(o ? ((e = this.columns || this.items[0]) === null || e === void 0 ? void 0 : e.length) || 0 : ((n = this.items) === null || n === void 0 ? void 0 : n.length) || 0, i) : 0;
    },
    getContentPosition: function() {
      if (this.content) {
        var e = getComputedStyle(this.content), n = parseFloat(e.paddingLeft) + Math.max(parseFloat(e.left) || 0, 0), i = parseFloat(e.paddingRight) + Math.max(parseFloat(e.right) || 0, 0), o = parseFloat(e.paddingTop) + Math.max(parseFloat(e.top) || 0, 0), r = parseFloat(e.paddingBottom) + Math.max(parseFloat(e.bottom) || 0, 0);
        return {
          left: n,
          right: i,
          top: o,
          bottom: r,
          x: n + i,
          y: o + r
        };
      }
      return {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        x: 0,
        y: 0
      };
    },
    setSize: function() {
      var e = this;
      if (this.element) {
        var n = this.isBoth(), i = this.isHorizontal(), o = this.element.parentElement, r = this.scrollWidth || "".concat(this.element.offsetWidth || o.offsetWidth, "px"), l = this.scrollHeight || "".concat(this.element.offsetHeight || o.offsetHeight, "px"), a = function(u, p) {
          return e.element.style[u] = p;
        };
        n || i ? (a("height", l), a("width", r)) : a("height", l);
      }
    },
    setSpacerSize: function() {
      var e = this, n = this.items;
      if (n) {
        var i = this.isBoth(), o = this.isHorizontal(), r = this.getContentPosition(), l = function(s, u, p) {
          var c = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return e.spacerStyle = ye(ye({}, e.spacerStyle), Vt({}, "".concat(s), (u || []).length * p + c + "px"));
        };
        i ? (l("height", n, this.itemSize[0], r.y), l("width", this.columns || n[1], this.itemSize[1], r.x)) : o ? l("width", this.columns || n, this.itemSize, r.x) : l("height", n, this.itemSize, r.y);
      }
    },
    setContentPosition: function(e) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var i = this.isBoth(), o = this.isHorizontal(), r = e ? e.first : this.first, l = function(p, c) {
          return p * c;
        }, a = function() {
          var p = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, c = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = ye(ye({}, n.contentStyle), {
            transform: "translate3d(".concat(p, "px, ").concat(c, "px, 0)")
          });
        };
        if (i)
          a(l(r.cols, this.itemSize[1]), l(r.rows, this.itemSize[0]));
        else {
          var s = l(r, this.itemSize);
          o ? a(s, 0) : a(0, s);
        }
      }
    },
    onScrollPositionChange: function(e) {
      var n = this, i = e.target, o = this.isBoth(), r = this.isHorizontal(), l = this.getContentPosition(), a = function(K, U) {
        return K ? K > U ? K - U : K : 0;
      }, s = function(K, U) {
        return Math.floor(K / (U || K));
      }, u = function(K, U, ie, de, R, Z) {
        return K <= R ? R : Z ? ie - de - R : U + R - 1;
      }, p = function(K, U, ie, de, R, Z, ce, ge) {
        if (K <= Z) return 0;
        var pe = Math.max(0, ce ? K < U ? ie : K - Z : K > U ? ie : K - 2 * Z), Ce = n.getLast(pe, ge);
        return pe > Ce ? Ce - R : pe;
      }, c = function(K, U, ie, de, R, Z) {
        var ce = U + de + 2 * R;
        return K >= R && (ce += R + 1), n.getLast(ce, Z);
      }, g = a(i.scrollTop, l.top), w = a(i.scrollLeft, l.left), I = o ? {
        rows: 0,
        cols: 0
      } : 0, _ = this.last, O = !1, S = this.lastScrollPos;
      if (o) {
        var z = this.lastScrollPos.top <= g, P = this.lastScrollPos.left <= w;
        if (!this.appendOnly || this.appendOnly && (z || P)) {
          var f = {
            rows: s(g, this.itemSize[0]),
            cols: s(w, this.itemSize[1])
          }, C = {
            rows: u(f.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], z),
            cols: u(f.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], P)
          };
          I = {
            rows: p(f.rows, C.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], z),
            cols: p(f.cols, C.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], P, !0)
          }, _ = {
            rows: c(f.rows, I.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: c(f.cols, I.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, O = I.rows !== this.first.rows || _.rows !== this.last.rows || I.cols !== this.first.cols || _.cols !== this.last.cols || this.isRangeChanged, S = {
            top: g,
            left: w
          };
        }
      } else {
        var b = r ? w : g, T = this.lastScrollPos <= b;
        if (!this.appendOnly || this.appendOnly && T) {
          var M = s(b, this.itemSize), q = u(M, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, T);
          I = p(M, q, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, T), _ = c(M, I, this.last, this.numItemsInViewport, this.d_numToleratedItems), O = I !== this.first || _ !== this.last || this.isRangeChanged, S = b;
        }
      }
      return {
        first: I,
        last: _,
        isRangeChanged: O,
        scrollPos: S
      };
    },
    onScrollChange: function(e) {
      var n = this.onScrollPositionChange(e), i = n.first, o = n.last, r = n.isRangeChanged, l = n.scrollPos;
      if (r) {
        var a = {
          first: i,
          last: o
        };
        if (this.setContentPosition(a), this.first = i, this.last = o, this.lastScrollPos = l, this.$emit("scroll-index-change", a), this.lazy && this.isPageChanged(i)) {
          var s, u, p = {
            first: this.step ? Math.min(this.getPageByFirst(i) * this.step, (((s = this.items) === null || s === void 0 ? void 0 : s.length) || 0) - this.step) : i,
            last: Math.min(this.step ? (this.getPageByFirst(i) + 1) * this.step : o, ((u = this.items) === null || u === void 0 ? void 0 : u.length) || 0)
          }, c = this.lazyLoadState.first !== p.first || this.lazyLoadState.last !== p.last;
          c && this.$emit("lazy-load", p), this.lazyLoadState = p;
        }
      }
    },
    onScroll: function(e) {
      var n = this;
      if (this.$emit("scroll", e), this.delay) {
        if (this.scrollTimeout && clearTimeout(this.scrollTimeout), this.isPageChanged()) {
          if (!this.d_loading && this.showLoader) {
            var i = this.onScrollPositionChange(e), o = i.isRangeChanged, r = o || (this.step ? this.isPageChanged() : !1);
            r && (this.d_loading = !0);
          }
          this.scrollTimeout = setTimeout(function() {
            n.onScrollChange(e), n.d_loading && n.showLoader && (!n.lazy || n.loading === void 0) && (n.d_loading = !1, n.page = n.getPageByFirst());
          }, this.delay);
        }
      } else
        this.onScrollChange(e);
    },
    onResize: function() {
      var e = this;
      this.resizeTimeout && clearTimeout(this.resizeTimeout), this.resizeTimeout = setTimeout(function() {
        if (Ae(e.element)) {
          var n = e.isBoth(), i = e.isVertical(), o = e.isHorizontal(), r = [ae(e.element), le(e.element)], l = r[0], a = r[1], s = l !== e.defaultWidth, u = a !== e.defaultHeight, p = n ? s || u : o ? s : i ? u : !1;
          p && (e.d_numToleratedItems = e.numToleratedItems, e.defaultWidth = l, e.defaultHeight = a, e.defaultContentWidth = ae(e.content), e.defaultContentHeight = le(e.content), e.init());
        }
      }, this.resizeDelay);
    },
    bindResizeListener: function() {
      var e = this;
      this.resizeListener || (this.resizeListener = this.onResize.bind(this), window.addEventListener("resize", this.resizeListener), window.addEventListener("orientationchange", this.resizeListener), this.resizeObserver = new ResizeObserver(function() {
        e.onResize();
      }), this.resizeObserver.observe(this.element));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), window.removeEventListener("orientationchange", this.resizeListener), this.resizeListener = null), this.resizeObserver && (this.resizeObserver.disconnect(), this.resizeObserver = null);
    },
    getOptions: function(e) {
      var n = (this.items || []).length, i = this.isBoth() ? this.first.rows + e : this.first + e;
      return {
        index: i,
        count: n,
        first: i === 0,
        last: i === n - 1,
        even: i % 2 === 0,
        odd: i % 2 !== 0
      };
    },
    getLoaderOptions: function(e, n) {
      var i = this.loaderArr.length;
      return ye({
        index: e,
        count: i,
        first: e === 0,
        last: e === i - 1,
        even: e % 2 === 0,
        odd: e % 2 !== 0
      }, n);
    },
    getPageByFirst: function(e) {
      return Math.floor(((e ?? this.first) + this.d_numToleratedItems * 4) / (this.step || 1));
    },
    isPageChanged: function(e) {
      return this.step && !this.lazy ? this.page !== this.getPageByFirst(e ?? this.first) : !0;
    },
    setContentEl: function(e) {
      this.content = e || this.content || Ct(this.element, '[data-pc-section="content"]');
    },
    elementRef: function(e) {
      this.element = e;
    },
    contentRef: function(e) {
      this.content = e;
    }
  },
  computed: {
    containerClass: function() {
      return ["p-virtualscroller", this.class, {
        "p-virtualscroller-inline": this.inline,
        "p-virtualscroller-both p-both-scroll": this.isBoth(),
        "p-virtualscroller-horizontal p-horizontal-scroll": this.isHorizontal()
      }];
    },
    contentClass: function() {
      return ["p-virtualscroller-content", {
        "p-virtualscroller-loading": this.d_loading
      }];
    },
    loaderClass: function() {
      return ["p-virtualscroller-loader", {
        "p-virtualscroller-loader-mask": !this.$slots.loader
      }];
    },
    loadedItems: function() {
      var e = this;
      return this.items && !this.d_loading ? this.isBoth() ? this.items.slice(this.appendOnly ? 0 : this.first.rows, this.last.rows).map(function(n) {
        return e.columns ? n : n.slice(e.appendOnly ? 0 : e.first.cols, e.last.cols);
      }) : this.isHorizontal() && this.columns ? this.items : this.items.slice(this.appendOnly ? 0 : this.first, this.last) : [];
    },
    loadedRows: function() {
      return this.d_loading ? this.loaderDisabled ? this.loaderArr : [] : this.loadedItems;
    },
    loadedColumns: function() {
      if (this.columns) {
        var e = this.isBoth(), n = this.isHorizontal();
        if (e || n)
          return this.d_loading && this.loaderDisabled ? e ? this.loaderArr[0] : this.loaderArr : this.columns.slice(e ? this.first.cols : this.first, e ? this.last.cols : this.last);
      }
      return this.columns;
    }
  },
  components: {
    SpinnerIcon: Xe
  }
}, Ji = ["tabindex"];
function Qi(t, e, n, i, o, r) {
  var l = Y("SpinnerIcon");
  return t.disabled ? (v(), y(N, {
    key: 1
  }, [j(t.$slots, "default"), j(t.$slots, "content", {
    items: t.items,
    rows: t.items,
    columns: r.loadedColumns
  })], 64)) : (v(), y("div", k({
    key: 0,
    ref: r.elementRef,
    class: r.containerClass,
    tabindex: t.tabindex,
    style: t.style,
    onScroll: e[0] || (e[0] = function() {
      return r.onScroll && r.onScroll.apply(r, arguments);
    })
  }, t.ptmi("root")), [j(t.$slots, "content", {
    styleClass: r.contentClass,
    items: r.loadedItems,
    getItemOptions: r.getOptions,
    loading: o.d_loading,
    getLoaderOptions: r.getLoaderOptions,
    itemSize: t.itemSize,
    rows: r.loadedRows,
    columns: r.loadedColumns,
    contentRef: r.contentRef,
    spacerStyle: o.spacerStyle,
    contentStyle: o.contentStyle,
    vertical: r.isVertical(),
    horizontal: r.isHorizontal(),
    both: r.isBoth()
  }, function() {
    return [V("div", k({
      ref: r.contentRef,
      class: r.contentClass,
      style: o.contentStyle
    }, t.ptm("content")), [(v(!0), y(N, null, ne(r.loadedItems, function(a, s) {
      return j(t.$slots, "item", {
        key: s,
        item: a,
        options: r.getOptions(s)
      });
    }), 128))], 16)];
  }), t.showSpacer ? (v(), y("div", k({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: o.spacerStyle
  }, t.ptm("spacer")), null, 16)) : B("", !0), !t.loaderDisabled && t.showLoader && o.d_loading ? (v(), y("div", k({
    key: 1,
    class: r.loaderClass
  }, t.ptm("loader")), [t.$slots && t.$slots.loader ? (v(!0), y(N, {
    key: 0
  }, ne(o.loaderArr, function(a, s) {
    return j(t.$slots, "loader", {
      key: s,
      options: r.getLoaderOptions(s, r.isBoth() && {
        numCols: t.d_numItemsInViewport.cols
      })
    });
  }), 128)) : B("", !0), j(t.$slots, "loadingicon", {}, function() {
    return [H(l, k({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, t.ptm("loadingIcon")), null, 16)];
  })], 16)) : B("", !0)], 16, Ji));
}
Mt.render = Qi;
var Xi = `
    .p-select {
        display: inline-flex;
        cursor: pointer;
        position: relative;
        user-select: none;
        background: dt('select.background');
        border: 1px solid dt('select.border.color');
        transition:
            background dt('select.transition.duration'),
            color dt('select.transition.duration'),
            border-color dt('select.transition.duration'),
            outline-color dt('select.transition.duration'),
            box-shadow dt('select.transition.duration');
        border-radius: dt('select.border.radius');
        outline-color: transparent;
        box-shadow: dt('select.shadow');
    }

    .p-select:not(.p-disabled):hover {
        border-color: dt('select.hover.border.color');
    }

    .p-select:not(.p-disabled).p-focus {
        border-color: dt('select.focus.border.color');
        box-shadow: dt('select.focus.ring.shadow');
        outline: dt('select.focus.ring.width') dt('select.focus.ring.style') dt('select.focus.ring.color');
        outline-offset: dt('select.focus.ring.offset');
    }

    .p-select.p-variant-filled {
        background: dt('select.filled.background');
    }

    .p-select.p-variant-filled:not(.p-disabled):hover {
        background: dt('select.filled.hover.background');
    }

    .p-select.p-variant-filled:not(.p-disabled).p-focus {
        background: dt('select.filled.focus.background');
    }

    .p-select.p-invalid {
        border-color: dt('select.invalid.border.color');
    }

    .p-select.p-disabled {
        opacity: 1;
        background: dt('select.disabled.background');
    }

    .p-select-clear-icon {
        align-self: center;
        color: dt('select.clear.icon.color');
        inset-inline-end: dt('select.dropdown.width');
    }

    .p-select-dropdown {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: transparent;
        color: dt('select.dropdown.color');
        width: dt('select.dropdown.width');
        border-start-end-radius: dt('select.border.radius');
        border-end-end-radius: dt('select.border.radius');
    }

    .p-select-label {
        display: block;
        white-space: nowrap;
        overflow: hidden;
        flex: 1 1 auto;
        width: 1%;
        padding: dt('select.padding.y') dt('select.padding.x');
        text-overflow: ellipsis;
        cursor: pointer;
        color: dt('select.color');
        background: transparent;
        border: 0 none;
        outline: 0 none;
        font-size: 1rem;
    }

    .p-select-label.p-placeholder {
        color: dt('select.placeholder.color');
    }

    .p-select.p-invalid .p-select-label.p-placeholder {
        color: dt('select.invalid.placeholder.color');
    }

    .p-select.p-disabled .p-select-label {
        color: dt('select.disabled.color');
    }

    .p-select-label-empty {
        overflow: hidden;
        opacity: 0;
    }

    input.p-select-label {
        cursor: default;
    }

    .p-select-overlay {
        position: absolute;
        top: 0;
        left: 0;
        background: dt('select.overlay.background');
        color: dt('select.overlay.color');
        border: 1px solid dt('select.overlay.border.color');
        border-radius: dt('select.overlay.border.radius');
        box-shadow: dt('select.overlay.shadow');
        min-width: 100%;
        transform-origin: inherit;
        will-change: transform;
    }

    .p-select-header {
        padding: dt('select.list.header.padding');
    }

    .p-select-filter {
        width: 100%;
    }

    .p-select-list-container {
        overflow: auto;
    }

    .p-select-option-group {
        cursor: auto;
        margin: 0;
        padding: dt('select.option.group.padding');
        background: dt('select.option.group.background');
        color: dt('select.option.group.color');
        font-weight: dt('select.option.group.font.weight');
    }

    .p-select-list {
        margin: 0;
        padding: 0;
        list-style-type: none;
        padding: dt('select.list.padding');
        gap: dt('select.list.gap');
        display: flex;
        flex-direction: column;
    }

    .p-select-option {
        cursor: pointer;
        font-weight: normal;
        white-space: nowrap;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        padding: dt('select.option.padding');
        border: 0 none;
        color: dt('select.option.color');
        background: transparent;
        transition:
            background dt('select.transition.duration'),
            color dt('select.transition.duration'),
            border-color dt('select.transition.duration'),
            box-shadow dt('select.transition.duration'),
            outline-color dt('select.transition.duration');
        border-radius: dt('select.option.border.radius');
    }

    .p-select-option:not(.p-select-option-selected):not(.p-disabled).p-focus {
        background: dt('select.option.focus.background');
        color: dt('select.option.focus.color');
    }

    .p-select-option:not(.p-select-option-selected):not(.p-disabled):hover {
        background: dt('select.option.focus.background');
        color: dt('select.option.focus.color');
    }

    .p-select-option.p-select-option-selected {
        background: dt('select.option.selected.background');
        color: dt('select.option.selected.color');
    }

    .p-select-option.p-select-option-selected.p-focus {
        background: dt('select.option.selected.focus.background');
        color: dt('select.option.selected.focus.color');
    }
   
    .p-select-option-blank-icon {
        flex-shrink: 0;
    }

    .p-select-option-check-icon {
        position: relative;
        flex-shrink: 0;
        margin-inline-start: dt('select.checkmark.gutter.start');
        margin-inline-end: dt('select.checkmark.gutter.end');
        color: dt('select.checkmark.color');
    }

    .p-select-empty-message {
        padding: dt('select.empty.message.padding');
    }

    .p-select-fluid {
        display: flex;
        width: 100%;
    }

    .p-select-sm .p-select-label {
        font-size: dt('select.sm.font.size');
        padding-block: dt('select.sm.padding.y');
        padding-inline: dt('select.sm.padding.x');
    }

    .p-select-sm .p-select-dropdown .p-icon {
        font-size: dt('select.sm.font.size');
        width: dt('select.sm.font.size');
        height: dt('select.sm.font.size');
    }

    .p-select-lg .p-select-label {
        font-size: dt('select.lg.font.size');
        padding-block: dt('select.lg.padding.y');
        padding-inline: dt('select.lg.padding.x');
    }

    .p-select-lg .p-select-dropdown .p-icon {
        font-size: dt('select.lg.font.size');
        width: dt('select.lg.font.size');
        height: dt('select.lg.font.size');
    }

    .p-floatlabel-in .p-select-filter {
        padding-block-start: dt('select.padding.y');
        padding-block-end: dt('select.padding.y');
    }
`, er = {
  root: function(e) {
    var n = e.instance, i = e.props, o = e.state;
    return ["p-select p-component p-inputwrapper", {
      "p-disabled": i.disabled,
      "p-invalid": n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-focus": o.focused,
      "p-inputwrapper-filled": n.$filled,
      "p-inputwrapper-focus": o.focused || o.overlayVisible,
      "p-select-open": o.overlayVisible,
      "p-select-fluid": n.$fluid,
      "p-select-sm p-inputfield-sm": i.size === "small",
      "p-select-lg p-inputfield-lg": i.size === "large"
    }];
  },
  label: function(e) {
    var n, i = e.instance, o = e.props;
    return ["p-select-label", {
      "p-placeholder": !o.editable && i.label === o.placeholder,
      "p-select-label-empty": !o.editable && !i.$slots.value && (i.label === "p-emptylabel" || ((n = i.label) === null || n === void 0 ? void 0 : n.length) === 0)
    }];
  },
  clearIcon: "p-select-clear-icon",
  dropdown: "p-select-dropdown",
  loadingicon: "p-select-loading-icon",
  dropdownIcon: "p-select-dropdown-icon",
  overlay: "p-select-overlay p-component",
  header: "p-select-header",
  pcFilter: "p-select-filter",
  listContainer: "p-select-list-container",
  list: "p-select-list",
  optionGroup: "p-select-option-group",
  optionGroupLabel: "p-select-option-group-label",
  option: function(e) {
    var n = e.instance, i = e.props, o = e.state, r = e.option, l = e.focusedOption;
    return ["p-select-option", {
      "p-select-option-selected": n.isSelected(r) && i.highlightOnSelect,
      "p-focus": o.focusedOptionIndex === l,
      "p-disabled": n.isOptionDisabled(r)
    }];
  },
  optionLabel: "p-select-option-label",
  optionCheckIcon: "p-select-option-check-icon",
  optionBlankIcon: "p-select-option-blank-icon",
  emptyMessage: "p-select-empty-message"
}, tr = W.extend({
  name: "select",
  style: Xi,
  classes: er
}), nr = {
  name: "BaseSelect",
  extends: Zt,
  props: {
    options: Array,
    optionLabel: [String, Function],
    optionValue: [String, Function],
    optionDisabled: [String, Function],
    optionGroupLabel: [String, Function],
    optionGroupChildren: [String, Function],
    scrollHeight: {
      type: String,
      default: "14rem"
    },
    filter: Boolean,
    filterPlaceholder: String,
    filterLocale: String,
    filterMatchMode: {
      type: String,
      default: "contains"
    },
    filterFields: {
      type: Array,
      default: null
    },
    editable: Boolean,
    placeholder: {
      type: String,
      default: null
    },
    dataKey: null,
    showClear: {
      type: Boolean,
      default: !1
    },
    inputId: {
      type: String,
      default: null
    },
    inputClass: {
      type: [String, Object],
      default: null
    },
    inputStyle: {
      type: Object,
      default: null
    },
    labelId: {
      type: String,
      default: null
    },
    labelClass: {
      type: [String, Object],
      default: null
    },
    labelStyle: {
      type: Object,
      default: null
    },
    panelClass: {
      type: [String, Object],
      default: null
    },
    overlayStyle: {
      type: Object,
      default: null
    },
    overlayClass: {
      type: [String, Object],
      default: null
    },
    panelStyle: {
      type: Object,
      default: null
    },
    appendTo: {
      type: [String, Object],
      default: "body"
    },
    loading: {
      type: Boolean,
      default: !1
    },
    clearIcon: {
      type: String,
      default: void 0
    },
    dropdownIcon: {
      type: String,
      default: void 0
    },
    filterIcon: {
      type: String,
      default: void 0
    },
    loadingIcon: {
      type: String,
      default: void 0
    },
    resetFilterOnHide: {
      type: Boolean,
      default: !1
    },
    resetFilterOnClear: {
      type: Boolean,
      default: !1
    },
    virtualScrollerOptions: {
      type: Object,
      default: null
    },
    autoOptionFocus: {
      type: Boolean,
      default: !1
    },
    autoFilterFocus: {
      type: Boolean,
      default: !1
    },
    selectOnFocus: {
      type: Boolean,
      default: !1
    },
    focusOnHover: {
      type: Boolean,
      default: !0
    },
    highlightOnSelect: {
      type: Boolean,
      default: !0
    },
    checkmark: {
      type: Boolean,
      default: !1
    },
    filterMessage: {
      type: String,
      default: null
    },
    selectionMessage: {
      type: String,
      default: null
    },
    emptySelectionMessage: {
      type: String,
      default: null
    },
    emptyFilterMessage: {
      type: String,
      default: null
    },
    emptyMessage: {
      type: String,
      default: null
    },
    tabindex: {
      type: Number,
      default: 0
    },
    ariaLabel: {
      type: String,
      default: null
    },
    ariaLabelledby: {
      type: String,
      default: null
    }
  },
  style: tr,
  provide: function() {
    return {
      $pcSelect: this,
      $parentInstance: this
    };
  }
};
function ke(t) {
  "@babel/helpers - typeof";
  return ke = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, ke(t);
}
function ir(t) {
  return lr(t) || sr(t) || or(t) || rr();
}
function rr() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function or(t, e) {
  if (t) {
    if (typeof t == "string") return Je(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Je(t, e) : void 0;
  }
}
function sr(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function lr(t) {
  if (Array.isArray(t)) return Je(t);
}
function Je(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, i = Array(e); n < e; n++) i[n] = t[n];
  return i;
}
function mt(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(t);
    e && (i = i.filter(function(o) {
      return Object.getOwnPropertyDescriptor(t, o).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function gt(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? mt(Object(n), !0).forEach(function(i) {
      se(t, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : mt(Object(n)).forEach(function(i) {
      Object.defineProperty(t, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return t;
}
function se(t, e, n) {
  return (e = ar(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function ar(t) {
  var e = ur(t, "string");
  return ke(e) == "symbol" ? e : e + "";
}
function ur(t, e) {
  if (ke(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(t, e);
    if (ke(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Qe = {
  name: "Select",
  extends: nr,
  inheritAttrs: !1,
  emits: ["change", "focus", "blur", "before-show", "before-hide", "show", "hide", "filter"],
  outsideClickListener: null,
  scrollHandler: null,
  resizeListener: null,
  labelClickListener: null,
  matchMediaOrientationListener: null,
  overlay: null,
  list: null,
  virtualScroller: null,
  searchTimeout: null,
  searchValue: null,
  isModelValueChanged: !1,
  data: function() {
    return {
      clicked: !1,
      focused: !1,
      focusedOptionIndex: -1,
      filterValue: null,
      overlayVisible: !1,
      queryOrientation: null
    };
  },
  watch: {
    modelValue: function() {
      this.isModelValueChanged = !0;
    },
    options: function() {
      this.autoUpdateModel();
    }
  },
  mounted: function() {
    this.autoUpdateModel(), this.bindLabelClickListener(), this.bindMatchMediaOrientationListener();
  },
  updated: function() {
    this.overlayVisible && this.isModelValueChanged && this.scrollInView(this.findSelectedOptionIndex()), this.isModelValueChanged = !1;
  },
  beforeUnmount: function() {
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (Ke.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(e, n) {
      return this.virtualScrollerDisabled ? e : n && n(e).index;
    },
    getOptionLabel: function(e) {
      return this.optionLabel ? ve(e, this.optionLabel) : e;
    },
    getOptionValue: function(e) {
      return this.optionValue ? ve(e, this.optionValue) : e;
    },
    getOptionRenderKey: function(e, n) {
      return (this.dataKey ? ve(e, this.dataKey) : this.getOptionLabel(e)) + "_" + n;
    },
    getPTItemOptions: function(e, n, i, o) {
      return this.ptm(o, {
        context: {
          option: e,
          index: i,
          selected: this.isSelected(e),
          focused: this.focusedOptionIndex === this.getOptionIndex(i, n),
          disabled: this.isOptionDisabled(e)
        }
      });
    },
    isOptionDisabled: function(e) {
      return this.optionDisabled ? ve(e, this.optionDisabled) : !1;
    },
    isOptionGroup: function(e) {
      return this.optionGroupLabel && e.optionGroup && e.group;
    },
    getOptionGroupLabel: function(e) {
      return ve(e, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(e) {
      return ve(e, this.optionGroupChildren);
    },
    getAriaPosInset: function(e) {
      var n = this;
      return (this.optionGroupLabel ? e - this.visibleOptions.slice(0, e).filter(function(i) {
        return n.isOptionGroup(i);
      }).length : e) + 1;
    },
    show: function(e) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), e && ee(this.$refs.focusInput);
    },
    hide: function(e) {
      var n = this, i = function() {
        n.$emit("before-hide"), n.overlayVisible = !1, n.clicked = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.resetFilterOnHide && (n.filterValue = null), e && ee(n.$refs.focusInput);
      };
      setTimeout(function() {
        i();
      }, 0);
    },
    onFocus: function(e) {
      this.disabled || (this.focused = !0, this.overlayVisible && (this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), this.scrollInView(this.focusedOptionIndex)), this.$emit("focus", e));
    },
    onBlur: function(e) {
      var n = this;
      setTimeout(function() {
        var i, o;
        n.focused = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.$emit("blur", e), (i = (o = n.formField).onBlur) === null || i === void 0 || i.call(o, e);
      }, 100);
    },
    onKeyDown: function(e) {
      var n = this;
      if (this.disabled) {
        e.preventDefault();
        return;
      }
      if (gn())
        switch (e.code) {
          case "Backspace":
            this.onBackspaceKey(e, this.editable);
            break;
          case "Enter":
          case "NumpadDecimal":
            this.onEnterKey(e);
            break;
          default:
            e.preventDefault();
            return;
        }
      var i = e.metaKey || e.ctrlKey;
      switch (e.code) {
        case "ArrowDown":
          this.onArrowDownKey(e);
          break;
        case "ArrowUp":
          this.onArrowUpKey(e, this.editable);
          break;
        case "ArrowLeft":
        case "ArrowRight":
          this.onArrowLeftKey(e, this.editable);
          break;
        case "Home":
          this.onHomeKey(e, this.editable);
          break;
        case "End":
          this.onEndKey(e, this.editable);
          break;
        case "PageDown":
          this.onPageDownKey(e);
          break;
        case "PageUp":
          this.onPageUpKey(e);
          break;
        case "Space":
          this.onSpaceKey(e, this.editable);
          break;
        case "Enter":
        case "NumpadEnter":
          this.onEnterKey(e);
          break;
        case "Escape":
          this.onEscapeKey(e);
          break;
        case "Tab":
          this.onTabKey(e);
          break;
        case "Backspace":
          this.onBackspaceKey(e, this.editable);
          break;
        case "ShiftLeft":
        case "ShiftRight":
          break;
        default:
          !i && yn(e.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(e, e.key), this.filter && this.$nextTick(function() {
            n.$refs.filterInput && ee(n.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(e) {
      var n = e.target.value;
      this.searchValue = "";
      var i = this.searchOptions(e, n);
      !i && (this.focusedOptionIndex = -1), this.updateModel(e, n), !this.overlayVisible && _e(n) && this.show();
    },
    onContainerClick: function(e) {
      this.disabled || this.loading || e.target.tagName === "INPUT" || e.target.getAttribute("data-pc-section") === "clearicon" || e.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(e.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(e) {
      this.updateModel(e, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(e) {
      var n = e.relatedTarget === this.$refs.focusInput ? mn(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      ee(n);
    },
    onLastHiddenFocus: function(e) {
      var n = e.relatedTarget === this.$refs.focusInput ? vn(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      ee(n);
    },
    onOptionSelect: function(e, n) {
      var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
      if (this.overlayVisible) {
        var o = this.getOptionValue(n);
        this.updateModel(e, o), i && this.hide(!0);
      }
    },
    onOptionMouseMove: function(e, n) {
      this.focusOnHover && this.changeFocusedOptionIndex(e, n);
    },
    onFilterChange: function(e) {
      var n = e.target.value;
      this.filterValue = n, this.focusedOptionIndex = -1, this.$emit("filter", {
        originalEvent: e,
        value: n
      }), !this.virtualScrollerDisabled && this.virtualScroller.scrollToIndex(0);
    },
    onFilterKeyDown: function(e) {
      if (!e.isComposing)
        switch (e.code) {
          case "ArrowDown":
            this.onArrowDownKey(e);
            break;
          case "ArrowUp":
            this.onArrowUpKey(e, !0);
            break;
          case "ArrowLeft":
          case "ArrowRight":
            this.onArrowLeftKey(e, !0);
            break;
          case "Home":
            this.onHomeKey(e, !0);
            break;
          case "End":
            this.onEndKey(e, !0);
            break;
          case "Enter":
          case "NumpadEnter":
            this.onEnterKey(e);
            break;
          case "Escape":
            this.onEscapeKey(e);
            break;
          case "Tab":
            this.onTabKey(e);
            break;
        }
    },
    onFilterBlur: function() {
      this.focusedOptionIndex = -1;
    },
    onFilterUpdated: function() {
      this.overlayVisible && this.alignOverlay();
    },
    onOverlayClick: function(e) {
      $i.emit("overlay-click", {
        originalEvent: e,
        target: this.$el
      });
    },
    onOverlayKeyDown: function(e) {
      switch (e.code) {
        case "Escape":
          this.onEscapeKey(e);
          break;
      }
    },
    onArrowDownKey: function(e) {
      if (!this.overlayVisible)
        this.show(), this.editable && this.changeFocusedOptionIndex(e, this.findSelectedOptionIndex());
      else {
        var n = this.focusedOptionIndex !== -1 ? this.findNextOptionIndex(this.focusedOptionIndex) : this.clicked ? this.findFirstOptionIndex() : this.findFirstFocusedOptionIndex();
        this.changeFocusedOptionIndex(e, n);
      }
      e.preventDefault();
    },
    onArrowUpKey: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (e.altKey && !n)
        this.focusedOptionIndex !== -1 && this.onOptionSelect(e, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(), e.preventDefault();
      else {
        var i = this.focusedOptionIndex !== -1 ? this.findPrevOptionIndex(this.focusedOptionIndex) : this.clicked ? this.findLastOptionIndex() : this.findLastFocusedOptionIndex();
        this.changeFocusedOptionIndex(e, i), !this.overlayVisible && this.show(), e.preventDefault();
      }
    },
    onArrowLeftKey: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && (this.focusedOptionIndex = -1);
    },
    onHomeKey: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (n) {
        var i = e.currentTarget;
        e.shiftKey ? i.setSelectionRange(0, e.target.selectionStart) : (i.setSelectionRange(0, 0), this.focusedOptionIndex = -1);
      } else
        this.changeFocusedOptionIndex(e, this.findFirstOptionIndex()), !this.overlayVisible && this.show();
      e.preventDefault();
    },
    onEndKey: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (n) {
        var i = e.currentTarget;
        if (e.shiftKey)
          i.setSelectionRange(e.target.selectionStart, i.value.length);
        else {
          var o = i.value.length;
          i.setSelectionRange(o, o), this.focusedOptionIndex = -1;
        }
      } else
        this.changeFocusedOptionIndex(e, this.findLastOptionIndex()), !this.overlayVisible && this.show();
      e.preventDefault();
    },
    onPageUpKey: function(e) {
      this.scrollInView(0), e.preventDefault();
    },
    onPageDownKey: function(e) {
      this.scrollInView(this.visibleOptions.length - 1), e.preventDefault();
    },
    onEnterKey: function(e) {
      this.overlayVisible ? (this.focusedOptionIndex !== -1 && this.onOptionSelect(e, this.visibleOptions[this.focusedOptionIndex]), this.hide(!0)) : (this.focusedOptionIndex = -1, this.onArrowDownKey(e)), e.preventDefault();
    },
    onSpaceKey: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      !n && this.onEnterKey(e);
    },
    onEscapeKey: function(e) {
      this.overlayVisible && this.hide(!0), e.preventDefault(), e.stopPropagation();
    },
    onTabKey: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n || (this.overlayVisible && this.hasFocusableElements() ? (ee(this.$refs.firstHiddenFocusableElementOnOverlay), e.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(e, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(e) {
      var n = this;
      Ke.set("overlay", e, this.$primevue.config.zIndex.overlay), hn(e, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && e.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        n.autoFilterFocus && n.filter && ee(n.$refs.filterInput.$el), n.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(e) {
      var n = this;
      e.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        n.$refs.filterInput && ee(n.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(e) {
      Ke.clear(e);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? pn(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = kt(this.$el) + "px", fn(this.overlay, this.$el));
    },
    bindOutsideClickListener: function() {
      var e = this;
      this.outsideClickListener || (this.outsideClickListener = function(n) {
        var i = n.composedPath();
        e.overlayVisible && e.overlay && !i.includes(e.$el) && !i.includes(e.overlay) && e.hide();
      }, document.addEventListener("click", this.outsideClickListener, !0));
    },
    unbindOutsideClickListener: function() {
      this.outsideClickListener && (document.removeEventListener("click", this.outsideClickListener, !0), this.outsideClickListener = null);
    },
    bindScrollListener: function() {
      var e = this;
      this.scrollHandler || (this.scrollHandler = new Pn(this.$refs.container, function() {
        e.overlayVisible && e.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var e = this;
      this.resizeListener || (this.resizeListener = function() {
        e.overlayVisible && !cn() && e.hide();
      }, window.addEventListener("resize", this.resizeListener));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), this.resizeListener = null);
    },
    bindLabelClickListener: function() {
      var e = this;
      if (!this.editable && !this.labelClickListener) {
        var n = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        n && Ae(n) && (this.labelClickListener = function() {
          ee(e.$refs.focusInput);
        }, n.addEventListener("click", this.labelClickListener));
      }
    },
    unbindLabelClickListener: function() {
      if (this.labelClickListener) {
        var e = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        e && Ae(e) && e.removeEventListener("click", this.labelClickListener);
      }
    },
    bindMatchMediaOrientationListener: function() {
      var e = this;
      if (!this.matchMediaOrientationListener) {
        var n = matchMedia("(orientation: portrait)");
        this.queryOrientation = n, this.matchMediaOrientationListener = function() {
          e.alignOverlay();
        }, this.queryOrientation.addEventListener("change", this.matchMediaOrientationListener);
      }
    },
    unbindMatchMediaOrientationListener: function() {
      this.matchMediaOrientationListener && (this.queryOrientation.removeEventListener("change", this.matchMediaOrientationListener), this.queryOrientation = null, this.matchMediaOrientationListener = null);
    },
    hasFocusableElements: function() {
      return dn(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
    },
    isOptionExactMatched: function(e) {
      var n;
      return this.isValidOption(e) && typeof this.getOptionLabel(e) == "string" && ((n = this.getOptionLabel(e)) === null || n === void 0 ? void 0 : n.toLocaleLowerCase(this.filterLocale)) == this.searchValue.toLocaleLowerCase(this.filterLocale);
    },
    isOptionStartsWith: function(e) {
      var n;
      return this.isValidOption(e) && typeof this.getOptionLabel(e) == "string" && ((n = this.getOptionLabel(e)) === null || n === void 0 ? void 0 : n.toLocaleLowerCase(this.filterLocale).startsWith(this.searchValue.toLocaleLowerCase(this.filterLocale)));
    },
    isValidOption: function(e) {
      return _e(e) && !(this.isOptionDisabled(e) || this.isOptionGroup(e));
    },
    isValidSelectedOption: function(e) {
      return this.isValidOption(e) && this.isSelected(e);
    },
    isSelected: function(e) {
      return un(this.d_value, this.getOptionValue(e), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var e = this;
      return this.visibleOptions.findIndex(function(n) {
        return e.isValidOption(n);
      });
    },
    findLastOptionIndex: function() {
      var e = this;
      return lt(this.visibleOptions, function(n) {
        return e.isValidOption(n);
      });
    },
    findNextOptionIndex: function(e) {
      var n = this, i = e < this.visibleOptions.length - 1 ? this.visibleOptions.slice(e + 1).findIndex(function(o) {
        return n.isValidOption(o);
      }) : -1;
      return i > -1 ? i + e + 1 : e;
    },
    findPrevOptionIndex: function(e) {
      var n = this, i = e > 0 ? lt(this.visibleOptions.slice(0, e), function(o) {
        return n.isValidOption(o);
      }) : -1;
      return i > -1 ? i : e;
    },
    findSelectedOptionIndex: function() {
      var e = this;
      return this.visibleOptions.findIndex(function(n) {
        return e.isValidSelectedOption(n);
      });
    },
    findFirstFocusedOptionIndex: function() {
      var e = this.findSelectedOptionIndex();
      return e < 0 ? this.findFirstOptionIndex() : e;
    },
    findLastFocusedOptionIndex: function() {
      var e = this.findSelectedOptionIndex();
      return e < 0 ? this.findLastOptionIndex() : e;
    },
    searchOptions: function(e, n) {
      var i = this;
      this.searchValue = (this.searchValue || "") + n;
      var o = -1, r = !1;
      return _e(this.searchValue) && (o = this.visibleOptions.findIndex(function(l) {
        return i.isOptionExactMatched(l);
      }), o === -1 && (o = this.visibleOptions.findIndex(function(l) {
        return i.isOptionStartsWith(l);
      })), o !== -1 && (r = !0), o === -1 && this.focusedOptionIndex === -1 && (o = this.findFirstFocusedOptionIndex()), o !== -1 && this.changeFocusedOptionIndex(e, o)), this.searchTimeout && clearTimeout(this.searchTimeout), this.searchTimeout = setTimeout(function() {
        i.searchValue = "", i.searchTimeout = null;
      }, 500), r;
    },
    changeFocusedOptionIndex: function(e, n) {
      this.focusedOptionIndex !== n && (this.focusedOptionIndex = n, this.scrollInView(), this.selectOnFocus && this.onOptionSelect(e, this.visibleOptions[n], !1));
    },
    scrollInView: function() {
      var e = this, n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : -1;
      this.$nextTick(function() {
        var i = n !== -1 ? "".concat(e.$id, "_").concat(n) : e.focusedOptionId, o = Ct(e.list, 'li[id="'.concat(i, '"]'));
        o ? o.scrollIntoView && o.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }) : e.virtualScrollerDisabled || e.virtualScroller && e.virtualScroller.scrollToIndex(n !== -1 ? n : e.focusedOptionIndex);
      });
    },
    autoUpdateModel: function() {
      this.autoOptionFocus && (this.focusedOptionIndex = this.findFirstFocusedOptionIndex()), this.selectOnFocus && this.autoOptionFocus && !this.$filled && this.onOptionSelect(null, this.visibleOptions[this.focusedOptionIndex], !1);
    },
    updateModel: function(e, n) {
      this.writeValue(n, e), this.$emit("change", {
        originalEvent: e,
        value: n
      });
    },
    flatOptions: function(e) {
      var n = this;
      return (e || []).reduce(function(i, o, r) {
        i.push({
          optionGroup: o,
          group: !0,
          index: r
        });
        var l = n.getOptionGroupChildren(o);
        return l && l.forEach(function(a) {
          return i.push(a);
        }), i;
      }, []);
    },
    overlayRef: function(e) {
      this.overlay = e;
    },
    listRef: function(e, n) {
      this.list = e, n && n(e);
    },
    virtualScrollerRef: function(e) {
      this.virtualScroller = e;
    }
  },
  computed: {
    visibleOptions: function() {
      var e = this, n = this.optionGroupLabel ? this.flatOptions(this.options) : this.options || [];
      if (this.filterValue) {
        var i = Sn.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var o = this.options || [], r = [];
          return o.forEach(function(l) {
            var a = e.getOptionGroupChildren(l), s = a.filter(function(u) {
              return i.includes(u);
            });
            s.length > 0 && r.push(gt(gt({}, l), {}, se({}, typeof e.optionGroupChildren == "string" ? e.optionGroupChildren : "items", ir(s))));
          }), this.flatOptions(r);
        }
        return i;
      }
      return n;
    },
    // @deprecated use $filled instead
    hasSelectedOption: function() {
      return this.$filled;
    },
    label: function() {
      var e = this.findSelectedOptionIndex();
      return e !== -1 ? this.getOptionLabel(this.visibleOptions[e]) : this.placeholder || "p-emptylabel";
    },
    editableInputValue: function() {
      var e = this.findSelectedOptionIndex();
      return e !== -1 ? this.getOptionLabel(this.visibleOptions[e]) : this.d_value || "";
    },
    equalityKey: function() {
      return this.optionValue ? null : this.dataKey;
    },
    searchFields: function() {
      return this.filterFields || [this.optionLabel];
    },
    filterResultMessageText: function() {
      return _e(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
    },
    filterMessageText: function() {
      return this.filterMessage || this.$primevue.config.locale.searchMessage || "";
    },
    emptyFilterMessageText: function() {
      return this.emptyFilterMessage || this.$primevue.config.locale.emptySearchMessage || this.$primevue.config.locale.emptyFilterMessage || "";
    },
    emptyMessageText: function() {
      return this.emptyMessage || this.$primevue.config.locale.emptyMessage || "";
    },
    selectionMessageText: function() {
      return this.selectionMessage || this.$primevue.config.locale.selectionMessage || "";
    },
    emptySelectionMessageText: function() {
      return this.emptySelectionMessage || this.$primevue.config.locale.emptySelectionMessage || "";
    },
    selectedMessageText: function() {
      return this.$filled ? this.selectionMessageText.replaceAll("{0}", "1") : this.emptySelectionMessageText;
    },
    focusedOptionId: function() {
      return this.focusedOptionIndex !== -1 ? "".concat(this.$id, "_").concat(this.focusedOptionIndex) : null;
    },
    ariaSetSize: function() {
      var e = this;
      return this.visibleOptions.filter(function(n) {
        return !e.isOptionGroup(n);
      }).length;
    },
    isClearIconVisible: function() {
      return this.showClear && this.d_value != null && !this.disabled && !this.loading;
    },
    virtualScrollerDisabled: function() {
      return !this.virtualScrollerOptions;
    },
    containerDataP: function() {
      return $e(se({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return $e(se(se({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return $e(se({}, this.size, this.size));
    },
    overlayDataP: function() {
      return $e(se({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: Ni
  },
  components: {
    InputText: Re,
    VirtualScroller: Mt,
    Portal: bn,
    InputIcon: zt,
    IconField: At,
    TimesIcon: Pt,
    ChevronDownIcon: _t,
    SpinnerIcon: Xe,
    SearchIcon: Tt,
    CheckIcon: $t,
    BlankIcon: Lt
  }
}, dr = ["id", "data-p"], cr = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], pr = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], fr = ["data-p"], hr = ["id"], vr = ["id"], mr = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function gr(t, e, n, i, o, r) {
  var l = Y("SpinnerIcon"), a = Y("InputText"), s = Y("SearchIcon"), u = Y("InputIcon"), p = Y("IconField"), c = Y("CheckIcon"), g = Y("BlankIcon"), w = Y("VirtualScroller"), I = Y("Portal"), _ = jt("ripple");
  return v(), y("div", k({
    ref: "container",
    id: t.$id,
    class: t.cx("root"),
    onClick: e[12] || (e[12] = function() {
      return r.onContainerClick && r.onContainerClick.apply(r, arguments);
    }),
    "data-p": r.containerDataP
  }, t.ptmi("root")), [t.editable ? (v(), y("input", k({
    key: 0,
    ref: "focusInput",
    name: t.name,
    id: t.labelId || t.inputId,
    type: "text",
    class: [t.cx("label"), t.inputClass, t.labelClass],
    style: [t.inputStyle, t.labelStyle],
    value: r.editableInputValue,
    placeholder: t.placeholder,
    tabindex: t.disabled ? -1 : t.tabindex,
    disabled: t.disabled,
    autocomplete: "off",
    role: "combobox",
    "aria-label": t.ariaLabel,
    "aria-labelledby": t.ariaLabelledby,
    "aria-haspopup": "listbox",
    "aria-expanded": o.overlayVisible,
    "aria-controls": o.overlayVisible ? t.$id + "_list" : void 0,
    "aria-activedescendant": o.focused ? r.focusedOptionId : void 0,
    "aria-invalid": t.invalid || void 0,
    onFocus: e[0] || (e[0] = function() {
      return r.onFocus && r.onFocus.apply(r, arguments);
    }),
    onBlur: e[1] || (e[1] = function() {
      return r.onBlur && r.onBlur.apply(r, arguments);
    }),
    onKeydown: e[2] || (e[2] = function() {
      return r.onKeyDown && r.onKeyDown.apply(r, arguments);
    }),
    onInput: e[3] || (e[3] = function() {
      return r.onEditableInput && r.onEditableInput.apply(r, arguments);
    }),
    "data-p": r.labelDataP
  }, t.ptm("label")), null, 16, cr)) : (v(), y("span", k({
    key: 1,
    ref: "focusInput",
    name: t.name,
    id: t.labelId || t.inputId,
    class: [t.cx("label"), t.inputClass, t.labelClass],
    style: [t.inputStyle, t.labelStyle],
    tabindex: t.disabled ? -1 : t.tabindex,
    role: "combobox",
    "aria-label": t.ariaLabel || (r.label === "p-emptylabel" ? void 0 : r.label),
    "aria-labelledby": t.ariaLabelledby,
    "aria-haspopup": "listbox",
    "aria-expanded": o.overlayVisible,
    "aria-controls": t.$id + "_list",
    "aria-activedescendant": o.focused ? r.focusedOptionId : void 0,
    "aria-invalid": t.invalid || void 0,
    "aria-disabled": t.disabled,
    onFocus: e[4] || (e[4] = function() {
      return r.onFocus && r.onFocus.apply(r, arguments);
    }),
    onBlur: e[5] || (e[5] = function() {
      return r.onBlur && r.onBlur.apply(r, arguments);
    }),
    onKeydown: e[6] || (e[6] = function() {
      return r.onKeyDown && r.onKeyDown.apply(r, arguments);
    }),
    "data-p": r.labelDataP
  }, t.ptm("label")), [j(t.$slots, "value", {
    value: t.d_value,
    placeholder: t.placeholder
  }, function() {
    var O;
    return [J(D(r.label === "p-emptylabel" ? " " : (O = r.label) !== null && O !== void 0 ? O : "empty"), 1)];
  })], 16, pr)), r.isClearIconVisible ? j(t.$slots, "clearicon", {
    key: 2,
    class: ue(t.cx("clearIcon")),
    clearCallback: r.onClearClick
  }, function() {
    return [(v(), Q(rt(t.clearIcon ? "i" : "TimesIcon"), k({
      ref: "clearIcon",
      class: [t.cx("clearIcon"), t.clearIcon],
      onClick: r.onClearClick
    }, t.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : B("", !0), V("div", k({
    class: t.cx("dropdown")
  }, t.ptm("dropdown")), [t.loading ? j(t.$slots, "loadingicon", {
    key: 0,
    class: ue(t.cx("loadingIcon"))
  }, function() {
    return [t.loadingIcon ? (v(), y("span", k({
      key: 0,
      class: [t.cx("loadingIcon"), "pi-spin", t.loadingIcon],
      "aria-hidden": "true"
    }, t.ptm("loadingIcon")), null, 16)) : (v(), Q(l, k({
      key: 1,
      class: t.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, t.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : j(t.$slots, "dropdownicon", {
    key: 1,
    class: ue(t.cx("dropdownIcon"))
  }, function() {
    return [(v(), Q(rt(t.dropdownIcon ? "span" : "ChevronDownIcon"), k({
      class: [t.cx("dropdownIcon"), t.dropdownIcon],
      "aria-hidden": "true",
      "data-p": r.dropdownIconDataP
    }, t.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), H(I, {
    appendTo: t.appendTo
  }, {
    default: fe(function() {
      return [H(Kt, k({
        name: "p-anchored-overlay",
        onEnter: r.onOverlayEnter,
        onAfterEnter: r.onOverlayAfterEnter,
        onLeave: r.onOverlayLeave,
        onAfterLeave: r.onOverlayAfterLeave
      }, t.ptm("transition")), {
        default: fe(function() {
          return [o.overlayVisible ? (v(), y("div", k({
            key: 0,
            ref: r.overlayRef,
            class: [t.cx("overlay"), t.panelClass, t.overlayClass],
            style: [t.panelStyle, t.overlayStyle],
            onClick: e[10] || (e[10] = function() {
              return r.onOverlayClick && r.onOverlayClick.apply(r, arguments);
            }),
            onKeydown: e[11] || (e[11] = function() {
              return r.onOverlayKeyDown && r.onOverlayKeyDown.apply(r, arguments);
            }),
            "data-p": r.overlayDataP
          }, t.ptm("overlay")), [V("span", k({
            ref: "firstHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: e[7] || (e[7] = function() {
              return r.onFirstHiddenFocus && r.onFirstHiddenFocus.apply(r, arguments);
            })
          }, t.ptm("hiddenFirstFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16), j(t.$slots, "header", {
            value: t.d_value,
            options: r.visibleOptions
          }), t.filter ? (v(), y("div", k({
            key: 0,
            class: t.cx("header")
          }, t.ptm("header")), [H(p, {
            unstyled: t.unstyled,
            pt: t.ptm("pcFilterContainer")
          }, {
            default: fe(function() {
              return [H(a, {
                ref: "filterInput",
                type: "text",
                value: o.filterValue,
                onVnodeMounted: r.onFilterUpdated,
                onVnodeUpdated: r.onFilterUpdated,
                class: ue(t.cx("pcFilter")),
                placeholder: t.filterPlaceholder,
                variant: t.variant,
                unstyled: t.unstyled,
                role: "searchbox",
                autocomplete: "off",
                "aria-owns": t.$id + "_list",
                "aria-activedescendant": r.focusedOptionId,
                onKeydown: r.onFilterKeyDown,
                onBlur: r.onFilterBlur,
                onInput: r.onFilterChange,
                pt: t.ptm("pcFilter"),
                formControl: {
                  novalidate: !0
                }
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), H(u, {
                unstyled: t.unstyled,
                pt: t.ptm("pcFilterIconContainer")
              }, {
                default: fe(function() {
                  return [j(t.$slots, "filtericon", {}, function() {
                    return [t.filterIcon ? (v(), y("span", k({
                      key: 0,
                      class: t.filterIcon
                    }, t.ptm("filterIcon")), null, 16)) : (v(), Q(s, Rt(k({
                      key: 1
                    }, t.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), V("span", k({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, t.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), D(r.filterResultMessageText), 17)], 16)) : B("", !0), V("div", k({
            class: t.cx("listContainer"),
            style: {
              "max-height": r.virtualScrollerDisabled ? t.scrollHeight : ""
            }
          }, t.ptm("listContainer")), [H(w, k({
            ref: r.virtualScrollerRef
          }, t.virtualScrollerOptions, {
            items: r.visibleOptions,
            style: {
              height: t.scrollHeight
            },
            tabindex: -1,
            disabled: r.virtualScrollerDisabled,
            pt: t.ptm("virtualScroller")
          }), Ht({
            content: fe(function(O) {
              var S = O.styleClass, z = O.contentRef, P = O.items, f = O.getItemOptions, C = O.contentStyle, b = O.itemSize;
              return [V("ul", k({
                ref: function(M) {
                  return r.listRef(M, z);
                },
                id: t.$id + "_list",
                class: [t.cx("list"), S],
                style: C,
                role: "listbox"
              }, t.ptm("list")), [(v(!0), y(N, null, ne(P, function(T, M) {
                return v(), y(N, {
                  key: r.getOptionRenderKey(T, r.getOptionIndex(M, f))
                }, [r.isOptionGroup(T) ? (v(), y("li", k({
                  key: 0,
                  id: t.$id + "_" + r.getOptionIndex(M, f),
                  style: {
                    height: b ? b + "px" : void 0
                  },
                  class: t.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, t.ptm("optionGroup")), [j(t.$slots, "optiongroup", {
                  option: T.optionGroup,
                  index: r.getOptionIndex(M, f)
                }, function() {
                  return [V("span", k({
                    class: t.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, t.ptm("optionGroupLabel")), D(r.getOptionGroupLabel(T.optionGroup)), 17)];
                })], 16, vr)) : Ut((v(), y("li", k({
                  key: 1,
                  id: t.$id + "_" + r.getOptionIndex(M, f),
                  class: t.cx("option", {
                    option: T,
                    focusedOption: r.getOptionIndex(M, f)
                  }),
                  style: {
                    height: b ? b + "px" : void 0
                  },
                  role: "option",
                  "aria-label": r.getOptionLabel(T),
                  "aria-selected": r.isSelected(T),
                  "aria-disabled": r.isOptionDisabled(T),
                  "aria-setsize": r.ariaSetSize,
                  "aria-posinset": r.getAriaPosInset(r.getOptionIndex(M, f)),
                  onMousedown: function(x) {
                    return r.onOptionSelect(x, T);
                  },
                  onMousemove: function(x) {
                    return r.onOptionMouseMove(x, r.getOptionIndex(M, f));
                  },
                  onClick: e[8] || (e[8] = Nt(function() {
                  }, ["stop"])),
                  "data-p-selected": !t.checkmark && r.isSelected(T),
                  "data-p-focused": o.focusedOptionIndex === r.getOptionIndex(M, f),
                  "data-p-disabled": r.isOptionDisabled(T)
                }, {
                  ref_for: !0
                }, r.getPTItemOptions(T, f, M, "option")), [t.checkmark ? (v(), y(N, {
                  key: 0
                }, [r.isSelected(T) ? (v(), Q(c, k({
                  key: 0,
                  class: t.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, t.ptm("optionCheckIcon")), null, 16, ["class"])) : (v(), Q(g, k({
                  key: 1,
                  class: t.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, t.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : B("", !0), j(t.$slots, "option", {
                  option: T,
                  selected: r.isSelected(T),
                  index: r.getOptionIndex(M, f)
                }, function() {
                  return [V("span", k({
                    class: t.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, t.ptm("optionLabel")), D(r.getOptionLabel(T)), 17)];
                })], 16, mr)), [[_]])], 64);
              }), 128)), o.filterValue && (!P || P && P.length === 0) ? (v(), y("li", k({
                key: 0,
                class: t.cx("emptyMessage"),
                role: "option"
              }, t.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [j(t.$slots, "emptyfilter", {}, function() {
                return [J(D(r.emptyFilterMessageText), 1)];
              })], 16)) : !t.options || t.options && t.options.length === 0 ? (v(), y("li", k({
                key: 1,
                class: t.cx("emptyMessage"),
                role: "option"
              }, t.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [j(t.$slots, "empty", {}, function() {
                return [J(D(r.emptyMessageText), 1)];
              })], 16)) : B("", !0)], 16, hr)];
            }),
            _: 2
          }, [t.$slots.loader ? {
            name: "loader",
            fn: fe(function(O) {
              var S = O.options;
              return [j(t.$slots, "loader", {
                options: S
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), j(t.$slots, "footer", {
            value: t.d_value,
            options: r.visibleOptions
          }), !t.options || t.options && t.options.length === 0 ? (v(), y("span", k({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, t.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), D(r.emptyMessageText), 17)) : B("", !0), V("span", k({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, t.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), D(r.selectedMessageText), 17), V("span", k({
            ref: "lastHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: e[9] || (e[9] = function() {
              return r.onLastHiddenFocus && r.onLastHiddenFocus.apply(r, arguments);
            })
          }, t.ptm("hiddenLastFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16)], 16, fr)) : B("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, dr);
}
Qe.render = gr;
const yr = { class: "ks-wcmount" }, br = {
  key: 0,
  class: "ks-wcmount-fail"
}, yt = /* @__PURE__ */ Ot({
  __name: "WcMount",
  props: {
    tag: {},
    config: {}
  },
  emits: ["change"],
  setup(t, { emit: e }) {
    const n = t, i = e, o = te(null), r = te(!1);
    let l = null;
    function a(p) {
      i("change", p.detail);
    }
    async function s(p) {
      if (!customElements.get(p))
        try {
          await On(p, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function u() {
      if (r.value = !1, !!o.value) {
        if (l && (l.removeEventListener("config-changed", a), l = null), o.value.innerHTML = "", !n.tag) {
          r.value = !0;
          return;
        }
        try {
          await s(n.tag), l = document.createElement(n.tag);
          try {
            l.setAttribute("config", JSON.stringify(n.config || {}));
          } catch {
          }
          l.addEventListener("config-changed", a), l.style.display = "block", o.value.appendChild(l), r.value = !customElements.get(n.tag);
        } catch {
          r.value = !0;
        }
      }
    }
    return It(u), Gt(() => n.tag, u), Wt(() => {
      l && l.removeEventListener("config-changed", a);
    }), (p, c) => (v(), y("div", yr, [
      r.value ? (v(), y("div", br, "Provider card “" + D(t.tag) + "” is not available.", 1)) : (v(), y("div", {
        key: 1,
        ref_key: "host",
        ref: o
      }, null, 512))
    ]));
  }
}), Sr = { class: "ap" }, Or = {
  key: 0,
  class: "ap-providers"
}, Ir = {
  key: 0,
  class: "ap-msg ap-err"
}, wr = {
  key: 1,
  class: "ap-loading"
}, kr = {
  key: 1,
  class: "ap-body"
}, Cr = {
  key: 0,
  class: "ap-bar"
}, Lr = {
  key: 0,
  class: "ap-saved"
}, $r = ["disabled"], _r = ["disabled"], Tr = {
  key: 1,
  class: "ap-msg ap-err"
}, Pr = {
  key: 2,
  class: "ap-loading"
}, Ar = {
  key: 3,
  class: "ap-cards"
}, zr = { class: "ap-card" }, Vr = { class: "ap-h" }, Mr = {
  key: 0,
  class: "ap-toggle-row"
}, xr = { class: "ap-toggle-text" }, Fr = ["id"], Er = ["id"], Br = ["aria-labelledby", "aria-describedby", "aria-checked"], Dr = { class: "pv-group-title" }, jr = {
  key: 0,
  class: "ap-toggle-row"
}, Kr = { class: "ap-toggle-text" }, Rr = ["id"], Hr = ["id"], Ur = ["aria-labelledby", "aria-describedby", "aria-checked", "onClick"], Nr = ["id"], Gr = ["aria-labelledby", "aria-describedby"], Wr = ["onClick"], qr = ["onClick"], Zr = ["id"], Yr = {
  key: 4,
  class: "ap-hint ap-hint-err"
}, Jr = "kickside.sso", bt = "kickside-sso-provider", Qr = "enabled", St = "Group sync", so = /* @__PURE__ */ Ot({
  __name: "admin",
  setup(t) {
    const e = qt(), n = (d, h) => `${e}-${d.key}-${h}`, i = (d) => oe(d) ? n(d, "hint") : void 0, o = [
      "enabled",
      "auto_provision",
      "allowed_email_domains",
      "default_group",
      "group_claim_name",
      "group_mapping",
      "post_login_redirect_allowlist"
    ];
    function r(d, h) {
      return `${d}|${h}`;
    }
    const l = In(), a = G(() => l.value?.config || {}), s = G(() => {
      const d = a.value.provider;
      return typeof d == "string" && d.length ? d : "";
    }), u = G(() => !s.value && a.value.scope === "global"), p = G(() => !!s.value), c = te(!0), g = te(""), w = te(Jr), I = te([]), _ = te([]), O = te([]), S = Me({}), z = Me({}), P = Me({}), f = te(""), C = G(() => {
      const d = {};
      for (const h of _.value) d[r(h.namespace, h.key)] = h;
      return d;
    });
    function b(d) {
      return C.value[d];
    }
    const T = G(() => o.map((d) => r(w.value, d)).filter((d) => !!b(d))), M = G(() => I.value.filter((d) => d.id === s.value)), q = [
      { title: "Provisioning", icon: "tabler:user-plus", keys: ["auto_provision", "allowed_email_domains", "default_group"] },
      { title: St, icon: "tabler:users-group", keys: ["group_claim_name", "group_mapping"] },
      { title: "Redirects", icon: "tabler:route", keys: ["post_login_redirect_allowlist"] }
    ], x = G(() => r(w.value, Qr)), K = G(() => q.map((d) => ({ ...d, ids: d.keys.map((h) => r(w.value, h)).filter((h) => !!b(h)) })).filter((d) => d.ids.length)), U = G(() => I.value.filter((d) => d.group_mapping_applies === !1)), ie = G(() => T.value.some((d) => {
      const h = b(d);
      return h && et(h);
    })), de = G(() => T.value.some((d) => P[d]));
    function R(d) {
      if (d.value_type === "bool") return "bool";
      if (d.value_type === "secret") return "secret";
      const h = d.schema?.kind;
      return h === "string_list" ? "list" : h === "group_ref" ? "group" : h === "mapping" ? "mapping" : "text";
    }
    function Z(d) {
      return Array.isArray(d) ? d.map((h) => String(h)).filter(Boolean) : typeof d == "string" ? d.split(/[\s,]+/).map((h) => h.trim()).filter(Boolean) : [];
    }
    function ce(d) {
      return d && typeof d == "object" && !Array.isArray(d) ? Object.entries(d).map(([h, L]) => ({ k: h, v: String(L ?? "") })) : [];
    }
    function ge(d) {
      const h = r(d.namespace, d.key);
      switch (R(d)) {
        case "bool":
          S[h] = !!d.value;
          break;
        case "secret":
          S[h] = "";
          break;
        case "list":
          S[h] = Z(d.value).join(" ");
          break;
        case "mapping":
          S[h] = ce(d.value);
          break;
        default:
          S[h] = String(d.value ?? "");
      }
    }
    function pe(d) {
      const h = r(d.namespace, d.key);
      switch (R(d)) {
        case "bool":
          return !!S[h];
        case "secret":
          return String(S[h] ?? "").length ? S[h] : void 0;
        case "list": {
          const L = String(S[h] ?? "").split(/[\s,]+/).map((m) => m.trim()).filter(Boolean);
          return d.value_type === "json" ? L : L.join(" ");
        }
        case "mapping": {
          const L = {};
          for (const m of S[h]) {
            const F = m.k.trim();
            F && (L[F] = m.v);
          }
          return L;
        }
        default:
          return String(S[h] ?? "");
      }
    }
    function Ce(d) {
      switch (R(d)) {
        case "bool":
          return !!d.value;
        case "list": {
          const h = Z(d.value);
          return d.value_type === "json" ? h : h.join(" ");
        }
        case "mapping":
          return d.value && typeof d.value == "object" ? d.value : {};
        default:
          return String(d.value ?? "");
      }
    }
    function et(d) {
      const h = pe(d);
      return h === void 0 ? !1 : R(d) === "secret" ? !0 : JSON.stringify(h) !== JSON.stringify(Ce(d));
    }
    function xt(d) {
      S[d].push({ k: "", v: "" });
    }
    function Ft(d, h) {
      S[d].splice(h, 1);
    }
    function tt(d) {
      const h = d.fields.map((L) => {
        const m = b(r(d.namespace, L));
        return {
          key: L,
          value_type: m?.value_type ?? "string",
          value: m?.value,
          has_value: m?.has_value,
          title: m?.title,
          description: m?.description,
          schema: m?.schema ?? null
        };
      });
      return { namespace: d.namespace, label: d.label, icon: d.icon, engine: d.engine, ui: d.ui ?? null, fields: h };
    }
    async function Ve() {
      const { data: d } = await je.get("/api/v1/sso/providers");
      if (!d?.success) throw new Error(d?.error || "failed to load providers");
      typeof d.global_namespace == "string" && (w.value = d.global_namespace);
      const h = d.settings || {};
      return _.value = Object.values(h).map((L) => ({
        namespace: L.namespace,
        key: L.key,
        value_type: L.value_type,
        schema: L.schema ?? null,
        title: L.title,
        description: L.description,
        has_value: L.has_value,
        value: L.value
      })), d.providers;
    }
    async function nt() {
      c.value = !0, g.value = "";
      try {
        const [d, h] = await Promise.all([
          Ve(),
          je.get("/api/v1/users/assignable-scopes").catch(() => ({ data: { success: !1 } }))
        ]);
        I.value = d;
        const L = h.data?.success ? h.data.scopes : [];
        O.value = L.map((m) => ({ id: m.id, label: m.label || m.id }));
        for (const m of _.value) ge(m);
      } catch (d) {
        g.value = d instanceof Error ? d.message : String(d);
      } finally {
        c.value = !1;
      }
    }
    function Et(d) {
      return d?.response?.data?.error || d?.message || "save failed";
    }
    async function Bt(d, h) {
      f.value = h, g.value = "";
      const L = [];
      try {
        for (const m of d) {
          const F = b(m);
          if (!(!F || !et(F))) {
            delete z[m];
            try {
              const { data: re } = await je.put("/api/v1/settings", { namespace: F.namespace, key: F.key, value: pe(F) });
              re?.success ? (L.push(m), P[m] = !0) : z[m] = re?.error || "save failed";
            } catch (re) {
              z[m] = Et(re);
            }
          }
        }
        if (L.length) {
          I.value = await Ve();
          for (const m of L) {
            const F = b(m);
            F && ge(F);
          }
          setTimeout(() => {
            for (const m of L) delete P[m];
          }, 2500);
        }
      } finally {
        f.value = "";
      }
    }
    async function Dt() {
      await Bt(T.value, "global");
    }
    async function it() {
      try {
        await Ve();
        for (const d of _.value) ge(d);
      } catch {
      }
    }
    return It(nt), (d, h) => (v(), y("div", Sr, [
      p.value && !u.value ? (v(), y("div", Or, [
        g.value ? (v(), y("div", Ir, D(g.value), 1)) : B("", !0),
        c.value ? (v(), y("div", wr, [
          H(E(X), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          h[1] || (h[1] = J(" Loading…", -1))
        ])) : B("", !0),
        (v(!0), y(N, null, ne(M.value, (L) => (v(), Q(yt, {
          key: L.id,
          tag: L.ui_component || bt,
          config: tt(L),
          onChange: it
        }, null, 8, ["tag", "config"]))), 128))
      ])) : (v(), y("div", kr, [
        u.value ? (v(), y("header", Cr, [
          de.value ? (v(), y("span", Lr, [
            H(E(X), {
              icon: "tabler:check",
              "aria-hidden": "true"
            }),
            h[2] || (h[2] = J(" Saved", -1))
          ])) : B("", !0),
          V("button", {
            class: "ap-btn ap-btn-ghost",
            disabled: !ie.value || f.value === "global",
            onClick: nt
          }, "Discard", 8, $r),
          V("button", {
            class: "ap-btn ap-btn-primary",
            disabled: !ie.value || f.value === "global",
            onClick: Dt
          }, [
            H(E(X), {
              icon: f.value === "global" ? "tabler:loader-2" : "tabler:device-floppy",
              class: ue(f.value === "global" && "spin"),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            J(" " + D(f.value === "global" ? "Saving…" : "Save"), 1)
          ], 8, _r)
        ])) : B("", !0),
        g.value ? (v(), y("div", Tr, D(g.value), 1)) : B("", !0),
        c.value ? (v(), y("div", Pr, [
          H(E(X), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          h[3] || (h[3] = J(" Loading…", -1))
        ])) : u.value ? (v(), y("div", Ar, [
          V("section", zr, [
            V("header", Vr, [
              H(E(X), {
                icon: "tabler:shield-lock",
                "aria-hidden": "true"
              }),
              h[4] || (h[4] = J(" Single sign-on", -1))
            ]),
            b(x.value) ? (v(), y("div", Mr, [
              V("div", xr, [
                V("span", {
                  id: n(b(x.value), "title"),
                  class: "ap-toggle-name"
                }, D(E(Fe)(b(x.value))), 9, Fr),
                E(oe)(b(x.value)) ? (v(), y("span", {
                  key: 0,
                  id: n(b(x.value), "hint"),
                  class: "ap-toggle-desc"
                }, D(E(oe)(b(x.value))), 9, Er)) : B("", !0)
              ]),
              V("button", {
                type: "button",
                class: ue(["ks-switch", { on: S[x.value] }]),
                role: "switch",
                "aria-labelledby": n(b(x.value), "title"),
                "aria-describedby": i(b(x.value)),
                "aria-checked": !!S[x.value],
                onClick: h[0] || (h[0] = (L) => S[x.value] = !S[x.value])
              }, [...h[5] || (h[5] = [
                V("span", { class: "ks-switch-knob" }, null, -1)
              ])], 10, Br)
            ])) : B("", !0),
            (v(!0), y(N, null, ne(K.value, (L) => (v(), y("div", {
              key: L.title,
              class: "pv-group"
            }, [
              V("h3", Dr, [
                H(E(X), {
                  icon: L.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                J(" " + D(L.title), 1)
              ]),
              L.title === St ? (v(!0), y(N, { key: 0 }, ne(U.value, (m) => (v(), y("p", {
                key: m.id,
                class: "ap-note"
              }, D(m.label) + " groups sync only with your own tenant. Set it in the " + D(m.label) + " settings. ", 1))), 128)) : B("", !0),
              (v(!0), y(N, null, ne(L.ids, (m) => (v(), y("div", {
                key: m,
                class: "pv-field"
              }, [
                R(b(m)) === "bool" ? (v(), y("div", jr, [
                  V("div", Kr, [
                    V("span", {
                      id: n(b(m), "title"),
                      class: "ap-toggle-name"
                    }, D(E(Fe)(b(m))), 9, Rr),
                    E(oe)(b(m)) ? (v(), y("span", {
                      key: 0,
                      id: n(b(m), "hint"),
                      class: "ap-toggle-desc"
                    }, D(E(oe)(b(m))), 9, Hr)) : B("", !0)
                  ]),
                  V("button", {
                    type: "button",
                    class: ue(["ks-switch", { on: S[m] }]),
                    role: "switch",
                    "aria-labelledby": n(b(m), "title"),
                    "aria-describedby": i(b(m)),
                    "aria-checked": !!S[m],
                    onClick: (F) => S[m] = !S[m]
                  }, [...h[6] || (h[6] = [
                    V("span", { class: "ks-switch-knob" }, null, -1)
                  ])], 10, Ur)
                ])) : (v(), y(N, { key: 1 }, [
                  V("span", {
                    id: n(b(m), "title"),
                    class: "ap-blabel"
                  }, D(E(Fe)(b(m))), 9, Nr),
                  R(b(m)) === "group" ? (v(), Q(E(Qe), {
                    key: 0,
                    class: "ap-select",
                    placeholder: "None",
                    "show-clear": "",
                    "aria-labelledby": n(b(m), "title"),
                    "model-value": S[m] || null,
                    options: O.value,
                    "option-label": "label",
                    "option-value": "id",
                    "onUpdate:modelValue": (F) => S[m] = F ?? ""
                  }, null, 8, ["aria-labelledby", "model-value", "options", "onUpdate:modelValue"])) : R(b(m)) === "mapping" ? (v(), y("div", {
                    key: 1,
                    class: "ks-map",
                    role: "group",
                    "aria-labelledby": n(b(m), "title"),
                    "aria-describedby": i(b(m))
                  }, [
                    (v(!0), y(N, null, ne(S[m], (F, re) => (v(), y("div", {
                      key: re,
                      class: "ks-map-row"
                    }, [
                      H(E(Re), {
                        modelValue: F.k,
                        "onUpdate:modelValue": (Le) => F.k = Le,
                        fluid: "",
                        placeholder: "Provider group",
                        "aria-label": "Provider group"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                      H(E(X), {
                        icon: "tabler:arrow-right",
                        class: "ks-map-arrow",
                        "aria-hidden": "true"
                      }),
                      H(E(Qe), {
                        class: "ap-select",
                        placeholder: "Group",
                        "aria-label": "Group",
                        "model-value": F.v || null,
                        options: O.value,
                        "option-label": "label",
                        "option-value": "id",
                        "onUpdate:modelValue": (Le) => F.v = Le
                      }, null, 8, ["model-value", "options", "onUpdate:modelValue"]),
                      V("button", {
                        type: "button",
                        class: "ap-icon-btn",
                        title: "Remove",
                        "aria-label": "Remove mapping",
                        onClick: (Le) => Ft(m, re)
                      }, [
                        H(E(X), {
                          icon: "tabler:trash",
                          "aria-hidden": "true"
                        })
                      ], 8, Wr)
                    ]))), 128)),
                    V("button", {
                      type: "button",
                      class: "ap-btn ap-btn-ghost ks-map-add",
                      onClick: (F) => xt(m)
                    }, [
                      H(E(X), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      h[7] || (h[7] = J(" Add mapping", -1))
                    ], 8, qr)
                  ], 8, Gr)) : (v(), Q(E(Re), {
                    key: 2,
                    fluid: "",
                    invalid: !!z[m],
                    "aria-labelledby": n(b(m), "title"),
                    "aria-describedby": i(b(m)),
                    placeholder: R(b(m)) === "list" ? "space or comma separated" : "",
                    "model-value": String(S[m] ?? ""),
                    "onUpdate:modelValue": (F) => S[m] = F
                  }, null, 8, ["invalid", "aria-labelledby", "aria-describedby", "placeholder", "model-value", "onUpdate:modelValue"])),
                  E(oe)(b(m)) ? (v(), y("p", {
                    key: 3,
                    id: n(b(m), "hint"),
                    class: "ap-hint"
                  }, D(E(oe)(b(m))), 9, Zr)) : B("", !0),
                  z[m] ? (v(), y("p", Yr, D(z[m]), 1)) : B("", !0)
                ], 64))
              ]))), 128))
            ]))), 128))
          ]),
          p.value ? (v(!0), y(N, { key: 0 }, ne(M.value, (L) => (v(), Q(yt, {
            key: L.id,
            tag: L.ui_component || bt,
            config: tt(L),
            onChange: it
          }, null, 8, ["tag", "config"]))), 128)) : B("", !0)
        ])) : B("", !0)
      ]))
    ]));
  }
});
export {
  so as default
};
//# sourceMappingURL=admin-BDI9wFlF.js.map
