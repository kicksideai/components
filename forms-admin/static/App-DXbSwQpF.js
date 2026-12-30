import { h as ge, defineComponent as Fe, ref as k, computed as Y, openBlock as n, createElementBlock as o, createElementVNode as t, createVNode as g, unref as c, createTextVNode as d, Fragment as f, withDirectives as C, renderList as $, toDisplayString as u, vModelSelect as ie, createCommentVNode as m, watch as ot, onMounted as at, onBeforeUnmount as st, withModifiers as be, vModelText as A, normalizeClass as N, createBlock as K, resolveDynamicComponent as re, isRef as fe, vModelCheckbox as me, nextTick as ut } from "vue";
import { api as ve, host as Pe } from "@wippy-fe/proxy";
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rt = (w) => w.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var de = {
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
const dt = ({ size: w, strokeWidth: b = 2, absoluteStrokeWidth: L, color: U, iconNode: M, name: D, class: R, ...O }, { slots: S }) => ge(
  "svg",
  {
    ...de,
    width: w || de.width,
    height: w || de.height,
    stroke: U || de.stroke,
    "stroke-width": L ? Number(b) * 24 / Number(w) : b,
    class: ["lucide", `lucide-${rt(D ?? "icon")}`],
    ...O
  },
  [...M.map((q) => ge(...q)), ...S.default ? [S.default()] : []]
);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const y = (w, b) => (L, { slots: U }) => ge(
  dt,
  {
    ...L,
    iconNode: b,
    name: w
  },
  U
);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vt = y("AlignLeftIcon", [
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
const pt = y("ArrowLeftIcon", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ct = y("AtSignIcon", [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8", key: "7n84p3" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kt = y("Building2Icon", [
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
const yt = y("CalendarDaysIcon", [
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
const Ae = y("CheckIcon", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ne = y("ChevronDownIcon", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Re = y("ChevronUpIcon", [
  ["path", { d: "m18 15-6-6-6 6", key: "153udz" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const He = y("CopyIcon", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bt = y("DownloadIcon", [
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
const ft = y("ExternalLinkIcon", [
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
const mt = y("FilePlus2Icon", [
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
const ht = y("GlobeIcon", [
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
const gt = y("GripVerticalIcon", [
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
const wt = y("HashIcon", [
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
const xt = y("InboxIcon", [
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
const Te = y("LayersIcon", [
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
const Ct = y("Link2Icon", [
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
const Mt = y("ListChecksIcon", [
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
const Dt = y("LockIcon", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qt = y("MailIcon", [
  ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
  ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $t = y("MessageSquareTextIcon", [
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
const It = y("MonitorIcon", [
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
const St = y("PaperclipIcon", [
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
const he = y("PlusIcon", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lt = y("Redo2Icon", [
  ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
  ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Oe = y("SearchIcon", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ut = y("SmartphoneIcon", [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vt = y("SquareCheckIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ee = y("Trash2Icon", [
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
const Pt = y("TypeIcon", [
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
const At = y("Undo2Icon", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nt = y("WorkflowIcon", [
  ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
  ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
  ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
]), ne = {
  text: ["Short text", Pt],
  email: ["Email", ct],
  textarea: ["Long text", vt],
  date: ["Date", yt],
  decimal: ["Decimal", wt],
  toggle: ["Yes or no", Vt],
  choice: ["Choice", Mt],
  lookup: ["Lookup", Oe],
  file: ["Attachment", St]
};
async function j(w, b = {}) {
  try {
    return (await ve.post("/api/v1/forms/admin", { ...b, action: w })).data;
  } catch (L) {
    const U = L.response;
    throw Error(
      U?.data?.message ?? (U?.status === 403 ? "Manage Forms permission required." : "Unable to reach Forms. Your draft is unchanged.")
    );
  }
}
const we = () => "f" + crypto.randomUUID().slice(0, 8);
function xe(w) {
  const b = { id: we(), label: ne[w][0], type: w };
  return (w === "choice" || w === "lookup") && (b.options = ["First option", "Second option"]), b;
}
function je(w) {
  const b = {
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
  return w === "review" ? (b.title = "Property review", b.description = "Tell us about your property so we can prepare your review.", b.sections.push({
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
  })) : w === "feedback" ? (b.title = "Share feedback", b.theme = "indigo", b.sections = [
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
  ]) : w === "blank" && (b.sections = [{ id: "details", title: "Details", fields: [xe("text")] }]), b;
}
const Rt = { class: "box" }, Ht = ["disabled"], Tt = ["disabled"], Et = ["value"], jt = ["disabled"], Ft = ["disabled"], Ot = { key: 2 }, zt = ["disabled"], Bt = {
  key: 4,
  role: "status"
}, Jt = {
  key: 5,
  role: "alert"
}, Wt = /* @__PURE__ */ Fe({
  __name: "Delivery",
  props: {
    id: {},
    title: {},
    revision: {},
    placement: {},
    audience: {}
  },
  setup(w) {
    const b = w, L = k([]), U = k(0), M = k(!1), D = k(!1), R = k("1m"), O = k(""), S = k(""), q = k(!1), B = k(!1), V = Y(() => L.value[U.value]);
    async function p(x) {
      if (!D.value) {
        D.value = !0, O.value = S.value = "";
        try {
          await x();
        } catch (a) {
          const r = a.response;
          S.value = r?.data?.error?.message ?? "Operation unavailable. Check installed modules and access.";
        } finally {
          D.value = !1;
        }
      }
    }
    async function s() {
      L.value = (await ve.get("/api/v1/workflows/published")).data.items, M.value = !0;
    }
    async function _() {
      if (!V.value || q.value) return;
      const x = await j("get", { id: b.id });
      if (x.live !== b.revision) {
        S.value = "Publication changed. Reopen the form.";
        return;
      }
      const a = {
        title: b.title + " → " + V.value.title,
        trigger: {
          v: 2,
          source: "kickside.forms:submissions",
          config: { form_id: b.id, placement: b.placement, after_seq: String(x.seq) },
          schedule: { type: "ticker", expression: R.value },
          backfill: "all"
        },
        enabled: !0,
        sink_port: "kickside.workflows:run_sink",
        sink_config: { flow_ref: V.value.flow_ref },
        transform: { kind: "none" }
      }, r = await ve.post("/api/v1/automations", {
        type: "kickside.sync:sync",
        input: a
      });
      q.value = !0, O.value = "Created automation " + r.data.id + ". Manage delivery in Automations.";
    }
    async function P() {
      await ve.post("/api/v1/inbox", {
        item_type: "form_request",
        title: b.title,
        metadata: { form_id: b.id, revision: b.revision, request_id: crypto.randomUUID() }
      }), B.value = !0, O.value = "Request added to your Inbox.";
    }
    return (x, a) => (n(), o("div", Rt, [
      a[14] || (a[14] = t("h2", null, "After submission", -1)),
      a[15] || (a[15] = t("p", null, " Connect new responses to a published workflow. Each submission includes the receipt, form ID, revision, placement and fields grouped by section and row. ", -1)),
      M.value ? L.value.length ? (n(), o(f, { key: 1 }, [
        t("label", null, [
          a[6] || (a[6] = d("Workflow", -1)),
          C(t("select", {
            "onUpdate:modelValue": a[1] || (a[1] = (r) => U.value = r),
            disabled: D.value || q.value
          }, [
            (n(!0), o(f, null, $(L.value, (r, Z) => (n(), o("option", {
              value: Z,
              key: r.flow_ref.id
            }, u(r.title) + " · v" + u(r.flow_ref.version), 9, Et))), 128))
          ], 8, Tt), [
            [ie, U.value]
          ])
        ]),
        t("label", null, [
          a[8] || (a[8] = d("Check for new responses", -1)),
          C(t("select", {
            "onUpdate:modelValue": a[2] || (a[2] = (r) => R.value = r),
            disabled: D.value || q.value
          }, [...a[7] || (a[7] = [
            t("option", { value: "15s" }, "Every 15 seconds", -1),
            t("option", { value: "1m" }, "Every minute", -1),
            t("option", { value: "5m" }, "Every five minutes", -1),
            t("option", { value: "1h" }, "Hourly", -1)
          ])], 8, jt), [
            [ie, R.value]
          ])
        ]),
        a[9] || (a[9] = t("p", null, " Creates a separate Data Sync. Prior submissions are excluded. Verify the workflow accepts the full record and check for existing connections in Automations. ", -1)),
        t("button", {
          class: "kx-btn kx-btn-primary",
          disabled: D.value || q.value,
          onClick: a[3] || (a[3] = (r) => p(_))
        }, " Create automation ", 8, Ft)
      ], 64)) : (n(), o("p", Ot, "Publish a workflow first.")) : (n(), o("button", {
        key: 0,
        class: "kx-btn kx-btn-ghost",
        disabled: D.value,
        onClick: a[0] || (a[0] = (r) => p(s))
      }, [
        g(c(Nt)),
        a[5] || (a[5] = d("Choose workflow ", -1))
      ], 8, Ht)),
      w.audience !== "invite" ? (n(), o(f, { key: 3 }, [
        a[11] || (a[11] = t("hr", null, null, -1)),
        a[12] || (a[12] = t("h3", null, "Workspace request", -1)),
        a[13] || (a[13] = t("p", null, "Create a request for this revision. Only accepted responses can resolve it.", -1)),
        t("button", {
          class: "kx-btn kx-btn-ghost",
          disabled: D.value || B.value,
          onClick: a[4] || (a[4] = (r) => p(P))
        }, [
          g(c(xt)),
          a[10] || (a[10] = d("Add to my Inbox ", -1))
        ], 8, zt)
      ], 64)) : m("", !0),
      O.value ? (n(), o("p", Bt, u(O.value), 1)) : m("", !0),
      S.value ? (n(), o("p", Jt, u(S.value), 1)) : m("", !0)
    ]));
  }
}), Yt = ["aria-busy"], Gt = {
  key: 0,
  role: "alert",
  class: "banner bad"
}, Kt = {
  key: 1,
  role: "status",
  class: "banner"
}, Zt = {
  key: 2,
  class: "library"
}, Qt = { class: "line" }, Xt = ["disabled"], _t = { class: "templates" }, el = ["disabled", "onClick"], tl = { class: "line" }, ll = { class: "kx-search" }, nl = { class: "box rows" }, il = ["onClick", "disabled"], ol = { class: "symbol" }, al = { class: "name" }, sl = { key: 0 }, ul = { class: "top line" }, rl = ["disabled"], dl = { class: "crumb" }, vl = ["aria-current", "disabled", "onClick"], pl = ["disabled"], cl = {
  key: 0,
  class: "builder"
}, kl = { class: "line" }, yl = ["onClick"], bl = ["aria-expanded"], fl = ["onClick"], ml = { class: "canvas" }, hl = { class: "line tools" }, gl = ["disabled"], wl = ["disabled"], xl = ["aria-pressed"], Cl = ["aria-pressed"], Ml = { class: "mast" }, Dl = ["onClick"], ql = { key: 0 }, $l = ["onDragstart", "onDrop", "onClick"], Il = { class: "line" }, Sl = {
  key: 0,
  class: "cards"
}, Ll = ["onClick"], Ul = { class: "inspector" }, Vl = { class: "line" }, Pl = { key: 0 }, Al = ["value"], Nl = { key: 1 }, Rl = ["value"], Hl = { class: "tick" }, Tl = { class: "tick" }, El = { key: 2 }, jl = ["value"], Fl = ["value"], Ol = { key: 3 }, zl = ["value"], Bl = { key: 4 }, Jl = ["value"], Wl = { class: "line" }, Yl = ["disabled"], Gl = ["disabled"], Kl = { class: "tick" }, Zl = { class: "line" }, Ql = ["disabled"], Xl = {
  key: 1,
  class: "canvas preview"
}, _l = { class: "line" }, en = {
  key: 2,
  class: "settings"
}, tn = { class: "box" }, ln = { key: 0 }, nn = ["disabled", "onClick"], on = { key: 1 }, an = ["value"], sn = { key: 2 }, un = ["disabled"], rn = {
  key: 0,
  class: "box"
}, dn = { key: 0 }, vn = ["href"], pn = { key: 0 }, cn = ["value"], kn = ["value"], yn = ["disabled"], bn = { key: 0 }, fn = ["value"], mn = ["onClick"], hn = ["disabled"], gn = {
  key: 2,
  class: "box"
}, wn = ["onClick"], xn = {
  key: 3,
  class: "settings"
}, Cn = { class: "line" }, Mn = { key: 0 }, Dn = { key: 0 }, qn = ["onClick"], Sn = /* @__PURE__ */ Fe({
  __name: "App",
  setup(w) {
    const b = k([]), L = k(""), U = k(""), M = k(!1), D = k(""), R = k(""), O = ["Design", "Preview", "Publish", "Responses"], S = k(!1), q = k("Design"), B = k(!1), V = k(!1), p = k(), s = k(je("blank")), _ = k(""), P = k(0), x = k(-1), a = Y(() => s.value.sections[P.value]), r = Y(() => a.value?.fields[x.value]), Z = Y(
      () => a.value.fields.slice(0, x.value).filter((i) => i.options?.length || i.type === "toggle")
    ), z = Y(() => _.value !== JSON.stringify(s.value)), oe = k({}), Q = k(""), J = k([]), pe = k(0), ae = k(!1), W = k({
      provider: "kickside.forms:registry_provider",
      id: "kickside.forms:contact",
      revision: "1"
    }), se = Y(() => L.value + "/f/" + p.value?.id), ze = Y(
      () => '<script defer src="' + L.value + `/assets/embed.js"><\/script>
<kickside-public-form form-id="` + p.value?.id + '"></kickside-public-form>'
    ), Ce = Y(
      () => b.value.filter((i) => i.title.toLowerCase().includes(U.value.toLowerCase()))
    ), Me = k(), X = k([]), ee = k([]), Be = [
      { name: "Blank form", key: "blank", icon: mt },
      { name: "Contact us", key: "contact", icon: qt },
      { name: "Property review", key: "review", icon: kt },
      { name: "Feedback", key: "feedback", icon: $t }
    ];
    let G = "", F = -1;
    ot(
      () => JSON.stringify(s.value),
      (i) => {
        G && G !== i && (X.value = [...X.value.slice(-49), G], ee.value = []), G = i, R.value = "";
      },
      { flush: "sync" }
    );
    function De(i) {
      const e = i ? X.value : ee.value, l = i ? ee.value : X.value, v = e.pop();
      v && (l.push(JSON.stringify(s.value)), G = v, s.value = JSON.parse(v), T(0));
    }
    async function I(i) {
      if (!M.value) {
        D.value = "", R.value = "", M.value = !0;
        try {
          await i();
        } catch (e) {
          D.value = e.message;
        } finally {
          M.value = !1;
        }
      }
    }
    async function qe() {
      const i = await j("list");
      b.value = i.forms, L.value = i.origin;
    }
    function T(i, e = -1) {
      P.value = i, x.value = e;
    }
    function ce(i, e) {
      S.value = !1, G = JSON.stringify(i), s.value = i, _.value = e ? G : "", p.value = e, Q.value = "", X.value = [], ee.value = [], T(0), B.value = !0, ae.value = !1, J.value = [], D.value = "", R.value = "";
    }
    async function Je(i) {
      const e = await j("get", { id: i });
      ce(e.definition, e), q.value = "Design";
    }
    async function $e() {
      const i = await j("resolve", { ref: W.value });
      ce({ ...i.definition, audience: "internal" }), q.value = "Design";
    }
    function Ie(i) {
      if (i === "contact")
        return W.value = {
          provider: "kickside.forms:registry_provider",
          id: "kickside.forms:contact",
          revision: "1"
        }, I($e);
      ce(je(i)), q.value = "Design";
    }
    async function ue(i) {
      const e = JSON.parse(JSON.stringify(s.value)), l = p.value, v = await j(i, {
        id: l?.id,
        version: l?.version,
        definition: e
      });
      _.value = JSON.stringify(e), p.value = {
        id: v.id,
        version: v.version,
        live: i === "publish" ? v.version : i === "withdraw" ? 0 : l?.live ?? 0,
        definition: e,
        revisions: l?.revisions ?? [],
        invitations: []
      }, Q.value = "", await ye(), R.value = i === "publish" ? "Published revision " + v.version : i === "withdraw" ? "Publication withdrawn." : "Draft saved.";
    }
    async function We() {
      z.value && !await Pe.confirm({
        header: "Discard unsaved changes?",
        message: "Your edits will be lost.",
        acceptLabel: "Discard",
        rejectLabel: "Keep editing"
      }) || (B.value = !1, q.value = "Design", await I(qe));
    }
    function Se(i) {
      B.value && z.value && (i.preventDefault(), i.returnValue = "");
    }
    at(() => {
      window.addEventListener("beforeunload", Se), I(qe);
    }), st(() => window.removeEventListener("beforeunload", Se));
    function Le(i) {
      S.value = !1, a.value.fields.push(xe(i)), x.value = a.value.fields.length - 1;
    }
    function Ye() {
      s.value.sections.push({ id: we(), title: "New section", fields: [xe("text")] }), T(s.value.sections.length - 1);
    }
    function te(i, e, l) {
      if (e < 0 || e >= i.length || l < 0 || l >= i.length) return;
      const v = i.slice();
      if (v.splice(l, 0, ...v.splice(e, 1)), i === a.value.fields) {
        const h = v;
        if (h.some((H, E) => H.when && !h.slice(0, E).some((le) => le.id === H.when?.field))) {
          D.value = "Move the controlling question first.";
          return;
        }
        a.value.fields = h, x.value = l;
      } else
        s.value.sections = v, T(l);
    }
    function Ue() {
      if (r.value) {
        if (a.value.fields.some((i) => i.when?.field === r.value.id)) {
          D.value = "Remove the dependent rule first.";
          return;
        }
        a.value.fields.splice(x.value, 1), x.value = -1;
      } else s.value.sections.length > 1 && (s.value.sections.splice(P.value, 1), T(0));
    }
    function Ge(i) {
      const e = i.target.valueAsNumber;
      Number.isNaN(e) ? delete r.value.max : r.value.max = Math.min(16384, Math.max(1, Math.trunc(e)));
    }
    function Ke(i) {
      const e = Z.value.find((l) => l.id === i.target.value);
      e ? r.value.when = { field: e.id, equals: e.type === "toggle" ? !0 : e.options[0] } : delete r.value.when;
    }
    function Ze() {
      const i = JSON.parse(JSON.stringify(r.value));
      i.id = we(), i.label += " copy", a.value.fields = [
        ...a.value.fields.slice(0, x.value + 1),
        i,
        ...a.value.fields.slice(x.value + 1)
      ], x.value++;
    }
    function Qe(i) {
      !(i.ctrlKey || i.metaKey) || !B.value || M.value || q.value !== "Design" || i.key.toLowerCase() === "s" && (i.preventDefault(), z.value && I(() => ue("save")));
    }
    function Xe(i) {
      r.value.options = i.target.value.split(`
`).map((e) => e.trim()).filter(Boolean);
    }
    async function ke(i = 0) {
      if (!p.value) return;
      const e = await j(
        "responses",
        { id: p.value.id, after: i }
      );
      J.value = i ? [...J.value, ...e.responses] : e.responses, pe.value = e.count, oe.value = { ...i ? oe.value : {}, ...e.labels };
    }
    async function Ve(i) {
      q.value = i, D.value = "", i === "Responses" && await I(() => ke()), i === "Preview" && await I(async () => {
        await ut(), await import("/kickside-forms/element.js");
        const e = document.createElement("kickside-form");
        Me.value?.replaceChildren(e), e.mount(JSON.parse(JSON.stringify(s.value)), {
          send: async (l) => l.action === "upload" ? { file: crypto.randomUUID() } : { receipt: "Preview only" }
        });
      });
    }
    async function _e(i) {
      if (z.value && !await Pe.confirm({
        header: "Replace your draft?",
        message: "This replaces unsaved edits with revision " + i + ".",
        acceptLabel: "Use revision",
        rejectLabel: "Keep editing"
      }))
        return;
      const e = await j("resolve", {
        ref: { provider: "kickside.forms:database_provider", id: p.value?.id, revision: String(i) }
      });
      s.value = e.definition, T(0), q.value = "Design";
    }
    async function et() {
      Q.value = (await j("invite", { id: p.value?.id })).url, await ye();
    }
    async function ye() {
      const i = await j("get", { id: p.value?.id });
      if (i.version !== p.value?.version)
        throw Error("Another editor saved changes. Reopen to see the latest revision.");
      p.value = i;
    }
    async function tt(i) {
      await j("revoke", { id: p.value?.id, invitation: i }), Q.value = "", await ye();
    }
    async function lt(i) {
      await navigator.clipboard.writeText(i), R.value = "Copied.";
    }
    async function nt(i) {
      const { content: e } = await j("download", {
        id: p.value?.id,
        file: i.id
      }), l = document.createElement("a");
      l.href = URL.createObjectURL(
        new Blob([Uint8Array.from(atob(e), (v) => v.charCodeAt(0))], {
          type: "application/octet-stream"
        })
      ), l.download = i.label, l.click(), setTimeout(() => URL.revokeObjectURL(l.href), 1e4);
    }
    return (i, e) => (n(), o("div", {
      class: "workspace",
      onKeydown: Qe,
      "aria-busy": M.value
    }, [
      D.value ? (n(), o("div", Gt, [
        d(u(D.value) + " ", 1),
        t("button", {
          class: "kx-btn kx-btn-ghost",
          onClick: e[0] || (e[0] = (l) => D.value = "")
        }, "Dismiss")
      ])) : R.value ? (n(), o("div", Kt, u(R.value), 1)) : m("", !0),
      B.value ? (n(), o(f, { key: 3 }, [
        t("header", ul, [
          t("button", {
            class: "kx-iconbtn",
            "aria-label": "Back to forms",
            onClick: We,
            disabled: M.value
          }, [
            g(c(pt))
          ], 8, rl),
          t("strong", dl, u(s.value.title || "Untitled form"), 1),
          t("small", null, u(z.value ? "Unsaved" : p.value?.live === p.value?.version ? "Published" : "Draft"), 1),
          t("nav", null, [
            (n(), o(f, null, $(O, (l) => t("button", {
              key: l,
              "aria-current": q.value === l ? "page" : void 0,
              disabled: M.value,
              onClick: (v) => Ve(l)
            }, u(l), 9, vl)), 64))
          ]),
          t("button", {
            class: "kx-btn kx-btn-ghost",
            "aria-keyshortcuts": "Control+S Meta+S",
            disabled: M.value || !z.value,
            onClick: e[8] || (e[8] = (l) => I(() => ue("save")))
          }, " Save draft ", 8, pl)
        ]),
        q.value === "Design" ? (n(), o("div", cl, [
          t("aside", null, [
            t("div", kl, [
              e[56] || (e[56] = t("h3", null, "Sections", -1)),
              t("button", {
                class: "kx-iconbtn",
                "aria-label": "Add section",
                onClick: Ye
              }, [
                g(c(he))
              ])
            ]),
            (n(!0), o(f, null, $(s.value.sections, (l, v) => (n(), o("button", {
              key: l.id,
              class: N(["sectionLink", { chosen: P.value === v }]),
              onClick: (h) => T(v)
            }, [
              t("span", null, u(v + 1), 1),
              d(u(l.title), 1),
              t("small", null, u(l.fields.length), 1)
            ], 10, yl))), 128)),
            e[57] || (e[57] = t("hr", null, null, -1)),
            e[58] || (e[58] = t("h3", { class: "tool-heading" }, "Insert a field", -1)),
            t("button", {
              class: "kx-btn kx-btn-ghost toggle-tools",
              "aria-expanded": S.value,
              onClick: e[9] || (e[9] = (l) => S.value = !S.value)
            }, [
              S.value ? m("", !0) : (n(), K(c(he), { key: 0 })),
              d(u(S.value ? "Hide field types" : "Insert a field"), 1)
            ], 8, bl),
            t("div", {
              class: N(["toolbox", { expanded: S.value }])
            }, [
              (n(!0), o(f, null, $(c(ne), (l, v) => (n(), o("button", {
                key: v,
                onClick: (h) => Le(v)
              }, [
                (n(), K(re(l[1]))),
                d(u(l[0]), 1)
              ], 8, fl))), 128))
            ], 2)
          ]),
          t("section", ml, [
            t("div", hl, [
              t("button", {
                class: "kx-iconbtn",
                disabled: !X.value.length,
                "aria-label": "Undo",
                onClick: e[10] || (e[10] = (l) => De(!0))
              }, [
                g(c(At))
              ], 8, gl),
              t("button", {
                class: "kx-iconbtn",
                disabled: !ee.value.length,
                "aria-label": "Redo",
                onClick: e[11] || (e[11] = (l) => De(!1))
              }, [
                g(c(Lt))
              ], 8, wl),
              e[59] || (e[59] = t("span", { class: "spacer" }, null, -1)),
              t("button", {
                class: N(["kx-iconbtn", { on: !V.value }]),
                "aria-label": "Desktop",
                "aria-pressed": !V.value,
                onClick: e[12] || (e[12] = (l) => V.value = !1)
              }, [
                g(c(It))
              ], 10, xl),
              t("button", {
                class: N(["kx-iconbtn", { on: V.value }]),
                "aria-label": "Phone",
                "aria-pressed": V.value,
                onClick: e[13] || (e[13] = (l) => V.value = !0)
              }, [
                g(c(Ut))
              ], 10, Cl)
            ]),
            t("div", {
              class: N(["sheet", s.value.theme, { compact: V.value }])
            }, [
              t("div", Ml, [
                C(t("input", {
                  "onUpdate:modelValue": e[14] || (e[14] = (l) => s.value.title = l),
                  "aria-label": "Form title",
                  maxlength: "120",
                  placeholder: "Form title"
                }, null, 512), [
                  [A, s.value.title]
                ]),
                C(t("textarea", {
                  "onUpdate:modelValue": e[15] || (e[15] = (l) => s.value.description = l),
                  "aria-label": "Description",
                  rows: "2",
                  placeholder: "Add a description…"
                }, null, 512), [
                  [A, s.value.description]
                ])
              ]),
              (n(!0), o(f, null, $(s.value.sections, (l, v) => (n(), o("article", {
                key: l.id,
                class: N({ current: P.value === v })
              }, [
                t("button", {
                  class: "sectionTitle",
                  onClick: (h) => T(v)
                }, [
                  d(u(l.title || "Section") + " ", 1),
                  l.repeated ? (n(), o("small", ql, "Repeating")) : m("", !0)
                ], 8, Dl),
                t("div", {
                  class: N(["cells", { grid: s.value.layout === "grid" }])
                }, [
                  (n(!0), o(f, null, $(l.fields, (h, H) => (n(), o("button", {
                    key: h.id,
                    class: N(["cell", { full: h.wide || h.type === "textarea", picked: P.value === v && x.value === H }]),
                    draggable: "true",
                    onDragstart: (E) => {
                      fe(F) ? F.value = H : F = H, T(v, H);
                    },
                    onDragover: e[16] || (e[16] = be(() => {
                    }, ["prevent"])),
                    onDrop: be((E) => {
                      v === P.value && te(l.fields, c(F), H), fe(F) ? F.value = -1 : F = -1;
                    }, ["prevent"]),
                    onDragend: e[17] || (e[17] = (E) => fe(F) ? F.value = -1 : F = -1),
                    onClick: (E) => T(v, H)
                  }, [
                    t("span", Il, [
                      t("strong", null, u(h.label || "Question") + u(h.required ? " *" : ""), 1),
                      g(c(gt))
                    ]),
                    h.control ? (n(), o("span", Sl, [
                      (n(!0), o(f, null, $(h.options, (E) => (n(), o("span", { key: E }, u(E), 1))), 128))
                    ])) : (n(), o("span", {
                      key: 1,
                      class: N(["mock", { tall: h.type === "textarea" }])
                    }, [
                      (n(), K(re(c(ne)[h.type][1]))),
                      d(u(c(ne)[h.type][0]), 1)
                    ], 2)),
                    t("small", null, u(h.help) + u(h.when ? " · Conditional" : ""), 1)
                  ], 42, $l))), 128))
                ], 2),
                t("button", {
                  class: "add",
                  onClick: (h) => {
                    T(v), Le("text");
                  }
                }, " ＋ Add question ", 8, Ll)
              ], 2))), 128))
            ], 2)
          ]),
          t("aside", Ul, [
            r.value ? (n(), o(f, { key: 0 }, [
              t("div", Vl, [
                t("h3", null, u(c(ne)[r.value.type][0]), 1),
                t("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Done editing field",
                  onClick: e[18] || (e[18] = (l) => x.value = -1)
                }, [
                  g(c(Ae))
                ])
              ]),
              t("label", null, [
                e[60] || (e[60] = d("Label", -1)),
                C(t("input", {
                  "onUpdate:modelValue": e[19] || (e[19] = (l) => r.value.label = l),
                  maxlength: "160"
                }, null, 512), [
                  [A, r.value.label]
                ])
              ]),
              t("label", null, [
                e[61] || (e[61] = d("Help text", -1)),
                C(t("textarea", {
                  "onUpdate:modelValue": e[20] || (e[20] = (l) => r.value.help = l),
                  rows: "2"
                }, null, 512), [
                  [A, r.value.help]
                ])
              ]),
              r.value.options ? (n(), o("label", Pl, [
                e[62] || (e[62] = d("Choices, one per line", -1)),
                t("textarea", {
                  value: r.value.options.join(`
`),
                  rows: "4",
                  onChange: Xe
                }, null, 40, Al)
              ])) : m("", !0),
              r.value.type === "choice" ? (n(), o("label", Nl, [
                e[64] || (e[64] = d("Display", -1)),
                t("select", {
                  value: r.value.control || "",
                  onChange: e[21] || (e[21] = (l) => l.target.value ? r.value.control = "cards" : delete r.value.control)
                }, [...e[63] || (e[63] = [
                  t("option", { value: "" }, "Menu", -1),
                  t("option", { value: "cards" }, "Choice cards", -1)
                ])], 40, Rl)
              ])) : m("", !0),
              t("label", Hl, [
                C(t("input", {
                  type: "checkbox",
                  "onUpdate:modelValue": e[22] || (e[22] = (l) => r.value.required = l)
                }, null, 512), [
                  [me, r.value.required]
                ]),
                e[65] || (e[65] = d("Required", -1))
              ]),
              t("label", Tl, [
                C(t("input", {
                  type: "checkbox",
                  "onUpdate:modelValue": e[23] || (e[23] = (l) => r.value.wide = l)
                }, null, 512), [
                  [me, r.value.wide]
                ]),
                e[66] || (e[66] = d("Full width", -1))
              ]),
              Z.value.length || r.value.when ? (n(), o("label", El, [
                e[68] || (e[68] = d("Show when", -1)),
                t("select", {
                  value: r.value.when?.field,
                  onChange: Ke
                }, [
                  e[67] || (e[67] = t("option", { value: "" }, "Always", -1)),
                  (n(!0), o(f, null, $(Z.value, (l) => (n(), o("option", {
                    key: l.id,
                    value: l.id
                  }, u(l.label), 9, Fl))), 128))
                ], 40, jl)
              ])) : m("", !0),
              r.value.when ? (n(), o("label", Ol, [
                e[69] || (e[69] = d("Equals", -1)),
                C(t("select", {
                  "onUpdate:modelValue": e[24] || (e[24] = (l) => r.value.when.equals = l)
                }, [
                  (n(!0), o(f, null, $(Z.value.find((l) => l.id === r.value.when?.field)?.options ?? [
                    !0,
                    !1
                  ], (l) => (n(), o("option", {
                    key: String(l),
                    value: l
                  }, u(l === !0 ? "Yes" : l === !1 ? "No" : l), 9, zl))), 128))
                ], 512), [
                  [ie, r.value.when.equals]
                ])
              ])) : m("", !0),
              ["text", "textarea", "email"].includes(r.value.type) ? (n(), o("label", Bl, [
                e[70] || (e[70] = d("Byte limit", -1)),
                t("input", {
                  type: "number",
                  min: "1",
                  max: "16384",
                  placeholder: "4096",
                  value: r.value.max,
                  onChange: Ge
                }, null, 40, Jl)
              ])) : m("", !0),
              t("small", null, "Field ID · " + u(r.value.id), 1),
              t("div", Wl, [
                t("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Duplicate field",
                  disabled: a.value.fields.length >= 48,
                  onClick: Ze
                }, [
                  g(c(He))
                ], 8, Yl),
                t("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Move field up",
                  onClick: e[25] || (e[25] = (l) => te(a.value.fields, x.value, x.value - 1))
                }, [
                  g(c(Re))
                ]),
                t("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Move field down",
                  onClick: e[26] || (e[26] = (l) => te(a.value.fields, x.value, x.value + 1))
                }, [
                  g(c(Ne))
                ]),
                t("button", {
                  class: "kx-btn kx-btn-ghost",
                  disabled: a.value.fields.length === 1,
                  onClick: Ue
                }, [
                  g(c(Ee)),
                  e[71] || (e[71] = d("Remove ", -1))
                ], 8, Gl)
              ])
            ], 64)) : (n(), o(f, { key: 1 }, [
              e[81] || (e[81] = t("h3", null, "Appearance", -1)),
              t("label", null, [
                e[73] || (e[73] = d("Layout", -1)),
                C(t("select", {
                  "onUpdate:modelValue": e[27] || (e[27] = (l) => s.value.layout = l)
                }, [...e[72] || (e[72] = [
                  t("option", { value: "grid" }, "Two columns", -1),
                  t("option", { value: "stack" }, "Stacked", -1),
                  t("option", { value: "steps" }, "Guided steps", -1)
                ])], 512), [
                  [ie, s.value.layout]
                ])
              ]),
              t("label", null, [
                e[75] || (e[75] = d("Theme", -1)),
                C(t("select", {
                  "onUpdate:modelValue": e[28] || (e[28] = (l) => s.value.theme = l)
                }, [...e[74] || (e[74] = [
                  t("option", { value: "forest" }, "Forest", -1),
                  t("option", { value: "paper" }, "Parchment", -1),
                  t("option", { value: "indigo" }, "Indigo", -1)
                ])], 512), [
                  [ie, s.value.theme]
                ])
              ]),
              t("label", null, [
                e[76] || (e[76] = d("Submit button", -1)),
                C(t("input", {
                  "onUpdate:modelValue": e[29] || (e[29] = (l) => s.value.submit = l),
                  placeholder: "Submit"
                }, null, 512), [
                  [A, s.value.submit]
                ])
              ]),
              t("label", null, [
                e[77] || (e[77] = d("Confirmation", -1)),
                C(t("textarea", {
                  rows: "2",
                  "onUpdate:modelValue": e[30] || (e[30] = (l) => s.value.thanks = l),
                  placeholder: "Thank you…"
                }, null, 512), [
                  [A, s.value.thanks]
                ])
              ]),
              e[82] || (e[82] = t("hr", null, null, -1)),
              t("h3", null, "Section " + u(P.value + 1), 1),
              t("label", null, [
                e[78] || (e[78] = d("Title", -1)),
                C(t("input", {
                  "onUpdate:modelValue": e[31] || (e[31] = (l) => a.value.title = l)
                }, null, 512), [
                  [A, a.value.title]
                ])
              ]),
              t("label", Kl, [
                C(t("input", {
                  "onUpdate:modelValue": e[32] || (e[32] = (l) => a.value.repeated = l),
                  type: "checkbox"
                }, null, 512), [
                  [me, a.value.repeated]
                ]),
                e[79] || (e[79] = d("Allow repeated rows", -1))
              ]),
              t("div", Zl, [
                t("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Move section up",
                  onClick: e[33] || (e[33] = (l) => te(s.value.sections, P.value, P.value - 1))
                }, [
                  g(c(Re))
                ]),
                t("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Move section down",
                  onClick: e[34] || (e[34] = (l) => te(s.value.sections, P.value, P.value + 1))
                }, [
                  g(c(Ne))
                ]),
                t("button", {
                  class: "kx-btn kx-btn-ghost",
                  onClick: Ue,
                  disabled: s.value.sections.length === 1
                }, [
                  g(c(Ee)),
                  e[80] || (e[80] = d("Remove ", -1))
                ], 8, Ql)
              ])
            ], 64))
          ])
        ])) : q.value === "Preview" ? (n(), o("section", Xl, [
          t("div", _l, [
            e[83] || (e[83] = t("p", null, "Preview only. Nothing is submitted or uploaded.", -1)),
            t("button", {
              class: "kx-btn kx-btn-ghost",
              onClick: e[35] || (e[35] = (l) => V.value = !V.value)
            }, u(V.value ? "Desktop" : "Phone"), 1),
            t("button", {
              class: "kx-btn kx-btn-ghost",
              onClick: e[36] || (e[36] = (l) => Ve("Preview"))
            }, "Reset")
          ]),
          t("div", {
            ref_key: "preview",
            ref: Me,
            class: N({ compact: V.value })
          }, null, 2)
        ])) : q.value === "Publish" ? (n(), o("main", en, [
          t("div", tn, [
            e[88] || (e[88] = t("h2", null, "Who can respond?", -1)),
            L.value === "disabled" ? (n(), o("p", ln, "Install and configure Forms Public to accept external responses.")) : m("", !0),
            (n(!0), o(f, null, $([
              { k: "internal", label: "Workspace members", icon: c(Dt) },
              { k: "invite", label: "Invitation only", icon: c(Ct) },
              { k: "open", label: "Anyone with the link", icon: c(ht) }
            ], (l) => (n(), o("button", {
              key: l.k,
              class: N(["access", { chosen: (s.value.audience || "internal") === l.k }]),
              disabled: l.k !== "internal" && L.value === "disabled",
              onClick: (v) => s.value.audience = l.k
            }, [
              (n(), K(re(l.icon))),
              d(u(l.label), 1),
              (s.value.audience || "internal") === l.k ? (n(), K(c(Ae), { key: 0 })) : m("", !0)
            ], 10, nn))), 128)),
            s.value.audience === "open" ? (n(), o("label", on, [
              e[85] || (e[85] = d("Public page", -1)),
              t("select", {
                value: s.value.template || "shell",
                onChange: e[37] || (e[37] = (l) => s.value.template = l.target.value)
              }, [...e[84] || (e[84] = [
                t("option", { value: "shell" }, "Centered", -1),
                t("option", { value: "split" }, "Split cover", -1)
              ])], 40, an)
            ])) : m("", !0),
            s.value.audience === "open" ? (n(), o("label", sn, [
              e[86] || (e[86] = d("Allowed embedding origin", -1)),
              C(t("input", {
                "onUpdate:modelValue": e[38] || (e[38] = (l) => s.value.frame = l),
                placeholder: "https://pages.example.com"
              }, null, 512), [
                [
                  A,
                  s.value.frame,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ])) : m("", !0),
            t("label", null, [
              e[87] || (e[87] = d("Placement ID", -1)),
              C(t("input", {
                "onUpdate:modelValue": e[39] || (e[39] = (l) => s.value.placement = l),
                placeholder: "Optional, e.g. contact-page"
              }, null, 512), [
                [
                  A,
                  s.value.placement,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            e[89] || (e[89] = t("p", null, "Publishing replaces the live revision and revokes outstanding invitations.", -1)),
            t("button", {
              class: "kx-btn kx-btn-primary",
              onClick: e[40] || (e[40] = (l) => I(() => ue("publish"))),
              disabled: M.value
            }, " Publish revision ", 8, un)
          ]),
          p.value?.live ? (n(), o("div", rn, [
            t("h2", null, "Live · revision " + u(p.value.live), 1),
            z.value || p.value.live !== p.value.version ? (n(), o("p", dn, " Your draft differs from the published revision. ")) : s.value.audience === "open" ? (n(), o(f, { key: 1 }, [
              t("a", {
                href: se.value,
                target: "_blank",
                rel: "noopener noreferrer"
              }, [
                d(u(se.value) + " ", 1),
                g(c(ft))
              ], 8, vn),
              t("button", {
                class: "kx-btn kx-btn-ghost",
                onClick: e[41] || (e[41] = (l) => I(() => lt(se.value)))
              }, [
                g(c(He)),
                e[90] || (e[90] = d("Copy link", -1))
              ]),
              s.value.frame ? (n(), o("details", pn, [
                e[93] || (e[93] = t("summary", null, "Embed on a website", -1)),
                t("label", null, [
                  e[91] || (e[91] = d("Web Component", -1)),
                  t("textarea", {
                    rows: "4",
                    readonly: "",
                    value: ze.value
                  }, null, 8, cn)
                ]),
                t("label", null, [
                  e[92] || (e[92] = d("Iframe", -1)),
                  t("textarea", {
                    rows: "4",
                    readonly: "",
                    value: '<iframe src="' + se.value + '" title="Form" width="100%" height="720"></iframe>'
                  }, null, 8, kn)
                ])
              ])) : m("", !0)
            ], 64)) : s.value.audience === "invite" ? (n(), o(f, { key: 2 }, [
              e[95] || (e[95] = t("p", null, "Each invitation allows one response within 24 hours.", -1)),
              t("button", {
                class: "kx-btn kx-btn-ghost",
                onClick: e[42] || (e[42] = (l) => I(et)),
                disabled: M.value
              }, " Create invitation ", 8, yn),
              Q.value ? (n(), o("label", bn, [
                e[94] || (e[94] = d("Private link", -1)),
                t("textarea", {
                  readonly: "",
                  value: Q.value
                }, null, 8, fn)
              ])) : m("", !0),
              (n(!0), o(f, null, $(p.value.invitations, (l) => (n(), o("div", {
                class: "line",
                key: l.id
              }, [
                t("small", null, u(l.id.slice(0, 8)) + " · " + u(l.expires * 1e3 < Date.now() ? "expired" : l.state), 1),
                l.state === "active" ? (n(), o("button", {
                  key: 0,
                  class: "kx-btn kx-btn-ghost",
                  onClick: (v) => I(() => tt(l.id))
                }, " Revoke ", 8, mn)) : m("", !0)
              ]))), 128))
            ], 64)) : m("", !0),
            e[96] || (e[96] = t("p", null, "Connect a workflow using the Form submissions source and this form ID.", -1)),
            t("code", null, u(p.value.id), 1),
            e[97] || (e[97] = t("hr", null, null, -1)),
            t("button", {
              class: "kx-btn kx-btn-ghost",
              disabled: M.value || z.value,
              onClick: e[43] || (e[43] = (l) => I(() => ue("withdraw")))
            }, " Withdraw publication ", 8, hn)
          ])) : m("", !0),
          p.value?.live && !z.value && p.value.live === p.value.version ? (n(), K(Wt, {
            key: p.value.id + p.value.live,
            id: p.value.id,
            title: s.value.title,
            revision: p.value.live,
            placement: s.value.placement || "",
            audience: s.value.audience || "internal"
          }, null, 8, ["id", "title", "revision", "placement", "audience"])) : m("", !0),
          p.value?.revisions.length ? (n(), o("div", gn, [
            e[98] || (e[98] = t("h2", null, "Version history", -1)),
            (n(!0), o(f, null, $(p.value.revisions, (l) => (n(), o("div", {
              class: "line",
              key: l.revision
            }, [
              t("span", null, "Revision " + u(l.revision) + " · " + u(new Date(l.created * 1e3).toLocaleDateString()), 1),
              t("button", {
                class: "kx-btn kx-btn-ghost",
                onClick: (v) => I(() => _e(l.revision))
              }, " Use as draft ", 8, wn)
            ]))), 128))
          ])) : m("", !0)
        ])) : (n(), o("main", xn, [
          t("div", Cn, [
            t("h2", null, "Responses · " + u(pe.value), 1),
            t("button", {
              class: "kx-btn kx-btn-ghost",
              onClick: e[44] || (e[44] = (l) => I(() => ke()))
            }, "Refresh")
          ]),
          J.value.length ? m("", !0) : (n(), o("p", Mn, "Responses will appear here after the first submission.")),
          (n(!0), o(f, null, $(J.value, (l) => (n(), o("details", {
            key: l.id,
            class: "box"
          }, [
            t("summary", null, " #" + u(l.seq) + " · " + u(new Date(l.created).toLocaleString()) + " · revision " + u(l.revision), 1),
            (n(!0), o(f, null, $(l.answers, (v, h) => (n(), o("section", { key: h }, [
              t("h3", null, u(oe.value[l.revision]?.[h] ?? h), 1),
              (n(!0), o(f, null, $(v, (H) => (n(), o("dl", {
                key: H.id
              }, [
                (n(!0), o(f, null, $(H.values, (E, le) => (n(), o(f, { key: le }, [
                  t("dt", null, u(oe.value[l.revision]?.[le] ?? le), 1),
                  t("dd", null, u(l.files.find((it) => it.id === E)?.label ?? E), 1)
                ], 64))), 128))
              ]))), 128))
            ]))), 128)),
            l.files.length ? (n(), o("p", Dn, "Attachments are untrusted. Scan before opening.")) : m("", !0),
            (n(!0), o(f, null, $(l.files, (v) => (n(), o("button", {
              key: v.id,
              class: "kx-btn kx-btn-ghost",
              onClick: (h) => I(() => nt(v))
            }, [
              g(c(bt)),
              d(u(v.label), 1)
            ], 8, qn))), 128))
          ]))), 128)),
          pe.value > J.value.length && J.value.length ? (n(), o("button", {
            key: 1,
            class: "kx-btn kx-btn-ghost",
            onClick: e[45] || (e[45] = (l) => I(() => ke(J.value.at(-1)?.seq)))
          }, " Load more ")) : m("", !0)
        ]))
      ], 64)) : (n(), o("main", Zt, [
        t("header", Qt, [
          e[48] || (e[48] = t("div", null, [
            t("h1", null, "Forms"),
            t("p", null, "Create a request and collect responses.")
          ], -1)),
          t("button", {
            class: "kx-btn kx-btn-ghost",
            onClick: e[1] || (e[1] = (l) => ae.value = !ae.value)
          }, [
            g(c(Te)),
            e[46] || (e[46] = d("From provider ", -1))
          ]),
          t("button", {
            class: "kx-btn kx-btn-primary",
            disabled: M.value,
            onClick: e[2] || (e[2] = (l) => Ie("blank"))
          }, [
            g(c(he)),
            e[47] || (e[47] = d("New form ", -1))
          ], 8, Xt)
        ]),
        ae.value ? (n(), o("form", {
          key: 0,
          class: "box line",
          onSubmit: e[6] || (e[6] = be((l) => I($e), ["prevent"]))
        }, [
          t("label", null, [
            e[49] || (e[49] = d("Provider binding", -1)),
            C(t("input", {
              "onUpdate:modelValue": e[3] || (e[3] = (l) => W.value.provider = l),
              required: ""
            }, null, 512), [
              [
                A,
                W.value.provider,
                void 0,
                { trim: !0 }
              ]
            ])
          ]),
          t("label", null, [
            e[50] || (e[50] = d("Definition ID", -1)),
            C(t("input", {
              "onUpdate:modelValue": e[4] || (e[4] = (l) => W.value.id = l),
              required: ""
            }, null, 512), [
              [
                A,
                W.value.id,
                void 0,
                { trim: !0 }
              ]
            ])
          ]),
          t("label", null, [
            e[51] || (e[51] = d("Revision", -1)),
            C(t("input", {
              "onUpdate:modelValue": e[5] || (e[5] = (l) => W.value.revision = l),
              required: ""
            }, null, 512), [
              [
                A,
                W.value.revision,
                void 0,
                { trim: !0 }
              ]
            ])
          ]),
          e[52] || (e[52] = t("button", { class: "kx-btn kx-btn-primary" }, "Use definition", -1))
        ], 32)) : m("", !0),
        e[55] || (e[55] = t("h2", null, "Start with a template", -1)),
        t("div", _t, [
          (n(), o(f, null, $(Be, (l) => t("button", {
            key: l.key,
            class: "tile",
            disabled: M.value,
            onClick: (v) => Ie(l.key)
          }, [
            t("span", {
              class: N(["picture", l.key])
            }, [
              (n(), K(re(l.icon))),
              e[53] || (e[53] = t("span", { class: "mini" }, [
                t("i"),
                t("i"),
                t("i")
              ], -1))
            ], 2),
            t("strong", null, u(l.name), 1)
          ], 8, el)), 64))
        ]),
        t("div", tl, [
          t("h2", null, [
            e[54] || (e[54] = d(" Workspace forms ", -1)),
            t("small", null, u(b.value.length), 1)
          ]),
          t("label", ll, [
            g(c(Oe), { class: "kx-search-ico" }),
            C(t("input", {
              type: "search",
              "onUpdate:modelValue": e[7] || (e[7] = (l) => U.value = l),
              "aria-label": "Search forms",
              class: "kx-search-input",
              placeholder: "Search forms"
            }, null, 512), [
              [A, U.value]
            ])
          ])
        ]),
        t("div", nl, [
          (n(!0), o(f, null, $(Ce.value, (l) => (n(), o("button", {
            key: l.id,
            onClick: (v) => I(() => Je(l.id)),
            disabled: M.value
          }, [
            t("span", ol, [
              g(c(Te))
            ]),
            t("span", al, [
              d(u(l.title), 1),
              t("small", null, u(new Date(l.changed * 1e3).toLocaleDateString()), 1)
            ]),
            t("span", {
              class: N(["badge", { live: l.live }])
            }, u(l.live ? "Live · v" + l.live : "Draft"), 3),
            t("span", null, u(l.seq) + " " + u(l.seq === 1 ? "response" : "responses"), 1)
          ], 8, il))), 128)),
          Ce.value.length ? m("", !0) : (n(), o("p", sl, u(M.value ? "Loading forms…" : U.value ? "No matching forms." : "Your saved forms will appear here."), 1))
        ])
      ]))
    ], 40, Yt));
  }
});
export {
  Sn as default
};
