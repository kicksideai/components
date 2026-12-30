import { h as Ne, onBeforeUnmount as st, defineComponent as ye, computed as J, openBlock as s, createElementBlock as i, createElementVNode as l, toDisplayString as r, Fragment as C, renderList as L, createTextVNode as c, createCommentVNode as m, withDirectives as D, vModelSelect as oe, vModelText as N, ref as y, createVNode as S, unref as x, watch as Ae, onMounted as Dt, withModifiers as Pe, normalizeClass as j, createBlock as Z, resolveDynamicComponent as we, isRef as Ut, vModelCheckbox as ke, nextTick as Lt } from "vue";
import { u as Vt } from "./wc-runtime-D3q7-YDu.js";
import { on as At, api as Me, host as Re } from "@wippy-fe/proxy";
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pt = (v) => v.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var xe = {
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
const Rt = ({ size: v, strokeWidth: p = 2, absoluteStrokeWidth: M, color: q, iconNode: h, name: f, class: I, ...$ }, { slots: g }) => Ne(
  "svg",
  {
    ...xe,
    width: v || xe.width,
    height: v || xe.height,
    stroke: q || xe.stroke,
    "stroke-width": M ? Number(p) * 24 / Number(v) : p,
    class: ["lucide", `lucide-${Pt(f ?? "icon")}`],
    ...$
  },
  [...h.map((U) => Ne(...U)), ...g.default ? [g.default()] : []]
);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const w = (v, p) => (M, { slots: q }) => Ne(
  Rt,
  {
    ...M,
    iconNode: p,
    name: v
  },
  q
);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Et = w("AlignLeftIcon", [
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M17 18H3", key: "1amg6g" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nt = w("ArrowLeftIcon", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ot = w("AtSignIcon", [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8", key: "7n84p3" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tt = w("Building2Icon", [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zt = w("CalendarDaysIcon", [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ze = w("CheckIcon", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xe = w("ChevronDownIcon", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _e = w("ChevronUpIcon", [
  ["path", { d: "m18 15-6-6-6 6", key: "153udz" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const et = w("CopyIcon", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ht = w("DownloadIcon", [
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
const jt = w("ExternalLinkIcon", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ft = w("FilePlus2Icon", [
  ["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M3 15h6", key: "4e2qda" }],
  ["path", { d: "M6 12v6", key: "1u72j0" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bt = w("GlobeIcon", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jt = w("GripVerticalIcon", [
  ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }],
  ["circle", { cx: "9", cy: "5", r: "1", key: "hp0tcf" }],
  ["circle", { cx: "9", cy: "19", r: "1", key: "fkjjf6" }],
  ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }],
  ["circle", { cx: "15", cy: "5", r: "1", key: "19l28e" }],
  ["circle", { cx: "15", cy: "19", r: "1", key: "f4zoj3" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wt = w("HashIcon", [
  ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
  ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
  ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
  ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yt = w("InboxIcon", [
  ["polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12", key: "o97t9d" }],
  [
    "path",
    {
      d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
      key: "oot6mr"
    }
  ]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tt = w("LayersIcon", [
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
const Gt = w("Link2Icon", [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
  ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
  ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kt = w("ListChecksIcon", [
  ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
  ["path", { d: "m3 7 2 2 4-4", key: "1obspn" }],
  ["path", { d: "M13 6h8", key: "15sg57" }],
  ["path", { d: "M13 12h8", key: "h98zly" }],
  ["path", { d: "M13 18h8", key: "oe0vm4" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qt = w("ListOrderedIcon", [
  ["path", { d: "M10 12h11", key: "6m4ad9" }],
  ["path", { d: "M10 18h11", key: "11hvi2" }],
  ["path", { d: "M10 6h11", key: "c7qv1k" }],
  ["path", { d: "M4 10h2", key: "16xx2s" }],
  ["path", { d: "M4 6h1v4", key: "cnovpq" }],
  ["path", { d: "M6 18H4c0-1 2-2 2-3s-1-1.5-2-1", key: "m9a95d" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zt = w("ListTodoIcon", [
  ["rect", { x: "3", y: "5", width: "6", height: "6", rx: "1", key: "1defrl" }],
  ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
  ["path", { d: "M13 6h8", key: "15sg57" }],
  ["path", { d: "M13 12h8", key: "h98zly" }],
  ["path", { d: "M13 18h8", key: "oe0vm4" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xt = w("LockIcon", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _t = w("MailIcon", [
  ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
  ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const el = w("MessageSquareTextIcon", [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }],
  ["path", { d: "M13 8H7", key: "14i4kc" }],
  ["path", { d: "M17 12H7", key: "16if0g" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tl = w("MonitorIcon", [
  ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ll = w("PaperclipIcon", [
  ["path", { d: "M13.234 20.252 21 12.3", key: "1cbrk9" }],
  [
    "path",
    {
      d: "m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486",
      key: "1pkts6"
    }
  ]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ee = w("PlusIcon", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nl = w("Redo2Icon", [
  ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
  ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const it = w("SearchIcon", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sl = w("SmartphoneIcon", [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const il = w("SquareCheckIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ol = w("StarIcon", [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lt = w("Trash2Icon", [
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
const al = w("TypeIcon", [
  ["polyline", { points: "4 7 4 4 20 4 20 7", key: "1nosan" }],
  ["line", { x1: "9", x2: "15", y1: "20", y2: "20", key: "swin9y" }],
  ["line", { x1: "12", x2: "12", y1: "4", y2: "20", key: "1tx1rr" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ul = w("Undo2Icon", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rl = w("WorkflowIcon", [
  ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
  ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
  ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
]);
function dl(v) {
  let p, M = !1, q = !1, h = !1;
  function f() {
    q || (M = !0, !(h || p !== void 0 || document.hidden) && (p = window.setTimeout(async () => {
      p = void 0, M = !1, h = !0;
      try {
        await v();
      } finally {
        h = !1, M && f();
      }
    }, 350)));
  }
  const I = At("forms.changed", f);
  return document.addEventListener("visibilitychange", f), window.addEventListener("online", f), st(() => {
    q = !0, I(), window.clearTimeout(p), document.removeEventListener("visibilitychange", f), window.removeEventListener("online", f);
  }), f;
}
const vl = {
  key: 0,
  class: "box"
}, cl = { class: "metrics" }, pl = { key: 0 }, kl = ["max", "value"], fl = /* @__PURE__ */ ye({
  __name: "Insights",
  props: {
    counts: {},
    revision: {},
    sections: {}
  },
  setup(v) {
    const p = v, M = J(
      () => p.sections.map((q) => ({ id: q.id, title: q.title, count: p.counts["step." + q.id] ?? 0 }))
    );
    return (q, h) => v.counts.view ? (s(), i("section", vl, [
      l("h3", null, "Public page · revision " + r(v.revision), 1),
      l("div", cl, [
        (s(), i(C, null, L([
          ["view", "Views"],
          ["start", "Starts"],
          ["completed", "Submitted"]
        ], ([f, I]) => l("div", { key: f }, [
          l("small", null, r(I), 1),
          l("strong", null, r(v.counts[f] ?? 0), 1)
        ])), 64))
      ]),
      M.value.some((f) => f.count) ? (s(), i("details", pl, [
        h[0] || (h[0] = l("summary", null, "Step visits", -1)),
        (s(!0), i(C, null, L(M.value, (f) => (s(), i("label", {
          key: f.id
        }, [
          c(r(f.title) + " · " + r(f.count) + " ", 1),
          l("progress", {
            max: Math.max(v.counts.view, f.count),
            value: f.count
          }, null, 8, kl)
        ]))), 128))
      ])) : m("", !0),
      h[1] || (h[1] = l("small", null, "Views and first edits count once per page load. A skipped step can reflect branching.", -1))
    ])) : m("", !0);
  }
}), yl = ["aria-label"], ml = ["disabled"], bl = ["disabled"], Ce = /* @__PURE__ */ ye({
  __name: "Pager",
  props: {
    offset: {},
    more: { type: Boolean },
    size: {},
    busy: { type: Boolean },
    label: {}
  },
  emits: ["change"],
  setup(v) {
    return (p, M) => v.offset || v.more ? (s(), i("nav", {
      key: 0,
      "aria-label": v.label,
      class: "line"
    }, [
      l("button", {
        class: "kx-btn kx-btn-ghost",
        disabled: v.busy || !v.offset,
        onClick: M[0] || (M[0] = (q) => p.$emit("change", v.offset - v.size))
      }, " Previous ", 8, ml),
      l("small", null, "Page " + r(1 + Math.floor(v.offset / v.size)), 1),
      l("button", {
        class: "kx-btn kx-btn-ghost",
        disabled: v.busy || !v.more,
        onClick: M[1] || (M[1] = (q) => p.$emit("change", v.offset + v.size))
      }, " Next ", 8, bl)
    ], 8, yl)) : m("", !0);
  }
}), hl = { key: 0 }, gl = ["value"], wl = ["value"], xl = { key: 0 }, Cl = ["value"], Ml = ["onUpdate:modelValue"], $l = ["onUpdate:modelValue"], Sl = ["onClick"], ql = ["disabled"], Il = /* @__PURE__ */ ye({
  __name: "Logic",
  props: {
    definition: {},
    section: {},
    index: {}
  },
  setup(v) {
    const p = v, M = J(
      () => p.definition.sections.slice(0, p.index).filter((I) => !I.repeated).flatMap((I) => I.fields.filter(($) => ["choice", "rating", "toggle"].includes($.type)))
    );
    function q(I) {
      const $ = M.value.find((g) => g.id === I.target.value);
      $ ? p.section.when = { field: $.id, equals: $.type === "toggle" ? !0 : $.options?.[0] ?? "" } : delete p.section.when;
    }
    function h() {
      const I = p.definition.outcomes ??= [];
      I.push({ minimum: (I.at(-1)?.minimum ?? 0) + 1, message: "" });
    }
    function f(I) {
      p.definition.outcomes?.splice(I, 1), p.definition.outcomes?.length || delete p.definition.outcomes;
    }
    return (I, $) => (s(), i(C, null, [
      v.section.when || v.definition.layout === "steps" && M.value.length ? (s(), i("div", hl, [
        l("label", null, [
          $[2] || ($[2] = c("Show step when", -1)),
          l("select", {
            value: v.section.when?.field ?? "",
            onChange: q
          }, [
            $[1] || ($[1] = l("option", { value: "" }, "Always", -1)),
            (s(!0), i(C, null, L(M.value, (g) => (s(), i("option", {
              key: g.id,
              value: g.id
            }, r(g.label), 9, wl))), 128))
          ], 40, gl)
        ]),
        v.section.when ? (s(), i("label", xl, [
          $[3] || ($[3] = c("Equals", -1)),
          D(l("select", {
            "onUpdate:modelValue": $[0] || ($[0] = (g) => v.section.when.equals = g)
          }, [
            (s(!0), i(C, null, L(M.value.find((g) => g.id === v.section.when?.field)?.options ?? [!0, !1], (g) => (s(), i("option", {
              key: String(g),
              value: g
            }, r(g === !0 ? "Yes" : g === !1 ? "No" : g), 9, Cl))), 128))
          ], 512), [
            [oe, v.section.when.equals]
          ])
        ])) : m("", !0)
      ])) : m("", !0),
      l("details", null, [
        l("summary", null, "Score endings (" + r(v.definition.outcomes?.length ?? 0) + ")", 1),
        $[6] || ($[6] = l("small", null, "Assign points to choices or ratings. The highest threshold reached sets the confirmation.", -1)),
        (s(!0), i(C, null, L(v.definition.outcomes, (g, U) => (s(), i("div", { key: U }, [
          l("label", null, [
            $[4] || ($[4] = c("Minimum score", -1)),
            D(l("input", {
              type: "number",
              min: "0",
              "onUpdate:modelValue": (E) => g.minimum = E
            }, null, 8, Ml), [
              [
                N,
                g.minimum,
                void 0,
                { number: !0 }
              ]
            ])
          ]),
          l("label", null, [
            $[5] || ($[5] = c("Confirmation", -1)),
            D(l("textarea", {
              maxlength: "500",
              "onUpdate:modelValue": (E) => g.message = E
            }, null, 8, $l), [
              [N, g.message]
            ])
          ]),
          l("button", {
            class: "kx-btn kx-btn-ghost",
            onClick: (E) => f(U)
          }, "Remove ending", 8, Sl)
        ]))), 128)),
        l("button", {
          class: "kx-btn kx-btn-ghost",
          disabled: v.definition.outcomes?.length === 12,
          onClick: h
        }, " Add ending ", 8, ql)
      ])
    ], 64));
  }
}), fe = {
  text: ["Short text", al],
  email: ["Email", Ot],
  textarea: ["Long text", Et],
  date: ["Date", zt],
  decimal: ["Decimal", Wt],
  toggle: ["Yes or no", il],
  choice: ["Choice", Kt],
  multi: ["Multiple answers", Zt],
  rating: ["Rating", ol],
  ranking: ["Ranking", Qt],
  lookup: ["Lookup", it],
  file: ["Attachment", ll]
};
async function z(v, p = {}) {
  try {
    return (await Me.post("/api/v1/forms/admin", { ...p, action: v })).data;
  } catch (M) {
    const q = M.response;
    throw Error(
      q?.data?.message ?? (q?.status === 403 ? "Manage Forms permission required." : "Unable to reach Forms. Your draft is unchanged.")
    );
  }
}
const Oe = () => "f" + crypto.randomUUID().slice(0, 8);
function Te(v) {
  const p = { id: Oe(), label: fe[v][0], type: v };
  return v === "rating" && (p.options = ["1", "2", "3", "4", "5"]), ["choice", "lookup", "ranking", "multi"].includes(v) && (p.options = ["First option", "Second option"]), p;
}
function nt(v) {
  const p = {
    title: "Untitled form",
    description: "",
    layout: "grid",
    theme: "forest",
    audience: "internal",
    sections: [
      {
        id: "contact",
        title: "Contact details",
        fields: [
          { id: "name", label: "Full name", type: "text", required: !0 },
          { id: "email", label: "Email address", type: "email", required: !0 }
        ]
      }
    ]
  };
  return v === "review" ? (p.title = "Property review", p.description = "Tell us about your property so we can prepare your review.", p.sections.push({
    id: "property",
    title: "Property details",
    repeated: !0,
    fields: [
      { id: "parcel", label: "Parcel number", type: "text", required: !0 },
      { id: "amount", label: "Assessed value", type: "decimal" },
      {
        id: "use",
        label: "Property use",
        type: "choice",
        required: !0,
        wide: !0,
        control: "cards",
        options: ["Residential", "Commercial"]
      },
      {
        id: "company",
        label: "Company name",
        type: "text",
        required: !0,
        when: { field: "use", equals: "Commercial" }
      }
    ]
  })) : v === "feedback" ? (p.title = "Share feedback", p.theme = "indigo", p.sections = [
    {
      id: "experience",
      title: "Your experience",
      fields: [
        {
          id: "rating",
          label: "How did we do?",
          type: "choice",
          control: "cards",
          options: ["Great", "Okay", "Needs work"],
          wide: !0,
          required: !0
        },
        { id: "notes", label: "What could we improve?", type: "textarea" }
      ]
    }
  ]) : v === "blank" && (p.sections = [{ id: "details", title: "Details", fields: [Te("text")] }]), p;
}
const Dl = { class: "box" }, Ul = ["disabled"], Ll = ["disabled"], Vl = ["value"], Al = ["disabled"], Pl = ["disabled"], Rl = { key: 2 }, El = ["disabled"], Nl = {
  key: 4,
  role: "status"
}, Ol = {
  key: 5,
  role: "alert"
}, Tl = /* @__PURE__ */ ye({
  __name: "Delivery",
  props: {
    id: {},
    title: {},
    revision: {},
    placement: {},
    audience: {}
  },
  setup(v) {
    const p = v, M = y([]), q = y(0), h = y(!1), f = y(!1), I = y("1m"), $ = y(""), g = y(""), U = y(!1), E = y(!1), O = J(() => M.value[q.value]);
    async function k(A) {
      if (!f.value) {
        f.value = !0, $.value = g.value = "";
        try {
          await A();
        } catch (d) {
          const u = d.response;
          g.value = u?.data?.error?.message ?? "Operation unavailable. Check installed modules and access.";
        } finally {
          f.value = !1;
        }
      }
    }
    async function a() {
      M.value = (await Me.get("/api/v1/workflows/published")).data.items, h.value = !0;
    }
    async function ae() {
      if (!O.value || U.value) return;
      const A = await z("get", { id: p.id });
      if (A.live !== p.revision) {
        g.value = "Publication changed. Reopen the form.";
        return;
      }
      const d = {
        title: p.title + " → " + O.value.title,
        trigger: {
          v: 2,
          source: "kickside.forms:submissions",
          config: { form_id: p.id, placement: p.placement, after_seq: String(A.seq) },
          schedule: { type: "ticker", expression: I.value },
          backfill: "all"
        },
        enabled: !0,
        sink_port: "kickside.workflows:run_sink",
        sink_config: { flow_ref: O.value.flow_ref },
        transform: { kind: "none" }
      }, u = await Me.post("/api/v1/automations", {
        type: "kickside.sync:sync",
        input: d
      });
      U.value = !0, $.value = "Created automation " + u.data.id + ". Manage delivery in Automations.";
    }
    async function T() {
      await Me.post("/api/v1/inbox", {
        item_type: "form_request",
        title: p.title,
        metadata: { form_id: p.id, revision: p.revision, request_id: crypto.randomUUID() }
      }), E.value = !0, $.value = "Request added to your Inbox.";
    }
    return (A, d) => (s(), i("div", Dl, [
      d[14] || (d[14] = l("h2", null, "After submission", -1)),
      d[15] || (d[15] = l("p", null, " Connect new responses to a published workflow. Each submission includes the receipt, form ID, revision, placement and fields grouped by section and row. ", -1)),
      h.value ? M.value.length ? (s(), i(C, { key: 1 }, [
        l("label", null, [
          d[6] || (d[6] = c("Workflow", -1)),
          D(l("select", {
            "onUpdate:modelValue": d[1] || (d[1] = (u) => q.value = u),
            disabled: f.value || U.value
          }, [
            (s(!0), i(C, null, L(M.value, (u, X) => (s(), i("option", {
              value: X,
              key: u.flow_ref.id
            }, r(u.title) + " · v" + r(u.flow_ref.version), 9, Vl))), 128))
          ], 8, Ll), [
            [oe, q.value]
          ])
        ]),
        l("label", null, [
          d[8] || (d[8] = c("Check for new responses", -1)),
          D(l("select", {
            "onUpdate:modelValue": d[2] || (d[2] = (u) => I.value = u),
            disabled: f.value || U.value
          }, [...d[7] || (d[7] = [
            l("option", { value: "15s" }, "Every 15 seconds", -1),
            l("option", { value: "1m" }, "Every minute", -1),
            l("option", { value: "5m" }, "Every five minutes", -1),
            l("option", { value: "1h" }, "Hourly", -1)
          ])], 8, Al), [
            [oe, I.value]
          ])
        ]),
        d[9] || (d[9] = l("p", null, " Creates a separate Data Sync. Prior submissions are excluded. Verify the workflow accepts the full record and check for existing connections in Automations. ", -1)),
        l("button", {
          class: "kx-btn kx-btn-primary",
          disabled: f.value || U.value,
          onClick: d[3] || (d[3] = (u) => k(ae))
        }, " Create automation ", 8, Pl)
      ], 64)) : (s(), i("p", Rl, "Publish a workflow first.")) : (s(), i("button", {
        key: 0,
        class: "kx-btn kx-btn-ghost",
        disabled: f.value,
        onClick: d[0] || (d[0] = (u) => k(a))
      }, [
        S(x(rl)),
        d[5] || (d[5] = c("Choose workflow ", -1))
      ], 8, Ul)),
      v.audience !== "invite" ? (s(), i(C, { key: 3 }, [
        d[11] || (d[11] = l("hr", null, null, -1)),
        d[12] || (d[12] = l("h3", null, "Workspace request", -1)),
        d[13] || (d[13] = l("p", null, "Create a request for this revision. Only accepted responses can resolve it.", -1)),
        l("button", {
          class: "kx-btn kx-btn-ghost",
          disabled: f.value || E.value,
          onClick: d[4] || (d[4] = (u) => k(T))
        }, [
          S(x(Yt)),
          d[10] || (d[10] = c("Add to my Inbox ", -1))
        ], 8, El)
      ], 64)) : m("", !0),
      $.value ? (s(), i("p", Nl, r($.value), 1)) : m("", !0),
      g.value ? (s(), i("p", Ol, r(g.value), 1)) : m("", !0)
    ]));
  }
}), zl = ["aria-busy"], Hl = {
  key: 0,
  role: "alert",
  class: "banner bad"
}, jl = {
  key: 1,
  role: "status",
  class: "banner"
}, Fl = {
  key: 2,
  class: "banner",
  role: "status"
}, Bl = {
  key: 3,
  class: "banner",
  role: "status"
}, Jl = {
  key: 4,
  class: "library"
}, Wl = { class: "line" }, Yl = ["disabled"], Gl = { class: "templates" }, Kl = ["disabled", "onClick"], Ql = { class: "line" }, Zl = { class: "kx-search" }, Xl = { class: "box rows" }, _l = ["onClick", "disabled"], en = { class: "symbol" }, tn = { class: "name" }, ln = { key: 0 }, nn = { class: "top line" }, sn = ["disabled"], on = { class: "crumb" }, an = ["aria-current", "disabled", "onClick"], un = ["disabled"], rn = {
  key: 0,
  class: "builder"
}, dn = { class: "line" }, vn = ["onClick"], cn = ["aria-expanded"], pn = ["onClick"], kn = { class: "canvas" }, fn = { class: "line tools" }, yn = ["disabled"], mn = ["disabled"], bn = ["aria-pressed"], hn = ["aria-pressed"], gn = { class: "mast" }, wn = ["onClick"], xn = { key: 0 }, Cn = { key: 1 }, Mn = ["onDragstart", "onDrop", "onClick"], $n = { class: "line" }, Sn = {
  key: 0,
  class: "cards"
}, qn = ["onClick"], In = { class: "inspector" }, Dn = { class: "line" }, Un = { key: 0 }, Ln = ["value"], Vn = { key: 2 }, An = { class: "tick" }, Pn = ["checked"], Rn = ["onUpdate:modelValue"], En = { key: 3 }, Nn = ["value"], On = { class: "tick" }, Tn = { class: "tick" }, zn = { key: 4 }, Hn = ["value"], jn = ["value"], Fn = { key: 5 }, Bn = ["value"], Jn = { key: 6 }, Wn = ["value"], Yn = { class: "line" }, Gn = ["disabled"], Kn = ["disabled"], Qn = ["disabled"], Zn = ["disabled"], Xn = { class: "tick" }, _n = ["disabled"], es = { class: "line" }, ts = ["disabled"], ls = {
  key: 1,
  class: "canvas preview"
}, ns = { class: "line" }, ss = {
  key: 2,
  class: "settings"
}, is = { class: "box" }, os = { key: 0 }, as = ["disabled", "onClick"], us = { key: 1 }, rs = ["value"], ds = { key: 2 }, vs = {
  key: 3,
  class: "tick"
}, cs = {
  key: 4,
  class: "tick"
}, ps = ["disabled"], ks = {
  key: 0,
  class: "box"
}, fs = { key: 0 }, ys = ["href"], ms = { key: 0 }, bs = ["value"], hs = ["value"], gs = ["disabled"], ws = { key: 0 }, xs = ["value"], Cs = ["onClick"], Ms = ["disabled"], $s = {
  key: 2,
  class: "box"
}, Ss = ["onClick"], qs = {
  key: 3,
  class: "settings"
}, Is = { class: "line" }, Ds = { "aria-live": "polite" }, Us = { key: 0 }, Ls = { key: 1 }, Vs = ["onToggle"], As = { key: 0 }, Ps = { key: 1 }, Rs = { key: 0 }, Es = ["onClick"], Ns = ["disabled", "onClick"], Hs = /* @__PURE__ */ ye({
  __name: "App",
  setup(v) {
    const p = y([]), M = y(""), q = y(""), h = y(!1), f = y(""), I = y(""), $ = ["Design", "Preview", "Publish", "Responses"], g = y(!1), U = y("Design"), E = y(!1), O = y(!1), k = y(), a = y(nt("blank")), ae = y(""), T = y(0), A = y(-1), d = J(() => a.value.sections[T.value]), u = J(() => d.value?.fields[A.value]), X = J(
      () => d.value.fields.slice(0, A.value).filter((n) => ["choice", "rating", "toggle", "lookup"].includes(n.type))
    ), H = J(() => ae.value !== JSON.stringify(a.value)), ot = Vt();
    Ae(
      () => E.value && H.value,
      (n) => ot("dirty-change", { dirty: n }),
      { flush: "sync" }
    );
    const $e = y({}), _ = y(""), ee = y([]), G = y(0), me = y(!1), W = y({
      provider: "kickside.forms:registry_provider",
      id: "kickside.forms:contact",
      revision: "1"
    }), be = J(() => M.value + "/f/" + k.value?.id), at = J(
      () => '<script defer src="' + M.value + `/assets/embed.js"><\/script>
<kickside-public-form form-id="` + k.value?.id + '"></kickside-public-form>'
    ), Se = y(0), ze = y(!1), K = y(0), ue = y(0), Y = y(0), He = y(), te = y([]), re = y([]), ut = [
      { name: "Blank form", key: "blank", icon: Ft },
      { name: "Contact us", key: "contact", icon: _t },
      { name: "Property review", key: "review", icon: Tt },
      { name: "Feedback", key: "feedback", icon: el }
    ];
    let Q = "", le = -1;
    Ae(
      () => JSON.stringify(a.value),
      (n) => {
        Q && Q !== n && (te.value = [...te.value.slice(-49), Q], re.value = []), Q = n, I.value = "";
      },
      { flush: "sync" }
    );
    function je(n) {
      const e = n ? te.value : re.value, t = n ? re.value : te.value, o = e.pop();
      o && (t.push(JSON.stringify(a.value)), Q = o, a.value = JSON.parse(o), F(0));
    }
    async function V(n) {
      if (!h.value) {
        f.value = "", I.value = "", h.value = !0;
        try {
          await n();
        } catch (e) {
          f.value = e.message;
        } finally {
          h.value = !1;
        }
      }
    }
    let Fe = 0;
    Ae(q, (n, e, t) => {
      const o = window.setTimeout(
        () => de(0).catch((b) => {
          f.value = b.message;
        }),
        250
      );
      t(() => window.clearTimeout(o));
    });
    async function de(n = Se.value) {
      const e = q.value, t = ++Fe, o = await z("list", {
        offset: n,
        search: e
      });
      t !== Fe || q.value !== e || (Se.value = n, ze.value = o.more, p.value = o.forms, M.value = o.origin);
    }
    function F(n, e = -1) {
      T.value = n, A.value = e;
    }
    function qe(n, e) {
      g.value = !1, Q = JSON.stringify(n), a.value = n, ae.value = e ? Q : "", k.value = e, _.value = "", te.value = [], re.value = [], F(0), E.value = !0, me.value = !1, K.value = ue.value = Y.value = 0, ge.value = !1, Le++, Ie.value = {}, se.value.clear(), ne.value = 0, G.value = 0, ee.value = [], f.value = "", I.value = "";
    }
    async function Be(n) {
      const e = await z("get", { id: n });
      qe(e.definition, e), U.value = "Design";
    }
    async function Je() {
      const n = await z("resolve", { ref: W.value });
      qe({ ...n.definition, audience: "internal" }), U.value = "Design";
    }
    function We(n) {
      if (n === "contact")
        return W.value = {
          provider: "kickside.forms:registry_provider",
          id: "kickside.forms:contact",
          revision: "1"
        }, V(Je);
      qe(nt(n)), U.value = "Design";
    }
    async function he(n) {
      const e = JSON.parse(JSON.stringify(a.value)), t = k.value, o = await z(n, {
        id: t?.id,
        version: t?.version,
        definition: e
      });
      ae.value = JSON.stringify(e), k.value = {
        id: o.id,
        version: o.version,
        live: n === "publish" ? o.version : n === "withdraw" ? 0 : t?.live ?? 0,
        definition: e,
        revisions: t?.revisions ?? [],
        invitations: []
      }, _.value = "", await ce(0, 0), I.value = n === "publish" ? "Published revision " + o.version : n === "withdraw" ? "Publication withdrawn." : "Draft saved.";
    }
    async function rt() {
      H.value && !await Re.confirm({
        header: "Discard unsaved changes?",
        message: "Your edits will be lost.",
        acceptLabel: "Discard",
        rejectLabel: "Keep editing"
      }) || (E.value = !1, U.value = "Design", await V(de));
    }
    function Ye(n) {
      E.value && H.value && (n.preventDefault(), n.returnValue = "");
    }
    Dt(() => {
      window.addEventListener("beforeunload", Ye), V(de);
    }), st(() => window.removeEventListener("beforeunload", Ye));
    function dt(n, e) {
      le = e, F(n, e);
    }
    function vt(n, e) {
      n === T.value && ve(d.value.fields, le, e), le = -1;
    }
    function ct(n) {
      F(n), Ge("text");
    }
    function Ge(n) {
      g.value = !1, d.value.fields.push(Te(n)), A.value = d.value.fields.length - 1;
    }
    function pt() {
      a.value.sections.push({ id: Oe(), title: "New section", fields: [Te("text")] }), F(a.value.sections.length - 1);
    }
    function ve(n, e, t) {
      if (e < 0 || e >= n.length || t < 0 || t >= n.length) return;
      const o = n.slice();
      if (o.splice(t, 0, ...o.splice(e, 1)), n === d.value.fields) {
        const b = o;
        if (b.some((P, R) => P.when && !b.slice(0, R).some((B) => B.id === P.when?.field))) {
          f.value = "Move the controlling question first.";
          return;
        }
        d.value.fields = b, A.value = t;
      } else {
        const b = o;
        if (b.some(
          (P, R) => P.when && !b.slice(0, R).some((B) => B.fields.some((pe) => pe.id === P.when?.field))
        )) {
          f.value = "Move the controlling section first.";
          return;
        }
        a.value.sections = b, F(t);
      }
    }
    function Ke() {
      if (u.value) {
        if (a.value.sections.some((n) => n.when?.field === u.value.id) || d.value.fields.some((n) => n.when?.field === u.value.id)) {
          f.value = "Remove the dependent rule first.";
          return;
        }
        d.value.fields.splice(A.value, 1), A.value = -1;
      } else if (a.value.sections.length > 1) {
        if (a.value.sections.some((n) => d.value.fields.some((e) => e.id === n.when?.field))) {
          f.value = "Remove the dependent step rule first.";
          return;
        }
        a.value.sections.splice(T.value, 1), F(0);
      }
    }
    function kt(n) {
      const e = n.target.valueAsNumber;
      Number.isNaN(e) ? delete u.value.max : u.value.max = Math.min(16384, Math.max(1, Math.trunc(e)));
    }
    function ft(n) {
      const e = X.value.find((t) => t.id === n.target.value);
      e ? u.value.when = { field: e.id, equals: e.type === "toggle" ? !0 : e.options[0] } : delete u.value.when;
    }
    function yt() {
      const n = JSON.parse(JSON.stringify(u.value));
      n.id = Oe(), n.label += " copy", d.value.fields = [
        ...d.value.fields.slice(0, A.value + 1),
        n,
        ...d.value.fields.slice(A.value + 1)
      ], A.value++;
    }
    function mt(n) {
      !(n.ctrlKey || n.metaKey) || !E.value || h.value || U.value !== "Design" || n.key.toLowerCase() === "s" && (n.preventDefault(), H.value && V(() => he("save")));
    }
    function bt(n) {
      const e = u.value.options ?? [];
      u.value.options = n.target.value.split(`
`).map((o) => o.trim()).filter(Boolean);
      const t = u.value.points;
      t && (u.value.points = u.value.options.map((o) => t[e.indexOf(o)] ?? 0));
    }
    function ht() {
      const n = u.value;
      n.points ? delete n.points : n.points = n.options?.map((e, t) => t + 1);
    }
    function gt() {
      const n = u.value;
      n.options = Array.from({ length: 11 }, (e, t) => String(t)), n.points = n.options.map(Number), n.wide = !0;
    }
    const Ie = y({}), ne = y(0), De = y(0), se = y(/* @__PURE__ */ new Set());
    function wt(n, e) {
      n.target.open ? se.value.add(e) : se.value.delete(e);
    }
    async function xt(n) {
      !k.value || !await Re.confirm({
        header: "Erase response #" + n.seq + "?",
        message: "Permanently delete these answers and attached files. Existing workflow copies are unaffected.",
        acceptLabel: "Erase response",
        rejectLabel: "Cancel"
      }) || (await z("erase", { id: k.value.id, receipt: n.id }), await ie(Y.value), I.value = "Answers and attachments erased.");
    }
    const ge = y(!1), Ue = y(!1);
    let Le = 0;
    const Ve = dl(async () => {
      if (h.value) {
        Ve();
        return;
      }
      try {
        if (!E.value)
          await de();
        else if (k.value) {
          const { id: n, version: e } = k.value, t = await z("status", { id: n });
          if (h.value || k.value?.id !== n || k.value.version !== e || !E.value)
            return;
          if (ge.value = t.version !== e, U.value === "Responses" && t.removals !== ne.value ? await ie(Y.value) : U.value === "Responses" && t.seq !== G.value && ((ee.value.at(-1)?.seq ?? 0) === G.value && ee.value.length < 100 ? await ie(Y.value) : G.value = t.seq), U.value === "Publish" && !ge.value && !H.value) {
            const o = await z("get", {
              id: n,
              revisionsOffset: K.value,
              invitesOffset: ue.value
            });
            !h.value && k.value?.id === n && k.value.version === o.version && (k.value = o);
          }
        }
        Ue.value = !1;
      } catch {
        Ue.value = !0;
      }
    });
    async function ie(n = 0) {
      if (!k.value) return;
      const e = k.value.id, t = ++Le, o = await z("responses", { id: k.value.id, after: n });
      if (t !== Le || k.value?.id !== e || !E.value) return;
      Y.value = n, ee.value = o.responses;
      const b = new Set(o.responses.filter((P) => !P.erased).map((P) => P.id));
      se.value = new Set([...se.value].filter((P) => b.has(P))), Ie.value = o.counts, ne.value = o.removals, De.value = o.live, G.value = o.count, $e.value = o.labels;
    }
    function Ct(n, e) {
      let t = 0;
      for (const b of n.sections)
        for (const P of e[b.id] ?? [])
          for (const R of b.fields) {
            if (!R.points) continue;
            const B = R.options?.findIndex((pe) => pe === P.values[R.id]) ?? -1;
            t += R.points[B] ?? 0;
          }
      const o = n.outcomes?.filter((b) => t >= b.minimum).at(-1)?.message;
      return { score: t, ending: o, receipt: "Preview only" };
    }
    async function Qe(n) {
      U.value = n, f.value = "", n === "Responses" && await V(() => ie()), n === "Preview" && await V(async () => {
        await Lt(), await import("/kickside-forms/element.js");
        const e = document.createElement("kickside-form");
        He.value?.replaceChildren(e);
        const t = JSON.parse(JSON.stringify(a.value));
        e.mount(t, {
          send: async (o) => o.action === "upload" ? { file: crypto.randomUUID() } : Ct(t, o.answers ?? {})
        });
      });
    }
    async function Mt(n) {
      if (H.value && !await Re.confirm({
        header: "Replace your draft?",
        message: "This replaces unsaved edits with revision " + n + ".",
        acceptLabel: "Use revision",
        rejectLabel: "Keep editing"
      }))
        return;
      const e = await z("resolve", {
        ref: { provider: "kickside.forms:database_provider", id: k.value?.id, revision: String(n) }
      });
      a.value = e.definition, F(0), U.value = "Design";
    }
    async function $t() {
      _.value = (await z("invite", { id: k.value?.id })).url, await ce(K.value, 0);
    }
    async function ce(n = K.value, e = ue.value) {
      const t = await z("get", {
        id: k.value?.id,
        revisionsOffset: n,
        invitesOffset: e
      });
      if (t.version !== k.value?.version)
        throw Error("Another editor saved changes. Reopen to see the latest revision.");
      K.value = n, ue.value = e, k.value = t;
    }
    async function St(n) {
      await z("revoke", { id: k.value?.id, invitation: n }), _.value = "", await ce();
    }
    async function qt(n) {
      await navigator.clipboard.writeText(n), I.value = "Copied.";
    }
    async function It(n) {
      const { content: e } = await z("download", {
        id: k.value?.id,
        file: n.id
      }), t = document.createElement("a");
      t.href = URL.createObjectURL(
        new Blob([Uint8Array.from(atob(e), (o) => o.charCodeAt(0))], {
          type: "application/octet-stream"
        })
      ), t.download = n.label, t.click(), setTimeout(() => URL.revokeObjectURL(t.href), 1e4);
    }
    return (n, e) => (s(), i("div", {
      class: "workspace",
      onKeydown: mt,
      "aria-busy": h.value
    }, [
      f.value ? (s(), i("div", Hl, [
        c(r(f.value) + " ", 1),
        l("button", {
          class: "kx-btn kx-btn-ghost",
          onClick: e[0] || (e[0] = (t) => f.value = "")
        }, "Dismiss")
      ])) : I.value ? (s(), i("div", jl, r(I.value), 1)) : m("", !0),
      E.value && ge.value ? (s(), i("div", Fl, [
        e[53] || (e[53] = c(" Another editor saved a revision. Your draft is unchanged. ", -1)),
        !H.value && k.value ? (s(), i("button", {
          key: 0,
          class: "kx-btn kx-btn-ghost",
          onClick: e[1] || (e[1] = (t) => V(() => Be(k.value.id)))
        }, " Reopen ")) : m("", !0)
      ])) : m("", !0),
      Ue.value ? (s(), i("div", Bl, [
        e[54] || (e[54] = c(" Updates paused. ", -1)),
        l("button", {
          onClick: e[2] || (e[2] = //@ts-ignore
          (...t) => x(Ve) && x(Ve)(...t))
        }, "Retry")
      ])) : m("", !0),
      E.value ? (s(), i(C, { key: 5 }, [
        l("header", nn, [
          l("button", {
            class: "kx-iconbtn",
            "aria-label": "Back to forms",
            onClick: rt,
            disabled: h.value
          }, [
            S(x(Nt))
          ], 8, sn),
          l("strong", on, r(a.value.title || "Untitled form"), 1),
          l("small", null, r(H.value ? "Unsaved" : k.value?.live === k.value?.version ? "Published" : "Draft"), 1),
          l("nav", null, [
            (s(), i(C, null, L($, (t) => l("button", {
              key: t,
              "aria-current": U.value === t ? "page" : void 0,
              disabled: h.value,
              onClick: (o) => Qe(t)
            }, r(t), 9, an)), 64))
          ]),
          l("button", {
            class: "kx-btn kx-btn-ghost",
            "aria-keyshortcuts": "Control+S Meta+S",
            disabled: h.value || !H.value,
            onClick: e[11] || (e[11] = (t) => V(() => he("save")))
          }, " Save draft ", 8, un)
        ]),
        U.value === "Design" ? (s(), i("div", rn, [
          l("aside", null, [
            l("div", dn, [
              e[65] || (e[65] = l("h3", null, "Sections", -1)),
              l("button", {
                class: "kx-iconbtn",
                "aria-label": "Add section",
                onClick: pt
              }, [
                S(x(Ee))
              ])
            ]),
            (s(!0), i(C, null, L(a.value.sections, (t, o) => (s(), i("button", {
              key: t.id,
              class: j(["sectionLink", { chosen: T.value === o }]),
              onClick: (b) => F(o)
            }, [
              l("span", null, r(o + 1), 1),
              c(r(t.title), 1),
              l("small", null, r(t.fields.length), 1)
            ], 10, vn))), 128)),
            e[66] || (e[66] = l("hr", null, null, -1)),
            e[67] || (e[67] = l("h3", { class: "tool-heading" }, "Insert a field", -1)),
            l("button", {
              class: "kx-btn kx-btn-ghost toggle-tools",
              "aria-expanded": g.value,
              onClick: e[12] || (e[12] = (t) => g.value = !g.value)
            }, [
              g.value ? m("", !0) : (s(), Z(x(Ee), { key: 0 })),
              c(r(g.value ? "Hide field types" : "Insert a field"), 1)
            ], 8, cn),
            l("div", {
              class: j(["toolbox", { expanded: g.value }])
            }, [
              (s(!0), i(C, null, L(x(fe), (t, o) => (s(), i("button", {
                key: o,
                onClick: (b) => Ge(o)
              }, [
                (s(), Z(we(t[1]))),
                c(r(t[0]), 1)
              ], 8, pn))), 128))
            ], 2)
          ]),
          l("section", kn, [
            l("div", fn, [
              l("button", {
                class: "kx-iconbtn",
                disabled: !te.value.length,
                "aria-label": "Undo",
                onClick: e[13] || (e[13] = (t) => je(!0))
              }, [
                S(x(ul))
              ], 8, yn),
              l("button", {
                class: "kx-iconbtn",
                disabled: !re.value.length,
                "aria-label": "Redo",
                onClick: e[14] || (e[14] = (t) => je(!1))
              }, [
                S(x(nl))
              ], 8, mn),
              e[68] || (e[68] = l("span", { class: "spacer" }, null, -1)),
              l("button", {
                class: j(["kx-iconbtn", { on: !O.value }]),
                "aria-label": "Desktop",
                "aria-pressed": !O.value,
                onClick: e[15] || (e[15] = (t) => O.value = !1)
              }, [
                S(x(tl))
              ], 10, bn),
              l("button", {
                class: j(["kx-iconbtn", { on: O.value }]),
                "aria-label": "Phone",
                "aria-pressed": O.value,
                onClick: e[16] || (e[16] = (t) => O.value = !0)
              }, [
                S(x(sl))
              ], 10, hn)
            ]),
            l("div", {
              class: j(["sheet", a.value.theme, { compact: O.value }])
            }, [
              l("div", gn, [
                D(l("input", {
                  "onUpdate:modelValue": e[17] || (e[17] = (t) => a.value.title = t),
                  "aria-label": "Form title",
                  maxlength: "120",
                  placeholder: "Form title"
                }, null, 512), [
                  [N, a.value.title]
                ]),
                D(l("textarea", {
                  "onUpdate:modelValue": e[18] || (e[18] = (t) => a.value.description = t),
                  "aria-label": "Description",
                  rows: "2",
                  placeholder: "Add a description…"
                }, null, 512), [
                  [N, a.value.description]
                ])
              ]),
              (s(!0), i(C, null, L(a.value.sections, (t, o) => (s(), i("article", {
                key: t.id,
                class: j({ current: T.value === o })
              }, [
                l("button", {
                  class: "sectionTitle",
                  onClick: (b) => F(o)
                }, [
                  c(r(t.title || "Section") + " ", 1),
                  t.when ? (s(), i("small", xn, "Conditional")) : m("", !0),
                  t.repeated ? (s(), i("small", Cn, "Repeating")) : m("", !0)
                ], 8, wn),
                l("div", {
                  class: j(["cells", { grid: a.value.layout === "grid" }])
                }, [
                  (s(!0), i(C, null, L(t.fields, (b, P) => (s(), i("button", {
                    key: b.id,
                    class: j(["cell", { full: b.wide || b.type === "textarea", picked: T.value === o && A.value === P }]),
                    draggable: "true",
                    onDragstart: (R) => dt(o, P),
                    onDragover: e[19] || (e[19] = Pe(() => {
                    }, ["prevent"])),
                    onDrop: Pe((R) => vt(o, P), ["prevent"]),
                    onDragend: e[20] || (e[20] = (R) => Ut(le) ? le.value = -1 : le = -1),
                    onClick: (R) => F(o, P)
                  }, [
                    l("span", $n, [
                      l("strong", null, r(b.label || "Question") + r(b.required ? " *" : ""), 1),
                      S(x(Jt))
                    ]),
                    b.control ? (s(), i("span", Sn, [
                      (s(!0), i(C, null, L(b.options, (R) => (s(), i("span", { key: R }, r(R), 1))), 128))
                    ])) : (s(), i("span", {
                      key: 1,
                      class: j(["mock", { tall: b.type === "textarea" }])
                    }, [
                      (s(), Z(we(x(fe)[b.type][1]))),
                      c(r(x(fe)[b.type][0]), 1)
                    ], 2)),
                    l("small", null, r(b.help) + r(b.when ? " · Conditional" : ""), 1)
                  ], 42, Mn))), 128))
                ], 2),
                l("button", {
                  class: "add",
                  onClick: (b) => ct(o)
                }, "＋ Add question", 8, qn)
              ], 2))), 128))
            ], 2)
          ]),
          l("aside", In, [
            u.value ? (s(), i(C, { key: 0 }, [
              l("div", Dn, [
                l("h3", null, r(x(fe)[u.value.type][0]), 1),
                l("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Done editing field",
                  onClick: e[21] || (e[21] = (t) => A.value = -1)
                }, [
                  S(x(Ze))
                ])
              ]),
              l("label", null, [
                e[69] || (e[69] = c("Label", -1)),
                D(l("input", {
                  "onUpdate:modelValue": e[22] || (e[22] = (t) => u.value.label = t),
                  maxlength: "160"
                }, null, 512), [
                  [N, u.value.label]
                ])
              ]),
              l("label", null, [
                e[70] || (e[70] = c("Help text", -1)),
                D(l("textarea", {
                  "onUpdate:modelValue": e[23] || (e[23] = (t) => u.value.help = t),
                  rows: "2"
                }, null, 512), [
                  [N, u.value.help]
                ])
              ]),
              u.value.options ? (s(), i("label", Un, [
                e[71] || (e[71] = c("Choices, one per line", -1)),
                l("textarea", {
                  value: u.value.options.join(`
`),
                  rows: "4",
                  onChange: bt
                }, null, 40, Ln)
              ])) : m("", !0),
              u.value.type === "rating" ? (s(), i("button", {
                key: 1,
                class: "kx-btn kx-btn-ghost",
                onClick: gt
              }, " Use 0–10 scale ")) : m("", !0),
              ["choice", "rating"].includes(u.value.type) ? (s(), i("details", Vn, [
                l("summary", null, r(u.value.points ? "Edit scores" : "Scoring"), 1),
                l("label", An, [
                  l("input", {
                    type: "checkbox",
                    checked: !!u.value.points,
                    onChange: ht
                  }, null, 40, Pn),
                  e[72] || (e[72] = c("Assign points", -1))
                ]),
                u.value.points ? (s(!0), i(C, { key: 0 }, L(u.value.options, (t, o) => (s(), i("label", { key: o }, [
                  c(r(t) + " ", 1),
                  D(l("input", {
                    "onUpdate:modelValue": (b) => u.value.points[o] = b,
                    type: "number",
                    min: "0",
                    max: "10000"
                  }, null, 8, Rn), [
                    [
                      N,
                      u.value.points[o],
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]))), 128)) : m("", !0)
              ])) : m("", !0),
              u.value.type === "choice" ? (s(), i("label", En, [
                e[74] || (e[74] = c("Display", -1)),
                l("select", {
                  value: u.value.control || "",
                  onChange: e[24] || (e[24] = (t) => t.target.value ? u.value.control = "cards" : delete u.value.control)
                }, [...e[73] || (e[73] = [
                  l("option", { value: "" }, "Menu", -1),
                  l("option", { value: "cards" }, "Choice cards", -1)
                ])], 40, Nn)
              ])) : m("", !0),
              l("label", On, [
                D(l("input", {
                  type: "checkbox",
                  "onUpdate:modelValue": e[25] || (e[25] = (t) => u.value.required = t)
                }, null, 512), [
                  [ke, u.value.required]
                ]),
                e[75] || (e[75] = c("Required", -1))
              ]),
              l("label", Tn, [
                D(l("input", {
                  type: "checkbox",
                  "onUpdate:modelValue": e[26] || (e[26] = (t) => u.value.wide = t)
                }, null, 512), [
                  [ke, u.value.wide]
                ]),
                e[76] || (e[76] = c("Full width", -1))
              ]),
              X.value.length || u.value.when ? (s(), i("label", zn, [
                e[78] || (e[78] = c("Show when", -1)),
                l("select", {
                  value: u.value.when?.field,
                  onChange: ft
                }, [
                  e[77] || (e[77] = l("option", { value: "" }, "Always", -1)),
                  (s(!0), i(C, null, L(X.value, (t) => (s(), i("option", {
                    key: t.id,
                    value: t.id
                  }, r(t.label), 9, jn))), 128))
                ], 40, Hn)
              ])) : m("", !0),
              u.value.when ? (s(), i("label", Fn, [
                e[79] || (e[79] = c("Equals", -1)),
                D(l("select", {
                  "onUpdate:modelValue": e[27] || (e[27] = (t) => u.value.when.equals = t)
                }, [
                  (s(!0), i(C, null, L(X.value.find((t) => t.id === u.value.when?.field)?.options ?? [
                    !0,
                    !1
                  ], (t) => (s(), i("option", {
                    key: String(t),
                    value: t
                  }, r(t === !0 ? "Yes" : t === !1 ? "No" : t), 9, Bn))), 128))
                ], 512), [
                  [oe, u.value.when.equals]
                ])
              ])) : m("", !0),
              ["text", "textarea", "email"].includes(u.value.type) ? (s(), i("label", Jn, [
                e[80] || (e[80] = c("Byte limit", -1)),
                l("input", {
                  type: "number",
                  min: "1",
                  max: "16384",
                  placeholder: "4096",
                  value: u.value.max,
                  onChange: kt
                }, null, 40, Wn)
              ])) : m("", !0),
              l("small", null, "Field ID · " + r(u.value.id), 1),
              l("div", Yn, [
                l("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Duplicate field",
                  disabled: d.value.fields.length >= 48,
                  onClick: yt
                }, [
                  S(x(et))
                ], 8, Gn),
                l("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Move field up",
                  onClick: e[28] || (e[28] = (t) => ve(d.value.fields, A.value, A.value - 1))
                }, [
                  S(x(_e))
                ]),
                l("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Move field down",
                  onClick: e[29] || (e[29] = (t) => ve(d.value.fields, A.value, A.value + 1))
                }, [
                  S(x(Xe))
                ]),
                l("button", {
                  class: "kx-btn kx-btn-ghost",
                  disabled: d.value.fields.length === 1,
                  onClick: Ke
                }, [
                  S(x(lt)),
                  e[81] || (e[81] = c("Remove ", -1))
                ], 8, Kn)
              ])
            ], 64)) : (s(), i(C, { key: 1 }, [
              e[91] || (e[91] = l("h3", null, "Appearance", -1)),
              l("label", null, [
                e[83] || (e[83] = c("Layout", -1)),
                D(l("select", {
                  "onUpdate:modelValue": e[30] || (e[30] = (t) => a.value.layout = t)
                }, [
                  l("option", {
                    disabled: a.value.sections.some((t) => t.when),
                    value: "grid"
                  }, "Two columns", 8, Qn),
                  l("option", {
                    disabled: a.value.sections.some((t) => t.when),
                    value: "stack"
                  }, "Stacked", 8, Zn),
                  e[82] || (e[82] = l("option", { value: "steps" }, "Guided steps", -1))
                ], 512), [
                  [oe, a.value.layout]
                ])
              ]),
              l("label", null, [
                e[85] || (e[85] = c("Theme", -1)),
                D(l("select", {
                  "onUpdate:modelValue": e[31] || (e[31] = (t) => a.value.theme = t)
                }, [...e[84] || (e[84] = [
                  l("option", { value: "forest" }, "Forest", -1),
                  l("option", { value: "paper" }, "Parchment", -1),
                  l("option", { value: "indigo" }, "Indigo", -1)
                ])], 512), [
                  [oe, a.value.theme]
                ])
              ]),
              l("label", null, [
                e[86] || (e[86] = c("Submit button", -1)),
                D(l("input", {
                  "onUpdate:modelValue": e[32] || (e[32] = (t) => a.value.submit = t),
                  placeholder: "Submit"
                }, null, 512), [
                  [N, a.value.submit]
                ])
              ]),
              l("label", null, [
                e[87] || (e[87] = c("Confirmation", -1)),
                D(l("textarea", {
                  rows: "2",
                  "onUpdate:modelValue": e[33] || (e[33] = (t) => a.value.thanks = t),
                  placeholder: "Thank you…"
                }, null, 512), [
                  [N, a.value.thanks]
                ])
              ]),
              e[92] || (e[92] = l("hr", null, null, -1)),
              l("h3", null, "Section " + r(T.value + 1), 1),
              l("label", null, [
                e[88] || (e[88] = c("Title", -1)),
                D(l("input", {
                  "onUpdate:modelValue": e[34] || (e[34] = (t) => d.value.title = t)
                }, null, 512), [
                  [N, d.value.title]
                ])
              ]),
              S(Il, {
                definition: a.value,
                section: d.value,
                index: T.value
              }, null, 8, ["definition", "section", "index"]),
              l("label", Xn, [
                D(l("input", {
                  "onUpdate:modelValue": e[35] || (e[35] = (t) => d.value.repeated = t),
                  disabled: a.value.sections.some((t) => d.value.fields.some((o) => t.when?.field === o.id)),
                  type: "checkbox"
                }, null, 8, _n), [
                  [ke, d.value.repeated]
                ]),
                e[89] || (e[89] = c("Allow repeated rows", -1))
              ]),
              l("div", es, [
                l("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Move section up",
                  onClick: e[36] || (e[36] = (t) => ve(a.value.sections, T.value, T.value - 1))
                }, [
                  S(x(_e))
                ]),
                l("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Move section down",
                  onClick: e[37] || (e[37] = (t) => ve(a.value.sections, T.value, T.value + 1))
                }, [
                  S(x(Xe))
                ]),
                l("button", {
                  class: "kx-btn kx-btn-ghost",
                  onClick: Ke,
                  disabled: a.value.sections.length === 1
                }, [
                  S(x(lt)),
                  e[90] || (e[90] = c("Remove ", -1))
                ], 8, ts)
              ])
            ], 64))
          ])
        ])) : U.value === "Preview" ? (s(), i("section", ls, [
          l("div", ns, [
            e[93] || (e[93] = l("p", null, "Preview only. Nothing is submitted or uploaded.", -1)),
            l("button", {
              class: "kx-btn kx-btn-ghost",
              onClick: e[38] || (e[38] = (t) => O.value = !O.value)
            }, r(O.value ? "Desktop" : "Phone"), 1),
            l("button", {
              class: "kx-btn kx-btn-ghost",
              onClick: e[39] || (e[39] = (t) => Qe("Preview"))
            }, " Reset ")
          ]),
          l("div", {
            ref_key: "preview",
            ref: He,
            class: j({ compact: O.value })
          }, null, 2)
        ])) : U.value === "Publish" ? (s(), i("main", ss, [
          l("div", is, [
            e[100] || (e[100] = l("h2", null, "Who can respond?", -1)),
            M.value === "disabled" ? (s(), i("p", os, " Install and configure Forms Public to accept external responses. ")) : m("", !0),
            (s(!0), i(C, null, L([
              { k: "internal", label: "Workspace members", icon: x(Xt) },
              { k: "invite", label: "Invitation only", icon: x(Gt) },
              { k: "open", label: "Anyone with the link", icon: x(Bt) }
            ], (t) => (s(), i("button", {
              key: t.k,
              class: j(["access", { chosen: (a.value.audience || "internal") === t.k }]),
              disabled: t.k !== "internal" && M.value === "disabled",
              onClick: (o) => a.value.audience = t.k
            }, [
              (s(), Z(we(t.icon))),
              c(r(t.label), 1),
              (a.value.audience || "internal") === t.k ? (s(), Z(x(Ze), { key: 0 })) : m("", !0)
            ], 10, as))), 128)),
            a.value.audience === "open" ? (s(), i("label", us, [
              e[95] || (e[95] = c("Public page", -1)),
              l("select", {
                value: a.value.template || "shell",
                onChange: e[40] || (e[40] = (t) => a.value.template = t.target.value)
              }, [...e[94] || (e[94] = [
                l("option", { value: "shell" }, "Centered", -1),
                l("option", { value: "split" }, "Split cover", -1)
              ])], 40, rs)
            ])) : m("", !0),
            a.value.audience === "open" ? (s(), i("label", ds, [
              e[96] || (e[96] = c("Allowed embedding origin", -1)),
              D(l("input", {
                "onUpdate:modelValue": e[41] || (e[41] = (t) => a.value.frame = t),
                placeholder: "https://pages.example.com"
              }, null, 512), [
                [
                  N,
                  a.value.frame,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ])) : m("", !0),
            l("label", null, [
              e[97] || (e[97] = c("Placement ID", -1)),
              D(l("input", {
                "onUpdate:modelValue": e[42] || (e[42] = (t) => a.value.placement = t),
                placeholder: "Optional, e.g. contact-page"
              }, null, 512), [
                [
                  N,
                  a.value.placement,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            a.value.audience === "open" ? (s(), i("label", vs, [
              D(l("input", {
                type: "checkbox",
                "onUpdate:modelValue": e[43] || (e[43] = (t) => a.value.resume = t)
              }, null, 512), [
                [ke, a.value.resume]
              ]),
              e[98] || (e[98] = c("Offer save on this device for 24 hours", -1))
            ])) : m("", !0),
            a.value.audience === "open" ? (s(), i("label", cs, [
              D(l("input", {
                type: "checkbox",
                "onUpdate:modelValue": e[44] || (e[44] = (t) => a.value.insights = t)
              }, null, 512), [
                [ke, a.value.insights]
              ]),
              e[99] || (e[99] = c("Count anonymous starts and step visits", -1))
            ])) : m("", !0),
            e[101] || (e[101] = l("p", null, "Publishing replaces the live revision and revokes outstanding invitations.", -1)),
            l("button", {
              class: "kx-btn kx-btn-primary",
              onClick: e[45] || (e[45] = (t) => V(() => he("publish"))),
              disabled: h.value
            }, " Publish revision ", 8, ps)
          ]),
          k.value?.live ? (s(), i("div", ks, [
            l("h2", null, "Live · revision " + r(k.value.live), 1),
            H.value || k.value.live !== k.value.version ? (s(), i("p", fs, " Your draft differs from the published revision. ")) : a.value.audience === "open" ? (s(), i(C, { key: 1 }, [
              l("a", {
                href: be.value,
                target: "_blank",
                rel: "noopener noreferrer"
              }, [
                c(r(be.value) + " ", 1),
                S(x(jt))
              ], 8, ys),
              l("button", {
                class: "kx-btn kx-btn-ghost",
                onClick: e[46] || (e[46] = (t) => V(() => qt(be.value)))
              }, [
                S(x(et)),
                e[102] || (e[102] = c("Copy link", -1))
              ]),
              a.value.frame ? (s(), i("details", ms, [
                e[105] || (e[105] = l("summary", null, "Embed on a website", -1)),
                l("label", null, [
                  e[103] || (e[103] = c("Web Component", -1)),
                  l("textarea", {
                    rows: "4",
                    readonly: "",
                    value: at.value
                  }, null, 8, bs)
                ]),
                l("label", null, [
                  e[104] || (e[104] = c("Iframe", -1)),
                  l("textarea", {
                    rows: "4",
                    readonly: "",
                    value: '<iframe src="' + be.value + '" title="Form" width="100%" height="720"></iframe>'
                  }, null, 8, hs)
                ])
              ])) : m("", !0)
            ], 64)) : a.value.audience === "invite" ? (s(), i(C, { key: 2 }, [
              S(Ce, {
                label: "Invitations",
                size: 50,
                busy: h.value,
                offset: ue.value,
                more: k.value.more,
                onChange: e[47] || (e[47] = (t) => V(() => ce(K.value, t)))
              }, null, 8, ["busy", "offset", "more"]),
              e[107] || (e[107] = l("p", null, "Each invitation allows one response within 24 hours.", -1)),
              l("button", {
                class: "kx-btn kx-btn-ghost",
                onClick: e[48] || (e[48] = (t) => V($t)),
                disabled: h.value
              }, " Create invitation ", 8, gs),
              _.value ? (s(), i("label", ws, [
                e[106] || (e[106] = c("Private link", -1)),
                l("textarea", {
                  readonly: "",
                  value: _.value
                }, null, 8, xs)
              ])) : m("", !0),
              (s(!0), i(C, null, L(k.value.invitations, (t) => (s(), i("div", {
                class: "line",
                key: t.id
              }, [
                l("small", null, r(t.id.slice(0, 8)) + " · " + r(t.expires * 1e3 < Date.now() ? "expired" : t.state), 1),
                t.state === "active" ? (s(), i("button", {
                  key: 0,
                  class: "kx-btn kx-btn-ghost",
                  onClick: (o) => V(() => St(t.id))
                }, " Revoke ", 8, Cs)) : m("", !0)
              ]))), 128))
            ], 64)) : m("", !0),
            e[108] || (e[108] = l("p", null, "Connect a workflow using the Form submissions source and this form ID.", -1)),
            l("code", null, r(k.value.id), 1),
            e[109] || (e[109] = l("hr", null, null, -1)),
            l("button", {
              class: "kx-btn kx-btn-ghost",
              disabled: h.value || H.value,
              onClick: e[49] || (e[49] = (t) => V(() => he("withdraw")))
            }, " Withdraw publication ", 8, Ms)
          ])) : m("", !0),
          k.value?.live && !H.value && k.value.live === k.value.version ? (s(), Z(Tl, {
            key: k.value.id + k.value.live,
            id: k.value.id,
            title: a.value.title,
            revision: k.value.live,
            placement: a.value.placement || "",
            audience: a.value.audience || "internal"
          }, null, 8, ["id", "title", "revision", "placement", "audience"])) : m("", !0),
          k.value?.revisions.length ? (s(), i("div", $s, [
            e[110] || (e[110] = l("h2", null, "Version history", -1)),
            S(Ce, {
              label: "Version history",
              size: 50,
              busy: h.value,
              offset: K.value,
              more: k.value.older,
              onChange: e[50] || (e[50] = (t) => V(() => ce(t)))
            }, null, 8, ["busy", "offset", "more"]),
            (s(!0), i(C, null, L(k.value.revisions, (t) => (s(), i("div", {
              class: "line",
              key: t.revision
            }, [
              l("span", null, "Revision " + r(t.revision) + " · " + r(new Date(t.created * 1e3).toLocaleDateString()), 1),
              l("button", {
                class: "kx-btn kx-btn-ghost",
                onClick: (o) => V(() => Mt(t.revision))
              }, " Use as draft ", 8, Ss)
            ]))), 128))
          ])) : m("", !0)
        ])) : (s(), i("main", qs, [
          l("div", Is, [
            l("h2", Ds, "Responses · " + r(G.value - ne.value), 1),
            l("button", {
              class: "kx-btn kx-btn-ghost",
              onClick: e[51] || (e[51] = (t) => V(() => ie(Y.value)))
            }, " Refresh ")
          ]),
          S(fl, {
            counts: Ie.value,
            revision: De.value,
            sections: !H.value && k.value?.version === De.value ? a.value.sections : []
          }, null, 8, ["counts", "revision", "sections"]),
          ne.value ? (s(), i("p", Us, r(ne.value) + " erased. Sequence numbers are preserved.", 1)) : m("", !0),
          ee.value.length ? m("", !0) : (s(), i("p", Ls, "Responses will appear here after the first submission.")),
          (s(!0), i(C, null, L(ee.value, (t) => (s(), i("details", {
            key: t.id,
            class: "box",
            onToggle: (o) => wt(o, t.id)
          }, [
            l("summary", null, [
              c(" #" + r(t.seq) + " · " + r(new Date(t.created).toLocaleString()) + " · revision " + r(t.revision) + " ", 1),
              t.erased ? (s(), i("span", As, " · Erased")) : t.score != null ? (s(), i("span", Ps, " · Score " + r(t.score), 1)) : m("", !0)
            ]),
            se.value.has(t.id) && !t.erased ? (s(), i(C, { key: 0 }, [
              (s(!0), i(C, null, L(t.answers, (o, b) => (s(), i("section", { key: b }, [
                l("h3", null, r($e.value[t.revision]?.[b] ?? b), 1),
                (s(!0), i(C, null, L(o, (P) => (s(), i("dl", {
                  key: P.id
                }, [
                  (s(!0), i(C, null, L(P.values, (R, B) => (s(), i(C, { key: B }, [
                    l("dt", null, r($e.value[t.revision]?.[B] ?? B), 1),
                    l("dd", null, r(Array.isArray(R) ? R.join(", ") : t.files.find((pe) => pe.id === R)?.label ?? R), 1)
                  ], 64))), 128))
                ]))), 128))
              ]))), 128)),
              t.files.length ? (s(), i("p", Rs, "Attachments are untrusted. Scan before opening.")) : m("", !0),
              (s(!0), i(C, null, L(t.files, (o) => (s(), i("button", {
                key: o.id,
                class: "kx-btn kx-btn-ghost",
                onClick: (b) => V(() => It(o))
              }, [
                S(x(Ht)),
                c(r(o.label), 1)
              ], 8, Es))), 128)),
              l("button", {
                class: "kx-btn kx-btn-ghost",
                disabled: h.value,
                onClick: (o) => V(() => xt(t))
              }, " Erase response ", 8, Ns)
            ], 64)) : m("", !0)
          ], 40, Vs))), 128)),
          S(Ce, {
            label: "Responses",
            size: 100,
            busy: h.value,
            offset: Y.value,
            more: G.value > Y.value + 100,
            onChange: e[52] || (e[52] = (t) => V(() => ie(t)))
          }, null, 8, ["busy", "offset", "more"])
        ]))
      ], 64)) : (s(), i("main", Jl, [
        l("header", Wl, [
          e[57] || (e[57] = l("div", null, [
            l("h1", null, "Forms"),
            l("p", null, "Create a request and collect responses.")
          ], -1)),
          l("button", {
            class: "kx-btn kx-btn-ghost",
            onClick: e[3] || (e[3] = (t) => me.value = !me.value)
          }, [
            S(x(tt)),
            e[55] || (e[55] = c("From provider ", -1))
          ]),
          l("button", {
            class: "kx-btn kx-btn-primary",
            disabled: h.value,
            onClick: e[4] || (e[4] = (t) => We("blank"))
          }, [
            S(x(Ee)),
            e[56] || (e[56] = c("New form ", -1))
          ], 8, Yl)
        ]),
        me.value ? (s(), i("form", {
          key: 0,
          class: "box line",
          onSubmit: e[8] || (e[8] = Pe((t) => V(Je), ["prevent"]))
        }, [
          l("label", null, [
            e[58] || (e[58] = c("Provider binding", -1)),
            D(l("input", {
              "onUpdate:modelValue": e[5] || (e[5] = (t) => W.value.provider = t),
              required: ""
            }, null, 512), [
              [
                N,
                W.value.provider,
                void 0,
                { trim: !0 }
              ]
            ])
          ]),
          l("label", null, [
            e[59] || (e[59] = c("Definition ID", -1)),
            D(l("input", {
              "onUpdate:modelValue": e[6] || (e[6] = (t) => W.value.id = t),
              required: ""
            }, null, 512), [
              [
                N,
                W.value.id,
                void 0,
                { trim: !0 }
              ]
            ])
          ]),
          l("label", null, [
            e[60] || (e[60] = c("Revision", -1)),
            D(l("input", {
              "onUpdate:modelValue": e[7] || (e[7] = (t) => W.value.revision = t),
              required: ""
            }, null, 512), [
              [
                N,
                W.value.revision,
                void 0,
                { trim: !0 }
              ]
            ])
          ]),
          e[61] || (e[61] = l("button", { class: "kx-btn kx-btn-primary" }, "Use definition", -1))
        ], 32)) : m("", !0),
        e[64] || (e[64] = l("h2", null, "Start with a template", -1)),
        l("div", Gl, [
          (s(), i(C, null, L(ut, (t) => l("button", {
            key: t.key,
            class: "tile",
            disabled: h.value,
            onClick: (o) => We(t.key)
          }, [
            l("span", {
              class: j(["picture", t.key])
            }, [
              (s(), Z(we(t.icon))),
              e[62] || (e[62] = l("span", { class: "mini" }, [
                l("i"),
                l("i"),
                l("i")
              ], -1))
            ], 2),
            l("strong", null, r(t.name), 1)
          ], 8, Kl)), 64))
        ]),
        l("div", Ql, [
          e[63] || (e[63] = l("h2", null, "Workspace forms", -1)),
          l("label", Zl, [
            S(x(it), { class: "kx-search-ico" }),
            D(l("input", {
              type: "search",
              "onUpdate:modelValue": e[9] || (e[9] = (t) => q.value = t),
              "aria-label": "Search forms",
              class: "kx-search-input",
              placeholder: "Search forms"
            }, null, 512), [
              [N, q.value]
            ])
          ])
        ]),
        l("div", Xl, [
          (s(!0), i(C, null, L(p.value, (t) => (s(), i("button", {
            key: t.id,
            onClick: (o) => V(() => Be(t.id)),
            disabled: h.value
          }, [
            l("span", en, [
              S(x(tt))
            ]),
            l("span", tn, [
              c(r(t.title), 1),
              l("small", null, r(new Date(t.changed * 1e3).toLocaleDateString()), 1)
            ]),
            l("span", {
              class: j(["badge", { live: t.live }])
            }, r(t.live ? "Live · v" + t.live : "Draft"), 3),
            l("span", null, r(t.seq) + " " + r(t.seq === 1 ? "response" : "responses"), 1)
          ], 8, _l))), 128)),
          p.value.length ? m("", !0) : (s(), i("p", ln, r(h.value ? "Loading forms…" : q.value ? "No matching forms." : "Your saved forms will appear here."), 1))
        ]),
        S(Ce, {
          label: "Forms",
          size: 50,
          busy: h.value,
          offset: Se.value,
          more: ze.value,
          onChange: e[10] || (e[10] = (t) => V(() => de(t)))
        }, null, 8, ["busy", "offset", "more"])
      ]))
    ], 40, zl));
  }
});
export {
  Hs as default
};
