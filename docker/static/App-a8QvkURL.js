import { h as _e, defineComponent as Qn, ref as R, computed as re, watch as Rs, onUnmounted as Wn, openBlock as y, createElementBlock as k, withKeys as Xn, withModifiers as ge, createElementVNode as m, createVNode as z, unref as P, toDisplayString as N, createTextVNode as j, Fragment as D, renderList as Y, createBlock as ce, createCommentVNode as x, resolveDynamicComponent as De, normalizeClass as Ce, withDirectives as Z, vModelText as ke, vShow as Xt, vModelCheckbox as Zn, normalizeStyle as ei, vModelSelect as Zt } from "vue";
import { api as qs } from "@wippy-fe/proxy";
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ti = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var At = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const si = ({ size: s, strokeWidth: e = 2, absoluteStrokeWidth: t, color: n, iconNode: i, name: l, class: o, ...a }, { slots: r }) => _e(
  "svg",
  {
    ...At,
    width: s || At.width,
    height: s || At.height,
    stroke: n || At.stroke,
    "stroke-width": t ? Number(e) * 24 / Number(s) : e,
    class: ["lucide", `lucide-${ti(l ?? "icon")}`],
    ...a
  },
  [...i.map((u) => _e(...u)), ...r.default ? [r.default()] : []]
);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const q = (s, e) => (t, { slots: n }) => _e(
  si,
  {
    ...t,
    iconNode: e,
    name: s
  },
  n
);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ni = q("ActivityIcon", [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ii = q("ArrowDownIcon", [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const li = q("ArrowUpDownIcon", [
  ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
  ["path", { d: "M17 20V4", key: "1ejh1v" }],
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oi = q("ArrowUpIcon", [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const es = q("BoxIcon", [
  [
    "path",
    {
      d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
      key: "hh9hay"
    }
  ],
  ["path", { d: "m3.3 7 8.7 5 8.7-5", key: "g66t2b" }],
  ["path", { d: "M12 22V12", key: "d0xqtd" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ts = q("BoxesIcon", [
  [
    "path",
    {
      d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",
      key: "lc1i9w"
    }
  ],
  ["path", { d: "m7 16.5-4.74-2.85", key: "1o9zyk" }],
  ["path", { d: "m7 16.5 5-3", key: "va8pkn" }],
  ["path", { d: "M7 16.5v5.17", key: "jnp8gn" }],
  [
    "path",
    {
      d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",
      key: "8zsnat"
    }
  ],
  ["path", { d: "m17 16.5-5-3", key: "8arw3v" }],
  ["path", { d: "m17 16.5 4.74-2.85", key: "8rfmw" }],
  ["path", { d: "M17 16.5v5.17", key: "k6z78m" }],
  [
    "path",
    {
      d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",
      key: "1xygjf"
    }
  ],
  ["path", { d: "M12 8 7.26 5.15", key: "1vbdud" }],
  ["path", { d: "m12 8 4.74-2.85", key: "3rx089" }],
  ["path", { d: "M12 13.5V8", key: "1io7kd" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vs = q("CheckIcon", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ss = q("ChevronRightIcon", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ai = q("ChevronsUpDownIcon", [
  ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
  ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ri = q("CpuIcon", [
  ["rect", { width: "16", height: "16", x: "4", y: "4", rx: "2", key: "14l7u7" }],
  ["rect", { width: "6", height: "6", x: "9", y: "9", rx: "1", key: "5aljv4" }],
  ["path", { d: "M15 2v2", key: "13l42r" }],
  ["path", { d: "M15 20v2", key: "15mkzm" }],
  ["path", { d: "M2 15h2", key: "1gxd5l" }],
  ["path", { d: "M2 9h2", key: "1bbxkp" }],
  ["path", { d: "M20 15h2", key: "19e6y8" }],
  ["path", { d: "M20 9h2", key: "19tzq7" }],
  ["path", { d: "M9 2v2", key: "165o2o" }],
  ["path", { d: "M9 20v2", key: "i2bqo8" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ci = q("DatabaseIcon", [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const It = q("DownloadIcon", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Us = q("EllipsisIcon", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ui = q("LayersIcon", [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fi = q("NetworkIcon", [
  ["rect", { x: "16", y: "16", width: "6", height: "6", rx: "1", key: "4q2zg0" }],
  ["rect", { x: "2", y: "16", width: "6", height: "6", rx: "1", key: "8cvhb9" }],
  ["rect", { x: "9", y: "2", width: "6", height: "6", rx: "1", key: "1egb70" }],
  ["path", { d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3", key: "1jsf9p" }],
  ["path", { d: "M12 12V8", key: "2874zd" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hi = q("PauseIcon", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fs = q("PlayIcon", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const di = q("PlusIcon", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ns = q("RefreshCwIcon", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pi = q("RotateCwIcon", [
  ["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8", key: "1p45f6" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mi = q("ScrollTextIcon", [
  ["path", { d: "M15 12h-5", key: "r7krc0" }],
  ["path", { d: "M15 8h-5", key: "1khuty" }],
  ["path", { d: "M19 17V5a2 2 0 0 0-2-2H4", key: "zz82l3" }],
  [
    "path",
    {
      d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",
      key: "1ph1d7"
    }
  ]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gi = q("SearchIcon", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zs = q("ServerIcon", [
  ["rect", { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2", key: "ngkwjq" }],
  ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2", key: "iecqi9" }],
  ["line", { x1: "6", x2: "6.01", y1: "6", y2: "6", key: "16zg32" }],
  ["line", { x1: "6", x2: "6.01", y1: "18", y2: "18", key: "nzw8ys" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yi = q("SlidersHorizontalIcon", [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vi = q("SquareIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bi = q("TerminalIcon", [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ki = q("Trash2Icon", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const is = q("XIcon", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), fe = '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>', he = '</title><path d="', de = '"/></svg>', wi = { title: "Alpine Linux", slug: "alpinelinux", get svg() {
  return fe + "Alpine Linux" + he + this.path + de;
}, path: "M5.998 1.607L0 12l5.998 10.393h12.004L24 12 18.002 1.607H5.998zM9.965 7.12L12.66 9.9l1.598 1.595.002-.002 2.41 2.363c-.2.14-.386.252-.563.344a3.756 3.756 0 01-.496.217 2.702 2.702 0 01-.425.111c-.131.023-.25.034-.358.034-.13 0-.242-.014-.338-.034a1.317 1.317 0 01-.24-.072.95.95 0 01-.2-.113l-1.062-1.092-3.039-3.041-1.1 1.053-3.07 3.072a.974.974 0 01-.2.111 1.274 1.274 0 01-.237.073c-.096.02-.209.033-.338.033-.108 0-.227-.009-.358-.031a2.7 2.7 0 01-.425-.114 3.748 3.748 0 01-.496-.217 5.228 5.228 0 01-.563-.343l6.803-6.727zm4.72.785l4.579 4.598 1.382 1.353a5.24 5.24 0 01-.564.344 3.73 3.73 0 01-.494.217 2.697 2.697 0 01-.426.111c-.13.023-.251.034-.36.034-.129 0-.241-.014-.337-.034a1.285 1.285 0 01-.385-.146c-.033-.02-.05-.036-.053-.04l-1.232-1.218-2.111-2.111-.334.334L12.79 9.8l1.896-1.897zm-5.966 4.12v2.529a2.128 2.128 0 01-.356-.035 2.765 2.765 0 01-.422-.116 3.708 3.708 0 01-.488-.214 5.217 5.217 0 01-.555-.34l1.82-1.825Z", source: "https://alpinelinux.org", hex: "0D597F" }, Si = { title: "Elasticsearch", slug: "elasticsearch", get svg() {
  return fe + "Elasticsearch" + he + this.path + de;
}, path: "M13.394 0C8.683 0 4.609 2.716 2.644 6.667h15.641a4.77 4.77 0 0 0 3.073-1.11c.446-.375.864-.785 1.247-1.243l.001-.002A11.974 11.974 0 0 0 13.394 0zM1.804 8.889a12.009 12.009 0 0 0 0 6.222h14.7a3.111 3.111 0 1 0 0-6.222zm.84 8.444C4.61 21.283 8.684 24 13.395 24c3.701 0 7.011-1.677 9.212-4.312l-.001-.002a9.958 9.958 0 0 0-1.247-1.243 4.77 4.77 0 0 0-3.073-1.11z", source: "https://www.elastic.co/brand", hex: "005571" }, Ni = { title: "Grafana", slug: "grafana", get svg() {
  return fe + "Grafana" + he + this.path + de;
}, path: "M23.02 10.59a8.578 8.578 0 0 0-.862-3.034 8.911 8.911 0 0 0-1.789-2.445c.337-1.342-.413-2.505-.413-2.505-1.292-.08-2.113.4-2.416.62-.052-.02-.102-.044-.154-.064-.22-.089-.446-.172-.677-.247-.231-.073-.47-.14-.711-.197a9.867 9.867 0 0 0-.875-.161C14.557.753 12.94 0 12.94 0c-1.804 1.145-2.147 2.744-2.147 2.744l-.018.093c-.098.029-.2.057-.298.088-.138.042-.275.094-.413.143-.138.055-.275.107-.41.166a8.869 8.869 0 0 0-1.557.87l-.063-.029c-2.497-.955-4.716.195-4.716.195-.203 2.658.996 4.33 1.235 4.636a11.608 11.608 0 0 0-.607 2.635C1.636 12.677.953 15.014.953 15.014c1.926 2.214 4.171 2.351 4.171 2.351.003-.002.006-.002.006-.005.285.509.615.994.986 1.446.156.19.32.371.488.548-.704 2.009.099 3.68.099 3.68 2.144.08 3.553-.937 3.849-1.173a9.784 9.784 0 0 0 3.164.501h.08l.055-.003.107-.002.103-.005.003.002c1.01 1.44 2.788 1.646 2.788 1.646 1.264-1.332 1.337-2.653 1.337-2.94v-.058c0-.02-.003-.039-.003-.06.265-.187.52-.387.758-.6a7.875 7.875 0 0 0 1.415-1.7c1.43.083 2.437-.885 2.437-.885-.236-1.49-1.085-2.216-1.264-2.354l-.018-.013-.016-.013a.217.217 0 0 1-.031-.02c.008-.092.016-.18.02-.27.011-.162.016-.323.016-.48v-.253l-.005-.098-.008-.135a1.891 1.891 0 0 0-.01-.13c-.003-.042-.008-.083-.013-.125l-.016-.124-.018-.122a6.215 6.215 0 0 0-2.032-3.73 6.015 6.015 0 0 0-3.222-1.46 6.292 6.292 0 0 0-.85-.048l-.107.002h-.063l-.044.003-.104.008a4.777 4.777 0 0 0-3.335 1.695c-.332.4-.592.84-.768 1.297a4.594 4.594 0 0 0-.312 1.817l.003.091c.005.055.007.11.013.164a3.615 3.615 0 0 0 .698 1.82 3.53 3.53 0 0 0 1.827 1.282c.33.098.66.14.971.137.039 0 .078 0 .114-.002l.063-.003c.02 0 .041-.003.062-.003.034-.002.065-.007.099-.01.007 0 .018-.003.028-.003l.031-.005.06-.008a1.18 1.18 0 0 0 .112-.02c.036-.008.072-.013.109-.024a2.634 2.634 0 0 0 .914-.415c.028-.02.056-.041.085-.065a.248.248 0 0 0 .039-.35.244.244 0 0 0-.309-.06l-.078.042c-.09.044-.184.083-.283.116a2.476 2.476 0 0 1-.475.096c-.028.003-.054.006-.083.006l-.083.002c-.026 0-.054 0-.08-.002l-.102-.006h-.012l-.024.006c-.016-.003-.031-.003-.044-.006-.031-.002-.06-.007-.091-.01a2.59 2.59 0 0 1-.724-.213 2.557 2.557 0 0 1-.667-.438 2.52 2.52 0 0 1-.805-1.475 2.306 2.306 0 0 1-.029-.444l.006-.122v-.023l.002-.031c.003-.021.003-.04.005-.06a3.163 3.163 0 0 1 1.352-2.29 3.12 3.12 0 0 1 .937-.43 2.946 2.946 0 0 1 .776-.101h.06l.07.002.045.003h.026l.07.005a4.041 4.041 0 0 1 1.635.49 3.94 3.94 0 0 1 1.602 1.662 3.77 3.77 0 0 1 .397 1.414l.005.076.003.075c.002.026.002.05.002.075 0 .024.003.052 0 .07v.065l-.002.073-.008.174a6.195 6.195 0 0 1-.08.639 5.1 5.1 0 0 1-.267.927 5.31 5.31 0 0 1-.624 1.13 5.052 5.052 0 0 1-3.237 2.014 4.82 4.82 0 0 1-.649.066l-.039.003h-.287a6.607 6.607 0 0 1-1.716-.265 6.776 6.776 0 0 1-3.4-2.274 6.75 6.75 0 0 1-.746-1.15 6.616 6.616 0 0 1-.714-2.596l-.005-.083-.002-.02v-.056l-.003-.073v-.096l-.003-.104v-.07l.003-.163c.008-.22.026-.45.054-.678a8.707 8.707 0 0 1 .28-1.355c.128-.444.286-.872.473-1.277a7.04 7.04 0 0 1 1.456-2.1 5.925 5.925 0 0 1 .953-.763c.169-.111.343-.213.524-.306.089-.05.182-.091.273-.135.047-.02.093-.042.138-.062a7.177 7.177 0 0 1 .714-.267l.145-.045c.049-.015.098-.026.148-.041.098-.029.197-.052.296-.076.049-.013.1-.02.15-.033l.15-.032.151-.028.076-.013.075-.01.153-.024c.057-.01.114-.013.171-.023l.169-.021c.036-.003.073-.008.106-.01l.073-.008.036-.003.042-.002c.057-.003.114-.008.171-.01l.086-.006h.023l.037-.003.145-.007a7.999 7.999 0 0 1 1.708.125 7.917 7.917 0 0 1 2.048.68 8.253 8.253 0 0 1 1.672 1.09l.09.077.089.078c.06.052.114.107.171.159.057.052.112.106.166.16.052.055.107.107.159.164a8.671 8.671 0 0 1 1.41 1.978c.012.026.028.052.04.078l.04.078.075.156c.023.051.05.1.07.153l.065.15a8.848 8.848 0 0 1 .45 1.34.19.19 0 0 0 .201.142.186.186 0 0 0 .172-.184c.01-.246.002-.532-.024-.856z", source: "https://grafana.com", hex: "F46800" }, Ci = { title: "MinIO", slug: "minio", get svg() {
  return fe + "MinIO" + he + this.path + de;
}, path: "M13.2072.006c-.6216-.0478-1.2.1943-1.6211.582a2.15 2.15 0 0 0-.0938 3.0352l3.4082 3.5507a3.042 3.042 0 0 1-.664 4.6875l-.463.2383V7.2853a15.4198 15.4198 0 0 0-8.0174 10.4862v.0176l6.5487-3.3281v7.621L13.7794 24V13.6817l.8965-.4629a4.4432 4.4432 0 0 0 1.2207-7.0292l-3.371-3.5254a.7489.7489 0 0 1 .037-1.0547.7522.7522 0 0 1 1.0567.0371l.4668.4863-.006.0059 4.0704 4.2441a.0566.0566 0 0 0 .082 0 .06.06 0 0 0 0-.0703l-3.1406-5.1425-.1484.1425.1484-.1445C14.4945.3926 13.8287.0538 13.2072.006Zm-.9024 9.8652v2.9941l-4.1523 2.1484a13.9787 13.9787 0 0 1 2.7676-3.9277 14.1784 14.1784 0 0 1 1.3847-1.2148z", source: "https://min.io", hex: "C72E49", guidelines: "https://min.io/logo" }, Ai = { title: "NGINX", slug: "nginx", get svg() {
  return fe + "NGINX" + he + this.path + de;
}, path: "M12 0L1.605 6v12L12 24l10.395-6V6L12 0zm6 16.59c0 .705-.646 1.29-1.529 1.29-.631 0-1.351-.255-1.801-.81l-6-7.141v6.66c0 .721-.57 1.29-1.274 1.29H7.32c-.721 0-1.29-.6-1.29-1.29V7.41c0-.705.63-1.29 1.5-1.29.646 0 1.38.255 1.83.81l5.97 7.141V7.41c0-.721.6-1.29 1.29-1.29h.075c.72 0 1.29.6 1.29 1.29v9.18H18z", source: "https://www.nginx.com/press/", hex: "009639", guidelines: "https://www.nginx.com/press/" }, Ii = { title: "Node.js", slug: "nodedotjs", get svg() {
  return fe + "Node.js" + he + this.path + de;
}, path: "M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z", source: "https://nodejs.org/en/about/branding", hex: "5FA04E", guidelines: "https://nodejs.org/en/about/branding" }, Oi = { title: "PostgreSQL", slug: "postgresql", get svg() {
  return fe + "PostgreSQL" + he + this.path + de;
}, path: "M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698zM2.371 11.8765c-.7435-2.4358-1.1779-4.8851-1.2123-5.5719-.1086-2.1714.4171-3.6829 1.5623-4.4927 1.8367-1.2986 4.8398-.5408 6.108-.13-.0032.0032-.0066.0061-.0098.0094-2.0238 2.044-1.9758 5.536-1.9708 5.7495-.0002.0823.0066.1989.0162.3593.0348.5873.0996 1.6804-.0735 2.9184-.1609 1.1504.1937 2.2764.9728 3.0892.0806.0841.1648.1631.2518.2374-.3468.3714-1.1004 1.1926-1.9025 2.1576-.5677.6825-.9597.5517-1.0886.5087-.3919-.1307-.813-.5871-1.2381-1.3223-.4796-.839-.9635-2.0317-1.4155-3.5126zm6.0072 5.0871c-.1711-.0428-.3271-.1132-.4322-.1772.0889-.0394.2374-.0902.4833-.1409 1.2833-.2641 1.4815-.4506 1.9143-1.0002.0992-.126.2116-.2687.3673-.4426a.3549.3549 0 0 0 .0737-.1298c.1708-.1513.2724-.1099.4369-.0417.156.0646.3078.26.3695.4752.0291.1016.0619.2945-.0452.4444-.9043 1.2658-2.2216 1.2494-3.1676 1.0128zm2.094-3.988-.0525.141c-.133.3566-.2567.6881-.3334 1.003-.6674-.0021-1.3168-.2872-1.8105-.8024-.6279-.6551-.9131-1.5664-.7825-2.5004.1828-1.3079.1153-2.4468.079-3.0586-.005-.0857-.0095-.1607-.0122-.2199.2957-.2621 1.6659-.9962 2.6429-.7724.4459.1022.7176.4057.8305.928.5846 2.7038.0774 3.8307-.3302 4.7363-.084.1866-.1633.3629-.2311.5454zm7.3637 4.5725c-.0169.1768-.0358.376-.0618.5959l-.146.4383a.3547.3547 0 0 0-.0182.1077c-.0059.4747-.054.6489-.115.8693-.0634.2292-.1353.4891-.1794 1.0575-.11 1.4143-.8782 2.2267-2.4172 2.5565-1.5155.3251-1.7843-.4968-2.0212-1.2217a6.5824 6.5824 0 0 0-.0769-.2266c-.2154-.5858-.1911-1.4119-.1574-2.5551.0165-.5612-.0249-1.9013-.3302-2.6462.0044-.2932.0106-.5909.019-.8918a.3529.3529 0 0 0-.0153-.1126 1.4927 1.4927 0 0 0-.0439-.208c-.1226-.4283-.4213-.7866-.7797-.9351-.1424-.059-.4038-.1672-.7178-.0869.067-.276.1831-.5875.309-.9249l.0529-.142c.0595-.16.134-.3257.213-.5012.4265-.9476 1.0106-2.2453.3766-5.1772-.2374-1.0981-1.0304-1.6343-2.2324-1.5098-.7207.0746-1.3799.3654-1.7088.5321a5.6716 5.6716 0 0 0-.1958.1041c.0918-1.1064.4386-3.1741 1.7357-4.4823a4.0306 4.0306 0 0 1 .3033-.276.3532.3532 0 0 0 .1447-.0644c.7524-.5706 1.6945-.8506 2.802-.8325.4091.0067.8017.0339 1.1742.081 1.939.3544 3.2439 1.4468 4.0359 2.3827.8143.9623 1.2552 1.9315 1.4312 2.4543-1.3232-.1346-2.2234.1268-2.6797.779-.9926 1.4189.543 4.1729 1.2811 5.4964.1353.2426.2522.4522.2889.5413.2403.5825.5515.9713.7787 1.2552.0696.087.1372.1714.1885.245-.4008.1155-1.1208.3825-1.0552 1.717-.0123.1563-.0423.4469-.0834.8148-.0461.2077-.0702.4603-.0994.7662zm.8905-1.6211c-.0405-.8316.2691-.9185.5967-1.0105a2.8566 2.8566 0 0 0 .135-.0406 1.202 1.202 0 0 0 .1342.103c.5703.3765 1.5823.4213 3.0068.1344-.2016.1769-.5189.3994-.9533.6011-.4098.1903-1.0957.333-1.7473.3636-.7197.0336-1.0859-.0807-1.1721-.151zm.5695-9.2712c-.0059.3508-.0542.6692-.1054 1.0017-.055.3576-.112.7274-.1264 1.1762-.0142.4368.0404.8909.0932 1.3301.1066.887.216 1.8003-.2075 2.7014a3.5272 3.5272 0 0 1-.1876-.3856c-.0527-.1276-.1669-.3326-.3251-.6162-.6156-1.1041-2.0574-3.6896-1.3193-4.7446.3795-.5427 1.3408-.5661 2.1781-.463zm.2284 7.0137a12.3762 12.3762 0 0 0-.0853-.1074l-.0355-.0444c.7262-1.1995.5842-2.3862.4578-3.4385-.0519-.4318-.1009-.8396-.0885-1.2226.0129-.4061.0666-.7543.1185-1.0911.0639-.415.1288-.8443.1109-1.3505.0134-.0531.0188-.1158.0118-.1902-.0457-.4855-.5999-1.938-1.7294-3.253-.6076-.7073-1.4896-1.4972-2.6889-2.0395.5251-.1066 1.2328-.2035 2.0244-.1859 2.0515.0456 3.6746.8135 4.8242 2.2824a.908.908 0 0 1 .0667.1002c.7231 1.3556-.2762 6.2751-2.9867 10.5405zm-8.8166-6.1162c-.025.1794-.3089.4225-.6211.4225a.5821.5821 0 0 1-.0809-.0056c-.1873-.026-.3765-.144-.5059-.3156-.0458-.0605-.1203-.178-.1055-.2844.0055-.0401.0261-.0985.0925-.1488.1182-.0894.3518-.1226.6096-.0867.3163.0441.6426.1938.6113.4186zm7.9305-.4114c.0111.0792-.049.201-.1531.3102-.0683.0717-.212.1961-.4079.2232a.5456.5456 0 0 1-.075.0052c-.2935 0-.5414-.2344-.5607-.3717-.024-.1765.2641-.3106.5611-.352.297-.0414.6111.0088.6356.1851z", source: "https://wiki.postgresql.org/wiki/Logo", hex: "4169E1", guidelines: "https://www.postgresql.org/about/policies/trademarks/" }, Li = { title: "Prometheus", slug: "prometheus", get svg() {
  return fe + "Prometheus" + he + this.path + de;
}, path: "M12 0C5.373 0 0 5.372 0 12c0 6.627 5.373 12 12 12s12-5.373 12-12c0-6.628-5.373-12-12-12zm0 22.46c-1.885 0-3.414-1.26-3.414-2.814h6.828c0 1.553-1.528 2.813-3.414 2.813zm5.64-3.745H6.36v-2.046h11.28v2.046zm-.04-3.098H6.391c-.037-.043-.075-.086-.111-.13-1.155-1.401-1.427-2.133-1.69-2.879-.005-.025 1.4.287 2.395.511 0 0 .513.119 1.262.255-.72-.843-1.147-1.915-1.147-3.01 0-2.406 1.845-4.508 1.18-6.207.648.053 1.34 1.367 1.387 3.422.689-.951.977-2.69.977-3.755 0-1.103.727-2.385 1.454-2.429-.648 1.069.168 1.984.894 4.256.272.854.237 2.29.447 3.201.07-1.892.395-4.652 1.595-5.605-.529 1.2.079 2.702.494 3.424.671 1.164 1.078 2.047 1.078 3.716a4.642 4.642 0 01-1.11 2.996c.792-.149 1.34-.283 1.34-.283l2.573-.502s-.374 1.538-1.81 3.019z", source: "https://prometheus.io", hex: "E6522C" }, Ti = { title: "Python", slug: "python", get svg() {
  return fe + "Python" + he + this.path + de;
}, path: "M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z", source: "https://www.python.org/community/logos/", hex: "3776AB", guidelines: "https://www.python.org/community/logos/" }, Ei = { title: "RabbitMQ", slug: "rabbitmq", get svg() {
  return fe + "RabbitMQ" + he + this.path + de;
}, path: "M23.035 9.601h-7.677a.956.956 0 01-.962-.962V.962a.956.956 0 00-.962-.956H10.56a.956.956 0 00-.962.956V8.64a.956.956 0 01-.962.962H5.762a.956.956 0 01-.961-.962V.962A.956.956 0 003.839 0H.959a.956.956 0 00-.956.962v22.076A.956.956 0 00.965 24h22.07a.956.956 0 00.962-.962V10.58a.956.956 0 00-.962-.98zm-3.86 8.152a1.437 1.437 0 01-1.437 1.443h-1.924a1.437 1.437 0 01-1.436-1.443v-1.917a1.437 1.437 0 011.436-1.443h1.924a1.437 1.437 0 011.437 1.443z", source: "https://www.rabbitmq.com", hex: "FF6600", guidelines: "https://www.rabbitmq.com/trademark-guidelines.html" }, $i = { title: "Redis", slug: "redis", get svg() {
  return fe + "Redis" + he + this.path + de;
}, path: "M22.71 13.145c-1.66 2.092-3.452 4.483-7.038 4.483-3.203 0-4.397-2.825-4.48-5.12.701 1.484 2.073 2.685 4.214 2.63 4.117-.133 6.94-3.852 6.94-7.239 0-4.05-3.022-6.972-8.268-6.972-3.752 0-8.4 1.428-11.455 3.685C2.59 6.937 3.885 9.958 4.35 9.626c2.648-1.904 4.748-3.13 6.784-3.744C8.12 9.244.886 17.05 0 18.425c.1 1.261 1.66 4.648 2.424 4.648.232 0 .431-.133.664-.365a100.49 100.49 0 0 0 5.54-6.765c.222 3.104 1.748 6.898 6.014 6.898 3.819 0 7.604-2.756 9.33-8.965.2-.764-.73-1.361-1.261-.73zm-4.349-5.013c0 1.959-1.926 2.922-3.685 2.922-.941 0-1.664-.247-2.235-.568 1.051-1.592 2.092-3.225 3.21-4.973 1.972.334 2.71 1.43 2.71 2.619z", source: "https://redis.io/brand-guidelines", hex: "FF4438", guidelines: "https://redis.io/brand-guidelines" }, ys = Symbol.for("yaml.alias"), fs = Symbol.for("yaml.document"), Ie = Symbol.for("yaml.map"), nn = Symbol.for("yaml.pair"), ye = Symbol.for("yaml.scalar"), Qe = Symbol.for("yaml.seq"), ie = Symbol.for("yaml.node.type"), We = (s) => !!s && typeof s == "object" && s[ie] === ys, Dt = (s) => !!s && typeof s == "object" && s[ie] === fs, dt = (s) => !!s && typeof s == "object" && s[ie] === Ie, W = (s) => !!s && typeof s == "object" && s[ie] === nn, V = (s) => !!s && typeof s == "object" && s[ie] === ye, pt = (s) => !!s && typeof s == "object" && s[ie] === Qe;
function G(s) {
  if (s && typeof s == "object")
    switch (s[ie]) {
      case Ie:
      case Qe:
        return !0;
    }
  return !1;
}
function Q(s) {
  if (s && typeof s == "object")
    switch (s[ie]) {
      case ys:
      case Ie:
      case ye:
      case Qe:
        return !0;
    }
  return !1;
}
const ln = (s) => (V(s) || G(s)) && !!s.anchor, $e = Symbol("break visit"), _i = Symbol("skip children"), ct = Symbol("remove node");
function Xe(s, e) {
  const t = Mi(e);
  Dt(s) ? Ue(null, s.contents, t, Object.freeze([s])) === ct && (s.contents = null) : Ue(null, s, t, Object.freeze([]));
}
Xe.BREAK = $e;
Xe.SKIP = _i;
Xe.REMOVE = ct;
function Ue(s, e, t, n) {
  const i = xi(s, e, t, n);
  if (Q(i) || W(i))
    return Bi(s, n, i), Ue(s, i, t, n);
  if (typeof i != "symbol") {
    if (G(e)) {
      n = Object.freeze(n.concat(e));
      for (let l = 0; l < e.items.length; ++l) {
        const o = Ue(l, e.items[l], t, n);
        if (typeof o == "number")
          l = o - 1;
        else {
          if (o === $e)
            return $e;
          o === ct && (e.items.splice(l, 1), l -= 1);
        }
      }
    } else if (W(e)) {
      n = Object.freeze(n.concat(e));
      const l = Ue("key", e.key, t, n);
      if (l === $e)
        return $e;
      l === ct && (e.key = null);
      const o = Ue("value", e.value, t, n);
      if (o === $e)
        return $e;
      o === ct && (e.value = null);
    }
  }
  return i;
}
function Mi(s) {
  return typeof s == "object" && (s.Collection || s.Node || s.Value) ? Object.assign({
    Alias: s.Node,
    Map: s.Node,
    Scalar: s.Node,
    Seq: s.Node
  }, s.Value && {
    Map: s.Value,
    Scalar: s.Value,
    Seq: s.Value
  }, s.Collection && {
    Map: s.Collection,
    Seq: s.Collection
  }, s) : s;
}
function xi(s, e, t, n) {
  if (typeof t == "function")
    return t(s, e, n);
  if (dt(e))
    return t.Map?.(s, e, n);
  if (pt(e))
    return t.Seq?.(s, e, n);
  if (W(e))
    return t.Pair?.(s, e, n);
  if (V(e))
    return t.Scalar?.(s, e, n);
  if (We(e))
    return t.Alias?.(s, e, n);
}
function Bi(s, e, t) {
  const n = e[e.length - 1];
  if (G(n))
    n.items[s] = t;
  else if (W(n))
    s === "key" ? n.key = t : n.value = t;
  else if (Dt(n))
    n.contents = t;
  else {
    const i = We(n) ? "alias" : "scalar";
    throw new Error(`Cannot replace node with ${i} parent`);
  }
}
const Pi = {
  "!": "%21",
  ",": "%2C",
  "[": "%5B",
  "]": "%5D",
  "{": "%7B",
  "}": "%7D"
}, ji = (s) => s.replace(/[!,[\]{}]/g, (e) => Pi[e]);
class ee {
  constructor(e, t) {
    this.docStart = null, this.docEnd = !1, this.yaml = Object.assign({}, ee.defaultYaml, e), this.tags = Object.assign({}, ee.defaultTags, t);
  }
  clone() {
    const e = new ee(this.yaml, this.tags);
    return e.docStart = this.docStart, e;
  }
  /**
   * During parsing, get a Directives instance for the current document and
   * update the stream state according to the current version's spec.
   */
  atDocument() {
    const e = new ee(this.yaml, this.tags);
    switch (this.yaml.version) {
      case "1.1":
        this.atNextDocument = !0;
        break;
      case "1.2":
        this.atNextDocument = !1, this.yaml = {
          explicit: ee.defaultYaml.explicit,
          version: "1.2"
        }, this.tags = Object.assign({}, ee.defaultTags);
        break;
    }
    return e;
  }
  /**
   * @param onError - May be called even if the action was successful
   * @returns `true` on success
   */
  add(e, t) {
    this.atNextDocument && (this.yaml = { explicit: ee.defaultYaml.explicit, version: "1.1" }, this.tags = Object.assign({}, ee.defaultTags), this.atNextDocument = !1);
    const n = e.trim().split(/[ \t]+/), i = n.shift();
    switch (i) {
      case "%TAG": {
        if (n.length !== 2 && (t(0, "%TAG directive should contain exactly two parts"), n.length < 2))
          return !1;
        const [l, o] = n;
        return this.tags[l] = o, !0;
      }
      case "%YAML": {
        if (this.yaml.explicit = !0, n.length !== 1)
          return t(0, "%YAML directive should contain exactly one part"), !1;
        const [l] = n;
        if (l === "1.1" || l === "1.2")
          return this.yaml.version = l, !0;
        {
          const o = /^\d+\.\d+$/.test(l);
          return t(6, `Unsupported YAML version ${l}`, o), !1;
        }
      }
      default:
        return t(0, `Unknown directive ${i}`, !0), !1;
    }
  }
  /**
   * Resolves a tag, matching handles to those defined in %TAG directives.
   *
   * @returns Resolved tag, which may also be the non-specific tag `'!'` or a
   *   `'!local'` tag, or `null` if unresolvable.
   */
  tagName(e, t) {
    if (e === "!")
      return "!";
    if (e[0] !== "!")
      return t(`Not a valid tag: ${e}`), null;
    if (e[1] === "<") {
      const o = e.slice(2, -1);
      return o === "!" || o === "!!" ? (t(`Verbatim tags aren't resolved, so ${e} is invalid.`), null) : (e[e.length - 1] !== ">" && t("Verbatim tags must end with a >"), o);
    }
    const [, n, i] = e.match(/^(.*!)([^!]*)$/s);
    i || t(`The ${e} tag has no suffix`);
    const l = this.tags[n];
    if (l)
      try {
        return l + decodeURIComponent(i);
      } catch (o) {
        return t(String(o)), null;
      }
    return n === "!" ? e : (t(`Could not resolve tag: ${e}`), null);
  }
  /**
   * Given a fully resolved tag, returns its printable string form,
   * taking into account current tag prefixes and defaults.
   */
  tagString(e) {
    for (const [t, n] of Object.entries(this.tags))
      if (e.startsWith(n))
        return t + ji(e.substring(n.length));
    return e[0] === "!" ? e : `!<${e}>`;
  }
  toString(e) {
    const t = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [], n = Object.entries(this.tags);
    let i;
    if (e && n.length > 0 && Q(e.contents)) {
      const l = {};
      Xe(e.contents, (o, a) => {
        Q(a) && a.tag && (l[a.tag] = !0);
      }), i = Object.keys(l);
    } else
      i = [];
    for (const [l, o] of n)
      l === "!!" && o === "tag:yaml.org,2002:" || (!e || i.some((a) => a.startsWith(o))) && t.push(`%TAG ${l} ${o}`);
    return t.join(`
`);
  }
}
ee.defaultYaml = { explicit: !1, version: "1.2" };
ee.defaultTags = { "!!": "tag:yaml.org,2002:" };
function on(s) {
  if (/[\x00-\x19\s,[\]{}]/.test(s)) {
    const t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(s)}`;
    throw new Error(t);
  }
  return !0;
}
function an(s) {
  const e = /* @__PURE__ */ new Set();
  return Xe(s, {
    Value(t, n) {
      n.anchor && e.add(n.anchor);
    }
  }), e;
}
function rn(s, e) {
  for (let t = 1; ; ++t) {
    const n = `${s}${t}`;
    if (!e.has(n))
      return n;
  }
}
function Di(s, e) {
  const t = [], n = /* @__PURE__ */ new Map();
  let i = null;
  return {
    onAnchor: (l) => {
      t.push(l), i ?? (i = an(s));
      const o = rn(e, i);
      return i.add(o), o;
    },
    /**
     * With circular references, the source node is only resolved after all
     * of its child nodes are. This is why anchors are set only after all of
     * the nodes have been created.
     */
    setAnchors: () => {
      for (const l of t) {
        const o = n.get(l);
        if (typeof o == "object" && o.anchor && (V(o.node) || G(o.node)))
          o.node.anchor = o.anchor;
        else {
          const a = new Error("Failed to resolve repeated object (this should not happen)");
          throw a.source = l, a;
        }
      }
    },
    sourceObjects: n
  };
}
function Fe(s, e, t, n) {
  if (n && typeof n == "object")
    if (Array.isArray(n))
      for (let i = 0, l = n.length; i < l; ++i) {
        const o = n[i], a = Fe(s, n, String(i), o);
        a === void 0 ? delete n[i] : a !== o && (n[i] = a);
      }
    else if (n instanceof Map)
      for (const i of Array.from(n.keys())) {
        const l = n.get(i), o = Fe(s, n, i, l);
        o === void 0 ? n.delete(i) : o !== l && n.set(i, o);
      }
    else if (n instanceof Set)
      for (const i of Array.from(n)) {
        const l = Fe(s, n, i, i);
        l === void 0 ? n.delete(i) : l !== i && (n.delete(i), n.add(l));
      }
    else
      for (const [i, l] of Object.entries(n)) {
        const o = Fe(s, n, i, l);
        o === void 0 ? delete n[i] : o !== l && (n[i] = o);
      }
  return s.call(e, t, n);
}
function ne(s, e, t) {
  if (Array.isArray(s))
    return s.map((n, i) => ne(n, String(i), t));
  if (s && typeof s.toJSON == "function") {
    if (!t || !ln(s))
      return s.toJSON(e, t);
    const n = { aliasCount: 0, count: 1, res: void 0 };
    t.anchors.set(s, n), t.onCreate = (l) => {
      n.res = l, delete t.onCreate;
    };
    const i = s.toJSON(e, t);
    return t.onCreate && t.onCreate(i), i;
  }
  return typeof s == "bigint" && !t?.keep ? Number(s) : s;
}
class vs {
  constructor(e) {
    Object.defineProperty(this, ie, { value: e });
  }
  /** Create a copy of this node.  */
  clone() {
    const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
    return this.range && (e.range = this.range.slice()), e;
  }
  /** A plain JavaScript representation of this node. */
  toJS(e, { mapAsMap: t, maxAliasCount: n, onAnchor: i, reviver: l } = {}) {
    if (!Dt(e))
      throw new TypeError("A document argument is required");
    const o = {
      anchors: /* @__PURE__ */ new Map(),
      doc: e,
      keep: !0,
      mapAsMap: t === !0,
      mapKeyWarned: !1,
      maxAliasCount: typeof n == "number" ? n : 100
    }, a = ne(this, "", o);
    if (typeof i == "function")
      for (const { count: r, res: u } of o.anchors.values())
        i(u, r);
    return typeof l == "function" ? Fe(l, { "": a }, "", a) : a;
  }
}
class bs extends vs {
  constructor(e) {
    super(ys), this.source = e, Object.defineProperty(this, "tag", {
      set() {
        throw new Error("Alias nodes cannot have tags");
      }
    });
  }
  /**
   * Resolve the value of this alias within `doc`, finding the last
   * instance of the `source` anchor before this node.
   */
  resolve(e, t) {
    if (t?.maxAliasCount === 0)
      throw new ReferenceError("Alias resolution is disabled");
    let n;
    t?.aliasResolveCache ? n = t.aliasResolveCache : (n = [], Xe(e, {
      Node: (l, o) => {
        (We(o) || ln(o)) && n.push(o);
      }
    }), t && (t.aliasResolveCache = n));
    let i;
    for (const l of n) {
      if (l === this)
        break;
      l.anchor === this.source && (i = l);
    }
    if (i && t) {
      const { anchors: l, doc: o, maxAliasCount: a } = t;
      let r = l.get(i);
      if (r || (ne(i, null, t), r = l.get(i)), r?.res === void 0) {
        const u = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(u);
      }
      if (a >= 0 && (r.count += 1, r.aliasCount === 0 && (r.aliasCount = _t(o, i, l)), r.count * r.aliasCount > a)) {
        const u = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(u);
      }
    }
    return i;
  }
  toJSON(e, t) {
    if (!t)
      return { source: this.source };
    const n = this.resolve(t.doc, t);
    if (!n) {
      const i = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
      throw new ReferenceError(i);
    }
    return t.anchors.get(n).res;
  }
  toString(e, t, n) {
    const i = `*${this.source}`;
    if (e) {
      if (on(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
        const l = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new Error(l);
      }
      if (e.implicitKey)
        return `${i} `;
    }
    return i;
  }
}
function _t(s, e, t) {
  if (We(e)) {
    const n = e.resolve(s), i = t && n && t.get(n);
    return i ? i.count * i.aliasCount : 0;
  } else if (G(e)) {
    let n = 0;
    for (const i of e.items) {
      const l = _t(s, i, t);
      l > n && (n = l);
    }
    return n;
  } else if (W(e)) {
    const n = _t(s, e.key, t), i = _t(s, e.value, t);
    return Math.max(n, i);
  }
  return 1;
}
const cn = (s) => !s || typeof s != "function" && typeof s != "object";
class M extends vs {
  constructor(e) {
    super(ye), this.value = e;
  }
  toJSON(e, t) {
    return t?.keep ? this.value : ne(this.value, e, t);
  }
  toString() {
    return String(this.value);
  }
}
M.BLOCK_FOLDED = "BLOCK_FOLDED";
M.BLOCK_LITERAL = "BLOCK_LITERAL";
M.PLAIN = "PLAIN";
M.QUOTE_DOUBLE = "QUOTE_DOUBLE";
M.QUOTE_SINGLE = "QUOTE_SINGLE";
const Ki = "tag:yaml.org,2002:";
function Ri(s, e, t) {
  if (e) {
    const n = t.filter((l) => l.tag === e), i = n.find((l) => !l.format) ?? n[0];
    if (!i)
      throw new Error(`Tag ${e} not found`);
    return i;
  }
  return t.find((n) => n.identify?.(s) && !n.format);
}
function ft(s, e, t) {
  if (Dt(s) && (s = s.contents), Q(s))
    return s;
  if (W(s)) {
    const h = t.schema[Ie].createNode?.(t.schema, null, t);
    return h.items.push(s), h;
  }
  (s instanceof String || s instanceof Number || s instanceof Boolean || typeof BigInt < "u" && s instanceof BigInt) && (s = s.valueOf());
  const { aliasDuplicateObjects: n, onAnchor: i, onTagObj: l, schema: o, sourceObjects: a } = t;
  let r;
  if (n && s && typeof s == "object") {
    if (r = a.get(s), r)
      return r.anchor ?? (r.anchor = i(s)), new bs(r.anchor);
    r = { anchor: null, node: null }, a.set(s, r);
  }
  e?.startsWith("!!") && (e = Ki + e.slice(2));
  let u = Ri(s, e, o.tags);
  if (!u) {
    if (s && typeof s.toJSON == "function" && (s = s.toJSON()), !s || typeof s != "object") {
      const h = new M(s);
      return r && (r.node = h), h;
    }
    u = s instanceof Map ? o[Ie] : Symbol.iterator in Object(s) ? o[Qe] : o[Ie];
  }
  l && (l(u), delete t.onTagObj);
  const g = u?.createNode ? u.createNode(t.schema, s, t) : typeof u?.nodeClass?.from == "function" ? u.nodeClass.from(t.schema, s, t) : new M(s);
  return e ? g.tag = e : u.default || (g.tag = u.tag), r && (r.node = g), g;
}
function Bt(s, e, t) {
  let n = t;
  for (let i = e.length - 1; i >= 0; --i) {
    const l = e[i];
    if (typeof l == "number" && Number.isInteger(l) && l >= 0) {
      const o = [];
      o[l] = n, n = o;
    } else
      n = /* @__PURE__ */ new Map([[l, n]]);
  }
  return ft(n, void 0, {
    aliasDuplicateObjects: !1,
    keepUndefined: !1,
    onAnchor: () => {
      throw new Error("This should not happen, please report a bug.");
    },
    schema: s,
    sourceObjects: /* @__PURE__ */ new Map()
  });
}
const at = (s) => s == null || typeof s == "object" && !!s[Symbol.iterator]().next().done;
class un extends vs {
  constructor(e, t) {
    super(e), Object.defineProperty(this, "schema", {
      value: t,
      configurable: !0,
      enumerable: !1,
      writable: !0
    });
  }
  /**
   * Create a copy of this collection.
   *
   * @param schema - If defined, overwrites the original's schema
   */
  clone(e) {
    const t = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
    return e && (t.schema = e), t.items = t.items.map((n) => Q(n) || W(n) ? n.clone(e) : n), this.range && (t.range = this.range.slice()), t;
  }
  /**
   * Adds a value to the collection. For `!!map` and `!!omap` the value must
   * be a Pair instance or a `{ key, value }` object, which may not have a key
   * that already exists in the map.
   */
  addIn(e, t) {
    if (at(e))
      this.add(t);
    else {
      const [n, ...i] = e, l = this.get(n, !0);
      if (G(l))
        l.addIn(i, t);
      else if (l === void 0 && this.schema)
        this.set(n, Bt(this.schema, i, t));
      else
        throw new Error(`Expected YAML collection at ${n}. Remaining path: ${i}`);
    }
  }
  /**
   * Removes a value from the collection.
   * @returns `true` if the item was found and removed.
   */
  deleteIn(e) {
    const [t, ...n] = e;
    if (n.length === 0)
      return this.delete(t);
    const i = this.get(t, !0);
    if (G(i))
      return i.deleteIn(n);
    throw new Error(`Expected YAML collection at ${t}. Remaining path: ${n}`);
  }
  /**
   * Returns item at `key`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  getIn(e, t) {
    const [n, ...i] = e, l = this.get(n, !0);
    return i.length === 0 ? !t && V(l) ? l.value : l : G(l) ? l.getIn(i, t) : void 0;
  }
  hasAllNullValues(e) {
    return this.items.every((t) => {
      if (!W(t))
        return !1;
      const n = t.value;
      return n == null || e && V(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
    });
  }
  /**
   * Checks if the collection includes a value with the key `key`.
   */
  hasIn(e) {
    const [t, ...n] = e;
    if (n.length === 0)
      return this.has(t);
    const i = this.get(t, !0);
    return G(i) ? i.hasIn(n) : !1;
  }
  /**
   * Sets a value in this collection. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  setIn(e, t) {
    const [n, ...i] = e;
    if (i.length === 0)
      this.set(n, t);
    else {
      const l = this.get(n, !0);
      if (G(l))
        l.setIn(i, t);
      else if (l === void 0 && this.schema)
        this.set(n, Bt(this.schema, i, t));
      else
        throw new Error(`Expected YAML collection at ${n}. Remaining path: ${i}`);
    }
  }
}
const qi = (s) => s.replace(/^(?!$)(?: $)?/gm, "#");
function we(s, e) {
  return /^\n+$/.test(s) ? s.substring(1) : e ? s.replace(/^(?! *$)/gm, e) : s;
}
const Me = (s, e, t) => s.endsWith(`
`) ? we(t, e) : t.includes(`
`) ? `
` + we(t, e) : (s.endsWith(" ") ? "" : " ") + t, fn = "flow", hs = "block", Mt = "quoted";
function Kt(s, e, t = "flow", { indentAtStart: n, lineWidth: i = 80, minContentWidth: l = 20, onFold: o, onOverflow: a } = {}) {
  if (!i || i < 0)
    return s;
  i < l && (l = 0);
  const r = Math.max(1 + l, 1 + i - e.length);
  if (s.length <= r)
    return s;
  const u = [], g = {};
  let h = i - e.length;
  typeof n == "number" && (n > i - Math.max(2, l) ? u.push(0) : h = i - n);
  let d, b, S = !1, p = -1, v = -1, A = -1;
  t === hs && (p = Hs(s, p, e.length), p !== -1 && (h = p + r));
  for (let L; L = s[p += 1]; ) {
    if (t === Mt && L === "\\") {
      switch (v = p, s[p + 1]) {
        case "x":
          p += 3;
          break;
        case "u":
          p += 5;
          break;
        case "U":
          p += 9;
          break;
        default:
          p += 1;
      }
      A = p;
    }
    if (L === `
`)
      t === hs && (p = Hs(s, p, e.length)), h = p + e.length + r, d = void 0;
    else {
      if (L === " " && b && b !== " " && b !== `
` && b !== "	") {
        const _ = s[p + 1];
        _ && _ !== " " && _ !== `
` && _ !== "	" && (d = p);
      }
      if (p >= h)
        if (d)
          u.push(d), h = d + r, d = void 0;
        else if (t === Mt) {
          for (; b === " " || b === "	"; )
            b = L, L = s[p += 1], S = !0;
          const _ = p > A + 1 ? p - 2 : v - 1;
          if (g[_])
            return s;
          u.push(_), g[_] = !0, h = _ + r, d = void 0;
        } else
          S = !0;
    }
    b = L;
  }
  if (S && a && a(), u.length === 0)
    return s;
  o && o();
  let O = s.slice(0, u[0]);
  for (let L = 0; L < u.length; ++L) {
    const _ = u[L], T = u[L + 1] || s.length;
    _ === 0 ? O = `
${e}${s.slice(0, T)}` : (t === Mt && g[_] && (O += `${s[_]}\\`), O += `
${e}${s.slice(_ + 1, T)}`);
  }
  return O;
}
function Hs(s, e, t) {
  let n = e, i = e + 1, l = s[i];
  for (; l === " " || l === "	"; )
    if (e < i + t)
      l = s[++e];
    else {
      do
        l = s[++e];
      while (l && l !== `
`);
      n = e, i = e + 1, l = s[i];
    }
  return n;
}
const Rt = (s, e) => ({
  indentAtStart: e ? s.indent.length : s.indentAtStart,
  lineWidth: s.options.lineWidth,
  minContentWidth: s.options.minContentWidth
}), qt = (s) => /^(%|---|\.\.\.)/m.test(s);
function Vi(s, e, t) {
  if (!e || e < 0)
    return !1;
  const n = e - t, i = s.length;
  if (i <= n)
    return !1;
  for (let l = 0, o = 0; l < i; ++l)
    if (s[l] === `
`) {
      if (l - o > n)
        return !0;
      if (o = l + 1, i - o <= n)
        return !1;
    }
  return !0;
}
function ut(s, e) {
  const t = JSON.stringify(s);
  if (e.options.doubleQuotedAsJSON)
    return t;
  const { implicitKey: n } = e, i = e.options.doubleQuotedMinMultiLineLength, l = e.indent || (qt(s) ? "  " : "");
  let o = "", a = 0;
  for (let r = 0, u = t[r]; u; u = t[++r])
    if (u === " " && t[r + 1] === "\\" && t[r + 2] === "n" && (o += t.slice(a, r) + "\\ ", r += 1, a = r, u = "\\"), u === "\\")
      switch (t[r + 1]) {
        case "u":
          {
            o += t.slice(a, r);
            const g = t.substr(r + 2, 4);
            switch (g) {
              case "0000":
                o += "\\0";
                break;
              case "0007":
                o += "\\a";
                break;
              case "000b":
                o += "\\v";
                break;
              case "001b":
                o += "\\e";
                break;
              case "0085":
                o += "\\N";
                break;
              case "00a0":
                o += "\\_";
                break;
              case "2028":
                o += "\\L";
                break;
              case "2029":
                o += "\\P";
                break;
              default:
                g.substr(0, 2) === "00" ? o += "\\x" + g.substr(2) : o += t.substr(r, 6);
            }
            r += 5, a = r + 1;
          }
          break;
        case "n":
          if (n || t[r + 2] === '"' || t.length < i)
            r += 1;
          else {
            for (o += t.slice(a, r) + `

`; t[r + 2] === "\\" && t[r + 3] === "n" && t[r + 4] !== '"'; )
              o += `
`, r += 2;
            o += l, t[r + 2] === " " && (o += "\\"), r += 1, a = r + 1;
          }
          break;
        default:
          r += 1;
      }
  return o = a ? o + t.slice(a) : t, n ? o : Kt(o, l, Mt, Rt(e, !1));
}
function ds(s, e) {
  if (e.options.singleQuote === !1 || e.implicitKey && s.includes(`
`) || /[ \t]\n|\n[ \t]/.test(s))
    return ut(s, e);
  const t = e.indent || (qt(s) ? "  " : ""), n = "'" + s.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
  return e.implicitKey ? n : Kt(n, t, fn, Rt(e, !1));
}
function ze(s, e) {
  const { singleQuote: t } = e.options;
  let n;
  if (t === !1)
    n = ut;
  else {
    const i = s.includes('"'), l = s.includes("'");
    i && !l ? n = ds : l && !i ? n = ut : n = t ? ds : ut;
  }
  return n(s, e);
}
let ps;
try {
  ps = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
} catch {
  ps = /\n+(?!\n|$)/g;
}
function xt({ comment: s, type: e, value: t }, n, i, l) {
  const { blockQuote: o, commentString: a, lineWidth: r } = n.options;
  if (!o || /\n[\t ]+$/.test(t))
    return ze(t, n);
  const u = n.indent || (n.forceBlockIndent || qt(t) ? "  " : ""), g = o === "literal" ? !0 : o === "folded" || e === M.BLOCK_FOLDED ? !1 : e === M.BLOCK_LITERAL ? !0 : !Vi(t, r, u.length);
  if (!t)
    return g ? `|
` : `>
`;
  let h, d;
  for (d = t.length; d > 0; --d) {
    const T = t[d - 1];
    if (T !== `
` && T !== "	" && T !== " ")
      break;
  }
  let b = t.substring(d);
  const S = b.indexOf(`
`);
  S === -1 ? h = "-" : t === b || S !== b.length - 1 ? (h = "+", l && l()) : h = "", b && (t = t.slice(0, -b.length), b[b.length - 1] === `
` && (b = b.slice(0, -1)), b = b.replace(ps, `$&${u}`));
  let p = !1, v, A = -1;
  for (v = 0; v < t.length; ++v) {
    const T = t[v];
    if (T === " ")
      p = !0;
    else if (T === `
`)
      A = v;
    else
      break;
  }
  let O = t.substring(0, A < v ? A + 1 : v);
  O && (t = t.substring(O.length), O = O.replace(/\n+/g, `$&${u}`));
  let _ = (p ? u ? "2" : "1" : "") + h;
  if (s && (_ += " " + a(s.replace(/ ?[\r\n]+/g, " ")), i && i()), !g) {
    const T = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${u}`);
    let $ = !1;
    const K = Rt(n, !0);
    o !== "folded" && e !== M.BLOCK_FOLDED && (K.onOverflow = () => {
      $ = !0;
    });
    const C = Kt(`${O}${T}${b}`, u, hs, K);
    if (!$)
      return `>${_}
${u}${C}`;
  }
  return t = t.replace(/\n+/g, `$&${u}`), `|${_}
${u}${O}${t}${b}`;
}
function Ui(s, e, t, n) {
  const { type: i, value: l } = s, { actualString: o, implicitKey: a, indent: r, indentStep: u, inFlow: g } = e;
  if (a && l.includes(`
`) || g && /[[\]{},]/.test(l))
    return ze(l, e);
  if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(l))
    return a || g || !l.includes(`
`) ? ze(l, e) : xt(s, e, t, n);
  if (!a && !g && i !== M.PLAIN && l.includes(`
`))
    return xt(s, e, t, n);
  if (qt(l)) {
    if (r === "")
      return e.forceBlockIndent = !0, xt(s, e, t, n);
    if (a && r === u)
      return ze(l, e);
  }
  const h = l.replace(/\n+/g, `$&
${r}`);
  if (o) {
    const d = (p) => p.default && p.tag !== "tag:yaml.org,2002:str" && p.test?.test(h), { compat: b, tags: S } = e.doc.schema;
    if (S.some(d) || b?.some(d))
      return ze(l, e);
  }
  return a ? h : Kt(h, r, fn, Rt(e, !1));
}
function ks(s, e, t, n) {
  const { implicitKey: i, inFlow: l } = e, o = typeof s.value == "string" ? s : Object.assign({}, s, { value: String(s.value) });
  let { type: a } = s;
  a !== M.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value) && (a = M.QUOTE_DOUBLE);
  const r = (g) => {
    switch (g) {
      case M.BLOCK_FOLDED:
      case M.BLOCK_LITERAL:
        return i || l ? ze(o.value, e) : xt(o, e, t, n);
      case M.QUOTE_DOUBLE:
        return ut(o.value, e);
      case M.QUOTE_SINGLE:
        return ds(o.value, e);
      case M.PLAIN:
        return Ui(o, e, t, n);
      default:
        return null;
    }
  };
  let u = r(a);
  if (u === null) {
    const { defaultKeyType: g, defaultStringType: h } = e.options, d = i && g || h;
    if (u = r(d), u === null)
      throw new Error(`Unsupported default string type ${d}`);
  }
  return u;
}
function hn(s, e) {
  const t = Object.assign({
    blockQuote: !0,
    commentString: qi,
    defaultKeyType: null,
    defaultStringType: "PLAIN",
    directives: null,
    doubleQuotedAsJSON: !1,
    doubleQuotedMinMultiLineLength: 40,
    falseStr: "false",
    flowCollectionPadding: !0,
    indentSeq: !0,
    lineWidth: 80,
    minContentWidth: 20,
    nullStr: "null",
    simpleKeys: !1,
    singleQuote: null,
    trailingComma: !1,
    trueStr: "true",
    verifyAliasOrder: !0
  }, s.schema.toStringOptions, e);
  let n;
  switch (t.collectionStyle) {
    case "block":
      n = !1;
      break;
    case "flow":
      n = !0;
      break;
    default:
      n = null;
  }
  return {
    anchors: /* @__PURE__ */ new Set(),
    doc: s,
    flowCollectionPadding: t.flowCollectionPadding ? " " : "",
    indent: "",
    indentStep: typeof t.indent == "number" ? " ".repeat(t.indent) : "  ",
    inFlow: n,
    options: t
  };
}
function Fi(s, e) {
  if (e.tag) {
    const i = s.filter((l) => l.tag === e.tag);
    if (i.length > 0)
      return i.find((l) => l.format === e.format) ?? i[0];
  }
  let t, n;
  if (V(e)) {
    n = e.value;
    let i = s.filter((l) => l.identify?.(n));
    if (i.length > 1) {
      const l = i.filter((o) => o.test);
      l.length > 0 && (i = l);
    }
    t = i.find((l) => l.format === e.format) ?? i.find((l) => !l.format);
  } else
    n = e, t = s.find((i) => i.nodeClass && n instanceof i.nodeClass);
  if (!t) {
    const i = n?.constructor?.name ?? (n === null ? "null" : typeof n);
    throw new Error(`Tag not resolved for ${i} value`);
  }
  return t;
}
function zi(s, e, { anchors: t, doc: n }) {
  if (!n.directives)
    return "";
  const i = [], l = (V(s) || G(s)) && s.anchor;
  l && on(l) && (t.add(l), i.push(`&${l}`));
  const o = s.tag ?? (e.default ? null : e.tag);
  return o && i.push(n.directives.tagString(o)), i.join(" ");
}
function Ye(s, e, t, n) {
  if (W(s))
    return s.toString(e, t, n);
  if (We(s)) {
    if (e.doc.directives)
      return s.toString(e);
    if (e.resolvedAliases?.has(s))
      throw new TypeError("Cannot stringify circular structure without alias nodes");
    e.resolvedAliases ? e.resolvedAliases.add(s) : e.resolvedAliases = /* @__PURE__ */ new Set([s]), s = s.resolve(e.doc);
  }
  let i;
  const l = Q(s) ? s : e.doc.createNode(s, { onTagObj: (r) => i = r });
  i ?? (i = Fi(e.doc.schema.tags, l));
  const o = zi(l, i, e);
  o.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + o.length + 1);
  const a = typeof i.stringify == "function" ? i.stringify(l, e, t, n) : V(l) ? ks(l, e, t, n) : l.toString(e, t, n);
  return o ? V(l) || a[0] === "{" || a[0] === "[" ? `${o} ${a}` : `${o}
${e.indent}${a}` : a;
}
function Hi({ key: s, value: e }, t, n, i) {
  const { allNullValues: l, doc: o, indent: a, indentStep: r, options: { commentString: u, indentSeq: g, simpleKeys: h } } = t;
  let d = Q(s) && s.comment || null;
  if (h) {
    if (d)
      throw new Error("With simple keys, key nodes cannot have comments");
    if (G(s) || !Q(s) && typeof s == "object") {
      const K = "With simple keys, collection cannot be used as a key value";
      throw new Error(K);
    }
  }
  let b = !h && (!s || d && e == null && !t.inFlow || G(s) || (V(s) ? s.type === M.BLOCK_FOLDED || s.type === M.BLOCK_LITERAL : typeof s == "object"));
  t = Object.assign({}, t, {
    allNullValues: !1,
    implicitKey: !b && (h || !l),
    indent: a + r
  });
  let S = !1, p = !1, v = Ye(s, t, () => S = !0, () => p = !0);
  if (!b && !t.inFlow && v.length > 1024) {
    if (h)
      throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
    b = !0;
  }
  if (t.inFlow) {
    if (l || e == null)
      return S && n && n(), v === "" ? "?" : b ? `? ${v}` : v;
  } else if (l && !h || e == null && b)
    return v = `? ${v}`, d && !S ? v += Me(v, t.indent, u(d)) : p && i && i(), v;
  S && (d = null), b ? (d && (v += Me(v, t.indent, u(d))), v = `? ${v}
${a}:`) : (v = `${v}:`, d && (v += Me(v, t.indent, u(d))));
  let A, O, L;
  Q(e) ? (A = !!e.spaceBefore, O = e.commentBefore, L = e.comment) : (A = !1, O = null, L = null, e && typeof e == "object" && (e = o.createNode(e))), t.implicitKey = !1, !b && !d && V(e) && (t.indentAtStart = v.length + 1), p = !1, !g && r.length >= 2 && !t.inFlow && !b && pt(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
  let _ = !1;
  const T = Ye(e, t, () => _ = !0, () => p = !0);
  let $ = " ";
  if (d || A || O) {
    if ($ = A ? `
` : "", O) {
      const K = u(O);
      $ += `
${we(K, t.indent)}`;
    }
    T === "" && !t.inFlow ? $ === `
` && L && ($ = `

`) : $ += `
${t.indent}`;
  } else if (!b && G(e)) {
    const K = T[0], C = T.indexOf(`
`), H = C !== -1, le = t.inFlow ?? e.flow ?? e.items.length === 0;
    if (H || !le) {
      let E = !1;
      if (H && (K === "&" || K === "!")) {
        let F = T.indexOf(" ");
        K === "&" && F !== -1 && F < C && T[F + 1] === "!" && (F = T.indexOf(" ", F + 1)), (F === -1 || C < F) && (E = !0);
      }
      E || ($ = `
${t.indent}`);
    }
  } else (T === "" || T[0] === `
`) && ($ = "");
  return v += $ + T, t.inFlow ? _ && n && n() : L && !_ ? v += Me(v, t.indent, u(L)) : p && i && i(), v;
}
function dn(s, e) {
  (s === "debug" || s === "warn") && console.warn(e);
}
const Ot = "<<", Se = {
  identify: (s) => s === Ot || typeof s == "symbol" && s.description === Ot,
  default: "key",
  tag: "tag:yaml.org,2002:merge",
  test: /^<<$/,
  resolve: () => Object.assign(new M(Symbol(Ot)), {
    addToJSMap: pn
  }),
  stringify: () => Ot
}, Ji = (s, e) => (Se.identify(e) || V(e) && (!e.type || e.type === M.PLAIN) && Se.identify(e.value)) && s?.doc.schema.tags.some((t) => t.tag === Se.tag && t.default);
function pn(s, e, t) {
  const n = mn(s, t);
  if (pt(n))
    for (const i of n.items)
      ls(s, e, i);
  else if (Array.isArray(n))
    for (const i of n)
      ls(s, e, i);
  else
    ls(s, e, n);
}
function ls(s, e, t) {
  const n = mn(s, t);
  if (!dt(n))
    throw new Error("Merge sources must be maps or map aliases");
  const i = n.toJSON(null, s, Map);
  for (const [l, o] of i)
    e instanceof Map ? e.has(l) || e.set(l, o) : e instanceof Set ? e.add(l) : Object.prototype.hasOwnProperty.call(e, l) || Object.defineProperty(e, l, {
      value: o,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  return e;
}
function mn(s, e) {
  return s && We(e) ? e.resolve(s.doc, s) : e;
}
function gn(s, e, { key: t, value: n }) {
  if (Q(t) && t.addToJSMap)
    t.addToJSMap(s, e, n);
  else if (Ji(s, t))
    pn(s, e, n);
  else {
    const i = ne(t, "", s);
    if (e instanceof Map)
      e.set(i, ne(n, i, s));
    else if (e instanceof Set)
      e.add(i);
    else {
      const l = Yi(t, i, s), o = ne(n, l, s);
      l in e ? Object.defineProperty(e, l, {
        value: o,
        writable: !0,
        enumerable: !0,
        configurable: !0
      }) : e[l] = o;
    }
  }
  return e;
}
function Yi(s, e, t) {
  if (e === null)
    return "";
  if (typeof e != "object")
    return String(e);
  if (Q(s) && t?.doc) {
    const n = hn(t.doc, {});
    n.anchors = /* @__PURE__ */ new Set();
    for (const l of t.anchors.keys())
      n.anchors.add(l.anchor);
    n.inFlow = !0, n.inStringifyKey = !0;
    const i = s.toString(n);
    if (!t.mapKeyWarned) {
      let l = JSON.stringify(i);
      l.length > 40 && (l = l.substring(0, 36) + '..."'), dn(t.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${l}. Set mapAsMap: true to use object keys.`), t.mapKeyWarned = !0;
    }
    return i;
  }
  return JSON.stringify(e);
}
function ws(s, e, t) {
  const n = ft(s, void 0, t), i = ft(e, void 0, t);
  return new te(n, i);
}
class te {
  constructor(e, t = null) {
    Object.defineProperty(this, ie, { value: nn }), this.key = e, this.value = t;
  }
  clone(e) {
    let { key: t, value: n } = this;
    return Q(t) && (t = t.clone(e)), Q(n) && (n = n.clone(e)), new te(t, n);
  }
  toJSON(e, t) {
    const n = t?.mapAsMap ? /* @__PURE__ */ new Map() : {};
    return gn(t, n, this);
  }
  toString(e, t, n) {
    return e?.doc ? Hi(this, e, t, n) : JSON.stringify(this);
  }
}
function yn(s, e, t) {
  return (e.inFlow ?? s.flow ? Qi : Gi)(s, e, t);
}
function Gi({ comment: s, items: e }, t, { blockItemPrefix: n, flowChars: i, itemIndent: l, onChompKeep: o, onComment: a }) {
  const { indent: r, options: { commentString: u } } = t, g = Object.assign({}, t, { indent: l, type: null });
  let h = !1;
  const d = [];
  for (let S = 0; S < e.length; ++S) {
    const p = e[S];
    let v = null;
    if (Q(p))
      !h && p.spaceBefore && d.push(""), Pt(t, d, p.commentBefore, h), p.comment && (v = p.comment);
    else if (W(p)) {
      const O = Q(p.key) ? p.key : null;
      O && (!h && O.spaceBefore && d.push(""), Pt(t, d, O.commentBefore, h));
    }
    h = !1;
    let A = Ye(p, g, () => v = null, () => h = !0);
    v && (A += Me(A, l, u(v))), h && v && (h = !1), d.push(n + A);
  }
  let b;
  if (d.length === 0)
    b = i.start + i.end;
  else {
    b = d[0];
    for (let S = 1; S < d.length; ++S) {
      const p = d[S];
      b += p ? `
${r}${p}` : `
`;
    }
  }
  return s ? (b += `
` + we(u(s), r), a && a()) : h && o && o(), b;
}
function Qi({ items: s }, e, { flowChars: t, itemIndent: n }) {
  const { indent: i, indentStep: l, flowCollectionPadding: o, options: { commentString: a } } = e;
  n += l;
  const r = Object.assign({}, e, {
    indent: n,
    inFlow: !0,
    type: null
  });
  let u = !1, g = 0;
  const h = [];
  for (let S = 0; S < s.length; ++S) {
    const p = s[S];
    let v = null;
    if (Q(p))
      p.spaceBefore && h.push(""), Pt(e, h, p.commentBefore, !1), p.comment && (v = p.comment);
    else if (W(p)) {
      const O = Q(p.key) ? p.key : null;
      O && (O.spaceBefore && h.push(""), Pt(e, h, O.commentBefore, !1), O.comment && (u = !0));
      const L = Q(p.value) ? p.value : null;
      L ? (L.comment && (v = L.comment), L.commentBefore && (u = !0)) : p.value == null && O?.comment && (v = O.comment);
    }
    v && (u = !0);
    let A = Ye(p, r, () => v = null);
    u || (u = h.length > g || A.includes(`
`)), S < s.length - 1 ? A += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (u || (u = h.reduce((O, L) => O + L.length + 2, 2) + (A.length + 2) > e.options.lineWidth)), u && (A += ",")), v && (A += Me(A, n, a(v))), h.push(A), g = h.length;
  }
  const { start: d, end: b } = t;
  if (h.length === 0)
    return d + b;
  if (!u) {
    const S = h.reduce((p, v) => p + v.length + 2, 2);
    u = e.options.lineWidth > 0 && S > e.options.lineWidth;
  }
  if (u) {
    let S = d;
    for (const p of h)
      S += p ? `
${l}${i}${p}` : `
`;
    return `${S}
${i}${b}`;
  } else
    return `${d}${o}${h.join(" ")}${o}${b}`;
}
function Pt({ indent: s, options: { commentString: e } }, t, n, i) {
  if (n && i && (n = n.replace(/^\n+/, "")), n) {
    const l = we(e(n), s);
    t.push(l.trimStart());
  }
}
function xe(s, e) {
  const t = V(e) ? e.value : e;
  for (const n of s)
    if (W(n) && (n.key === e || n.key === t || V(n.key) && n.key.value === t))
      return n;
}
class se extends un {
  static get tagName() {
    return "tag:yaml.org,2002:map";
  }
  constructor(e) {
    super(Ie, e), this.items = [];
  }
  /**
   * A generic collection parsing method that can be extended
   * to other node classes that inherit from YAMLMap
   */
  static from(e, t, n) {
    const { keepUndefined: i, replacer: l } = n, o = new this(e), a = (r, u) => {
      if (typeof l == "function")
        u = l.call(t, r, u);
      else if (Array.isArray(l) && !l.includes(r))
        return;
      (u !== void 0 || i) && o.items.push(ws(r, u, n));
    };
    if (t instanceof Map)
      for (const [r, u] of t)
        a(r, u);
    else if (t && typeof t == "object")
      for (const r of Object.keys(t))
        a(r, t[r]);
    return typeof e.sortMapEntries == "function" && o.items.sort(e.sortMapEntries), o;
  }
  /**
   * Adds a value to the collection.
   *
   * @param overwrite - If not set `true`, using a key that is already in the
   *   collection will throw. Otherwise, overwrites the previous value.
   */
  add(e, t) {
    let n;
    W(e) ? n = e : !e || typeof e != "object" || !("key" in e) ? n = new te(e, e?.value) : n = new te(e.key, e.value);
    const i = xe(this.items, n.key), l = this.schema?.sortMapEntries;
    if (i) {
      if (!t)
        throw new Error(`Key ${n.key} already set`);
      V(i.value) && cn(n.value) ? i.value.value = n.value : i.value = n.value;
    } else if (l) {
      const o = this.items.findIndex((a) => l(n, a) < 0);
      o === -1 ? this.items.push(n) : this.items.splice(o, 0, n);
    } else
      this.items.push(n);
  }
  delete(e) {
    const t = xe(this.items, e);
    return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : !1;
  }
  get(e, t) {
    const i = xe(this.items, e)?.value;
    return (!t && V(i) ? i.value : i) ?? void 0;
  }
  has(e) {
    return !!xe(this.items, e);
  }
  set(e, t) {
    this.add(new te(e, t), !0);
  }
  /**
   * @param ctx - Conversion context, originally set in Document#toJS()
   * @param {Class} Type - If set, forces the returned collection type
   * @returns Instance of Type, Map, or Object
   */
  toJSON(e, t, n) {
    const i = n ? new n() : t?.mapAsMap ? /* @__PURE__ */ new Map() : {};
    t?.onCreate && t.onCreate(i);
    for (const l of this.items)
      gn(t, i, l);
    return i;
  }
  toString(e, t, n) {
    if (!e)
      return JSON.stringify(this);
    for (const i of this.items)
      if (!W(i))
        throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
    return !e.allNullValues && this.hasAllNullValues(!1) && (e = Object.assign({}, e, { allNullValues: !0 })), yn(this, e, {
      blockItemPrefix: "",
      flowChars: { start: "{", end: "}" },
      itemIndent: e.indent || "",
      onChompKeep: n,
      onComment: t
    });
  }
}
const Ze = {
  collection: "map",
  default: !0,
  nodeClass: se,
  tag: "tag:yaml.org,2002:map",
  resolve(s, e) {
    return dt(s) || e("Expected a mapping for this tag"), s;
  },
  createNode: (s, e, t) => se.from(s, e, t)
};
class Be extends un {
  static get tagName() {
    return "tag:yaml.org,2002:seq";
  }
  constructor(e) {
    super(Qe, e), this.items = [];
  }
  add(e) {
    this.items.push(e);
  }
  /**
   * Removes a value from the collection.
   *
   * `key` must contain a representation of an integer for this to succeed.
   * It may be wrapped in a `Scalar`.
   *
   * @returns `true` if the item was found and removed.
   */
  delete(e) {
    const t = Lt(e);
    return typeof t != "number" ? !1 : this.items.splice(t, 1).length > 0;
  }
  get(e, t) {
    const n = Lt(e);
    if (typeof n != "number")
      return;
    const i = this.items[n];
    return !t && V(i) ? i.value : i;
  }
  /**
   * Checks if the collection includes a value with the key `key`.
   *
   * `key` must contain a representation of an integer for this to succeed.
   * It may be wrapped in a `Scalar`.
   */
  has(e) {
    const t = Lt(e);
    return typeof t == "number" && t < this.items.length;
  }
  /**
   * Sets a value in this collection. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   *
   * If `key` does not contain a representation of an integer, this will throw.
   * It may be wrapped in a `Scalar`.
   */
  set(e, t) {
    const n = Lt(e);
    if (typeof n != "number")
      throw new Error(`Expected a valid index, not ${e}.`);
    const i = this.items[n];
    V(i) && cn(t) ? i.value = t : this.items[n] = t;
  }
  toJSON(e, t) {
    const n = [];
    t?.onCreate && t.onCreate(n);
    let i = 0;
    for (const l of this.items)
      n.push(ne(l, String(i++), t));
    return n;
  }
  toString(e, t, n) {
    return e ? yn(this, e, {
      blockItemPrefix: "- ",
      flowChars: { start: "[", end: "]" },
      itemIndent: (e.indent || "") + "  ",
      onChompKeep: n,
      onComment: t
    }) : JSON.stringify(this);
  }
  static from(e, t, n) {
    const { replacer: i } = n, l = new this(e);
    if (t && Symbol.iterator in Object(t)) {
      let o = 0;
      for (let a of t) {
        if (typeof i == "function") {
          const r = t instanceof Set ? a : String(o++);
          a = i.call(t, r, a);
        }
        l.items.push(ft(a, void 0, n));
      }
    }
    return l;
  }
}
function Lt(s) {
  let e = V(s) ? s.value : s;
  return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
}
const et = {
  collection: "seq",
  default: !0,
  nodeClass: Be,
  tag: "tag:yaml.org,2002:seq",
  resolve(s, e) {
    return pt(s) || e("Expected a sequence for this tag"), s;
  },
  createNode: (s, e, t) => Be.from(s, e, t)
}, Vt = {
  identify: (s) => typeof s == "string",
  default: !0,
  tag: "tag:yaml.org,2002:str",
  resolve: (s) => s,
  stringify(s, e, t, n) {
    return e = Object.assign({ actualString: !0 }, e), ks(s, e, t, n);
  }
}, Ut = {
  identify: (s) => s == null,
  createNode: () => new M(null),
  default: !0,
  tag: "tag:yaml.org,2002:null",
  test: /^(?:~|[Nn]ull|NULL)?$/,
  resolve: () => new M(null),
  stringify: ({ source: s }, e) => typeof s == "string" && Ut.test.test(s) ? s : e.options.nullStr
}, Ss = {
  identify: (s) => typeof s == "boolean",
  default: !0,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
  resolve: (s) => new M(s[0] === "t" || s[0] === "T"),
  stringify({ source: s, value: e }, t) {
    if (s && Ss.test.test(s)) {
      const n = s[0] === "t" || s[0] === "T";
      if (e === n)
        return s;
    }
    return e ? t.options.trueStr : t.options.falseStr;
  }
};
function pe({ format: s, minFractionDigits: e, tag: t, value: n }) {
  if (typeof n == "bigint")
    return String(n);
  const i = typeof n == "number" ? n : Number(n);
  if (!isFinite(i))
    return isNaN(i) ? ".nan" : i < 0 ? "-.inf" : ".inf";
  let l = Object.is(n, -0) ? "-0" : JSON.stringify(n);
  if (!s && e && (!t || t === "tag:yaml.org,2002:float") && /^-?\d/.test(l) && !l.includes("e")) {
    let o = l.indexOf(".");
    o < 0 && (o = l.length, l += ".");
    let a = e - (l.length - o - 1);
    for (; a-- > 0; )
      l += "0";
  }
  return l;
}
const vn = {
  identify: (s) => typeof s == "number",
  default: !0,
  tag: "tag:yaml.org,2002:float",
  test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
  resolve: (s) => s.slice(-3).toLowerCase() === "nan" ? NaN : s[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
  stringify: pe
}, bn = {
  identify: (s) => typeof s == "number",
  default: !0,
  tag: "tag:yaml.org,2002:float",
  format: "EXP",
  test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
  resolve: (s) => parseFloat(s),
  stringify(s) {
    const e = Number(s.value);
    return isFinite(e) ? e.toExponential() : pe(s);
  }
}, kn = {
  identify: (s) => typeof s == "number",
  default: !0,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
  resolve(s) {
    const e = new M(parseFloat(s)), t = s.indexOf(".");
    return t !== -1 && s[s.length - 1] === "0" && (e.minFractionDigits = s.length - t - 1), e;
  },
  stringify: pe
}, Ft = (s) => typeof s == "bigint" || Number.isInteger(s), Ns = (s, e, t, { intAsBigInt: n }) => n ? BigInt(s) : parseInt(s.substring(e), t);
function wn(s, e, t) {
  const { value: n } = s;
  return Ft(n) && n >= 0 ? t + n.toString(e) : pe(s);
}
const Sn = {
  identify: (s) => Ft(s) && s >= 0,
  default: !0,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^0o[0-7]+$/,
  resolve: (s, e, t) => Ns(s, 2, 8, t),
  stringify: (s) => wn(s, 8, "0o")
}, Nn = {
  identify: Ft,
  default: !0,
  tag: "tag:yaml.org,2002:int",
  test: /^[-+]?[0-9]+$/,
  resolve: (s, e, t) => Ns(s, 0, 10, t),
  stringify: pe
}, Cn = {
  identify: (s) => Ft(s) && s >= 0,
  default: !0,
  tag: "tag:yaml.org,2002:int",
  format: "HEX",
  test: /^0x[0-9a-fA-F]+$/,
  resolve: (s, e, t) => Ns(s, 2, 16, t),
  stringify: (s) => wn(s, 16, "0x")
}, Wi = [
  Ze,
  et,
  Vt,
  Ut,
  Ss,
  Sn,
  Nn,
  Cn,
  vn,
  bn,
  kn
];
function Js(s) {
  return typeof s == "bigint" || Number.isInteger(s);
}
const Tt = ({ value: s }) => JSON.stringify(s), Xi = [
  {
    identify: (s) => typeof s == "string",
    default: !0,
    tag: "tag:yaml.org,2002:str",
    resolve: (s) => s,
    stringify: Tt
  },
  {
    identify: (s) => s == null,
    createNode: () => new M(null),
    default: !0,
    tag: "tag:yaml.org,2002:null",
    test: /^null$/,
    resolve: () => null,
    stringify: Tt
  },
  {
    identify: (s) => typeof s == "boolean",
    default: !0,
    tag: "tag:yaml.org,2002:bool",
    test: /^true$|^false$/,
    resolve: (s) => s === "true",
    stringify: Tt
  },
  {
    identify: Js,
    default: !0,
    tag: "tag:yaml.org,2002:int",
    test: /^-?(?:0|[1-9][0-9]*)$/,
    resolve: (s, e, { intAsBigInt: t }) => t ? BigInt(s) : parseInt(s, 10),
    stringify: ({ value: s }) => Js(s) ? s.toString() : JSON.stringify(s)
  },
  {
    identify: (s) => typeof s == "number",
    default: !0,
    tag: "tag:yaml.org,2002:float",
    test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
    resolve: (s) => parseFloat(s),
    stringify: Tt
  }
], Zi = {
  default: !0,
  tag: "",
  test: /^/,
  resolve(s, e) {
    return e(`Unresolved plain scalar ${JSON.stringify(s)}`), s;
  }
}, el = [Ze, et].concat(Xi, Zi), Cs = {
  identify: (s) => s instanceof Uint8Array,
  // Buffer inherits from Uint8Array
  default: !1,
  tag: "tag:yaml.org,2002:binary",
  /**
   * Returns a Buffer in node and an Uint8Array in browsers
   *
   * To use the resulting buffer as an image, you'll want to do something like:
   *
   *   const blob = new Blob([buffer], { type: 'image/jpeg' })
   *   document.querySelector('#photo').src = URL.createObjectURL(blob)
   */
  resolve(s, e) {
    if (typeof atob == "function") {
      const t = atob(s.replace(/[\n\r]/g, "")), n = new Uint8Array(t.length);
      for (let i = 0; i < t.length; ++i)
        n[i] = t.charCodeAt(i);
      return n;
    } else
      return e("This environment does not support reading binary tags; either Buffer or atob is required"), s;
  },
  stringify({ comment: s, type: e, value: t }, n, i, l) {
    if (!t)
      return "";
    const o = t;
    let a;
    if (typeof btoa == "function") {
      let r = "";
      for (let u = 0; u < o.length; ++u)
        r += String.fromCharCode(o[u]);
      a = btoa(r);
    } else
      throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
    if (e ?? (e = M.BLOCK_LITERAL), e !== M.QUOTE_DOUBLE) {
      const r = Math.max(n.options.lineWidth - n.indent.length, n.options.minContentWidth), u = Math.ceil(a.length / r), g = new Array(u);
      for (let h = 0, d = 0; h < u; ++h, d += r)
        g[h] = a.substr(d, r);
      a = g.join(e === M.BLOCK_LITERAL ? `
` : " ");
    }
    return ks({ comment: s, type: e, value: a }, n, i, l);
  }
};
function An(s, e) {
  if (pt(s))
    for (let t = 0; t < s.items.length; ++t) {
      let n = s.items[t];
      if (!W(n)) {
        if (dt(n)) {
          n.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = n.items[0] || new te(new M(null));
          if (n.commentBefore && (i.key.commentBefore = i.key.commentBefore ? `${n.commentBefore}
${i.key.commentBefore}` : n.commentBefore), n.comment) {
            const l = i.value ?? i.key;
            l.comment = l.comment ? `${n.comment}
${l.comment}` : n.comment;
          }
          n = i;
        }
        s.items[t] = W(n) ? n : new te(n);
      }
    }
  else
    e("Expected a sequence for this tag");
  return s;
}
function In(s, e, t) {
  const { replacer: n } = t, i = new Be(s);
  i.tag = "tag:yaml.org,2002:pairs";
  let l = 0;
  if (e && Symbol.iterator in Object(e))
    for (let o of e) {
      typeof n == "function" && (o = n.call(e, String(l++), o));
      let a, r;
      if (Array.isArray(o))
        if (o.length === 2)
          a = o[0], r = o[1];
        else
          throw new TypeError(`Expected [key, value] tuple: ${o}`);
      else if (o && o instanceof Object) {
        const u = Object.keys(o);
        if (u.length === 1)
          a = u[0], r = o[a];
        else
          throw new TypeError(`Expected tuple with one key, not ${u.length} keys`);
      } else
        a = o;
      i.items.push(ws(a, r, t));
    }
  return i;
}
const As = {
  collection: "seq",
  default: !1,
  tag: "tag:yaml.org,2002:pairs",
  resolve: An,
  createNode: In
};
class He extends Be {
  constructor() {
    super(), this.add = se.prototype.add.bind(this), this.delete = se.prototype.delete.bind(this), this.get = se.prototype.get.bind(this), this.has = se.prototype.has.bind(this), this.set = se.prototype.set.bind(this), this.tag = He.tag;
  }
  /**
   * If `ctx` is given, the return type is actually `Map<unknown, unknown>`,
   * but TypeScript won't allow widening the signature of a child method.
   */
  toJSON(e, t) {
    if (!t)
      return super.toJSON(e);
    const n = /* @__PURE__ */ new Map();
    t?.onCreate && t.onCreate(n);
    for (const i of this.items) {
      let l, o;
      if (W(i) ? (l = ne(i.key, "", t), o = ne(i.value, l, t)) : l = ne(i, "", t), n.has(l))
        throw new Error("Ordered maps must not include duplicate keys");
      n.set(l, o);
    }
    return n;
  }
  static from(e, t, n) {
    const i = In(e, t, n), l = new this();
    return l.items = i.items, l;
  }
}
He.tag = "tag:yaml.org,2002:omap";
const Is = {
  collection: "seq",
  identify: (s) => s instanceof Map,
  nodeClass: He,
  default: !1,
  tag: "tag:yaml.org,2002:omap",
  resolve(s, e) {
    const t = An(s, e), n = [];
    for (const { key: i } of t.items)
      V(i) && (n.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : n.push(i.value));
    return Object.assign(new He(), t);
  },
  createNode: (s, e, t) => He.from(s, e, t)
};
function On({ value: s, source: e }, t) {
  return e && (s ? Ln : Tn).test.test(e) ? e : s ? t.options.trueStr : t.options.falseStr;
}
const Ln = {
  identify: (s) => s === !0,
  default: !0,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
  resolve: () => new M(!0),
  stringify: On
}, Tn = {
  identify: (s) => s === !1,
  default: !0,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
  resolve: () => new M(!1),
  stringify: On
}, tl = {
  identify: (s) => typeof s == "number",
  default: !0,
  tag: "tag:yaml.org,2002:float",
  test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
  resolve: (s) => s.slice(-3).toLowerCase() === "nan" ? NaN : s[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
  stringify: pe
}, sl = {
  identify: (s) => typeof s == "number",
  default: !0,
  tag: "tag:yaml.org,2002:float",
  format: "EXP",
  test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
  resolve: (s) => parseFloat(s.replace(/_/g, "")),
  stringify(s) {
    const e = Number(s.value);
    return isFinite(e) ? e.toExponential() : pe(s);
  }
}, nl = {
  identify: (s) => typeof s == "number",
  default: !0,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
  resolve(s) {
    const e = new M(parseFloat(s.replace(/_/g, ""))), t = s.indexOf(".");
    if (t !== -1) {
      const n = s.substring(t + 1).replace(/_/g, "");
      n[n.length - 1] === "0" && (e.minFractionDigits = n.length);
    }
    return e;
  },
  stringify: pe
}, mt = (s) => typeof s == "bigint" || Number.isInteger(s);
function zt(s, e, t, { intAsBigInt: n }) {
  const i = s[0];
  if ((i === "-" || i === "+") && (e += 1), s = s.substring(e).replace(/_/g, ""), n) {
    switch (t) {
      case 2:
        s = `0b${s}`;
        break;
      case 8:
        s = `0o${s}`;
        break;
      case 16:
        s = `0x${s}`;
        break;
    }
    const o = BigInt(s);
    return i === "-" ? BigInt(-1) * o : o;
  }
  const l = parseInt(s, t);
  return i === "-" ? -1 * l : l;
}
function Os(s, e, t) {
  const { value: n } = s;
  if (mt(n)) {
    const i = n.toString(e);
    return n < 0 ? "-" + t + i.substr(1) : t + i;
  }
  return pe(s);
}
const il = {
  identify: mt,
  default: !0,
  tag: "tag:yaml.org,2002:int",
  format: "BIN",
  test: /^[-+]?0b[0-1_]+$/,
  resolve: (s, e, t) => zt(s, 2, 2, t),
  stringify: (s) => Os(s, 2, "0b")
}, ll = {
  identify: mt,
  default: !0,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^[-+]?0[0-7_]+$/,
  resolve: (s, e, t) => zt(s, 1, 8, t),
  stringify: (s) => Os(s, 8, "0")
}, ol = {
  identify: mt,
  default: !0,
  tag: "tag:yaml.org,2002:int",
  test: /^[-+]?[0-9][0-9_]*$/,
  resolve: (s, e, t) => zt(s, 0, 10, t),
  stringify: pe
}, al = {
  identify: mt,
  default: !0,
  tag: "tag:yaml.org,2002:int",
  format: "HEX",
  test: /^[-+]?0x[0-9a-fA-F_]+$/,
  resolve: (s, e, t) => zt(s, 2, 16, t),
  stringify: (s) => Os(s, 16, "0x")
};
class Je extends se {
  constructor(e) {
    super(e), this.tag = Je.tag;
  }
  add(e) {
    let t;
    W(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new te(e.key, null) : t = new te(e, null), xe(this.items, t.key) || this.items.push(t);
  }
  /**
   * If `keepPair` is `true`, returns the Pair matching `key`.
   * Otherwise, returns the value of that Pair's key.
   */
  get(e, t) {
    const n = xe(this.items, e);
    return !t && W(n) ? V(n.key) ? n.key.value : n.key : n;
  }
  set(e, t) {
    if (typeof t != "boolean")
      throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
    const n = xe(this.items, e);
    n && !t ? this.items.splice(this.items.indexOf(n), 1) : !n && t && this.items.push(new te(e));
  }
  toJSON(e, t) {
    return super.toJSON(e, t, Set);
  }
  toString(e, t, n) {
    if (!e)
      return JSON.stringify(this);
    if (this.hasAllNullValues(!0))
      return super.toString(Object.assign({}, e, { allNullValues: !0 }), t, n);
    throw new Error("Set items must all have null values");
  }
  static from(e, t, n) {
    const { replacer: i } = n, l = new this(e);
    if (t && Symbol.iterator in Object(t))
      for (let o of t)
        typeof i == "function" && (o = i.call(t, o, o)), l.items.push(ws(o, null, n));
    return l;
  }
}
Je.tag = "tag:yaml.org,2002:set";
const Ls = {
  collection: "map",
  identify: (s) => s instanceof Set,
  nodeClass: Je,
  default: !1,
  tag: "tag:yaml.org,2002:set",
  createNode: (s, e, t) => Je.from(s, e, t),
  resolve(s, e) {
    if (dt(s)) {
      if (s.hasAllNullValues(!0))
        return Object.assign(new Je(), s);
      e("Set items must all have null values");
    } else
      e("Expected a mapping for this tag");
    return s;
  }
};
function Ts(s, e) {
  const t = s[0], n = t === "-" || t === "+" ? s.substring(1) : s, i = (o) => e ? BigInt(o) : Number(o), l = n.replace(/_/g, "").split(":").reduce((o, a) => o * i(60) + i(a), i(0));
  return t === "-" ? i(-1) * l : l;
}
function En(s) {
  let { value: e } = s, t = (o) => o;
  if (typeof e == "bigint")
    t = (o) => BigInt(o);
  else if (isNaN(e) || !isFinite(e))
    return pe(s);
  let n = "";
  e < 0 && (n = "-", e *= t(-1));
  const i = t(60), l = [e % i];
  return e < 60 ? l.unshift(0) : (e = (e - l[0]) / i, l.unshift(e % i), e >= 60 && (e = (e - l[0]) / i, l.unshift(e))), n + l.map((o) => String(o).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
}
const $n = {
  identify: (s) => typeof s == "bigint" || Number.isInteger(s),
  default: !0,
  tag: "tag:yaml.org,2002:int",
  format: "TIME",
  test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
  resolve: (s, e, { intAsBigInt: t }) => Ts(s, t),
  stringify: En
}, _n = {
  identify: (s) => typeof s == "number",
  default: !0,
  tag: "tag:yaml.org,2002:float",
  format: "TIME",
  test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
  resolve: (s) => Ts(s, !1),
  stringify: En
}, Ht = {
  identify: (s) => s instanceof Date,
  default: !0,
  tag: "tag:yaml.org,2002:timestamp",
  // If the time zone is omitted, the timestamp is assumed to be specified in UTC. The time part
  // may be omitted altogether, resulting in a date format. In such a case, the time part is
  // assumed to be 00:00:00Z (start of day, UTC).
  test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
  resolve(s) {
    const e = s.match(Ht.test);
    if (!e)
      throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
    const [, t, n, i, l, o, a] = e.map(Number), r = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
    let u = Date.UTC(t, n - 1, i, l || 0, o || 0, a || 0, r);
    const g = e[8];
    if (g && g !== "Z") {
      let h = Ts(g, !1);
      Math.abs(h) < 30 && (h *= 60), u -= 6e4 * h;
    }
    return new Date(u);
  },
  stringify: ({ value: s }) => s?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
}, Ys = [
  Ze,
  et,
  Vt,
  Ut,
  Ln,
  Tn,
  il,
  ll,
  ol,
  al,
  tl,
  sl,
  nl,
  Cs,
  Se,
  Is,
  As,
  Ls,
  $n,
  _n,
  Ht
], Gs = /* @__PURE__ */ new Map([
  ["core", Wi],
  ["failsafe", [Ze, et, Vt]],
  ["json", el],
  ["yaml11", Ys],
  ["yaml-1.1", Ys]
]), Qs = {
  binary: Cs,
  bool: Ss,
  float: kn,
  floatExp: bn,
  floatNaN: vn,
  floatTime: _n,
  int: Nn,
  intHex: Cn,
  intOct: Sn,
  intTime: $n,
  map: Ze,
  merge: Se,
  null: Ut,
  omap: Is,
  pairs: As,
  seq: et,
  set: Ls,
  timestamp: Ht
}, rl = {
  "tag:yaml.org,2002:binary": Cs,
  "tag:yaml.org,2002:merge": Se,
  "tag:yaml.org,2002:omap": Is,
  "tag:yaml.org,2002:pairs": As,
  "tag:yaml.org,2002:set": Ls,
  "tag:yaml.org,2002:timestamp": Ht
};
function os(s, e, t) {
  const n = Gs.get(e);
  if (n && !s)
    return t && !n.includes(Se) ? n.concat(Se) : n.slice();
  let i = n;
  if (!i)
    if (Array.isArray(s))
      i = [];
    else {
      const l = Array.from(Gs.keys()).filter((o) => o !== "yaml11").map((o) => JSON.stringify(o)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${l} or define customTags array`);
    }
  if (Array.isArray(s))
    for (const l of s)
      i = i.concat(l);
  else typeof s == "function" && (i = s(i.slice()));
  return t && (i = i.concat(Se)), i.reduce((l, o) => {
    const a = typeof o == "string" ? Qs[o] : o;
    if (!a) {
      const r = JSON.stringify(o), u = Object.keys(Qs).map((g) => JSON.stringify(g)).join(", ");
      throw new Error(`Unknown custom tag ${r}; use one of ${u}`);
    }
    return l.includes(a) || l.push(a), l;
  }, []);
}
const cl = (s, e) => s.key < e.key ? -1 : s.key > e.key ? 1 : 0;
class Es {
  constructor({ compat: e, customTags: t, merge: n, resolveKnownTags: i, schema: l, sortMapEntries: o, toStringDefaults: a }) {
    this.compat = Array.isArray(e) ? os(e, "compat") : e ? os(null, e) : null, this.name = typeof l == "string" && l || "core", this.knownTags = i ? rl : {}, this.tags = os(t, this.name, n), this.toStringOptions = a ?? null, Object.defineProperty(this, Ie, { value: Ze }), Object.defineProperty(this, ye, { value: Vt }), Object.defineProperty(this, Qe, { value: et }), this.sortMapEntries = typeof o == "function" ? o : o === !0 ? cl : null;
  }
  clone() {
    const e = Object.create(Es.prototype, Object.getOwnPropertyDescriptors(this));
    return e.tags = this.tags.slice(), e;
  }
}
function ul(s, e) {
  const t = [];
  let n = e.directives === !0;
  if (e.directives !== !1 && s.directives) {
    const r = s.directives.toString(s);
    r ? (t.push(r), n = !0) : s.directives.docStart && (n = !0);
  }
  n && t.push("---");
  const i = hn(s, e), { commentString: l } = i.options;
  if (s.commentBefore) {
    t.length !== 1 && t.unshift("");
    const r = l(s.commentBefore);
    t.unshift(we(r, ""));
  }
  let o = !1, a = null;
  if (s.contents) {
    if (Q(s.contents)) {
      if (s.contents.spaceBefore && n && t.push(""), s.contents.commentBefore) {
        const g = l(s.contents.commentBefore);
        t.push(we(g, ""));
      }
      i.forceBlockIndent = !!s.comment, a = s.contents.comment;
    }
    const r = a ? void 0 : () => o = !0;
    let u = Ye(s.contents, i, () => a = null, r);
    a && (u += Me(u, "", l(a))), (u[0] === "|" || u[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${u}` : t.push(u);
  } else
    t.push(Ye(s.contents, i));
  if (s.directives?.docEnd)
    if (s.comment) {
      const r = l(s.comment);
      r.includes(`
`) ? (t.push("..."), t.push(we(r, ""))) : t.push(`... ${r}`);
    } else
      t.push("...");
  else {
    let r = s.comment;
    r && o && (r = r.replace(/^\n+/, "")), r && ((!o || a) && t[t.length - 1] !== "" && t.push(""), t.push(we(l(r), "")));
  }
  return t.join(`
`) + `
`;
}
class Jt {
  constructor(e, t, n) {
    this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, ie, { value: fs });
    let i = null;
    typeof t == "function" || Array.isArray(t) ? i = t : n === void 0 && t && (n = t, t = void 0);
    const l = Object.assign({
      intAsBigInt: !1,
      keepSourceTokens: !1,
      logLevel: "warn",
      prettyErrors: !0,
      strict: !0,
      stringKeys: !1,
      uniqueKeys: !0,
      version: "1.2"
    }, n);
    this.options = l;
    let { version: o } = l;
    n?._directives ? (this.directives = n._directives.atDocument(), this.directives.yaml.explicit && (o = this.directives.yaml.version)) : this.directives = new ee({ version: o }), this.setSchema(o, n), this.contents = e === void 0 ? null : this.createNode(e, i, n);
  }
  /**
   * Create a deep copy of this Document and its contents.
   *
   * Custom Node values that inherit from `Object` still refer to their original instances.
   */
  clone() {
    const e = Object.create(Jt.prototype, {
      [ie]: { value: fs }
    });
    return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = Q(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
  }
  /** Adds a value to the document. */
  add(e) {
    Ke(this.contents) && this.contents.add(e);
  }
  /** Adds a value to the document. */
  addIn(e, t) {
    Ke(this.contents) && this.contents.addIn(e, t);
  }
  /**
   * Create a new `Alias` node, ensuring that the target `node` has the required anchor.
   *
   * If `node` already has an anchor, `name` is ignored.
   * Otherwise, the `node.anchor` value will be set to `name`,
   * or if an anchor with that name is already present in the document,
   * `name` will be used as a prefix for a new unique anchor.
   * If `name` is undefined, the generated anchor will use 'a' as a prefix.
   */
  createAlias(e, t) {
    if (!e.anchor) {
      const n = an(this);
      e.anchor = // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
      !t || n.has(t) ? rn(t || "a", n) : t;
    }
    return new bs(e.anchor);
  }
  createNode(e, t, n) {
    let i;
    if (typeof t == "function")
      e = t.call({ "": e }, "", e), i = t;
    else if (Array.isArray(t)) {
      const v = (O) => typeof O == "number" || O instanceof String || O instanceof Number, A = t.filter(v).map(String);
      A.length > 0 && (t = t.concat(A)), i = t;
    } else n === void 0 && t && (n = t, t = void 0);
    const { aliasDuplicateObjects: l, anchorPrefix: o, flow: a, keepUndefined: r, onTagObj: u, tag: g } = n ?? {}, { onAnchor: h, setAnchors: d, sourceObjects: b } = Di(
      this,
      // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
      o || "a"
    ), S = {
      aliasDuplicateObjects: l ?? !0,
      keepUndefined: r ?? !1,
      onAnchor: h,
      onTagObj: u,
      replacer: i,
      schema: this.schema,
      sourceObjects: b
    }, p = ft(e, g, S);
    return a && G(p) && (p.flow = !0), d(), p;
  }
  /**
   * Convert a key and a value into a `Pair` using the current schema,
   * recursively wrapping all values as `Scalar` or `Collection` nodes.
   */
  createPair(e, t, n = {}) {
    const i = this.createNode(e, null, n), l = this.createNode(t, null, n);
    return new te(i, l);
  }
  /**
   * Removes a value from the document.
   * @returns `true` if the item was found and removed.
   */
  delete(e) {
    return Ke(this.contents) ? this.contents.delete(e) : !1;
  }
  /**
   * Removes a value from the document.
   * @returns `true` if the item was found and removed.
   */
  deleteIn(e) {
    return at(e) ? this.contents == null ? !1 : (this.contents = null, !0) : Ke(this.contents) ? this.contents.deleteIn(e) : !1;
  }
  /**
   * Returns item at `key`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  get(e, t) {
    return G(this.contents) ? this.contents.get(e, t) : void 0;
  }
  /**
   * Returns item at `path`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  getIn(e, t) {
    return at(e) ? !t && V(this.contents) ? this.contents.value : this.contents : G(this.contents) ? this.contents.getIn(e, t) : void 0;
  }
  /**
   * Checks if the document includes a value with the key `key`.
   */
  has(e) {
    return G(this.contents) ? this.contents.has(e) : !1;
  }
  /**
   * Checks if the document includes a value at `path`.
   */
  hasIn(e) {
    return at(e) ? this.contents !== void 0 : G(this.contents) ? this.contents.hasIn(e) : !1;
  }
  /**
   * Sets a value in this document. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  set(e, t) {
    this.contents == null ? this.contents = Bt(this.schema, [e], t) : Ke(this.contents) && this.contents.set(e, t);
  }
  /**
   * Sets a value in this document. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  setIn(e, t) {
    at(e) ? this.contents = t : this.contents == null ? this.contents = Bt(this.schema, Array.from(e), t) : Ke(this.contents) && this.contents.setIn(e, t);
  }
  /**
   * Change the YAML version and schema used by the document.
   * A `null` version disables support for directives, explicit tags, anchors, and aliases.
   * It also requires the `schema` option to be given as a `Schema` instance value.
   *
   * Overrides all previously set schema options.
   */
  setSchema(e, t = {}) {
    typeof e == "number" && (e = String(e));
    let n;
    switch (e) {
      case "1.1":
        this.directives ? this.directives.yaml.version = "1.1" : this.directives = new ee({ version: "1.1" }), n = { resolveKnownTags: !1, schema: "yaml-1.1" };
        break;
      case "1.2":
      case "next":
        this.directives ? this.directives.yaml.version = e : this.directives = new ee({ version: e }), n = { resolveKnownTags: !0, schema: "core" };
        break;
      case null:
        this.directives && delete this.directives, n = null;
        break;
      default: {
        const i = JSON.stringify(e);
        throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${i}`);
      }
    }
    if (t.schema instanceof Object)
      this.schema = t.schema;
    else if (n)
      this.schema = new Es(Object.assign(n, t));
    else
      throw new Error("With a null YAML version, the { schema: Schema } option is required");
  }
  // json & jsonArg are only used from toJSON()
  toJS({ json: e, jsonArg: t, mapAsMap: n, maxAliasCount: i, onAnchor: l, reviver: o } = {}) {
    const a = {
      anchors: /* @__PURE__ */ new Map(),
      doc: this,
      keep: !e,
      mapAsMap: n === !0,
      mapKeyWarned: !1,
      maxAliasCount: typeof i == "number" ? i : 100
    }, r = ne(this.contents, t ?? "", a);
    if (typeof l == "function")
      for (const { count: u, res: g } of a.anchors.values())
        l(g, u);
    return typeof o == "function" ? Fe(o, { "": r }, "", r) : r;
  }
  /**
   * A JSON representation of the document `contents`.
   *
   * @param jsonArg Used by `JSON.stringify` to indicate the array index or
   *   property name.
   */
  toJSON(e, t) {
    return this.toJS({ json: !0, jsonArg: e, mapAsMap: !1, onAnchor: t });
  }
  /** A YAML representation of the document. */
  toString(e = {}) {
    if (this.errors.length > 0)
      throw new Error("Document with errors cannot be stringified");
    if ("indent" in e && (!Number.isInteger(e.indent) || Number(e.indent) <= 0)) {
      const t = JSON.stringify(e.indent);
      throw new Error(`"indent" option must be a positive integer, not ${t}`);
    }
    return ul(this, e);
  }
}
function Ke(s) {
  if (G(s))
    return !0;
  throw new Error("Expected a YAML collection as document contents");
}
class Mn extends Error {
  constructor(e, t, n, i) {
    super(), this.name = e, this.code = n, this.message = i, this.pos = t;
  }
}
class rt extends Mn {
  constructor(e, t, n) {
    super("YAMLParseError", e, t, n);
  }
}
class fl extends Mn {
  constructor(e, t, n) {
    super("YAMLWarning", e, t, n);
  }
}
const Ws = (s, e) => (t) => {
  if (t.pos[0] === -1)
    return;
  t.linePos = t.pos.map((a) => e.linePos(a));
  const { line: n, col: i } = t.linePos[0];
  t.message += ` at line ${n}, column ${i}`;
  let l = i - 1, o = s.substring(e.lineStarts[n - 1], e.lineStarts[n]).replace(/[\n\r]+$/, "");
  if (l >= 60 && o.length > 80) {
    const a = Math.min(l - 39, o.length - 79);
    o = "…" + o.substring(a), l -= a - 1;
  }
  if (o.length > 80 && (o = o.substring(0, 79) + "…"), n > 1 && /^ *$/.test(o.substring(0, l))) {
    let a = s.substring(e.lineStarts[n - 2], e.lineStarts[n - 1]);
    a.length > 80 && (a = a.substring(0, 79) + `…
`), o = a + o;
  }
  if (/[^ ]/.test(o)) {
    let a = 1;
    const r = t.linePos[1];
    r?.line === n && r.col > i && (a = Math.max(1, Math.min(r.col - i, 80 - l)));
    const u = " ".repeat(l) + "^".repeat(a);
    t.message += `:

${o}
${u}
`;
  }
};
function Ge(s, { flow: e, indicator: t, next: n, offset: i, onError: l, parentIndent: o, startOnNewline: a }) {
  let r = !1, u = a, g = a, h = "", d = "", b = !1, S = !1, p = null, v = null, A = null, O = null, L = null, _ = null, T = null;
  for (const C of s)
    switch (S && (C.type !== "space" && C.type !== "newline" && C.type !== "comma" && l(C.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), S = !1), p && (u && C.type !== "comment" && C.type !== "newline" && l(p, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), p = null), C.type) {
      case "space":
        !e && (t !== "doc-start" || n?.type !== "flow-collection") && C.source.includes("	") && (p = C), g = !0;
        break;
      case "comment": {
        g || l(C, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const H = C.source.substring(1) || " ";
        h ? h += d + H : h = H, d = "", u = !1;
        break;
      }
      case "newline":
        u ? h ? h += C.source : (!_ || t !== "seq-item-ind") && (r = !0) : d += C.source, u = !0, b = !0, (v || A) && (O = C), g = !0;
        break;
      case "anchor":
        v && l(C, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), C.source.endsWith(":") && l(C.offset + C.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", !0), v = C, T ?? (T = C.offset), u = !1, g = !1, S = !0;
        break;
      case "tag": {
        A && l(C, "MULTIPLE_TAGS", "A node can have at most one tag"), A = C, T ?? (T = C.offset), u = !1, g = !1, S = !0;
        break;
      }
      case t:
        (v || A) && l(C, "BAD_PROP_ORDER", `Anchors and tags must be after the ${C.source} indicator`), _ && l(C, "UNEXPECTED_TOKEN", `Unexpected ${C.source} in ${e ?? "collection"}`), _ = C, u = t === "seq-item-ind" || t === "explicit-key-ind", g = !1;
        break;
      case "comma":
        if (e) {
          L && l(C, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), L = C, u = !1, g = !1;
          break;
        }
      // else fallthrough
      default:
        l(C, "UNEXPECTED_TOKEN", `Unexpected ${C.type} token`), u = !1, g = !1;
    }
  const $ = s[s.length - 1], K = $ ? $.offset + $.source.length : i;
  return S && n && n.type !== "space" && n.type !== "newline" && n.type !== "comma" && (n.type !== "scalar" || n.source !== "") && l(n.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), p && (u && p.indent <= o || n?.type === "block-map" || n?.type === "block-seq") && l(p, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
    comma: L,
    found: _,
    spaceBefore: r,
    comment: h,
    hasNewline: b,
    anchor: v,
    tag: A,
    newlineAfterProp: O,
    end: K,
    start: T ?? K
  };
}
function ht(s) {
  if (!s)
    return null;
  switch (s.type) {
    case "alias":
    case "scalar":
    case "double-quoted-scalar":
    case "single-quoted-scalar":
      if (s.source.includes(`
`))
        return !0;
      if (s.end) {
        for (const e of s.end)
          if (e.type === "newline")
            return !0;
      }
      return !1;
    case "flow-collection":
      for (const e of s.items) {
        for (const t of e.start)
          if (t.type === "newline")
            return !0;
        if (e.sep) {
          for (const t of e.sep)
            if (t.type === "newline")
              return !0;
        }
        if (ht(e.key) || ht(e.value))
          return !0;
      }
      return !1;
    default:
      return !0;
  }
}
function ms(s, e, t) {
  if (e?.type === "flow-collection") {
    const n = e.end[0];
    n.indent === s && (n.source === "]" || n.source === "}") && ht(e) && t(n, "BAD_INDENT", "Flow end indicator should be more indented than parent", !0);
  }
}
function xn(s, e, t) {
  const { uniqueKeys: n } = s.options;
  if (n === !1)
    return !1;
  const i = typeof n == "function" ? n : (l, o) => l === o || V(l) && V(o) && l.value === o.value;
  return e.some((l) => i(l.key, t));
}
const Xs = "All mapping items must start at the same column";
function hl({ composeNode: s, composeEmptyNode: e }, t, n, i, l) {
  const o = l?.nodeClass ?? se, a = new o(t.schema);
  t.atRoot && (t.atRoot = !1);
  let r = n.offset, u = null;
  for (const g of n.items) {
    const { start: h, key: d, sep: b, value: S } = g, p = Ge(h, {
      indicator: "explicit-key-ind",
      next: d ?? b?.[0],
      offset: r,
      onError: i,
      parentIndent: n.indent,
      startOnNewline: !0
    }), v = !p.found;
    if (v) {
      if (d && (d.type === "block-seq" ? i(r, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in d && d.indent !== n.indent && i(r, "BAD_INDENT", Xs)), !p.anchor && !p.tag && !b) {
        u = p.end, p.comment && (a.comment ? a.comment += `
` + p.comment : a.comment = p.comment);
        continue;
      }
      (p.newlineAfterProp || ht(d)) && i(d ?? h[h.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
    } else p.found?.indent !== n.indent && i(r, "BAD_INDENT", Xs);
    t.atKey = !0;
    const A = p.end, O = d ? s(t, d, p, i) : e(t, A, h, null, p, i);
    t.schema.compat && ms(n.indent, d, i), t.atKey = !1, xn(t, a.items, O) && i(A, "DUPLICATE_KEY", "Map keys must be unique");
    const L = Ge(b ?? [], {
      indicator: "map-value-ind",
      next: S,
      offset: O.range[2],
      onError: i,
      parentIndent: n.indent,
      startOnNewline: !d || d.type === "block-scalar"
    });
    if (r = L.end, L.found) {
      v && (S?.type === "block-map" && !L.hasNewline && i(r, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && p.start < L.found.offset - 1024 && i(O.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
      const _ = S ? s(t, S, L, i) : e(t, r, b, null, L, i);
      t.schema.compat && ms(n.indent, S, i), r = _.range[2];
      const T = new te(O, _);
      t.options.keepSourceTokens && (T.srcToken = g), a.items.push(T);
    } else {
      v && i(O.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), L.comment && (O.comment ? O.comment += `
` + L.comment : O.comment = L.comment);
      const _ = new te(O);
      t.options.keepSourceTokens && (_.srcToken = g), a.items.push(_);
    }
  }
  return u && u < r && i(u, "IMPOSSIBLE", "Map comment with trailing content"), a.range = [n.offset, r, u ?? r], a;
}
function dl({ composeNode: s, composeEmptyNode: e }, t, n, i, l) {
  const o = l?.nodeClass ?? Be, a = new o(t.schema);
  t.atRoot && (t.atRoot = !1), t.atKey && (t.atKey = !1);
  let r = n.offset, u = null;
  for (const { start: g, value: h } of n.items) {
    const d = Ge(g, {
      indicator: "seq-item-ind",
      next: h,
      offset: r,
      onError: i,
      parentIndent: n.indent,
      startOnNewline: !0
    });
    if (!d.found)
      if (d.anchor || d.tag || h)
        h?.type === "block-seq" ? i(d.end, "BAD_INDENT", "All sequence items must start at the same column") : i(r, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        u = d.end, d.comment && (a.comment = d.comment);
        continue;
      }
    const b = h ? s(t, h, d, i) : e(t, d.end, g, null, d, i);
    t.schema.compat && ms(n.indent, h, i), r = b.range[2], a.items.push(b);
  }
  return a.range = [n.offset, r, u ?? r], a;
}
function gt(s, e, t, n) {
  let i = "";
  if (s) {
    let l = !1, o = "";
    for (const a of s) {
      const { source: r, type: u } = a;
      switch (u) {
        case "space":
          l = !0;
          break;
        case "comment": {
          t && !l && n(a, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
          const g = r.substring(1) || " ";
          i ? i += o + g : i = g, o = "";
          break;
        }
        case "newline":
          i && (o += r), l = !0;
          break;
        default:
          n(a, "UNEXPECTED_TOKEN", `Unexpected ${u} at node end`);
      }
      e += r.length;
    }
  }
  return { comment: i, offset: e };
}
const as = "Block collections are not allowed within flow collections", rs = (s) => s && (s.type === "block-map" || s.type === "block-seq");
function pl({ composeNode: s, composeEmptyNode: e }, t, n, i, l) {
  const o = n.start.source === "{", a = o ? "flow map" : "flow sequence", r = l?.nodeClass ?? (o ? se : Be), u = new r(t.schema);
  u.flow = !0;
  const g = t.atRoot;
  g && (t.atRoot = !1), t.atKey && (t.atKey = !1);
  let h = n.offset + n.start.source.length;
  for (let v = 0; v < n.items.length; ++v) {
    const A = n.items[v], { start: O, key: L, sep: _, value: T } = A, $ = Ge(O, {
      flow: a,
      indicator: "explicit-key-ind",
      next: L ?? _?.[0],
      offset: h,
      onError: i,
      parentIndent: n.indent,
      startOnNewline: !1
    });
    if (!$.found) {
      if (!$.anchor && !$.tag && !_ && !T) {
        v === 0 && $.comma ? i($.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${a}`) : v < n.items.length - 1 && i($.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${a}`), $.comment && (u.comment ? u.comment += `
` + $.comment : u.comment = $.comment), h = $.end;
        continue;
      }
      !o && t.options.strict && ht(L) && i(
        L,
        // checked by containsNewline()
        "MULTILINE_IMPLICIT_KEY",
        "Implicit keys of flow sequence pairs need to be on a single line"
      );
    }
    if (v === 0)
      $.comma && i($.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${a}`);
    else if ($.comma || i($.start, "MISSING_CHAR", `Missing , between ${a} items`), $.comment) {
      let K = "";
      e: for (const C of O)
        switch (C.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            K = C.source.substring(1);
            break e;
          default:
            break e;
        }
      if (K) {
        let C = u.items[u.items.length - 1];
        W(C) && (C = C.value ?? C.key), C.comment ? C.comment += `
` + K : C.comment = K, $.comment = $.comment.substring(K.length + 1);
      }
    }
    if (!o && !_ && !$.found) {
      const K = T ? s(t, T, $, i) : e(t, $.end, _, null, $, i);
      u.items.push(K), h = K.range[2], rs(T) && i(K.range, "BLOCK_IN_FLOW", as);
    } else {
      t.atKey = !0;
      const K = $.end, C = L ? s(t, L, $, i) : e(t, K, O, null, $, i);
      rs(L) && i(C.range, "BLOCK_IN_FLOW", as), t.atKey = !1;
      const H = Ge(_ ?? [], {
        flow: a,
        indicator: "map-value-ind",
        next: T,
        offset: C.range[2],
        onError: i,
        parentIndent: n.indent,
        startOnNewline: !1
      });
      if (H.found) {
        if (!o && !$.found && t.options.strict) {
          if (_)
            for (const F of _) {
              if (F === H.found)
                break;
              if (F.type === "newline") {
                i(F, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
          $.start < H.found.offset - 1024 && i(H.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
        }
      } else T && ("source" in T && T.source?.[0] === ":" ? i(T, "MISSING_CHAR", `Missing space after : in ${a}`) : i(H.start, "MISSING_CHAR", `Missing , or : between ${a} items`));
      const le = T ? s(t, T, H, i) : H.found ? e(t, H.end, _, null, H, i) : null;
      le ? rs(T) && i(le.range, "BLOCK_IN_FLOW", as) : H.comment && (C.comment ? C.comment += `
` + H.comment : C.comment = H.comment);
      const E = new te(C, le);
      if (t.options.keepSourceTokens && (E.srcToken = A), o) {
        const F = u;
        xn(t, F.items, C) && i(K, "DUPLICATE_KEY", "Map keys must be unique"), F.items.push(E);
      } else {
        const F = new se(t.schema);
        F.flow = !0, F.items.push(E);
        const Ne = (le ?? C).range;
        F.range = [C.range[0], Ne[1], Ne[2]], u.items.push(F);
      }
      h = le ? le.range[2] : H.end;
    }
  }
  const d = o ? "}" : "]", [b, ...S] = n.end;
  let p = h;
  if (b?.source === d)
    p = b.offset + b.source.length;
  else {
    const v = a[0].toUpperCase() + a.substring(1), A = g ? `${v} must end with a ${d}` : `${v} in block collection must be sufficiently indented and end with a ${d}`;
    i(h, g ? "MISSING_CHAR" : "BAD_INDENT", A), b && b.source.length !== 1 && S.unshift(b);
  }
  if (S.length > 0) {
    const v = gt(S, p, t.options.strict, i);
    v.comment && (u.comment ? u.comment += `
` + v.comment : u.comment = v.comment), u.range = [n.offset, p, v.offset];
  } else
    u.range = [n.offset, p, p];
  return u;
}
function cs(s, e, t, n, i, l) {
  const o = t.type === "block-map" ? hl(s, e, t, n, l) : t.type === "block-seq" ? dl(s, e, t, n, l) : pl(s, e, t, n, l), a = o.constructor;
  return i === "!" || i === a.tagName ? (o.tag = a.tagName, o) : (i && (o.tag = i), o);
}
function ml(s, e, t, n, i) {
  const l = n.tag, o = l ? e.directives.tagName(l.source, (d) => i(l, "TAG_RESOLVE_FAILED", d)) : null;
  if (t.type === "block-seq") {
    const { anchor: d, newlineAfterProp: b } = n, S = d && l ? d.offset > l.offset ? d : l : d ?? l;
    S && (!b || b.offset < S.offset) && i(S, "MISSING_CHAR", "Missing newline after block sequence props");
  }
  const a = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
  if (!l || !o || o === "!" || o === se.tagName && a === "map" || o === Be.tagName && a === "seq")
    return cs(s, e, t, i, o);
  let r = e.schema.tags.find((d) => d.tag === o && d.collection === a);
  if (!r) {
    const d = e.schema.knownTags[o];
    if (d?.collection === a)
      e.schema.tags.push(Object.assign({}, d, { default: !1 })), r = d;
    else
      return d ? i(l, "BAD_COLLECTION_TYPE", `${d.tag} used for ${a} collection, but expects ${d.collection ?? "scalar"}`, !0) : i(l, "TAG_RESOLVE_FAILED", `Unresolved tag: ${o}`, !0), cs(s, e, t, i, o);
  }
  const u = cs(s, e, t, i, o, r), g = r.resolve?.(u, (d) => i(l, "TAG_RESOLVE_FAILED", d), e.options) ?? u, h = Q(g) ? g : new M(g);
  return h.range = u.range, h.tag = o, r?.format && (h.format = r.format), h;
}
function gl(s, e, t) {
  const n = e.offset, i = yl(e, s.options.strict, t);
  if (!i)
    return { value: "", type: null, comment: "", range: [n, n, n] };
  const l = i.mode === ">" ? M.BLOCK_FOLDED : M.BLOCK_LITERAL, o = e.source ? vl(e.source) : [];
  let a = o.length;
  for (let p = o.length - 1; p >= 0; --p) {
    const v = o[p][1];
    if (v === "" || v === "\r")
      a = p;
    else
      break;
  }
  if (a === 0) {
    const p = i.chomp === "+" && o.length > 0 ? `
`.repeat(Math.max(1, o.length - 1)) : "";
    let v = n + i.length;
    return e.source && (v += e.source.length), { value: p, type: l, comment: i.comment, range: [n, v, v] };
  }
  let r = e.indent + i.indent, u = e.offset + i.length, g = 0;
  for (let p = 0; p < a; ++p) {
    const [v, A] = o[p];
    if (A === "" || A === "\r")
      i.indent === 0 && v.length > r && (r = v.length);
    else {
      v.length < r && t(u + v.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (r = v.length), g = p, r === 0 && !s.atRoot && t(u, "BAD_INDENT", "Block scalar values in collections must be indented");
      break;
    }
    u += v.length + A.length + 1;
  }
  for (let p = o.length - 1; p >= a; --p)
    o[p][0].length > r && (a = p + 1);
  let h = "", d = "", b = !1;
  for (let p = 0; p < g; ++p)
    h += o[p][0].slice(r) + `
`;
  for (let p = g; p < a; ++p) {
    let [v, A] = o[p];
    u += v.length + A.length + 1;
    const O = A[A.length - 1] === "\r";
    if (O && (A = A.slice(0, -1)), A && v.length < r) {
      const _ = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
      t(u - A.length - (O ? 2 : 1), "BAD_INDENT", _), v = "";
    }
    l === M.BLOCK_LITERAL ? (h += d + v.slice(r) + A, d = `
`) : v.length > r || A[0] === "	" ? (d === " " ? d = `
` : !b && d === `
` && (d = `

`), h += d + v.slice(r) + A, d = `
`, b = !0) : A === "" ? d === `
` ? h += `
` : d = `
` : (h += d + A, d = " ", b = !1);
  }
  switch (i.chomp) {
    case "-":
      break;
    case "+":
      for (let p = a; p < o.length; ++p)
        h += `
` + o[p][0].slice(r);
      h[h.length - 1] !== `
` && (h += `
`);
      break;
    default:
      h += `
`;
  }
  const S = n + i.length + e.source.length;
  return { value: h, type: l, comment: i.comment, range: [n, S, S] };
}
function yl({ offset: s, props: e }, t, n) {
  if (e[0].type !== "block-scalar-header")
    return n(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
  const { source: i } = e[0], l = i[0];
  let o = 0, a = "", r = -1;
  for (let d = 1; d < i.length; ++d) {
    const b = i[d];
    if (!a && (b === "-" || b === "+"))
      a = b;
    else {
      const S = Number(b);
      !o && S ? o = S : r === -1 && (r = s + d);
    }
  }
  r !== -1 && n(r, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
  let u = !1, g = "", h = i.length;
  for (let d = 1; d < e.length; ++d) {
    const b = e[d];
    switch (b.type) {
      case "space":
        u = !0;
      // fallthrough
      case "newline":
        h += b.source.length;
        break;
      case "comment":
        t && !u && n(b, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), h += b.source.length, g = b.source.substring(1);
        break;
      case "error":
        n(b, "UNEXPECTED_TOKEN", b.message), h += b.source.length;
        break;
      /* istanbul ignore next should not happen */
      default: {
        const S = `Unexpected token in block scalar header: ${b.type}`;
        n(b, "UNEXPECTED_TOKEN", S);
        const p = b.source;
        p && typeof p == "string" && (h += p.length);
      }
    }
  }
  return { mode: l, indent: o, chomp: a, comment: g, length: h };
}
function vl(s) {
  const e = s.split(/\n( *)/), t = e[0], n = t.match(/^( *)/), l = [n?.[1] ? [n[1], t.slice(n[1].length)] : ["", t]];
  for (let o = 1; o < e.length; o += 2)
    l.push([e[o], e[o + 1]]);
  return l;
}
function bl(s, e, t) {
  const { offset: n, type: i, source: l, end: o } = s;
  let a, r;
  const u = (d, b, S) => t(n + d, b, S);
  switch (i) {
    case "scalar":
      a = M.PLAIN, r = kl(l, u);
      break;
    case "single-quoted-scalar":
      a = M.QUOTE_SINGLE, r = wl(l, u);
      break;
    case "double-quoted-scalar":
      a = M.QUOTE_DOUBLE, r = Sl(l, u);
      break;
    /* istanbul ignore next should not happen */
    default:
      return t(s, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${i}`), {
        value: "",
        type: null,
        comment: "",
        range: [n, n + l.length, n + l.length]
      };
  }
  const g = n + l.length, h = gt(o, g, e, t);
  return {
    value: r,
    type: a,
    comment: h.comment,
    range: [n, g, h.offset]
  };
}
function kl(s, e) {
  let t = "";
  switch (s[0]) {
    /* istanbul ignore next should not happen */
    case "	":
      t = "a tab character";
      break;
    case ",":
      t = "flow indicator character ,";
      break;
    case "%":
      t = "directive indicator character %";
      break;
    case "|":
    case ">": {
      t = `block scalar indicator ${s[0]}`;
      break;
    }
    case "@":
    case "`": {
      t = `reserved character ${s[0]}`;
      break;
    }
  }
  return t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), Bn(s);
}
function wl(s, e) {
  return (s[s.length - 1] !== "'" || s.length === 1) && e(s.length, "MISSING_CHAR", "Missing closing 'quote"), Bn(s.slice(1, -1)).replace(/''/g, "'");
}
function Bn(s) {
  const e = /(.*?)\r?\n/sy;
  let t = e.exec(s);
  if (!t)
    return s;
  let n, i;
  try {
    n = new RegExp("(?<![ 	])[ 	]+$"), i = new RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g");
  } catch {
    n = /[ \t]+$/, i = /^[ \t]+|[ \t]+$/g;
  }
  let l = t[1].replace(n, ""), o = " ", a = e.lastIndex;
  for (; t = e.exec(s); ) {
    const u = t[1].replace(i, "");
    u === "" ? o === `
` ? l += o : o = `
` : (l += o + u, o = " "), a = e.lastIndex;
  }
  const r = /[ \t]*(.*)/sy;
  return r.lastIndex = a, t = r.exec(s), l + o + (t?.[1] ?? "");
}
function Sl(s, e) {
  let t = "";
  for (let n = 1; n < s.length - 1; ++n) {
    const i = s[n];
    if (!(i === "\r" && s[n + 1] === `
`))
      if (i === `
`) {
        const { fold: l, offset: o } = Nl(s, n);
        t += l, n = o;
      } else if (i === "\\") {
        let l = s[++n];
        const o = Cl[l];
        if (o)
          t += o;
        else if (l === `
`)
          for (l = s[n + 1]; l === " " || l === "	"; )
            l = s[++n + 1];
        else if (l === "\r" && s[n + 1] === `
`)
          for (l = s[++n + 1]; l === " " || l === "	"; )
            l = s[++n + 1];
        else if (l === "x" || l === "u" || l === "U") {
          const a = l === "x" ? 2 : l === "u" ? 4 : 8;
          t += Al(s, n + 1, a, e), n += a;
        } else {
          const a = s.substr(n - 1, 2);
          e(n - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${a}`), t += a;
        }
      } else if (i === " " || i === "	") {
        const l = n;
        let o = s[n + 1];
        for (; o === " " || o === "	"; )
          o = s[++n + 1];
        o !== `
` && !(o === "\r" && s[n + 2] === `
`) && (t += n > l ? s.slice(l, n + 1) : i);
      } else
        t += i;
  }
  return (s[s.length - 1] !== '"' || s.length === 1) && e(s.length, "MISSING_CHAR", 'Missing closing "quote'), t;
}
function Nl(s, e) {
  let t = "", n = s[e + 1];
  for (; (n === " " || n === "	" || n === `
` || n === "\r") && !(n === "\r" && s[e + 2] !== `
`); )
    n === `
` && (t += `
`), e += 1, n = s[e + 1];
  return t || (t = " "), { fold: t, offset: e };
}
const Cl = {
  0: "\0",
  // null character
  a: "\x07",
  // bell character
  b: "\b",
  // backspace
  e: "\x1B",
  // escape character
  f: "\f",
  // form feed
  n: `
`,
  // line feed
  r: "\r",
  // carriage return
  t: "	",
  // horizontal tab
  v: "\v",
  // vertical tab
  N: "",
  // Unicode next line
  _: " ",
  // Unicode non-breaking space
  L: "\u2028",
  // Unicode line separator
  P: "\u2029",
  // Unicode paragraph separator
  " ": " ",
  '"': '"',
  "/": "/",
  "\\": "\\",
  "	": "	"
};
function Al(s, e, t, n) {
  const i = s.substr(e, t), o = i.length === t && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
  try {
    return String.fromCodePoint(o);
  } catch {
    const a = s.substr(e - 2, t + 2);
    return n(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${a}`), a;
  }
}
function Pn(s, e, t, n) {
  const { value: i, type: l, comment: o, range: a } = e.type === "block-scalar" ? gl(s, e, n) : bl(e, s.options.strict, n), r = t ? s.directives.tagName(t.source, (h) => n(t, "TAG_RESOLVE_FAILED", h)) : null;
  let u;
  s.options.stringKeys && s.atKey ? u = s.schema[ye] : r ? u = Il(s.schema, i, r, t, n) : e.type === "scalar" ? u = Ol(s, i, e, n) : u = s.schema[ye];
  let g;
  try {
    const h = u.resolve(i, (d) => n(t ?? e, "TAG_RESOLVE_FAILED", d), s.options);
    g = V(h) ? h : new M(h);
  } catch (h) {
    const d = h instanceof Error ? h.message : String(h);
    n(t ?? e, "TAG_RESOLVE_FAILED", d), g = new M(i);
  }
  return g.range = a, g.source = i, l && (g.type = l), r && (g.tag = r), u.format && (g.format = u.format), o && (g.comment = o), g;
}
function Il(s, e, t, n, i) {
  if (t === "!")
    return s[ye];
  const l = [];
  for (const a of s.tags)
    if (!a.collection && a.tag === t)
      if (a.default && a.test)
        l.push(a);
      else
        return a;
  for (const a of l)
    if (a.test?.test(e))
      return a;
  const o = s.knownTags[t];
  return o && !o.collection ? (s.tags.push(Object.assign({}, o, { default: !1, test: void 0 })), o) : (i(n, "TAG_RESOLVE_FAILED", `Unresolved tag: ${t}`, t !== "tag:yaml.org,2002:str"), s[ye]);
}
function Ol({ atKey: s, directives: e, schema: t }, n, i, l) {
  const o = t.tags.find((a) => (a.default === !0 || s && a.default === "key") && a.test?.test(n)) || t[ye];
  if (t.compat) {
    const a = t.compat.find((r) => r.default && r.test?.test(n)) ?? t[ye];
    if (o.tag !== a.tag) {
      const r = e.tagString(o.tag), u = e.tagString(a.tag), g = `Value may be parsed as either ${r} or ${u}`;
      l(i, "TAG_RESOLVE_FAILED", g, !0);
    }
  }
  return o;
}
function Ll(s, e, t) {
  if (e) {
    t ?? (t = e.length);
    for (let n = t - 1; n >= 0; --n) {
      let i = e[n];
      switch (i.type) {
        case "space":
        case "comment":
        case "newline":
          s -= i.source.length;
          continue;
      }
      for (i = e[++n]; i?.type === "space"; )
        s += i.source.length, i = e[++n];
      break;
    }
  }
  return s;
}
const Tl = { composeNode: jn, composeEmptyNode: $s };
function jn(s, e, t, n) {
  const i = s.atKey, { spaceBefore: l, comment: o, anchor: a, tag: r } = t;
  let u, g = !0;
  switch (e.type) {
    case "alias":
      u = El(s, e, n), (a || r) && n(e, "ALIAS_PROPS", "An alias node must not specify any properties");
      break;
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "block-scalar":
      u = Pn(s, e, r, n), a && (u.anchor = a.source.substring(1));
      break;
    case "block-map":
    case "block-seq":
    case "flow-collection":
      try {
        u = ml(Tl, s, e, t, n), a && (u.anchor = a.source.substring(1));
      } catch (h) {
        const d = h instanceof Error ? h.message : String(h);
        n(e, "RESOURCE_EXHAUSTION", d);
      }
      break;
    default: {
      const h = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
      n(e, "UNEXPECTED_TOKEN", h), g = !1;
    }
  }
  return u ?? (u = $s(s, e.offset, void 0, null, t, n)), a && u.anchor === "" && n(a, "BAD_ALIAS", "Anchor cannot be an empty string"), i && s.options.stringKeys && (!V(u) || typeof u.value != "string" || u.tag && u.tag !== "tag:yaml.org,2002:str") && n(r ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), l && (u.spaceBefore = !0), o && (e.type === "scalar" && e.source === "" ? u.comment = o : u.commentBefore = o), s.options.keepSourceTokens && g && (u.srcToken = e), u;
}
function $s(s, e, t, n, { spaceBefore: i, comment: l, anchor: o, tag: a, end: r }, u) {
  const g = {
    type: "scalar",
    offset: Ll(e, t, n),
    indent: -1,
    source: ""
  }, h = Pn(s, g, a, u);
  return o && (h.anchor = o.source.substring(1), h.anchor === "" && u(o, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (h.spaceBefore = !0), l && (h.comment = l, h.range[2] = r), h;
}
function El({ options: s }, { offset: e, source: t, end: n }, i) {
  const l = new bs(t.substring(1));
  l.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), l.source.endsWith(":") && i(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", !0);
  const o = e + t.length, a = gt(n, o, s.strict, i);
  return l.range = [e, o, a.offset], a.comment && (l.comment = a.comment), l;
}
function $l(s, e, { offset: t, start: n, value: i, end: l }, o) {
  const a = Object.assign({ _directives: e }, s), r = new Jt(void 0, a), u = {
    atKey: !1,
    atRoot: !0,
    directives: r.directives,
    options: r.options,
    schema: r.schema
  }, g = Ge(n, {
    indicator: "doc-start",
    next: i ?? l?.[0],
    offset: t,
    onError: o,
    parentIndent: 0,
    startOnNewline: !0
  });
  g.found && (r.directives.docStart = !0, i && (i.type === "block-map" || i.type === "block-seq") && !g.hasNewline && o(g.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), r.contents = i ? jn(u, i, g, o) : $s(u, g.end, n, null, g, o);
  const h = r.contents.range[2], d = gt(l, h, !1, o);
  return d.comment && (r.comment = d.comment), r.range = [t, h, d.offset], r;
}
function lt(s) {
  if (typeof s == "number")
    return [s, s + 1];
  if (Array.isArray(s))
    return s.length === 2 ? s : [s[0], s[1]];
  const { offset: e, source: t } = s;
  return [e, e + (typeof t == "string" ? t.length : 1)];
}
function Zs(s) {
  let e = "", t = !1, n = !1;
  for (let i = 0; i < s.length; ++i) {
    const l = s[i];
    switch (l[0]) {
      case "#":
        e += (e === "" ? "" : n ? `

` : `
`) + (l.substring(1) || " "), t = !0, n = !1;
        break;
      case "%":
        s[i + 1]?.[0] !== "#" && (i += 1), t = !1;
        break;
      default:
        t || (n = !0), t = !1;
    }
  }
  return { comment: e, afterEmptyLine: n };
}
class _l {
  constructor(e = {}) {
    this.doc = null, this.atDirectives = !1, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (t, n, i, l) => {
      const o = lt(t);
      l ? this.warnings.push(new fl(o, n, i)) : this.errors.push(new rt(o, n, i));
    }, this.directives = new ee({ version: e.version || "1.2" }), this.options = e;
  }
  decorate(e, t) {
    const { comment: n, afterEmptyLine: i } = Zs(this.prelude);
    if (n) {
      const l = e.contents;
      if (t)
        e.comment = e.comment ? `${e.comment}
${n}` : n;
      else if (i || e.directives.docStart || !l)
        e.commentBefore = n;
      else if (G(l) && !l.flow && l.items.length > 0) {
        let o = l.items[0];
        W(o) && (o = o.key);
        const a = o.commentBefore;
        o.commentBefore = a ? `${n}
${a}` : n;
      } else {
        const o = l.commentBefore;
        l.commentBefore = o ? `${n}
${o}` : n;
      }
    }
    if (t) {
      for (let l = 0; l < this.errors.length; ++l)
        e.errors.push(this.errors[l]);
      for (let l = 0; l < this.warnings.length; ++l)
        e.warnings.push(this.warnings[l]);
    } else
      e.errors = this.errors, e.warnings = this.warnings;
    this.prelude = [], this.errors = [], this.warnings = [];
  }
  /**
   * Current stream status information.
   *
   * Mostly useful at the end of input for an empty stream.
   */
  streamInfo() {
    return {
      comment: Zs(this.prelude).comment,
      directives: this.directives,
      errors: this.errors,
      warnings: this.warnings
    };
  }
  /**
   * Compose tokens into documents.
   *
   * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
   * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
   */
  *compose(e, t = !1, n = -1) {
    for (const i of e)
      yield* this.next(i);
    yield* this.end(t, n);
  }
  /** Advance the composer by one CST token. */
  *next(e) {
    switch (e.type) {
      case "directive":
        this.directives.add(e.source, (t, n, i) => {
          const l = lt(e);
          l[0] += t, this.onError(l, "BAD_DIRECTIVE", n, i);
        }), this.prelude.push(e.source), this.atDirectives = !0;
        break;
      case "document": {
        const t = $l(this.options, this.directives, e, this.onError);
        this.atDirectives && !t.directives.docStart && this.onError(e, "MISSING_CHAR", "Missing directives-end/doc-start indicator line"), this.decorate(t, !1), this.doc && (yield this.doc), this.doc = t, this.atDirectives = !1;
        break;
      }
      case "byte-order-mark":
      case "space":
        break;
      case "comment":
      case "newline":
        this.prelude.push(e.source);
        break;
      case "error": {
        const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, n = new rt(lt(e), "UNEXPECTED_TOKEN", t);
        this.atDirectives || !this.doc ? this.errors.push(n) : this.doc.errors.push(n);
        break;
      }
      case "doc-end": {
        if (!this.doc) {
          const n = "Unexpected doc-end without preceding document";
          this.errors.push(new rt(lt(e), "UNEXPECTED_TOKEN", n));
          break;
        }
        this.doc.directives.docEnd = !0;
        const t = gt(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
        if (this.decorate(this.doc, !0), t.comment) {
          const n = this.doc.comment;
          this.doc.comment = n ? `${n}
${t.comment}` : t.comment;
        }
        this.doc.range[2] = t.offset;
        break;
      }
      default:
        this.errors.push(new rt(lt(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
    }
  }
  /**
   * Call at end of input to yield any remaining document.
   *
   * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
   * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
   */
  *end(e = !1, t = -1) {
    if (this.doc)
      this.decorate(this.doc, !0), yield this.doc, this.doc = null;
    else if (e) {
      const n = Object.assign({ _directives: this.directives }, this.options), i = new Jt(void 0, n);
      this.atDirectives && this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [0, t, t], this.decorate(i, !1), yield i;
    }
  }
}
const Dn = "\uFEFF", Kn = "", Rn = "", gs = "";
function Ml(s) {
  switch (s) {
    case Dn:
      return "byte-order-mark";
    case Kn:
      return "doc-mode";
    case Rn:
      return "flow-error-end";
    case gs:
      return "scalar";
    case "---":
      return "doc-start";
    case "...":
      return "doc-end";
    case "":
    case `
`:
    case `\r
`:
      return "newline";
    case "-":
      return "seq-item-ind";
    case "?":
      return "explicit-key-ind";
    case ":":
      return "map-value-ind";
    case "{":
      return "flow-map-start";
    case "}":
      return "flow-map-end";
    case "[":
      return "flow-seq-start";
    case "]":
      return "flow-seq-end";
    case ",":
      return "comma";
  }
  switch (s[0]) {
    case " ":
    case "	":
      return "space";
    case "#":
      return "comment";
    case "%":
      return "directive-line";
    case "*":
      return "alias";
    case "&":
      return "anchor";
    case "!":
      return "tag";
    case "'":
      return "single-quoted-scalar";
    case '"':
      return "double-quoted-scalar";
    case "|":
    case ">":
      return "block-scalar-header";
  }
  return null;
}
function ue(s) {
  switch (s) {
    case void 0:
    case " ":
    case `
`:
    case "\r":
    case "	":
      return !0;
    default:
      return !1;
  }
}
const en = new Set("0123456789ABCDEFabcdef"), xl = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), Et = new Set(",[]{}"), Bl = new Set(` ,[]{}
\r	`), us = (s) => !s || Bl.has(s);
class Pl {
  constructor() {
    this.atEnd = !1, this.blockScalarIndent = -1, this.blockScalarKeep = !1, this.buffer = "", this.flowKey = !1, this.flowLevel = 0, this.indentNext = 0, this.indentValue = 0, this.lineEndPos = null, this.next = null, this.pos = 0;
  }
  /**
   * Generate YAML tokens from the `source` string. If `incomplete`,
   * a part of the last line may be left as a buffer for the next call.
   *
   * @returns A generator of lexical tokens
   */
  *lex(e, t = !1) {
    if (e) {
      if (typeof e != "string")
        throw TypeError("source is not a string");
      this.buffer = this.buffer ? this.buffer + e : e, this.lineEndPos = null;
    }
    this.atEnd = !t;
    let n = this.next ?? "stream";
    for (; n && (t || this.hasChars(1)); )
      n = yield* this.parseNext(n);
  }
  atLineEnd() {
    let e = this.pos, t = this.buffer[e];
    for (; t === " " || t === "	"; )
      t = this.buffer[++e];
    return !t || t === "#" || t === `
` ? !0 : t === "\r" ? this.buffer[e + 1] === `
` : !1;
  }
  charAt(e) {
    return this.buffer[this.pos + e];
  }
  continueScalar(e) {
    let t = this.buffer[e];
    if (this.indentNext > 0) {
      let n = 0;
      for (; t === " "; )
        t = this.buffer[++n + e];
      if (t === "\r") {
        const i = this.buffer[n + e + 1];
        if (i === `
` || !i && !this.atEnd)
          return e + n + 1;
      }
      return t === `
` || n >= this.indentNext || !t && !this.atEnd ? e + n : -1;
    }
    if (t === "-" || t === ".") {
      const n = this.buffer.substr(e, 3);
      if ((n === "---" || n === "...") && ue(this.buffer[e + 3]))
        return -1;
    }
    return e;
  }
  getLine() {
    let e = this.lineEndPos;
    return (typeof e != "number" || e !== -1 && e < this.pos) && (e = this.buffer.indexOf(`
`, this.pos), this.lineEndPos = e), e === -1 ? this.atEnd ? this.buffer.substring(this.pos) : null : (this.buffer[e - 1] === "\r" && (e -= 1), this.buffer.substring(this.pos, e));
  }
  hasChars(e) {
    return this.pos + e <= this.buffer.length;
  }
  setNext(e) {
    return this.buffer = this.buffer.substring(this.pos), this.pos = 0, this.lineEndPos = null, this.next = e, null;
  }
  peek(e) {
    return this.buffer.substr(this.pos, e);
  }
  *parseNext(e) {
    switch (e) {
      case "stream":
        return yield* this.parseStream();
      case "line-start":
        return yield* this.parseLineStart();
      case "block-start":
        return yield* this.parseBlockStart();
      case "doc":
        return yield* this.parseDocument();
      case "flow":
        return yield* this.parseFlowCollection();
      case "quoted-scalar":
        return yield* this.parseQuotedScalar();
      case "block-scalar":
        return yield* this.parseBlockScalar();
      case "plain-scalar":
        return yield* this.parsePlainScalar();
    }
  }
  *parseStream() {
    let e = this.getLine();
    if (e === null)
      return this.setNext("stream");
    if (e[0] === Dn && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
      let t = e.length, n = e.indexOf("#");
      for (; n !== -1; ) {
        const l = e[n - 1];
        if (l === " " || l === "	") {
          t = n - 1;
          break;
        } else
          n = e.indexOf("#", n + 1);
      }
      for (; ; ) {
        const l = e[t - 1];
        if (l === " " || l === "	")
          t -= 1;
        else
          break;
      }
      const i = (yield* this.pushCount(t)) + (yield* this.pushSpaces(!0));
      return yield* this.pushCount(e.length - i), this.pushNewline(), "stream";
    }
    if (this.atLineEnd()) {
      const t = yield* this.pushSpaces(!0);
      return yield* this.pushCount(e.length - t), yield* this.pushNewline(), "stream";
    }
    return yield Kn, yield* this.parseLineStart();
  }
  *parseLineStart() {
    const e = this.charAt(0);
    if (!e && !this.atEnd)
      return this.setNext("line-start");
    if (e === "-" || e === ".") {
      if (!this.atEnd && !this.hasChars(4))
        return this.setNext("line-start");
      const t = this.peek(3);
      if ((t === "---" || t === "...") && ue(this.charAt(3)))
        return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, t === "---" ? "doc" : "stream";
    }
    return this.indentValue = yield* this.pushSpaces(!1), this.indentNext > this.indentValue && !ue(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
  }
  *parseBlockStart() {
    const [e, t] = this.peek(2);
    if (!t && !this.atEnd)
      return this.setNext("block-start");
    if ((e === "-" || e === "?" || e === ":") && ue(t)) {
      const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(!0));
      return this.indentNext = this.indentValue + 1, this.indentValue += n, "block-start";
    }
    return "doc";
  }
  *parseDocument() {
    yield* this.pushSpaces(!0);
    const e = this.getLine();
    if (e === null)
      return this.setNext("doc");
    let t = yield* this.pushIndicators();
    switch (e[t]) {
      case "#":
        yield* this.pushCount(e.length - t);
      // fallthrough
      case void 0:
        return yield* this.pushNewline(), yield* this.parseLineStart();
      case "{":
      case "[":
        return yield* this.pushCount(1), this.flowKey = !1, this.flowLevel = 1, "flow";
      case "}":
      case "]":
        return yield* this.pushCount(1), "doc";
      case "*":
        return yield* this.pushUntil(us), "doc";
      case '"':
      case "'":
        return yield* this.parseQuotedScalar();
      case "|":
      case ">":
        return t += yield* this.parseBlockScalarHeader(), t += yield* this.pushSpaces(!0), yield* this.pushCount(e.length - t), yield* this.pushNewline(), yield* this.parseBlockScalar();
      default:
        return yield* this.parsePlainScalar();
    }
  }
  *parseFlowCollection() {
    let e, t, n = -1;
    do
      e = yield* this.pushNewline(), e > 0 ? (t = yield* this.pushSpaces(!1), this.indentValue = n = t) : t = 0, t += yield* this.pushSpaces(!0);
    while (e + t > 0);
    const i = this.getLine();
    if (i === null)
      return this.setNext("flow");
    if ((n !== -1 && n < this.indentNext && i[0] !== "#" || n === 0 && (i.startsWith("---") || i.startsWith("...")) && ue(i[3])) && !(n === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}")))
      return this.flowLevel = 0, yield Rn, yield* this.parseLineStart();
    let l = 0;
    for (; i[l] === ","; )
      l += yield* this.pushCount(1), l += yield* this.pushSpaces(!0), this.flowKey = !1;
    switch (l += yield* this.pushIndicators(), i[l]) {
      case void 0:
        return "flow";
      case "#":
        return yield* this.pushCount(i.length - l), "flow";
      case "{":
      case "[":
        return yield* this.pushCount(1), this.flowKey = !1, this.flowLevel += 1, "flow";
      case "}":
      case "]":
        return yield* this.pushCount(1), this.flowKey = !0, this.flowLevel -= 1, this.flowLevel ? "flow" : "doc";
      case "*":
        return yield* this.pushUntil(us), "flow";
      case '"':
      case "'":
        return this.flowKey = !0, yield* this.parseQuotedScalar();
      case ":": {
        const o = this.charAt(1);
        if (this.flowKey || ue(o) || o === ",")
          return this.flowKey = !1, yield* this.pushCount(1), yield* this.pushSpaces(!0), "flow";
      }
      // fallthrough
      default:
        return this.flowKey = !1, yield* this.parsePlainScalar();
    }
  }
  *parseQuotedScalar() {
    const e = this.charAt(0);
    let t = this.buffer.indexOf(e, this.pos + 1);
    if (e === "'")
      for (; t !== -1 && this.buffer[t + 1] === "'"; )
        t = this.buffer.indexOf("'", t + 2);
    else
      for (; t !== -1; ) {
        let l = 0;
        for (; this.buffer[t - 1 - l] === "\\"; )
          l += 1;
        if (l % 2 === 0)
          break;
        t = this.buffer.indexOf('"', t + 1);
      }
    const n = this.buffer.substring(0, t);
    let i = n.indexOf(`
`, this.pos);
    if (i !== -1) {
      for (; i !== -1; ) {
        const l = this.continueScalar(i + 1);
        if (l === -1)
          break;
        i = n.indexOf(`
`, l);
      }
      i !== -1 && (t = i - (n[i - 1] === "\r" ? 2 : 1));
    }
    if (t === -1) {
      if (!this.atEnd)
        return this.setNext("quoted-scalar");
      t = this.buffer.length;
    }
    return yield* this.pushToIndex(t + 1, !1), this.flowLevel ? "flow" : "doc";
  }
  *parseBlockScalarHeader() {
    this.blockScalarIndent = -1, this.blockScalarKeep = !1;
    let e = this.pos;
    for (; ; ) {
      const t = this.buffer[++e];
      if (t === "+")
        this.blockScalarKeep = !0;
      else if (t > "0" && t <= "9")
        this.blockScalarIndent = Number(t) - 1;
      else if (t !== "-")
        break;
    }
    return yield* this.pushUntil((t) => ue(t) || t === "#");
  }
  *parseBlockScalar() {
    let e = this.pos - 1, t = 0, n;
    e: for (let l = this.pos; n = this.buffer[l]; ++l)
      switch (n) {
        case " ":
          t += 1;
          break;
        case `
`:
          e = l, t = 0;
          break;
        case "\r": {
          const o = this.buffer[l + 1];
          if (!o && !this.atEnd)
            return this.setNext("block-scalar");
          if (o === `
`)
            break;
        }
        // fallthrough
        default:
          break e;
      }
    if (!n && !this.atEnd)
      return this.setNext("block-scalar");
    if (t >= this.indentNext) {
      this.blockScalarIndent === -1 ? this.indentNext = t : this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
      do {
        const l = this.continueScalar(e + 1);
        if (l === -1)
          break;
        e = this.buffer.indexOf(`
`, l);
      } while (e !== -1);
      if (e === -1) {
        if (!this.atEnd)
          return this.setNext("block-scalar");
        e = this.buffer.length;
      }
    }
    let i = e + 1;
    for (n = this.buffer[i]; n === " "; )
      n = this.buffer[++i];
    if (n === "	") {
      for (; n === "	" || n === " " || n === "\r" || n === `
`; )
        n = this.buffer[++i];
      e = i - 1;
    } else if (!this.blockScalarKeep)
      do {
        let l = e - 1, o = this.buffer[l];
        o === "\r" && (o = this.buffer[--l]);
        const a = l;
        for (; o === " "; )
          o = this.buffer[--l];
        if (o === `
` && l >= this.pos && l + 1 + t > a)
          e = l;
        else
          break;
      } while (!0);
    return yield gs, yield* this.pushToIndex(e + 1, !0), yield* this.parseLineStart();
  }
  *parsePlainScalar() {
    const e = this.flowLevel > 0;
    let t = this.pos - 1, n = this.pos - 1, i;
    for (; i = this.buffer[++n]; )
      if (i === ":") {
        const l = this.buffer[n + 1];
        if (ue(l) || e && Et.has(l))
          break;
        t = n;
      } else if (ue(i)) {
        let l = this.buffer[n + 1];
        if (i === "\r" && (l === `
` ? (n += 1, i = `
`, l = this.buffer[n + 1]) : t = n), l === "#" || e && Et.has(l))
          break;
        if (i === `
`) {
          const o = this.continueScalar(n + 1);
          if (o === -1)
            break;
          n = Math.max(n, o - 2);
        }
      } else {
        if (e && Et.has(i))
          break;
        t = n;
      }
    return !i && !this.atEnd ? this.setNext("plain-scalar") : (yield gs, yield* this.pushToIndex(t + 1, !0), e ? "flow" : "doc");
  }
  *pushCount(e) {
    return e > 0 ? (yield this.buffer.substr(this.pos, e), this.pos += e, e) : 0;
  }
  *pushToIndex(e, t) {
    const n = this.buffer.slice(this.pos, e);
    return n ? (yield n, this.pos += n.length, n.length) : (t && (yield ""), 0);
  }
  *pushIndicators() {
    let e = 0;
    e: for (; ; ) {
      switch (this.charAt(0)) {
        case "!":
          e += yield* this.pushTag(), e += yield* this.pushSpaces(!0);
          continue e;
        case "&":
          e += yield* this.pushUntil(us), e += yield* this.pushSpaces(!0);
          continue e;
        case "-":
        // this is an error
        case "?":
        // this is an error outside flow collections
        case ":": {
          const t = this.flowLevel > 0, n = this.charAt(1);
          if (ue(n) || t && Et.has(n)) {
            t ? this.flowKey && (this.flowKey = !1) : this.indentNext = this.indentValue + 1, e += yield* this.pushCount(1), e += yield* this.pushSpaces(!0);
            continue e;
          }
        }
      }
      break e;
    }
    return e;
  }
  *pushTag() {
    if (this.charAt(1) === "<") {
      let e = this.pos + 2, t = this.buffer[e];
      for (; !ue(t) && t !== ">"; )
        t = this.buffer[++e];
      return yield* this.pushToIndex(t === ">" ? e + 1 : e, !1);
    } else {
      let e = this.pos + 1, t = this.buffer[e];
      for (; t; )
        if (xl.has(t))
          t = this.buffer[++e];
        else if (t === "%" && en.has(this.buffer[e + 1]) && en.has(this.buffer[e + 2]))
          t = this.buffer[e += 3];
        else
          break;
      return yield* this.pushToIndex(e, !1);
    }
  }
  *pushNewline() {
    const e = this.buffer[this.pos];
    return e === `
` ? yield* this.pushCount(1) : e === "\r" && this.charAt(1) === `
` ? yield* this.pushCount(2) : 0;
  }
  *pushSpaces(e) {
    let t = this.pos - 1, n;
    do
      n = this.buffer[++t];
    while (n === " " || e && n === "	");
    const i = t - this.pos;
    return i > 0 && (yield this.buffer.substr(this.pos, i), this.pos = t), i;
  }
  *pushUntil(e) {
    let t = this.pos, n = this.buffer[t];
    for (; !e(n); )
      n = this.buffer[++t];
    return yield* this.pushToIndex(t, !1);
  }
}
class jl {
  constructor() {
    this.lineStarts = [], this.addNewLine = (e) => this.lineStarts.push(e), this.linePos = (e) => {
      let t = 0, n = this.lineStarts.length;
      for (; t < n; ) {
        const l = t + n >> 1;
        this.lineStarts[l] < e ? t = l + 1 : n = l;
      }
      if (this.lineStarts[t] === e)
        return { line: t + 1, col: 1 };
      if (t === 0)
        return { line: 0, col: e };
      const i = this.lineStarts[t - 1];
      return { line: t, col: e - i + 1 };
    };
  }
}
function Ae(s, e) {
  for (let t = 0; t < s.length; ++t)
    if (s[t].type === e)
      return !0;
  return !1;
}
function tn(s) {
  for (let e = 0; e < s.length; ++e)
    switch (s[e].type) {
      case "space":
      case "comment":
      case "newline":
        break;
      default:
        return e;
    }
  return -1;
}
function qn(s) {
  switch (s?.type) {
    case "alias":
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "flow-collection":
      return !0;
    default:
      return !1;
  }
}
function $t(s) {
  switch (s.type) {
    case "document":
      return s.start;
    case "block-map": {
      const e = s.items[s.items.length - 1];
      return e.sep ?? e.start;
    }
    case "block-seq":
      return s.items[s.items.length - 1].start;
    /* istanbul ignore next should not happen */
    default:
      return [];
  }
}
function Re(s) {
  if (s.length === 0)
    return [];
  let e = s.length;
  e: for (; --e >= 0; )
    switch (s[e].type) {
      case "doc-start":
      case "explicit-key-ind":
      case "map-value-ind":
      case "seq-item-ind":
      case "newline":
        break e;
    }
  for (; s[++e]?.type === "space"; )
    ;
  return s.splice(e, s.length);
}
function jt(s, e) {
  if (e.length < 1e5)
    Array.prototype.push.apply(s, e);
  else
    for (let t = 0; t < e.length; ++t)
      s.push(e[t]);
}
function sn(s) {
  if (s.start.type === "flow-seq-start")
    for (const e of s.items)
      e.sep && !e.value && !Ae(e.start, "explicit-key-ind") && !Ae(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, qn(e.value) ? e.value.end ? jt(e.value.end, e.sep) : e.value.end = e.sep : jt(e.start, e.sep), delete e.sep);
}
class Dl {
  /**
   * @param onNewLine - If defined, called separately with the start position of
   *   each new line (in `parse()`, including the start of input).
   */
  constructor(e) {
    this.atNewLine = !0, this.atScalar = !1, this.indent = 0, this.offset = 0, this.onKeyLine = !1, this.stack = [], this.source = "", this.type = "", this.lexer = new Pl(), this.onNewLine = e;
  }
  /**
   * Parse `source` as a YAML stream.
   * If `incomplete`, a part of the last line may be left as a buffer for the next call.
   *
   * Errors are not thrown, but yielded as `{ type: 'error', message }` tokens.
   *
   * @returns A generator of tokens representing each directive, document, and other structure.
   */
  *parse(e, t = !1) {
    this.onNewLine && this.offset === 0 && this.onNewLine(0);
    for (const n of this.lexer.lex(e, t))
      yield* this.next(n);
    t || (yield* this.end());
  }
  /**
   * Advance the parser by the `source` of one lexical token.
   */
  *next(e) {
    if (this.source = e, this.atScalar) {
      this.atScalar = !1, yield* this.step(), this.offset += e.length;
      return;
    }
    const t = Ml(e);
    if (t)
      if (t === "scalar")
        this.atNewLine = !1, this.atScalar = !0, this.type = "scalar";
      else {
        switch (this.type = t, yield* this.step(), t) {
          case "newline":
            this.atNewLine = !0, this.indent = 0, this.onNewLine && this.onNewLine(this.offset + e.length);
            break;
          case "space":
            this.atNewLine && e[0] === " " && (this.indent += e.length);
            break;
          case "explicit-key-ind":
          case "map-value-ind":
          case "seq-item-ind":
            this.atNewLine && (this.indent += e.length);
            break;
          case "doc-mode":
          case "flow-error-end":
            return;
          default:
            this.atNewLine = !1;
        }
        this.offset += e.length;
      }
    else {
      const n = `Not a YAML token: ${e}`;
      yield* this.pop({ type: "error", offset: this.offset, message: n, source: e }), this.offset += e.length;
    }
  }
  /** Call at end of input to push out any remaining constructions */
  *end() {
    for (; this.stack.length > 0; )
      yield* this.pop();
  }
  get sourceToken() {
    return {
      type: this.type,
      offset: this.offset,
      indent: this.indent,
      source: this.source
    };
  }
  *step() {
    const e = this.peek(1);
    if (this.type === "doc-end" && e?.type !== "doc-end") {
      for (; this.stack.length > 0; )
        yield* this.pop();
      this.stack.push({
        type: "doc-end",
        offset: this.offset,
        source: this.source
      });
      return;
    }
    if (!e)
      return yield* this.stream();
    switch (e.type) {
      case "document":
        return yield* this.document(e);
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return yield* this.scalar(e);
      case "block-scalar":
        return yield* this.blockScalar(e);
      case "block-map":
        return yield* this.blockMap(e);
      case "block-seq":
        return yield* this.blockSequence(e);
      case "flow-collection":
        return yield* this.flowCollection(e);
      case "doc-end":
        return yield* this.documentEnd(e);
    }
    yield* this.pop();
  }
  peek(e) {
    return this.stack[this.stack.length - e];
  }
  *pop(e) {
    const t = e ?? this.stack.pop();
    if (!t)
      yield { type: "error", offset: this.offset, source: "", message: "Tried to pop an empty stack" };
    else if (this.stack.length === 0)
      yield t;
    else {
      const n = this.peek(1);
      switch (t.type === "block-scalar" ? t.indent = "indent" in n ? n.indent : 0 : t.type === "flow-collection" && n.type === "document" && (t.indent = 0), t.type === "flow-collection" && sn(t), n.type) {
        case "document":
          n.value = t;
          break;
        case "block-scalar":
          n.props.push(t);
          break;
        case "block-map": {
          const i = n.items[n.items.length - 1];
          if (i.value) {
            n.items.push({ start: [], key: t, sep: [] }), this.onKeyLine = !0;
            return;
          } else if (i.sep)
            i.value = t;
          else {
            Object.assign(i, { key: t, sep: [] }), this.onKeyLine = !i.explicitKey;
            return;
          }
          break;
        }
        case "block-seq": {
          const i = n.items[n.items.length - 1];
          i.value ? n.items.push({ start: [], value: t }) : i.value = t;
          break;
        }
        case "flow-collection": {
          const i = n.items[n.items.length - 1];
          !i || i.value ? n.items.push({ start: [], key: t, sep: [] }) : i.sep ? i.value = t : Object.assign(i, { key: t, sep: [] });
          return;
        }
        /* istanbul ignore next should not happen */
        default:
          yield* this.pop(), yield* this.pop(t);
      }
      if ((n.type === "document" || n.type === "block-map" || n.type === "block-seq") && (t.type === "block-map" || t.type === "block-seq")) {
        const i = t.items[t.items.length - 1];
        i && !i.sep && !i.value && i.start.length > 0 && tn(i.start) === -1 && (t.indent === 0 || i.start.every((l) => l.type !== "comment" || l.indent < t.indent)) && (n.type === "document" ? n.end = i.start : n.items.push({ start: i.start }), t.items.splice(-1, 1));
      }
    }
  }
  *stream() {
    switch (this.type) {
      case "directive-line":
        yield { type: "directive", offset: this.offset, source: this.source };
        return;
      case "byte-order-mark":
      case "space":
      case "comment":
      case "newline":
        yield this.sourceToken;
        return;
      case "doc-mode":
      case "doc-start": {
        const e = {
          type: "document",
          offset: this.offset,
          start: []
        };
        this.type === "doc-start" && e.start.push(this.sourceToken), this.stack.push(e);
        return;
      }
    }
    yield {
      type: "error",
      offset: this.offset,
      message: `Unexpected ${this.type} token in YAML stream`,
      source: this.source
    };
  }
  *document(e) {
    if (e.value)
      return yield* this.lineEnd(e);
    switch (this.type) {
      case "doc-start": {
        tn(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
        return;
      }
      case "anchor":
      case "tag":
      case "space":
      case "comment":
      case "newline":
        e.start.push(this.sourceToken);
        return;
    }
    const t = this.startBlockValue(e);
    t ? this.stack.push(t) : yield {
      type: "error",
      offset: this.offset,
      message: `Unexpected ${this.type} token in YAML document`,
      source: this.source
    };
  }
  *scalar(e) {
    if (this.type === "map-value-ind") {
      const t = $t(this.peek(2)), n = Re(t);
      let i;
      e.end ? (i = e.end, i.push(this.sourceToken), delete e.end) : i = [this.sourceToken];
      const l = {
        type: "block-map",
        offset: e.offset,
        indent: e.indent,
        items: [{ start: n, key: e, sep: i }]
      };
      this.onKeyLine = !0, this.stack[this.stack.length - 1] = l;
    } else
      yield* this.lineEnd(e);
  }
  *blockScalar(e) {
    switch (this.type) {
      case "space":
      case "comment":
      case "newline":
        e.props.push(this.sourceToken);
        return;
      case "scalar":
        if (e.source = this.source, this.atNewLine = !0, this.indent = 0, this.onNewLine) {
          let t = this.source.indexOf(`
`) + 1;
          for (; t !== 0; )
            this.onNewLine(this.offset + t), t = this.source.indexOf(`
`, t) + 1;
        }
        yield* this.pop();
        break;
      /* istanbul ignore next should not happen */
      default:
        yield* this.pop(), yield* this.step();
    }
  }
  *blockMap(e) {
    const t = e.items[e.items.length - 1];
    switch (this.type) {
      case "newline":
        if (this.onKeyLine = !1, t.value) {
          const n = "end" in t.value ? t.value.end : void 0;
          (Array.isArray(n) ? n[n.length - 1] : void 0)?.type === "comment" ? n?.push(this.sourceToken) : e.items.push({ start: [this.sourceToken] });
        } else t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
        return;
      case "space":
      case "comment":
        if (t.value)
          e.items.push({ start: [this.sourceToken] });
        else if (t.sep)
          t.sep.push(this.sourceToken);
        else {
          if (this.atIndentedComment(t.start, e.indent)) {
            const i = e.items[e.items.length - 2]?.value?.end;
            if (Array.isArray(i)) {
              jt(i, t.start), i.push(this.sourceToken), e.items.pop();
              return;
            }
          }
          t.start.push(this.sourceToken);
        }
        return;
    }
    if (this.indent >= e.indent) {
      const n = !this.onKeyLine && this.indent === e.indent, i = n && (t.sep || t.explicitKey) && this.type !== "seq-item-ind";
      let l = [];
      if (i && t.sep && !t.value) {
        const o = [];
        for (let a = 0; a < t.sep.length; ++a) {
          const r = t.sep[a];
          switch (r.type) {
            case "newline":
              o.push(a);
              break;
            case "space":
              break;
            case "comment":
              r.indent > e.indent && (o.length = 0);
              break;
            default:
              o.length = 0;
          }
        }
        o.length >= 2 && (l = t.sep.splice(o[1]));
      }
      switch (this.type) {
        case "anchor":
        case "tag":
          i || t.value ? (l.push(this.sourceToken), e.items.push({ start: l }), this.onKeyLine = !0) : t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
          return;
        case "explicit-key-ind":
          !t.sep && !t.explicitKey ? (t.start.push(this.sourceToken), t.explicitKey = !0) : i || t.value ? (l.push(this.sourceToken), e.items.push({ start: l, explicitKey: !0 })) : this.stack.push({
            type: "block-map",
            offset: this.offset,
            indent: this.indent,
            items: [{ start: [this.sourceToken], explicitKey: !0 }]
          }), this.onKeyLine = !0;
          return;
        case "map-value-ind":
          if (t.explicitKey)
            if (t.sep)
              if (t.value)
                e.items.push({ start: [], key: null, sep: [this.sourceToken] });
              else if (Ae(t.sep, "map-value-ind"))
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: l, key: null, sep: [this.sourceToken] }]
                });
              else if (qn(t.key) && !Ae(t.sep, "newline")) {
                const o = Re(t.start), a = t.key, r = t.sep;
                r.push(this.sourceToken), delete t.key, delete t.sep, this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: o, key: a, sep: r }]
                });
              } else l.length > 0 ? t.sep = t.sep.concat(l, this.sourceToken) : t.sep.push(this.sourceToken);
            else if (Ae(t.start, "newline"))
              Object.assign(t, { key: null, sep: [this.sourceToken] });
            else {
              const o = Re(t.start);
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start: o, key: null, sep: [this.sourceToken] }]
              });
            }
          else
            t.sep ? t.value || i ? e.items.push({ start: l, key: null, sep: [this.sourceToken] }) : Ae(t.sep, "map-value-ind") ? this.stack.push({
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start: [], key: null, sep: [this.sourceToken] }]
            }) : t.sep.push(this.sourceToken) : Object.assign(t, { key: null, sep: [this.sourceToken] });
          this.onKeyLine = !0;
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const o = this.flowScalar(this.type);
          i || t.value ? (e.items.push({ start: l, key: o, sep: [] }), this.onKeyLine = !0) : t.sep ? this.stack.push(o) : (Object.assign(t, { key: o, sep: [] }), this.onKeyLine = !0);
          return;
        }
        default: {
          const o = this.startBlockValue(e);
          if (o) {
            if (o.type === "block-seq") {
              if (!t.explicitKey && t.sep && !Ae(t.sep, "newline")) {
                yield* this.pop({
                  type: "error",
                  offset: this.offset,
                  message: "Unexpected block-seq-ind on same line with key",
                  source: this.source
                });
                return;
              }
            } else n && e.items.push({ start: l });
            this.stack.push(o);
            return;
          }
        }
      }
    }
    yield* this.pop(), yield* this.step();
  }
  *blockSequence(e) {
    const t = e.items[e.items.length - 1];
    switch (this.type) {
      case "newline":
        if (t.value) {
          const n = "end" in t.value ? t.value.end : void 0;
          (Array.isArray(n) ? n[n.length - 1] : void 0)?.type === "comment" ? n?.push(this.sourceToken) : e.items.push({ start: [this.sourceToken] });
        } else
          t.start.push(this.sourceToken);
        return;
      case "space":
      case "comment":
        if (t.value)
          e.items.push({ start: [this.sourceToken] });
        else {
          if (this.atIndentedComment(t.start, e.indent)) {
            const i = e.items[e.items.length - 2]?.value?.end;
            if (Array.isArray(i)) {
              jt(i, t.start), i.push(this.sourceToken), e.items.pop();
              return;
            }
          }
          t.start.push(this.sourceToken);
        }
        return;
      case "anchor":
      case "tag":
        if (t.value || this.indent <= e.indent)
          break;
        t.start.push(this.sourceToken);
        return;
      case "seq-item-ind":
        if (this.indent !== e.indent)
          break;
        t.value || Ae(t.start, "seq-item-ind") ? e.items.push({ start: [this.sourceToken] }) : t.start.push(this.sourceToken);
        return;
    }
    if (this.indent > e.indent) {
      const n = this.startBlockValue(e);
      if (n) {
        this.stack.push(n);
        return;
      }
    }
    yield* this.pop(), yield* this.step();
  }
  *flowCollection(e) {
    const t = e.items[e.items.length - 1];
    if (this.type === "flow-error-end") {
      let n;
      do
        yield* this.pop(), n = this.peek(1);
      while (n?.type === "flow-collection");
    } else if (e.end.length === 0) {
      switch (this.type) {
        case "comma":
        case "explicit-key-ind":
          !t || t.sep ? e.items.push({ start: [this.sourceToken] }) : t.start.push(this.sourceToken);
          return;
        case "map-value-ind":
          !t || t.value ? e.items.push({ start: [], key: null, sep: [this.sourceToken] }) : t.sep ? t.sep.push(this.sourceToken) : Object.assign(t, { key: null, sep: [this.sourceToken] });
          return;
        case "space":
        case "comment":
        case "newline":
        case "anchor":
        case "tag":
          !t || t.value ? e.items.push({ start: [this.sourceToken] }) : t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const i = this.flowScalar(this.type);
          !t || t.value ? e.items.push({ start: [], key: i, sep: [] }) : t.sep ? this.stack.push(i) : Object.assign(t, { key: i, sep: [] });
          return;
        }
        case "flow-map-end":
        case "flow-seq-end":
          e.end.push(this.sourceToken);
          return;
      }
      const n = this.startBlockValue(e);
      n ? this.stack.push(n) : (yield* this.pop(), yield* this.step());
    } else {
      const n = this.peek(2);
      if (n.type === "block-map" && (this.type === "map-value-ind" && n.indent === e.indent || this.type === "newline" && !n.items[n.items.length - 1].sep))
        yield* this.pop(), yield* this.step();
      else if (this.type === "map-value-ind" && n.type !== "flow-collection") {
        const i = $t(n), l = Re(i);
        sn(e);
        const o = e.end.splice(1, e.end.length);
        o.push(this.sourceToken);
        const a = {
          type: "block-map",
          offset: e.offset,
          indent: e.indent,
          items: [{ start: l, key: e, sep: o }]
        };
        this.onKeyLine = !0, this.stack[this.stack.length - 1] = a;
      } else
        yield* this.lineEnd(e);
    }
  }
  flowScalar(e) {
    if (this.onNewLine) {
      let t = this.source.indexOf(`
`) + 1;
      for (; t !== 0; )
        this.onNewLine(this.offset + t), t = this.source.indexOf(`
`, t) + 1;
    }
    return {
      type: e,
      offset: this.offset,
      indent: this.indent,
      source: this.source
    };
  }
  startBlockValue(e) {
    switch (this.type) {
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return this.flowScalar(this.type);
      case "block-scalar-header":
        return {
          type: "block-scalar",
          offset: this.offset,
          indent: this.indent,
          props: [this.sourceToken],
          source: ""
        };
      case "flow-map-start":
      case "flow-seq-start":
        return {
          type: "flow-collection",
          offset: this.offset,
          indent: this.indent,
          start: this.sourceToken,
          items: [],
          end: []
        };
      case "seq-item-ind":
        return {
          type: "block-seq",
          offset: this.offset,
          indent: this.indent,
          items: [{ start: [this.sourceToken] }]
        };
      case "explicit-key-ind": {
        this.onKeyLine = !0;
        const t = $t(e), n = Re(t);
        return n.push(this.sourceToken), {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start: n, explicitKey: !0 }]
        };
      }
      case "map-value-ind": {
        this.onKeyLine = !0;
        const t = $t(e), n = Re(t);
        return {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start: n, key: null, sep: [this.sourceToken] }]
        };
      }
    }
    return null;
  }
  atIndentedComment(e, t) {
    return this.type !== "comment" || this.indent <= t ? !1 : e.every((n) => n.type === "newline" || n.type === "space");
  }
  *documentEnd(e) {
    this.type !== "doc-mode" && (e.end ? e.end.push(this.sourceToken) : e.end = [this.sourceToken], this.type === "newline" && (yield* this.pop()));
  }
  *lineEnd(e) {
    switch (this.type) {
      case "comma":
      case "doc-start":
      case "doc-end":
      case "flow-seq-end":
      case "flow-map-end":
      case "map-value-ind":
        yield* this.pop(), yield* this.step();
        break;
      case "newline":
        this.onKeyLine = !1;
      // fallthrough
      case "space":
      case "comment":
      default:
        e.end ? e.end.push(this.sourceToken) : e.end = [this.sourceToken], this.type === "newline" && (yield* this.pop());
    }
  }
}
function Kl(s) {
  const e = s.prettyErrors !== !1;
  return { lineCounter: s.lineCounter || e && new jl() || null, prettyErrors: e };
}
function Rl(s, e = {}) {
  const { lineCounter: t, prettyErrors: n } = Kl(e), i = new Dl(t?.addNewLine), l = new _l(e);
  let o = null;
  for (const a of l.compose(i.parse(s), !0, s.length))
    if (!o)
      o = a;
    else if (o.options.logLevel !== "silent") {
      o.errors.push(new rt(a.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
  return n && t && (o.errors.forEach(Ws(s, t)), o.warnings.forEach(Ws(s, t))), o;
}
function ql(s, e, t) {
  let n;
  typeof e == "function" ? n = e : t === void 0 && e && typeof e == "object" && (t = e);
  const i = Rl(s, t);
  if (!i)
    return null;
  if (i.warnings.forEach((l) => dn(i.options.logLevel, l)), i.errors.length > 0) {
    if (i.options.logLevel !== "silent")
      throw i.errors[0];
    i.errors = [];
  }
  return i.toJS(Object.assign({ reviver: n }, t));
}
const Ee = (s) => Array.isArray(s) ? s : [];
function qe(s) {
  if (s == null) return "—";
  const e = Math.max(
    0,
    Math.min(4, Math.floor(Math.log(Math.max(s, 1)) / Math.log(1024)))
  );
  return +(s / 1024 ** e).toFixed(2) + " " + ["B", "KiB", "MiB", "GiB", "TiB"][e];
}
function ot(s) {
  return s instanceof Error ? s.message : "The engine request failed.";
}
async function Ve(s, e = "", t = {}) {
  try {
    if (["hosts", "inventory", "stats"].includes(s)) {
      const i = new URLSearchParams({
        action: s,
        host: e,
        id: String(t.id ?? "")
      });
      return (await qs.get("/api/v1/docker/inventory?" + i)).data;
    }
    const n = s === "logs" || s === "exec" ? s : ["Start", "Stop", "Restart", "Pause", "Resume"].includes(s) ? "operate" : "manage";
    return (await qs.post("/api/v1/docker/" + n, { ...t, host: e, action: s })).data;
  } catch (n) {
    const i = n;
    throw i.response?.status === 403 ? Error(
      "Permission denied. Ask an administrator to review your Docker permissions."
    ) : Error(
      i.response?.data?.message || "Could not complete the Docker request. Refresh to check the current state."
    );
  }
}
function Vl(s) {
  const e = ql(s, { maxAliasCount: 0 });
  if (!e?.services || Object.keys(e).length !== 1 || Array.isArray(e.services))
    throw Error("Provide only a services section.");
  const t = Object.entries(e.services);
  if (!t.length || t.length > 20)
    throw Error("Specify between 1 and 20 services.");
  return t.map(([n, i]) => {
    if (typeof i?.image != "string" || Object.keys(i).some((l) => !["image", "ports"].includes(l)) || i.ports !== void 0 && (!Array.isArray(i.ports) || !i.ports.every((l) => typeof l == "string" && /^\d+:\d+$/.test(l))))
      throw Error(
        "Each service requires an image and supports optional host:container port pairs only."
      );
    return { name: n, image: i.image, ports: i.ports?.join(",") || "" };
  });
}
const Ul = ["aria-busy", "onKeydown"], Fl = ["inert"], zl = { class: "kx-head" }, Hl = { class: "kx-head-icon" }, Jl = { class: "kx-head-text" }, Yl = { class: "kx-head-sub" }, Gl = { class: "kx-head-actions" }, Ql = {
  key: 0,
  class: "rel host"
}, Wl = ["aria-expanded"], Xl = {
  key: 0,
  class: "popup"
}, Zl = ["onClick"], eo = ["title", "aria-label"], to = ["disabled"], so = {
  key: 2,
  class: "rel"
}, no = {
  key: 0,
  class: "popup right"
}, io = {
  key: 0,
  class: "empty",
  role: "status"
}, lo = {
  key: 1,
  class: "empty",
  role: "alert"
}, oo = {
  key: 2,
  class: "empty"
}, ao = {
  class: "resources",
  "aria-label": "Docker resources"
}, ro = ["aria-pressed", "onClick"], co = {
  key: 0,
  class: "charts"
}, uo = { class: "metric" }, fo = { class: "numbers" }, ho = { class: "tablebox" }, po = { class: "tools" }, mo = {
  key: 0,
  class: "tabs"
}, go = ["onClick"], yo = { class: "search" }, vo = ["placeholder"], bo = {
  key: 1,
  class: "rel"
}, ko = {
  key: 0,
  class: "popup right"
}, wo = ["onClick"], So = {
  key: 0,
  class: "bulk"
}, No = ["onClick"], Co = {
  key: 0,
  class: "containers"
}, Ao = ["checked", "indeterminate"], Io = ["onClick"], Oo = ["onClick"], Lo = ["aria-label", "value"], To = { class: "name" }, Eo = { class: "text" }, $o = ["title"], _o = {
  key: 0,
  class: "ports"
}, Mo = { key: 0 }, xo = ["onClick"], Bo = ["disabled", "onClick"], Po = ["onClick"], jo = ["onClick"], Do = { key: 1 }, Ko = ["onClick"], Ro = { class: "name" }, qo = { class: "text" }, Vo = {
  key: 1,
  class: "empty"
}, Uo = ["inert"], Fo = { class: "title" }, zo = { class: "bar" }, Ho = ["onClick"], Jo = {
  key: 0,
  role: "alert",
  class: "danger"
}, Yo = { key: 1 }, Go = { class: "tabs" }, Qo = ["onClick"], Wo = {
  key: 0,
  class: "bar"
}, Xo = { class: "pair" }, Zo = { class: "bar" }, ea = { key: 0 }, ta = { class: "pair" }, sa = {
  key: 0,
  class: "bar"
}, na = ["onClick"], ia = {
  key: 1,
  class: "bar"
}, la = ["disabled"], oa = { key: 2 }, aa = ["onClick"], ra = ["inert", "aria-label"], ca = { class: "title" }, ua = { class: "pair" }, fa = {
  key: 1,
  role: "alert"
}, ha = { class: "bar" }, da = { class: "end" }, pa = ["pattern", "placeholder"], ma = { id: "images" }, ga = { class: "two" }, ya = { class: "two" }, va = ["disabled"], ba = { key: 1 }, ka = { key: 2 }, wa = { key: 3 }, Sa = {
  key: 4,
  class: "danger",
  role: "alert"
}, Na = { class: "end" }, Ca = { class: "kx-btn kx-btn-primary" }, Aa = {
  key: 2,
  class: "toast",
  role: "status"
}, Ia = {
  key: 3,
  class: "toast",
  role: "status"
}, Ta = /* @__PURE__ */ Qn({
  __name: "App",
  setup(s) {
    const e = [
      Ai,
      Ii,
      Oi,
      $i,
      Ni,
      Ti,
      Li,
      Ei,
      Ci,
      wi,
      Si
    ];
    function t({ image: w }) {
      const f = [
        "nginx",
        "node",
        "postgres",
        "redis",
        "grafana",
        "python",
        "prom",
        "rabbitmq",
        "minio",
        "alpine",
        "elasticsearch"
      ].indexOf(w.split(/[:/]/)[0]), c = e[f];
      return _e(
        "span",
        { class: "logo" },
        c ? _e(
          "svg",
          { viewBox: "0 0 24 24", width: 21, height: 21, fill: "#" + c.hex },
          [_e("path", { d: c.path })]
        ) : _e(es)
      );
    }
    const n = {
      Containers: es,
      Stacks: ui,
      Images: ts,
      Volumes: ci,
      Networks: fi
    }, i = {
      Containers: "Create container",
      Stacks: "Deploy stack",
      Images: "Pull image",
      Volumes: "Create volume",
      Networks: "Create network"
    }, l = R([]), o = R(""), a = R({
      logs: !1,
      operate: !1,
      manage: !1,
      exec: !1
    }), r = () => ({
      rows: [],
      Images: [],
      Volumes: [],
      Networks: [],
      info: {}
    }), u = R(r()), g = R({}), h = re(() => ({
      ...u.value,
      Activity: g.value["host:" + o.value] || []
    })), d = re(() => h.value.rows), b = R(!0), S = R(!1), p = R(""), v = R(""), A = R(!1), O = R(""), L = R({}), _ = re(() => [
      "Overview",
      ...a.value.logs ? ["Logs"] : [],
      ...a.value.exec ? ["Terminal"] : [],
      "Inspect"
    ]);
    let T = 0, $ = 0;
    function K(w, f) {
      const c = "host:" + o.value;
      g.value[c] = [
        {
          name: w,
          action: f,
          id: crypto.randomUUID(),
          time: (/* @__PURE__ */ new Date()).toLocaleTimeString()
        },
        ...g.value[c] || []
      ].slice(0, 100);
    }
    async function C(w = o.value) {
      const f = ++T;
      p.value = "", b.value = !0, oe.value = [], B.value = null, X.value = "";
      try {
        const c = await Ve(
          "hosts"
        );
        if (T !== f) return;
        if (a.value = c.rights, l.value = Ee(c.hosts), o.value = l.value.includes(w) ? w : l.value[0] || "", !o.value) {
          u.value = r();
          return;
        }
        const I = await Ve("inventory", o.value);
        if (T !== f) return;
        u.value = {
          rows: Ee(I.rows),
          Networks: Ee(I.Networks),
          Volumes: Ee(I.Volumes),
          Images: Ee(I.Images),
          info: I.info
        };
      } catch (c) {
        T === f && (p.value = ot(c), u.value = r());
      } finally {
        T === f && (b.value = !1);
      }
    }
    async function H() {
      const w = B.value, f = ++$;
      if (O.value = "", L.value = {}, v.value = "", A.value = !1, !w?.image) return;
      const c = me.value === "Logs";
      if (!(!c && (me.value !== "Overview" || w.state !== "Running"))) {
        A.value = !0;
        try {
          const I = await Ve(
            c ? "logs" : "stats",
            o.value,
            { id: w.id }
          );
          $ === f && (c ? O.value = I.text : L.value = I);
        } catch (I) {
          f === $ && (v.value = ot(I));
        } finally {
          f === $ && (A.value = !1);
        }
      }
    }
    const le = re(
      () => O.value.split(`
`).filter((w) => w.toLowerCase().includes(bt.value.toLowerCase())).join(`
`)
    ), E = R("Containers"), F = R(""), Ne = R("All"), Oe = R(""), Le = R(""), yt = R(1), oe = R([]), X = R(""), vt = R(""), B = R(null), me = R("Overview"), U = R(""), J = R(Qt()), Te = R(""), bt = R(""), kt = R([]), tt = R(""), st = R({ label: "", description: "", run: () => {
    } }), _s = R({}), wt = R(null);
    Rs(
      [B, U],
      () => {
        wt.value?.querySelector(
          ".center .dialog button, .drawer:not([inert]) button"
        )?.focus();
      },
      { flush: "post" }
    ), Rs([B, me], H), Wn(() => {
      T++, $++, clearTimeout(Yt);
    });
    let Yt;
    function Gt(w) {
      vt.value = w, clearTimeout(Yt), Yt = setTimeout(() => vt.value = "", 2700);
    }
    function nt(w) {
      E.value = w, B.value = null, F.value = "", Ne.value = "All", Oe.value = "", Le.value = "", oe.value = [], X.value = "";
    }
    function it(w, f = "Overview") {
      B.value = w, me.value = f, kt.value = [], tt.value = "", bt.value = "", X.value = "";
    }
    function St(w) {
      X.value = X.value === w ? "" : w;
    }
    function Vn(w, f) {
      if (!wt.value || !(w.currentTarget instanceof HTMLElement)) return;
      const c = wt.value.getBoundingClientRect(), I = w.currentTarget.getBoundingClientRect();
      _s.value = {
        right: Math.max(4, c.right - I.right) + "px",
        top: Math.max(4, Math.min(c.height - 245, I.bottom - c.top + 4)) + "px"
      }, St(f.id);
    }
    const Ms = re(
      () => [
        ...new Set(d.value.map((w) => w.stack).filter((w) => !!w))
      ].map((w) => ({
        name: w,
        id: w
      }))
    ), xs = re(
      () => E.value === "Containers" ? d.value : E.value === "Stacks" ? Ms.value : h.value[E.value] || []
    ), ve = re(
      () => xs.value.filter(
        (w) => (Ne.value === "All" || w.state === Ne.value) && (!Oe.value || Oe.value === w.stack) && [w.name, w.image, w.id, w.ports, w.stack].join(" ").toLowerCase().includes(F.value.toLowerCase())
      ).sort(
        (w, f) => Le.value ? yt.value * String(w[Le.value]).localeCompare(
          String(f[Le.value]),
          "en",
          {
            numeric: !0
          }
        ) : 0
      )
    );
    function Un(w) {
      yt.value = Le.value === w ? -yt.value : 1, Le.value = w;
    }
    const Pe = re(
      () => ve.value.filter((w) => oe.value.includes(w.id))
    ), je = (w) => d.value.filter((f) => {
      switch (E.value) {
        case "Images":
          return f.imageID === w.id;
        case "Networks":
          return Ee(f.networks || []).includes(w.name);
        case "Volumes":
          return Ee(f.volumes || []).includes(w.name);
        case "Stacks":
          return f.stack === w.name;
        default:
          return !1;
      }
    }), Fn = re(() => [
      {
        label: "Containers running",
        icon: es,
        value: d.value.filter((w) => w.state === "Running").length,
        context: "of " + d.value.length
      },
      {
        label: "Local images",
        icon: ts,
        value: h.value.Images.length,
        context: ""
      },
      {
        label: "Engine capacity",
        icon: ri,
        value: h.value.info.CPUs + " CPUs",
        context: qe(Number(h.value.info.Memory))
      }
    ]);
    function Bs(w, f, c) {
      st.value = { label: w, description: f, run: c }, U.value = "Confirm";
    }
    function Nt(w, f) {
      return w === "Remove" ? a.value.manage && ["Stopped", "Created", "Dead"].includes(f.state || "") : a.value.operate ? w === "Start" ? ["Stopped", "Created"].includes(f.state || "") : w === "Resume" ? f.state === "Paused" : f.state === "Running" : !1;
    }
    const be = re(() => [
      ...a.value.operate ? ["Start", "Stop", "Restart", "Pause", "Resume"] : [],
      ...a.value.manage ? ["Remove"] : []
    ]), Ps = re(
      () => a.value.logs || a.value.exec || be.value.length > 0
    );
    async function js(w, f) {
      if (S.value) return;
      S.value = !0;
      const c = [];
      let I = "";
      try {
        for (const ae of f)
          try {
            await Ve(w, o.value, { id: ae.id }), K(ae.name, w);
          } catch (Ks) {
            c.push(ae.name), I = ot(Ks), K(ae.name, w + " failed");
          }
        await C(), c.length ? (U.value = "Operation failed", Te.value = I + " Affected: " + c.join(", ")) : Gt(w + " completed · " + f.length);
      } finally {
        S.value = !1;
      }
    }
    function Ct(w, f) {
      X.value = "";
      const c = f.filter((I) => Nt(w, I));
      if (!c.length) return Gt("No eligible containers");
      Bs(
        w,
        w + " " + c.length + " of " + f.length + " selected containers on " + o.value + "? " + c.map((I) => I.name).join(", "),
        () => js(w, c)
      );
    }
    function zn(w) {
      const f = {
        Images: "removeImage",
        Networks: "removeNetwork",
        Volumes: "removeVolume"
      }[E.value];
      f && Bs(
        "Remove",
        "Remove " + w.name + " from " + o.value + "? This cannot be undone.",
        () => js(f, [w])
      );
    }
    function Qt(w = "") {
      return {
        name: "",
        image: w,
        network: "bridge",
        ports: "",
        volume: "",
        mount: "/data",
        policy: "unless-stopped",
        env: "",
        stack: "",
        yaml: `services:
  web:
    image: nginx:alpine
    ports:
      - "8088:80"
  cache:
    image: redis:7-alpine`
      };
    }
    function Ds(w = "") {
      Te.value = "", J.value = Qt(w), U.value = i[E.value];
    }
    async function Hn() {
      if (S.value) return;
      const w = J.value, f = {
        Containers: "create",
        Stacks: "compose",
        Images: "pull",
        Volumes: "createVolume",
        Networks: "createNetwork"
      }[E.value];
      S.value = !0, Te.value = "";
      try {
        const c = E.value === "Containers" ? { ...w, yaml: void 0 } : E.value === "Stacks" ? { name: w.name, services: Vl(w.yaml || "") } : { name: w.name };
        await Ve(f, o.value, c), K(w.name, f), U.value = "", J.value = Qt(), await C(), Gt(w.name + " added");
      } catch (c) {
        Te.value = ot(c), K(w.name, f + " failed");
      } finally {
        S.value = !1;
      }
    }
    async function Jn() {
      const w = B.value, f = tt.value.trim();
      if (!(!f || !w || S.value)) {
        S.value = !0, tt.value = "";
        try {
          const c = await Ve(
            "exec",
            o.value,
            { id: w.id, command: f }
          );
          kt.value = [
            ...kt.value,
            "$ " + f,
            c.text,
            "Exit " + c.code
          ].slice(-30), K(w.name, "Command · exit " + c.code);
        } catch (c) {
          v.value = ot(c), K(w.name, "Command failed");
        } finally {
          S.value = !1;
        }
      }
    }
    function Wt(w, f) {
      const c = document.createElement("a");
      c.href = URL.createObjectURL(new Blob([w])), c.download = f, c.click(), setTimeout(() => URL.revokeObjectURL(c.href), 1e3);
    }
    function Yn(w) {
      nt("Containers"), Ds(w);
    }
    function Gn() {
      S.value || (U.value ? U.value = "" : X.value ? X.value = "" : B.value = null);
    }
    return C(), (w, f) => (y(), k("div", {
      ref_key: "surface",
      ref: wt,
      class: "shell",
      "aria-busy": S.value || b.value,
      onClick: f[41] || (f[41] = (c) => X.value = ""),
      onKeydown: Xn(ge(Gn, ["stop"]), ["esc"])
    }, [
      m("main", {
        onScroll: f[17] || (f[17] = (c) => X.value = ""),
        inert: S.value || !!B.value || !!U.value
      }, [
        m("div", zl, [
          m("div", Hl, [
            z(P(ts))
          ]),
          m("div", Jl, [
            f[42] || (f[42] = m("h1", { class: "kx-title" }, "Docker", -1)),
            m("div", Yl, N(b.value ? "Loading engines…" : o.value ? a.value.manage ? "Resource management" : a.value.operate ? "Container operations" : "Engine inventory" : "No engine selected"), 1)
          ]),
          m("div", Gl, [
            l.value.length ? (y(), k("div", Ql, [
              m("button", {
                class: "kx-btn kx-btn-ghost",
                title: "Switch host",
                "aria-expanded": X.value === "host",
                onClick: f[0] || (f[0] = ge((c) => St("host"), ["stop"]))
              }, [
                z(P(zs)),
                j(N(o.value), 1),
                z(P(ai))
              ], 8, Wl),
              X.value === "host" ? (y(), k("div", Xl, [
                (y(!0), k(D, null, Y(l.value, (c) => (y(), k("button", {
                  onClick: (I) => {
                    nt(E.value), C(c);
                  }
                }, [
                  j(N(c), 1),
                  o.value === c ? (y(), ce(P(Vs), { key: 0 })) : x("", !0)
                ], 8, Zl))), 256))
              ])) : x("", !0)
            ])) : x("", !0),
            o.value && !p.value && !b.value && a.value.manage ? (y(), k("button", {
              key: 1,
              class: "kx-btn kx-btn-primary",
              title: i[E.value],
              "aria-label": i[E.value],
              onClick: f[1] || (f[1] = (c) => Ds())
            }, [
              (y(), ce(De(E.value === "Images" ? P(It) : P(di)))),
              j(N(i[E.value]), 1)
            ], 8, eo)) : x("", !0),
            m("button", {
              class: "kx-iconbtn",
              title: "Refresh inventory",
              disabled: b.value,
              onClick: f[2] || (f[2] = (c) => C())
            }, [
              z(P(ns))
            ], 8, to),
            o.value && !p.value && !b.value ? (y(), k("div", so, [
              m("button", {
                class: "kx-iconbtn",
                title: "Host options",
                "aria-label": "Host options",
                onClick: f[3] || (f[3] = ge((c) => St("options"), ["stop"]))
              }, [
                z(P(Us))
              ]),
              X.value === "options" ? (y(), k("div", no, [
                m("button", {
                  onClick: f[4] || (f[4] = (c) => U.value = "Host details")
                }, [
                  z(P(zs)),
                  f[43] || (f[43] = j("Host details", -1))
                ]),
                m("button", {
                  onClick: f[5] || (f[5] = (c) => U.value = "Activity")
                }, [
                  z(P(ni)),
                  f[44] || (f[44] = j("Activity", -1))
                ])
              ])) : x("", !0)
            ])) : x("", !0)
          ])
        ]),
        b.value ? (y(), k("div", io, " Loading Docker inventory… ")) : p.value ? (y(), k("div", lo, [
          j(N(p.value), 1),
          m("button", {
            class: "link",
            onClick: f[6] || (f[6] = (c) => C())
          }, "Retry")
        ])) : o.value ? (y(), k(D, { key: 3 }, [
          m("div", ao, [
            (y(), k(D, null, Y(n, (c, I) => m("button", {
              "aria-pressed": E.value === I,
              onClick: (ae) => nt(I)
            }, [
              (y(), ce(De(c))),
              j(N(I), 1)
            ], 8, ro)), 64))
          ]),
          m("section", null, [
            E.value === "Containers" ? (y(), k("div", co, [
              (y(!0), k(D, null, Y(Fn.value, (c) => (y(), k("article", {
                key: c.label
              }, [
                m("div", uo, [
                  (y(), ce(De(c.icon))),
                  j(N(c.label), 1)
                ]),
                m("div", fo, [
                  j(N(c.value) + " ", 1),
                  m("small", null, N(c.context), 1)
                ])
              ]))), 128))
            ])) : x("", !0),
            m("article", ho, [
              m("div", po, [
                E.value === "Containers" ? (y(), k("div", mo, [
                  (y(), k(D, null, Y(["All", "Running", "Stopped", "Paused"], (c) => m("button", {
                    class: Ce({ current: Ne.value === c }),
                    onClick: (I) => {
                      Ne.value = c, oe.value = [];
                    }
                  }, [
                    c !== "All" ? (y(), k("i", {
                      key: 0,
                      class: Ce(c)
                    }, null, 2)) : x("", !0),
                    j(N(c), 1),
                    m("small", null, N(c === "All" ? d.value.length : d.value.filter((I) => I.state === c).length), 1)
                  ], 10, go)), 64))
                ])) : x("", !0),
                f[46] || (f[46] = m("div", { class: "spacer" }, null, -1)),
                m("div", yo, [
                  z(P(gi)),
                  Z(m("input", {
                    type: "search",
                    placeholder: "Search " + E.value.toLowerCase() + "…",
                    "onUpdate:modelValue": f[7] || (f[7] = (c) => F.value = c),
                    onInput: f[8] || (f[8] = (c) => oe.value = [])
                  }, null, 40, vo), [
                    [ke, F.value]
                  ])
                ]),
                E.value === "Containers" ? (y(), k("div", bo, [
                  m("button", {
                    class: Ce(["kx-btn kx-btn-ghost", { active: Oe.value }]),
                    onClick: f[9] || (f[9] = ge((c) => St("filter"), ["stop"]))
                  }, [
                    z(P(yi)),
                    j(N(Oe.value || "Filter"), 1)
                  ], 2),
                  X.value === "filter" ? (y(), k("div", ko, [
                    f[45] || (f[45] = m("label", null, "Stack", -1)),
                    (y(!0), k(D, null, Y(["", ...Ms.value.map((c) => c.name)], (c) => (y(), k("button", {
                      onClick: (I) => {
                        Oe.value = c, oe.value = [];
                      }
                    }, [
                      j(N(c || "All stacks"), 1),
                      Oe.value === c ? (y(), ce(P(Vs), { key: 0 })) : x("", !0)
                    ], 8, wo))), 256))
                  ])) : x("", !0)
                ])) : x("", !0)
              ]),
              Pe.value.length ? (y(), k("div", So, [
                m("b", null, N(Pe.value.length) + " selected", 1),
                (y(!0), k(D, null, Y(be.value, (c) => (y(), k("button", {
                  onClick: (I) => Ct(c, Pe.value)
                }, N(c), 9, No))), 256)),
                m("button", {
                  onClick: f[10] || (f[10] = (c) => oe.value = []),
                  title: "Clear selection"
                }, [
                  z(P(is))
                ])
              ])) : x("", !0),
              m("div", {
                class: "scroll",
                onScroll: f[15] || (f[15] = (c) => X.value = "")
              }, [
                E.value === "Containers" ? (y(), k("table", Co, [
                  m("thead", null, [
                    m("tr", null, [
                      Z(m("th", null, [
                        be.value.length ? (y(), k("input", {
                          key: 0,
                          "aria-label": "Select all",
                          type: "checkbox",
                          checked: !!ve.value.length && Pe.value.length === ve.value.length,
                          indeterminate: Pe.value.length > 0 && Pe.value.length < ve.value.length,
                          onChange: f[11] || (f[11] = (c) => oe.value = c.target.checked ? ve.value.map((I) => I.id) : [])
                        }, null, 40, Ao)) : x("", !0)
                      ], 512), [
                        [Xt, be.value.length]
                      ]),
                      (y(), k(D, null, Y({
                        name: "Name",
                        state: "Status",
                        image: "Image",
                        ports: "Ports",
                        stack: "Stack",
                        age: "Status detail"
                      }, (c, I) => m("th", null, [
                        m("button", {
                          onClick: (ae) => Un(I)
                        }, [
                          j(N(c), 1),
                          I !== "ports" ? (y(), ce(De(
                            Le.value === I ? yt.value === 1 ? P(oi) : P(ii) : P(li)
                          ), { key: 0 })) : x("", !0)
                        ], 8, Io)
                      ])), 64)),
                      m("th", null, N(Ps.value ? "Actions" : ""), 1)
                    ])
                  ]),
                  m("tbody", null, [
                    (y(!0), k(D, null, Y(ve.value, (c) => (y(), k("tr", {
                      key: c.id,
                      onClick: (I) => it(c),
                      class: Ce({ picked: oe.value.includes(c.id) })
                    }, [
                      Z(m("td", {
                        onClick: f[13] || (f[13] = ge(() => {
                        }, ["stop"]))
                      }, [
                        be.value.length ? Z((y(), k("input", {
                          key: 0,
                          type: "checkbox",
                          "aria-label": "Select " + c.name,
                          value: c.id,
                          "onUpdate:modelValue": f[12] || (f[12] = (I) => oe.value = I)
                        }, null, 8, Lo)), [
                          [Zn, oe.value]
                        ]) : x("", !0)
                      ], 512), [
                        [Xt, be.value.length]
                      ]),
                      m("td", null, [
                        m("div", To, [
                          z(t, {
                            image: c.image ?? c.name
                          }, null, 8, ["image"]),
                          m("div", null, [
                            m("button", Eo, N(c.name), 1),
                            m("code", null, N(c.id.slice(0, 12)), 1)
                          ])
                        ])
                      ]),
                      m("td", null, [
                        m("span", {
                          class: Ce(["badge", c.state])
                        }, [
                          f[47] || (f[47] = m("i", null, null, -1)),
                          j(N(c.state), 1)
                        ], 2)
                      ]),
                      m("td", null, [
                        m("span", {
                          class: "clip",
                          title: c.image
                        }, N(c.image), 9, $o)
                      ]),
                      m("td", null, [
                        c.ports ? (y(), k("span", _o, [
                          j(N(c.ports.split(",")[0]), 1),
                          c.ports?.includes(",") ? (y(), k("small", Mo, " +" + N(c.ports.split(",").length - 1), 1)) : x("", !0)
                        ])) : (y(), k(D, { key: 1 }, [
                          j("—")
                        ], 64))
                      ]),
                      m("td", null, N(c.stack || "—"), 1),
                      m("td", null, N(c.age), 1),
                      m("td", null, [
                        Ps.value ? (y(), k("div", {
                          key: 1,
                          class: "icons",
                          onClick: f[14] || (f[14] = ge(() => {
                          }, ["stop"]))
                        }, [
                          a.value.logs ? (y(), k("button", {
                            key: 0,
                            title: "Logs",
                            onClick: (I) => it(c, "Logs")
                          }, [
                            z(P(mi))
                          ], 8, xo)) : x("", !0),
                          a.value.exec ? (y(), k("button", {
                            key: 1,
                            disabled: c.state !== "Running",
                            title: "Terminal",
                            onClick: (I) => it(c, "Terminal")
                          }, [
                            z(P(bi))
                          ], 8, Bo)) : x("", !0),
                          be.value.some((I) => Nt(I, c)) ? (y(), k("button", {
                            key: 2,
                            title: "Container actions",
                            onClick: (I) => Vn(I, c)
                          }, [
                            z(P(Us))
                          ], 8, Po)) : x("", !0),
                          X.value === c.id ? (y(), k("div", {
                            key: 3,
                            class: "popup context",
                            style: ei(_s.value)
                          }, [
                            (y(!0), k(D, null, Y({
                              Start: P(Fs),
                              Resume: P(Fs),
                              Pause: P(hi),
                              Stop: P(vi),
                              Restart: P(pi),
                              Remove: P(ki)
                            }, (I, ae) => Z((y(), k("button", {
                              class: Ce({ danger: ae === "Remove" }),
                              onClick: (Ks) => Ct(ae, [c])
                            }, [
                              (y(), ce(De(I))),
                              j(N(ae), 1)
                            ], 10, jo)), [
                              [Xt, Nt(ae, c)]
                            ])), 256))
                          ], 4)) : x("", !0)
                        ])) : (y(), ce(P(ss), {
                          key: 0,
                          "aria-hidden": "true"
                        }))
                      ])
                    ], 10, Oo))), 128))
                  ])
                ])) : (y(), k("table", Do, [
                  m("thead", null, [
                    m("tr", null, [
                      f[48] || (f[48] = m("th", null, "Name", -1)),
                      m("th", null, N(E.value === "Stacks" ? "Status" : E.value === "Networks" ? "Subnet" : E.value === "Volumes" ? "Driver" : "Size"), 1),
                      f[49] || (f[49] = m("th", null, "Containers", -1)),
                      f[50] || (f[50] = m("th", null, null, -1))
                    ])
                  ]),
                  m("tbody", null, [
                    (y(!0), k(D, null, Y(ve.value, (c) => (y(), k("tr", {
                      onClick: (I) => it(c)
                    }, [
                      m("td", null, [
                        m("div", Ro, [
                          E.value === "Images" ? (y(), ce(t, {
                            key: 0,
                            image: c.name
                          }, null, 8, ["image"])) : (y(), ce(De(n[E.value]), { key: 1 })),
                          m("button", qo, N(c.name), 1)
                        ])
                      ]),
                      m("td", null, N(E.value === "Stacks" ? je(c).filter((I) => I.state === "Running").length + " running" : E.value === "Volumes" ? c.driver : E.value === "Networks" ? c.subnet || "—" : P(qe)(c.size)), 1),
                      m("td", null, N(je(c).length), 1),
                      m("td", null, [
                        z(P(ss))
                      ])
                    ], 8, Ko))), 256))
                  ])
                ]))
              ], 32),
              ve.value.length ? x("", !0) : (y(), k("div", Vo, [
                j(" No matching " + N(E.value.toLowerCase()), 1),
                m("button", {
                  class: "link",
                  onClick: f[16] || (f[16] = (c) => nt(E.value))
                }, "Clear filters")
              ])),
              m("footer", null, " Showing " + N(ve.value.length) + " of " + N(xs.value.length) + " " + N(E.value.toLowerCase()), 1)
            ])
          ])
        ], 64)) : (y(), k("div", oo, " No Docker engines configured. Ask your administrator to configure KICKSIDE_DOCKER_HOSTS. "))
      ], 40, Fl),
      B.value ? (y(), k("div", {
        key: 0,
        class: "shade",
        onClick: f[25] || (f[25] = ge((c) => !S.value && (B.value = null), ["self"]))
      }, [
        m("div", {
          class: "drawer",
          inert: S.value || !!U.value,
          role: "dialog",
          "aria-label": "Details"
        }, [
          m("div", Fo, [
            B.value.image ? (y(), ce(t, {
              key: 0,
              image: B.value.image
            }, null, 8, ["image"])) : x("", !0),
            m("h2", null, N(B.value.name), 1),
            f[51] || (f[51] = m("div", { class: "spacer" }, null, -1)),
            m("button", {
              title: "Close",
              onClick: f[18] || (f[18] = (c) => B.value = null)
            }, [
              z(P(is))
            ])
          ]),
          B.value.image ? (y(), k(D, { key: 0 }, [
            m("div", zo, [
              m("span", {
                class: Ce(["badge", B.value.state])
              }, [
                f[52] || (f[52] = m("i", null, null, -1)),
                j(N(B.value.state), 1)
              ], 2),
              j(N(B.value.age) + " ", 1),
              f[53] || (f[53] = m("div", { class: "spacer" }, null, -1)),
              (y(!0), k(D, null, Y(be.value, (c) => (y(), k(D, null, [
                Nt(c, B.value) ? (y(), k("button", {
                  key: 0,
                  class: "kx-btn kx-btn-ghost",
                  onClick: (I) => Ct(c, [B.value])
                }, N(c), 9, Ho)) : x("", !0)
              ], 64))), 256))
            ]),
            v.value ? (y(), k("p", Jo, N(v.value), 1)) : x("", !0),
            A.value ? (y(), k("p", Yo, "Loading…")) : x("", !0),
            m("div", Go, [
              (y(!0), k(D, null, Y(_.value, (c) => (y(), k("button", {
                class: Ce({ current: me.value === c }),
                onClick: (I) => me.value = c
              }, N(c), 11, Qo))), 256))
            ]),
            me.value === "Overview" ? (y(), k(D, { key: 2 }, [
              B.value.state === "Running" ? (y(), k("div", Wo, [
                j(" CPU " + N(L.value.cpu == null ? "—" : L.value.cpu.toFixed(1) + "%") + " · Memory " + N(P(qe)(L.value.mem)) + " / " + N(P(qe)(L.value.limit)), 1),
                m("button", {
                  title: "Refresh statistics",
                  onClick: H
                }, [
                  z(P(ns))
                ])
              ])) : x("", !0),
              (y(!0), k(D, null, Y({
                "Container ID": B.value.id,
                Image: B.value.image,
                Stack: B.value.stack,
                Ports: B.value.ports,
                Network: B.value.network,
                Volumes: B.value.volume
              }, (c, I) => (y(), k("div", Xo, [
                j(N(I), 1),
                m("b", null, N(c || "—"), 1)
              ]))), 256))
            ], 64)) : x("", !0),
            me.value === "Logs" ? (y(), k(D, { key: 3 }, [
              m("div", Zo, [
                Z(m("input", {
                  "onUpdate:modelValue": f[19] || (f[19] = (c) => bt.value = c),
                  placeholder: "Filter logs…",
                  type: "search"
                }, null, 512), [
                  [ke, bt.value]
                ]),
                m("button", {
                  class: "kx-btn kx-btn-ghost",
                  title: "Refresh logs",
                  onClick: H
                }, [
                  z(P(ns))
                ]),
                m("button", {
                  title: "Download logs",
                  onClick: f[20] || (f[20] = (c) => Wt(le.value, B.value.name + ".log"))
                }, [
                  z(P(It))
                ])
              ]),
              m("pre", null, N(le.value || "No matching lines"), 1)
            ], 64)) : x("", !0),
            me.value === "Terminal" ? (y(), k(D, { key: 4 }, [
              B.value.state !== "Running" ? (y(), k("p", ea, " Start the container to open a command session. ")) : (y(), k(D, { key: 1 }, [
                f[55] || (f[55] = m("p", null, " Runs a single shell command inside the selected container. Output is limited. A timeout does not stop the process. ", -1)),
                m("form", {
                  class: "console",
                  onSubmit: ge(Jn, ["prevent"])
                }, [
                  m("pre", null, N(kt.value.join(`
`)), 1),
                  m("label", null, [
                    f[54] || (f[54] = j("$ ", -1)),
                    Z(m("input", {
                      "aria-label": "Command",
                      maxlength: "4096",
                      autocomplete: "off",
                      "onUpdate:modelValue": f[21] || (f[21] = (c) => tt.value = c)
                    }, null, 512), [
                      [ke, tt.value]
                    ])
                  ])
                ], 32)
              ], 64))
            ], 64)) : x("", !0),
            me.value === "Inspect" ? (y(), k(D, { key: 5 }, [
              m("button", {
                class: "link",
                onClick: f[22] || (f[22] = (c) => Wt(JSON.stringify(B.value, null, 2), B.value.name + ".json"))
              }, [
                z(P(It)),
                f[56] || (f[56] = j("Download inventory JSON ", -1))
              ]),
              m("pre", null, N(JSON.stringify(B.value, null, 2)), 1)
            ], 64)) : x("", !0)
          ], 64)) : (y(), k(D, { key: 1 }, [
            (y(!0), k(D, null, Y(B.value, (c, I) => (y(), k("div", ta, [
              j(N(I), 1),
              m("b", null, N(I === "size" ? P(qe)(Number(c)) : c), 1)
            ]))), 256)),
            E.value === "Stacks" ? (y(), k("div", sa, [
              (y(!0), k(D, null, Y(be.value, (c) => (y(), k("button", {
                class: "kx-btn kx-btn-ghost",
                onClick: (I) => Ct(c, je(B.value))
              }, N(c), 9, na))), 256))
            ])) : (y(), k("div", ia, [
              a.value.manage && E.value === "Images" ? (y(), k("button", {
                key: 0,
                class: "kx-btn kx-btn-primary",
                onClick: f[23] || (f[23] = (c) => Yn(B.value.name))
              }, " Run image")) : x("", !0),
              a.value.manage ? (y(), k("button", {
                key: 1,
                class: "kx-btn kx-btn-ghost danger",
                disabled: !!je(B.value).length || E.value === "Networks" && ["bridge", "host", "none"].includes(B.value.name),
                onClick: f[24] || (f[24] = (c) => zn(B.value))
              }, " Remove ", 8, la)) : x("", !0)
            ])),
            f[58] || (f[58] = m("h3", null, "Connected containers", -1)),
            je(B.value).length ? x("", !0) : (y(), k("p", oa, "No connected containers")),
            (y(!0), k(D, null, Y(je(B.value), (c) => (y(), k("button", {
              class: "pair",
              onClick: (I) => {
                nt("Containers"), it(c);
              }
            }, [
              z(t, {
                image: c.image ?? c.name
              }, null, 8, ["image"]),
              j(N(c.name) + " ", 1),
              f[57] || (f[57] = m("div", { class: "spacer" }, null, -1)),
              j(" " + N(c.state), 1),
              z(P(ss))
            ], 8, aa))), 256))
          ], 64))
        ], 8, Uo)
      ])) : x("", !0),
      U.value ? (y(), k("div", {
        key: 1,
        class: "shade center",
        onClick: f[40] || (f[40] = ge((c) => !S.value && (U.value = ""), ["self"]))
      }, [
        m("div", {
          class: "dialog",
          inert: S.value,
          role: "dialog",
          "aria-label": U.value
        }, [
          m("div", ca, [
            m("h2", null, N(U.value === "Confirm" ? st.value.label : U.value), 1),
            f[59] || (f[59] = m("div", { class: "spacer" }, null, -1)),
            m("button", {
              title: "Close dialog",
              onClick: f[26] || (f[26] = (c) => U.value = "")
            }, [
              z(P(is))
            ])
          ]),
          U.value === "Host details" ? (y(!0), k(D, { key: 0 }, Y(h.value.info, (c, I) => (y(), k("div", ua, [
            j(N(I), 1),
            m("b", null, N(I === "Memory" ? P(qe)(Number(c)) : c), 1)
          ]))), 256)) : U.value === "Operation failed" ? (y(), k("p", fa, N(Te.value), 1)) : U.value === "Activity" ? (y(), k(D, { key: 2 }, [
            m("div", ha, [
              m("b", null, N(o.value), 1),
              f[61] || (f[61] = m("div", { class: "spacer" }, null, -1)),
              m("button", {
                class: "kx-btn kx-btn-ghost",
                onClick: f[27] || (f[27] = (c) => Wt(JSON.stringify(h.value.Activity, null, 2), "events.json"))
              }, [
                z(P(It)),
                f[60] || (f[60] = j("Export ", -1))
              ])
            ]),
            f[62] || (f[62] = m("p", null, "Operations from this session only.", -1)),
            (y(!0), k(D, null, Y(h.value.Activity, (c) => (y(), k("div", {
              key: c.id,
              class: "pair"
            }, [
              m("b", null, N(c.name), 1),
              j(N(c.action) + " · " + N(c.time), 1)
            ]))), 128))
          ], 64)) : U.value === "Confirm" ? (y(), k(D, { key: 3 }, [
            m("p", null, N(st.value.description), 1),
            m("div", da, [
              m("button", {
                class: "kx-btn kx-btn-ghost",
                onClick: f[28] || (f[28] = (c) => U.value = "")
              }, " Cancel"),
              m("button", {
                class: "kx-btn kx-btn-primary",
                onClick: f[29] || (f[29] = (c) => {
                  U.value = "", st.value.run();
                })
              }, N(st.value.label), 1)
            ])
          ], 64)) : (y(), k("form", {
            key: 4,
            onSubmit: ge(Hn, ["prevent"])
          }, [
            m("p", null, "Target engine · " + N(o.value), 1),
            m("label", null, [
              j(N(E.value === "Images" ? "Image reference" : "Name"), 1),
              Z(m("input", {
                required: "",
                "onUpdate:modelValue": f[30] || (f[30] = (c) => J.value.name = c),
                pattern: E.value === "Images" ? "[a-zA-Z0-9._/:\\-]+" : "[a-zA-Z0-9._\\-]+",
                placeholder: E.value === "Images" ? "nginx:alpine" : "my-service"
              }, null, 8, pa), [
                [
                  ke,
                  J.value.name,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            E.value === "Containers" ? (y(), k(D, { key: 0 }, [
              m("label", null, [
                f[63] || (f[63] = j("Image", -1)),
                Z(m("input", {
                  "aria-label": "Image",
                  required: "",
                  "onUpdate:modelValue": f[31] || (f[31] = (c) => J.value.image = c),
                  list: "images",
                  placeholder: "nginx:alpine"
                }, null, 512), [
                  [
                    ke,
                    J.value.image,
                    void 0,
                    { trim: !0 }
                  ]
                ]),
                m("datalist", ma, [
                  (y(!0), k(D, null, Y(h.value.Images, (c) => (y(), k("option", null, N(c.name), 1))), 256))
                ])
              ]),
              m("label", null, [
                f[64] || (f[64] = j("Port mappings (loopback TCP)", -1)),
                Z(m("input", {
                  "onUpdate:modelValue": f[32] || (f[32] = (c) => J.value.ports = c),
                  placeholder: "8088:80, 8443:443"
                }, null, 512), [
                  [
                    ke,
                    J.value.ports,
                    void 0,
                    { trim: !0 }
                  ]
                ])
              ]),
              m("div", ga, [
                m("label", null, [
                  f[65] || (f[65] = j("Network", -1)),
                  Z(m("select", {
                    "onUpdate:modelValue": f[33] || (f[33] = (c) => J.value.network = c)
                  }, [
                    (y(!0), k(D, null, Y(h.value.Networks.filter((c) => c.name !== "host"), (c) => (y(), k("option", null, N(c.name), 1))), 256))
                  ], 512), [
                    [Zt, J.value.network]
                  ])
                ]),
                m("label", null, [
                  f[66] || (f[66] = j("Restart policy", -1)),
                  Z(m("select", {
                    "onUpdate:modelValue": f[34] || (f[34] = (c) => J.value.policy = c)
                  }, [
                    (y(), k(D, null, Y([
                      "unless-stopped",
                      "always",
                      "on-failure",
                      "no"
                    ], (c) => m("option", null, N(c), 1)), 64))
                  ], 512), [
                    [Zt, J.value.policy]
                  ])
                ])
              ]),
              m("div", ya, [
                m("label", null, [
                  f[68] || (f[68] = j("Volume", -1)),
                  Z(m("select", {
                    "onUpdate:modelValue": f[35] || (f[35] = (c) => J.value.volume = c)
                  }, [
                    f[67] || (f[67] = m("option", { value: "" }, "None", -1)),
                    (y(!0), k(D, null, Y(h.value.Volumes, (c) => (y(), k("option", null, N(c.name), 1))), 256))
                  ], 512), [
                    [Zt, J.value.volume]
                  ])
                ]),
                m("label", null, [
                  f[69] || (f[69] = j("Mount path", -1)),
                  Z(m("input", {
                    disabled: !J.value.volume,
                    "onUpdate:modelValue": f[36] || (f[36] = (c) => J.value.mount = c),
                    required: "",
                    pattern: "/.*"
                  }, null, 8, va), [
                    [ke, J.value.mount]
                  ])
                ])
              ]),
              m("label", null, [
                f[70] || (f[70] = j("Environment variables", -1)),
                Z(m("textarea", {
                  "onUpdate:modelValue": f[37] || (f[37] = (c) => J.value.env = c),
                  placeholder: "KEY=value"
                }, null, 512), [
                  [ke, J.value.env]
                ])
              ])
            ], 64)) : x("", !0),
            E.value === "Stacks" ? (y(), k("label", ba, [
              f[71] || (f[71] = j("Compose YAML · image and ports only", -1)),
              Z(m("textarea", {
                rows: "11",
                "onUpdate:modelValue": f[38] || (f[38] = (c) => J.value.yaml = c),
                required: ""
              }, null, 512), [
                [ke, J.value.yaml]
              ])
            ])) : x("", !0),
            E.value === "Networks" ? (y(), k("p", ka, " Creates a bridge network with an engine-assigned subnet. ")) : x("", !0),
            E.value === "Volumes" ? (y(), k("p", wa, "Uses the local volume driver.")) : x("", !0),
            Te.value ? (y(), k("p", Sa, N(Te.value), 1)) : x("", !0),
            m("div", Na, [
              m("button", {
                type: "button",
                class: "kx-btn kx-btn-ghost",
                onClick: f[39] || (f[39] = (c) => U.value = "")
              }, " Cancel"),
              m("button", Ca, N(U.value), 1)
            ])
          ], 32))
        ], 8, ra)
      ])) : x("", !0),
      S.value ? (y(), k("div", Aa, "Waiting for the engine…")) : vt.value ? (y(), k("div", Ia, N(vt.value), 1)) : x("", !0)
    ], 40, Ul));
  }
});
export {
  Ta as default
};
