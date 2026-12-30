import { h as he, defineComponent as je, ref as k, computed as Y, openBlock as n, createElementBlock as o, createElementVNode as t, createVNode as g, unref as p, createTextVNode as r, Fragment as b, withDirectives as M, renderList as S, toDisplayString as u, vModelSelect as ie, createCommentVNode as m, watch as it, onMounted as ot, onBeforeUnmount as st, withModifiers as be, vModelText as A, normalizeClass as E, createBlock as Q, resolveDynamicComponent as ue, isRef as me, vModelCheckbox as fe, nextTick as at } from "vue";
import { api as de, host as Ue } from "@wippy-fe/proxy";
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ut = (w) => w.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var re = {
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
const rt = ({ size: w, strokeWidth: y = 2, absoluteStrokeWidth: L, color: U, iconNode: C, name: D, class: N, ...B }, { slots: x }) => he(
  "svg",
  {
    ...re,
    width: w || re.width,
    height: w || re.height,
    stroke: U || re.stroke,
    "stroke-width": L ? Number(y) * 24 / Number(w) : y,
    class: ["lucide", `lucide-${ut(D ?? "icon")}`],
    ...B
  },
  [...C.map((V) => he(...V)), ...x.default ? [x.default()] : []]
);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const c = (w, y) => (L, { slots: U }) => he(
  rt,
  {
    ...L,
    iconNode: y,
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
const dt = c("AlignLeftIcon", [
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
const vt = c("ArrowLeftIcon", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pt = c("AtSignIcon", [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8", key: "7n84p3" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ct = c("Building2Icon", [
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
const kt = c("CalendarDaysIcon", [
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
const Pe = c("CheckIcon", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ve = c("ChevronDownIcon", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ae = c("ChevronUpIcon", [
  ["path", { d: "m18 15-6-6-6 6", key: "153udz" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ne = c("CopyIcon", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yt = c("DownloadIcon", [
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
const bt = c("ExternalLinkIcon", [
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
const mt = c("FilePlus2Icon", [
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
const ft = c("GlobeIcon", [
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
const ht = c("GripVerticalIcon", [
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
const gt = c("HashIcon", [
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
const wt = c("InboxIcon", [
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
const Re = c("LayersIcon", [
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
const xt = c("Link2Icon", [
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
const Ct = c("ListChecksIcon", [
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
const Mt = c("LockIcon", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dt = c("MailIcon", [
  ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
  ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qt = c("MessageSquareTextIcon", [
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
const $t = c("MonitorIcon", [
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
const St = c("PaperclipIcon", [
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
const He = c("PlusIcon", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const It = c("Redo2Icon", [
  ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
  ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fe = c("SearchIcon", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lt = c("SmartphoneIcon", [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ut = c("SquareCheckIcon", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ee = c("Trash2Icon", [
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
const Pt = c("TypeIcon", [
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
const Vt = c("Undo2Icon", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const At = c("WorkflowIcon", [
  ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
  ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
  ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
]), ne = {
  text: ["Short text", Pt],
  email: ["Email", pt],
  textarea: ["Long text", dt],
  date: ["Date", kt],
  decimal: ["Decimal", gt],
  toggle: ["Yes or no", Ut],
  choice: ["Choice", Ct],
  lookup: ["Lookup", Fe],
  file: ["Attachment", St]
};
async function O(w, y = {}) {
  try {
    return (await de.post("/api/v1/forms/admin", { ...y, action: w })).data;
  } catch (L) {
    const U = L.response;
    throw Error(
      U?.data?.message ?? (U?.status === 403 ? "Manage Forms permission required." : "Unable to reach Forms. Your draft is unchanged.")
    );
  }
}
const ge = () => "f" + crypto.randomUUID().slice(0, 8);
function we(w) {
  const y = { id: ge(), label: ne[w][0], type: w };
  return (w === "choice" || w === "lookup") && (y.options = ["First option", "Second option"]), y;
}
function Te(w) {
  const y = {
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
  return w === "review" ? (y.title = "Property review", y.description = "Tell us about your property so we can prepare your review.", y.sections.push({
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
  })) : w === "feedback" ? (y.title = "Share feedback", y.theme = "indigo", y.sections = [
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
  ]) : w === "blank" && (y.sections = [{ id: "details", title: "Details", fields: [we("text")] }]), y;
}
const Nt = { class: "box" }, Rt = ["disabled"], Ht = ["disabled"], Et = ["value"], Tt = ["disabled"], jt = ["disabled"], Ft = { key: 2 }, Ot = ["disabled"], zt = {
  key: 4,
  role: "status"
}, Bt = {
  key: 5,
  role: "alert"
}, Jt = /* @__PURE__ */ je({
  __name: "Delivery",
  props: {
    id: {},
    title: {},
    revision: {},
    placement: {},
    audience: {}
  },
  setup(w) {
    const y = w, L = k([]), U = k(0), C = k(!1), D = k(!1), N = k("1m"), B = k(""), x = k(""), V = k(!1), R = k(!1), v = Y(() => L.value[U.value]);
    async function a(f) {
      if (!D.value) {
        D.value = !0, B.value = x.value = "";
        try {
          await f();
        } catch (s) {
          const q = s.response;
          x.value = q?.data?.error?.message ?? "Operation unavailable. Check installed modules and access.";
        } finally {
          D.value = !1;
        }
      }
    }
    async function X() {
      L.value = (await de.get("/api/v1/workflows/published")).data.items, C.value = !0;
    }
    async function P() {
      if (!v.value || V.value) return;
      const f = await O("get", { id: y.id });
      if (f.live !== y.revision) {
        x.value = "Publication changed. Reopen the form.";
        return;
      }
      const s = {
        title: y.title + " → " + v.value.title,
        trigger: {
          v: 2,
          source: "kickside.forms:submissions",
          config: { form_id: y.id, placement: y.placement, after_seq: String(f.seq) },
          schedule: { type: "ticker", expression: N.value },
          backfill: "all"
        },
        enabled: !0,
        sink_port: "kickside.workflows:run_sink",
        sink_config: { flow_ref: v.value.flow_ref },
        transform: { kind: "none" }
      }, q = await de.post("/api/v1/automations", {
        type: "kickside.sync:sync",
        input: s
      });
      V.value = !0, B.value = "Created automation " + q.data.id + ". Manage delivery in Automations.";
    }
    async function I() {
      await de.post("/api/v1/inbox", {
        item_type: "form_request",
        title: y.title,
        metadata: { form_id: y.id, revision: y.revision, request_id: crypto.randomUUID() }
      }), R.value = !0, B.value = "Request added to your Inbox.";
    }
    return (f, s) => (n(), o("div", Nt, [
      s[14] || (s[14] = t("h2", null, "After submission", -1)),
      s[15] || (s[15] = t("p", null, " Connect new responses to a published workflow. Each submission includes the receipt, form ID, revision, placement and fields grouped by section and row. ", -1)),
      C.value ? L.value.length ? (n(), o(b, { key: 1 }, [
        t("label", null, [
          s[6] || (s[6] = r("Workflow", -1)),
          M(t("select", {
            "onUpdate:modelValue": s[1] || (s[1] = (q) => U.value = q),
            disabled: D.value || V.value
          }, [
            (n(!0), o(b, null, S(L.value, (q, T) => (n(), o("option", {
              value: T,
              key: q.flow_ref.id
            }, u(q.title) + " · v" + u(q.flow_ref.version), 9, Et))), 128))
          ], 8, Ht), [
            [ie, U.value]
          ])
        ]),
        t("label", null, [
          s[8] || (s[8] = r("Check for new responses", -1)),
          M(t("select", {
            "onUpdate:modelValue": s[2] || (s[2] = (q) => N.value = q),
            disabled: D.value || V.value
          }, [...s[7] || (s[7] = [
            t("option", { value: "15s" }, "Every 15 seconds", -1),
            t("option", { value: "1m" }, "Every minute", -1),
            t("option", { value: "5m" }, "Every five minutes", -1),
            t("option", { value: "1h" }, "Hourly", -1)
          ])], 8, Tt), [
            [ie, N.value]
          ])
        ]),
        s[9] || (s[9] = t("p", null, " Creates a separate Data Sync. Prior submissions are excluded. Verify the workflow accepts the full record and check for existing connections in Automations. ", -1)),
        t("button", {
          class: "kx-btn kx-btn-primary",
          disabled: D.value || V.value,
          onClick: s[3] || (s[3] = (q) => a(P))
        }, " Create automation ", 8, jt)
      ], 64)) : (n(), o("p", Ft, "Publish a workflow first.")) : (n(), o("button", {
        key: 0,
        class: "kx-btn kx-btn-ghost",
        disabled: D.value,
        onClick: s[0] || (s[0] = (q) => a(X))
      }, [
        g(p(At)),
        s[5] || (s[5] = r("Choose workflow ", -1))
      ], 8, Rt)),
      w.audience !== "invite" ? (n(), o(b, { key: 3 }, [
        s[11] || (s[11] = t("hr", null, null, -1)),
        s[12] || (s[12] = t("h3", null, "Workspace request", -1)),
        s[13] || (s[13] = t("p", null, "Create a request for this revision. Only accepted responses can resolve it.", -1)),
        t("button", {
          class: "kx-btn kx-btn-ghost",
          disabled: D.value || R.value,
          onClick: s[4] || (s[4] = (q) => a(I))
        }, [
          g(p(wt)),
          s[10] || (s[10] = r("Add to my Inbox ", -1))
        ], 8, Ot)
      ], 64)) : m("", !0),
      B.value ? (n(), o("p", zt, u(B.value), 1)) : m("", !0),
      x.value ? (n(), o("p", Bt, u(x.value), 1)) : m("", !0)
    ]));
  }
}), Wt = ["aria-busy"], Yt = {
  key: 0,
  role: "alert",
  class: "banner bad"
}, Gt = {
  key: 1,
  role: "status",
  class: "banner"
}, Kt = {
  key: 2,
  class: "library"
}, Zt = { class: "line" }, Qt = ["disabled"], Xt = { class: "templates" }, _t = ["disabled", "onClick"], el = { class: "line" }, tl = { class: "kx-search" }, ll = { class: "box rows" }, nl = ["onClick", "disabled"], il = { class: "symbol" }, ol = { class: "name" }, sl = { key: 0 }, al = { class: "top line" }, ul = ["disabled"], rl = { class: "crumb" }, dl = ["aria-current", "disabled", "onClick"], vl = ["disabled"], pl = ["disabled"], cl = {
  key: 0,
  class: "builder"
}, kl = { class: "line" }, yl = ["onClick"], bl = { class: "toolbox" }, ml = ["onClick"], fl = { class: "canvas" }, hl = { class: "line tools" }, gl = ["disabled"], wl = ["disabled"], xl = { class: "mast" }, Cl = ["onClick"], Ml = { key: 0 }, Dl = ["onDragstart", "onDrop", "onClick"], ql = { class: "line" }, $l = {
  key: 0,
  class: "cards"
}, Sl = ["onClick"], Il = { class: "inspector" }, Ll = { class: "line" }, Ul = { key: 0 }, Pl = ["value"], Vl = { key: 1 }, Al = ["value"], Nl = { class: "tick" }, Rl = { class: "tick" }, Hl = { key: 2 }, El = ["value"], Tl = ["value"], jl = { key: 3 }, Fl = ["value"], Ol = { key: 4 }, zl = ["value"], Bl = { class: "line" }, Jl = ["disabled"], Wl = ["disabled"], Yl = { class: "tick" }, Gl = { class: "line" }, Kl = ["disabled"], Zl = {
  key: 1,
  class: "canvas preview"
}, Ql = { class: "line" }, Xl = {
  key: 2,
  class: "settings"
}, _l = { class: "box" }, en = { key: 0 }, tn = ["disabled", "onClick"], ln = { key: 1 }, nn = ["value"], on = { key: 2 }, sn = ["disabled"], an = {
  key: 0,
  class: "box"
}, un = { key: 0 }, rn = ["href"], dn = { key: 0 }, vn = ["value"], pn = { key: 1 }, cn = ["value"], kn = ["disabled"], yn = { key: 0 }, bn = ["value"], mn = ["onClick"], fn = ["disabled"], hn = {
  key: 2,
  class: "box"
}, gn = ["onClick"], wn = {
  key: 3,
  class: "settings"
}, xn = { class: "line" }, Cn = { key: 0 }, Mn = { key: 0 }, Dn = ["onClick"], Sn = /* @__PURE__ */ je({
  __name: "App",
  setup(w) {
    const y = k([]), L = k(""), U = k(""), C = k(!1), D = k(""), N = k(""), B = ["Design", "Preview", "Publish", "Responses"], x = k("Design"), V = k(!1), R = k(!1), v = k(), a = k(Te("blank")), X = k(""), P = k(0), I = k(-1), f = Y(() => a.value.sections[P.value]), s = Y(() => f.value?.fields[I.value]), q = Y(
      () => f.value.fields.slice(0, I.value).filter((i) => i.options?.length || i.type === "toggle")
    ), T = Y(() => X.value !== JSON.stringify(a.value)), oe = k({}), K = k(""), J = k([]), ve = k(0), se = k(!1), W = k({
      provider: "kickside.forms:registry_provider",
      id: "kickside.forms:contact",
      revision: "1"
    }), ae = Y(() => L.value + "/f/" + v.value?.id), Oe = Y(
      () => '<script defer src="' + L.value + `/assets/embed.js"><\/script>
<kickside-public-form form-id="` + v.value?.id + '"></kickside-public-form>'
    ), xe = Y(
      () => y.value.filter((i) => i.title.toLowerCase().includes(U.value.toLowerCase()))
    ), Ce = k(), Z = k([]), _ = k([]), ze = [
      { name: "Blank form", key: "blank", icon: mt },
      { name: "Contact us", key: "contact", icon: Dt },
      { name: "Property review", key: "review", icon: ct },
      { name: "Feedback", key: "feedback", icon: qt }
    ];
    let G = "", z = -1;
    it(
      () => JSON.stringify(a.value),
      (i) => {
        G && G !== i && (Z.value = [...Z.value.slice(-49), G], _.value = []), G = i, N.value = "";
      },
      { flush: "sync" }
    );
    function Me(i) {
      const e = i ? Z.value : _.value, l = i ? _.value : Z.value, d = e.pop();
      d && (l.push(JSON.stringify(a.value)), G = d, a.value = JSON.parse(d), j(0));
    }
    async function $(i) {
      if (!C.value) {
        D.value = "", N.value = "", C.value = !0;
        try {
          await i();
        } catch (e) {
          D.value = e.message;
        } finally {
          C.value = !1;
        }
      }
    }
    async function De() {
      const i = await O("list");
      y.value = i.forms, L.value = i.origin;
    }
    function j(i, e = -1) {
      P.value = i, I.value = e;
    }
    function pe(i, e) {
      G = JSON.stringify(i), a.value = i, X.value = e ? G : "", v.value = e, K.value = "", Z.value = [], _.value = [], j(0), V.value = !0, se.value = !1, J.value = [], D.value = "", N.value = "";
    }
    async function Be(i) {
      const e = await O("get", { id: i });
      pe(e.definition, e), x.value = "Design";
    }
    async function qe() {
      const i = await O("resolve", { ref: W.value });
      pe({ ...i.definition, audience: "internal" }), x.value = "Design";
    }
    function $e(i) {
      if (i === "contact")
        return W.value = {
          provider: "kickside.forms:registry_provider",
          id: "kickside.forms:contact",
          revision: "1"
        }, $(qe);
      pe(Te(i)), x.value = "Design";
    }
    async function ee(i) {
      const e = JSON.parse(JSON.stringify(a.value)), l = v.value, d = await O(i, {
        id: l?.id,
        version: l?.version,
        definition: e
      });
      X.value = JSON.stringify(e), v.value = {
        id: d.id,
        version: d.version,
        live: i === "publish" ? d.version : i === "withdraw" ? 0 : l?.live ?? 0,
        definition: e,
        revisions: l?.revisions ?? [],
        invitations: []
      }, K.value = "", await ye(), N.value = i === "publish" ? "Published revision " + d.version : i === "withdraw" ? "Publication withdrawn." : "Draft saved.";
    }
    async function Je() {
      T.value && !await Ue.confirm({
        header: "Discard unsaved changes?",
        message: "Your edits will be lost.",
        acceptLabel: "Discard",
        rejectLabel: "Keep editing"
      }) || (V.value = !1, x.value = "Design", await $(De));
    }
    function Se(i) {
      V.value && T.value && (i.preventDefault(), i.returnValue = "");
    }
    ot(() => {
      window.addEventListener("beforeunload", Se), $(De);
    }), st(() => window.removeEventListener("beforeunload", Se));
    function Ie(i) {
      f.value.fields.push(we(i)), I.value = f.value.fields.length - 1;
    }
    function We() {
      a.value.sections.push({ id: ge(), title: "New section", fields: [we("text")] }), j(a.value.sections.length - 1);
    }
    function te(i, e, l) {
      if (e < 0 || e >= i.length || l < 0 || l >= i.length) return;
      const d = i.slice();
      if (d.splice(l, 0, ...d.splice(e, 1)), i === f.value.fields) {
        const h = d;
        if (h.some((H, F) => H.when && !h.slice(0, F).some((le) => le.id === H.when?.field))) {
          D.value = "Move the controlling question first.";
          return;
        }
        f.value.fields = h, I.value = l;
      } else
        a.value.sections = d, j(l);
    }
    function Le() {
      if (s.value) {
        if (f.value.fields.some((i) => i.when?.field === s.value.id)) {
          D.value = "Remove the dependent rule first.";
          return;
        }
        f.value.fields.splice(I.value, 1), I.value = -1;
      } else a.value.sections.length > 1 && (a.value.sections.splice(P.value, 1), j(0));
    }
    function Ye(i) {
      const e = i.target.valueAsNumber;
      Number.isNaN(e) ? delete s.value.max : s.value.max = Math.min(16384, Math.max(1, Math.trunc(e)));
    }
    function Ge(i) {
      const e = q.value.find((l) => l.id === i.target.value);
      e ? s.value.when = { field: e.id, equals: e.type === "toggle" ? !0 : e.options[0] } : delete s.value.when;
    }
    function Ke() {
      const i = JSON.parse(JSON.stringify(s.value));
      i.id = ge(), i.label += " copy", f.value.fields = [
        ...f.value.fields.slice(0, I.value + 1),
        i,
        ...f.value.fields.slice(I.value + 1)
      ], I.value++;
    }
    function Ze(i) {
      !(i.ctrlKey || i.metaKey) || !V.value || C.value || x.value !== "Design" || i.key.toLowerCase() === "s" && (i.preventDefault(), T.value && $(() => ee("save")));
    }
    function Qe(i) {
      s.value.options = i.target.value.split(`
`).map((e) => e.trim()).filter(Boolean);
    }
    async function ce(i = 0) {
      if (!v.value) return;
      const e = await O(
        "responses",
        { id: v.value.id, after: i }
      );
      J.value = i ? [...J.value, ...e.responses] : e.responses, ve.value = e.count, oe.value = { ...i ? oe.value : {}, ...e.labels };
    }
    async function ke(i) {
      x.value = i, D.value = "", i === "Responses" && await $(() => ce()), i === "Preview" && await $(async () => {
        await at(), await import("/kickside-forms/element.js");
        const e = document.createElement("kickside-form");
        Ce.value?.replaceChildren(e), e.mount(JSON.parse(JSON.stringify(a.value)), {
          send: async (l) => l.action === "upload" ? { file: crypto.randomUUID() } : { receipt: "Preview only" }
        });
      });
    }
    async function Xe(i) {
      if (T.value && !await Ue.confirm({
        header: "Replace your draft?",
        message: "This replaces unsaved edits with revision " + i + ".",
        acceptLabel: "Use revision",
        rejectLabel: "Keep editing"
      }))
        return;
      const e = await O("resolve", {
        ref: { provider: "kickside.forms:database_provider", id: v.value?.id, revision: String(i) }
      });
      a.value = e.definition, j(0), x.value = "Design";
    }
    async function _e() {
      K.value = (await O("invite", { id: v.value?.id })).url, await ye();
    }
    async function ye() {
      const i = await O("get", { id: v.value?.id });
      if (i.version !== v.value?.version)
        throw Error("Another editor saved changes. Reopen to see the latest revision.");
      v.value = i;
    }
    async function et(i) {
      await O("revoke", { id: v.value?.id, invitation: i }), K.value = "", await ye();
    }
    async function tt(i) {
      await navigator.clipboard.writeText(i), N.value = "Copied.";
    }
    async function lt(i) {
      const { content: e } = await O("download", {
        id: v.value?.id,
        file: i.id
      }), l = document.createElement("a");
      l.href = URL.createObjectURL(
        new Blob([Uint8Array.from(atob(e), (d) => d.charCodeAt(0))], {
          type: "application/octet-stream"
        })
      ), l.download = i.label, l.click(), setTimeout(() => URL.revokeObjectURL(l.href), 1e4);
    }
    return (i, e) => (n(), o("div", {
      class: "workspace",
      onKeydown: Ze,
      "aria-busy": C.value
    }, [
      D.value ? (n(), o("div", Yt, [
        r(u(D.value) + " ", 1),
        t("button", {
          class: "kx-btn kx-btn-ghost",
          onClick: e[0] || (e[0] = (l) => D.value = "")
        }, "Dismiss")
      ])) : N.value ? (n(), o("div", Gt, u(N.value), 1)) : m("", !0),
      V.value ? (n(), o(b, { key: 3 }, [
        t("header", al, [
          t("button", {
            class: "kx-iconbtn",
            "aria-label": "Back to forms",
            onClick: Je,
            disabled: C.value
          }, [
            g(p(vt))
          ], 8, ul),
          t("strong", rl, u(a.value.title || "Untitled form"), 1),
          t("small", null, u(T.value ? "Unsaved" : v.value?.live === v.value?.version ? "Published" : "Draft"), 1),
          t("nav", null, [
            (n(), o(b, null, S(B, (l) => t("button", {
              key: l,
              "aria-current": x.value === l ? "page" : void 0,
              disabled: C.value,
              onClick: (d) => ke(l)
            }, u(l), 9, dl)), 64))
          ]),
          t("button", {
            class: "kx-btn kx-btn-ghost",
            "aria-keyshortcuts": "Control+S Meta+S",
            disabled: C.value || !T.value,
            onClick: e[8] || (e[8] = (l) => $(() => ee("save")))
          }, " Save draft ", 8, vl),
          t("button", {
            class: "kx-btn kx-btn-primary",
            disabled: C.value,
            onClick: e[9] || (e[9] = (l) => x.value === "Publish" ? $(() => ee("publish")) : ke("Publish"))
          }, u(x.value === "Publish" ? "Publish revision" : "Continue →"), 9, pl)
        ]),
        x.value === "Design" ? (n(), o("div", cl, [
          t("aside", null, [
            t("div", kl, [
              e[56] || (e[56] = t("h3", null, "Sections", -1)),
              t("button", {
                class: "kx-iconbtn",
                "aria-label": "Add section",
                onClick: We
              }, [
                g(p(He))
              ])
            ]),
            (n(!0), o(b, null, S(a.value.sections, (l, d) => (n(), o("button", {
              key: l.id,
              class: E(["sectionLink", { chosen: P.value === d }]),
              onClick: (h) => j(d)
            }, [
              t("span", null, u(d + 1), 1),
              r(u(l.title), 1),
              t("small", null, u(l.fields.length), 1)
            ], 10, yl))), 128)),
            e[57] || (e[57] = t("hr", null, null, -1)),
            e[58] || (e[58] = t("h3", null, "Insert a field", -1)),
            t("div", bl, [
              (n(!0), o(b, null, S(p(ne), (l, d) => (n(), o("button", {
                key: d,
                onClick: (h) => Ie(d)
              }, [
                (n(), Q(ue(l[1]))),
                r(u(l[0]), 1)
              ], 8, ml))), 128))
            ])
          ]),
          t("section", fl, [
            t("div", hl, [
              t("button", {
                class: "kx-iconbtn",
                disabled: !Z.value.length,
                "aria-label": "Undo",
                onClick: e[10] || (e[10] = (l) => Me(!0))
              }, [
                g(p(Vt))
              ], 8, gl),
              t("button", {
                class: "kx-iconbtn",
                disabled: !_.value.length,
                "aria-label": "Redo",
                onClick: e[11] || (e[11] = (l) => Me(!1))
              }, [
                g(p(It))
              ], 8, wl),
              e[59] || (e[59] = t("span", { class: "spacer" }, null, -1)),
              t("button", {
                class: E(["kx-iconbtn", { on: !R.value }]),
                "aria-label": "Desktop",
                onClick: e[12] || (e[12] = (l) => R.value = !1)
              }, [
                g(p($t))
              ], 2),
              t("button", {
                class: E(["kx-iconbtn", { on: R.value }]),
                "aria-label": "Phone",
                onClick: e[13] || (e[13] = (l) => R.value = !0)
              }, [
                g(p(Lt))
              ], 2)
            ]),
            t("div", {
              class: E(["sheet", a.value.theme, { compact: R.value }])
            }, [
              t("div", xl, [
                M(t("input", {
                  "onUpdate:modelValue": e[14] || (e[14] = (l) => a.value.title = l),
                  "aria-label": "Form title",
                  maxlength: "120",
                  placeholder: "Form title"
                }, null, 512), [
                  [A, a.value.title]
                ]),
                M(t("textarea", {
                  "onUpdate:modelValue": e[15] || (e[15] = (l) => a.value.description = l),
                  "aria-label": "Description",
                  rows: "2",
                  placeholder: "Add a description…"
                }, null, 512), [
                  [A, a.value.description]
                ])
              ]),
              (n(!0), o(b, null, S(a.value.sections, (l, d) => (n(), o("article", {
                key: l.id,
                class: E({ current: P.value === d })
              }, [
                t("button", {
                  class: "sectionTitle",
                  onClick: (h) => j(d)
                }, [
                  r(u(l.title || "Section") + " ", 1),
                  l.repeated ? (n(), o("small", Ml, "Repeating")) : m("", !0)
                ], 8, Cl),
                t("div", {
                  class: E(["cells", { grid: a.value.layout === "grid" }])
                }, [
                  (n(!0), o(b, null, S(l.fields, (h, H) => (n(), o("button", {
                    key: h.id,
                    class: E(["cell", { full: h.wide || h.type === "textarea", picked: P.value === d && I.value === H }]),
                    draggable: "true",
                    onDragstart: (F) => {
                      me(z) ? z.value = H : z = H, j(d, H);
                    },
                    onDragover: e[16] || (e[16] = be(() => {
                    }, ["prevent"])),
                    onDrop: be((F) => {
                      d === P.value && te(l.fields, p(z), H), me(z) ? z.value = -1 : z = -1;
                    }, ["prevent"]),
                    onDragend: e[17] || (e[17] = (F) => me(z) ? z.value = -1 : z = -1),
                    onClick: (F) => j(d, H)
                  }, [
                    t("span", ql, [
                      t("strong", null, u(h.label || "Question") + u(h.required ? " *" : ""), 1),
                      g(p(ht))
                    ]),
                    h.control ? (n(), o("span", $l, [
                      (n(!0), o(b, null, S(h.options, (F) => (n(), o("span", { key: F }, u(F), 1))), 128))
                    ])) : (n(), o("span", {
                      key: 1,
                      class: E(["mock", { tall: h.type === "textarea" }])
                    }, [
                      (n(), Q(ue(p(ne)[h.type][1]))),
                      r(u(p(ne)[h.type][0]), 1)
                    ], 2)),
                    t("small", null, u(h.help) + u(h.when ? " · Conditional" : ""), 1)
                  ], 42, Dl))), 128))
                ], 2),
                t("button", {
                  class: "add",
                  onClick: (h) => {
                    j(d), Ie("text");
                  }
                }, " ＋ Add question ", 8, Sl)
              ], 2))), 128))
            ], 2)
          ]),
          t("aside", Il, [
            s.value ? (n(), o(b, { key: 0 }, [
              t("div", Ll, [
                t("h3", null, u(p(ne)[s.value.type][0]), 1),
                t("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Done editing field",
                  onClick: e[18] || (e[18] = (l) => I.value = -1)
                }, [
                  g(p(Pe))
                ])
              ]),
              t("label", null, [
                e[60] || (e[60] = r("Label", -1)),
                M(t("input", {
                  "onUpdate:modelValue": e[19] || (e[19] = (l) => s.value.label = l),
                  maxlength: "160"
                }, null, 512), [
                  [A, s.value.label]
                ])
              ]),
              t("label", null, [
                e[61] || (e[61] = r("Help text", -1)),
                M(t("textarea", {
                  "onUpdate:modelValue": e[20] || (e[20] = (l) => s.value.help = l),
                  rows: "2"
                }, null, 512), [
                  [A, s.value.help]
                ])
              ]),
              s.value.options ? (n(), o("label", Ul, [
                e[62] || (e[62] = r("Choices, one per line", -1)),
                t("textarea", {
                  value: s.value.options.join(`
`),
                  rows: "4",
                  onChange: Qe
                }, null, 40, Pl)
              ])) : m("", !0),
              s.value.type === "choice" ? (n(), o("label", Vl, [
                e[64] || (e[64] = r("Display", -1)),
                t("select", {
                  value: s.value.control || "",
                  onChange: e[21] || (e[21] = (l) => l.target.value ? s.value.control = "cards" : delete s.value.control)
                }, [...e[63] || (e[63] = [
                  t("option", { value: "" }, "Menu", -1),
                  t("option", { value: "cards" }, "Choice cards", -1)
                ])], 40, Al)
              ])) : m("", !0),
              t("label", Nl, [
                M(t("input", {
                  type: "checkbox",
                  "onUpdate:modelValue": e[22] || (e[22] = (l) => s.value.required = l)
                }, null, 512), [
                  [fe, s.value.required]
                ]),
                e[65] || (e[65] = r("Required", -1))
              ]),
              t("label", Rl, [
                M(t("input", {
                  type: "checkbox",
                  "onUpdate:modelValue": e[23] || (e[23] = (l) => s.value.wide = l)
                }, null, 512), [
                  [fe, s.value.wide]
                ]),
                e[66] || (e[66] = r("Full width", -1))
              ]),
              q.value.length || s.value.when ? (n(), o("label", Hl, [
                e[68] || (e[68] = r("Show when", -1)),
                t("select", {
                  value: s.value.when?.field,
                  onChange: Ge
                }, [
                  e[67] || (e[67] = t("option", { value: "" }, "Always", -1)),
                  (n(!0), o(b, null, S(q.value, (l) => (n(), o("option", {
                    key: l.id,
                    value: l.id
                  }, u(l.label), 9, Tl))), 128))
                ], 40, El)
              ])) : m("", !0),
              s.value.when ? (n(), o("label", jl, [
                e[69] || (e[69] = r("Equals", -1)),
                M(t("select", {
                  "onUpdate:modelValue": e[24] || (e[24] = (l) => s.value.when.equals = l)
                }, [
                  (n(!0), o(b, null, S(q.value.find((l) => l.id === s.value.when?.field)?.options ?? [
                    !0,
                    !1
                  ], (l) => (n(), o("option", {
                    key: String(l),
                    value: l
                  }, u(l === !0 ? "Yes" : l === !1 ? "No" : l), 9, Fl))), 128))
                ], 512), [
                  [ie, s.value.when.equals]
                ])
              ])) : m("", !0),
              ["text", "textarea", "email"].includes(s.value.type) ? (n(), o("label", Ol, [
                e[70] || (e[70] = r("Byte limit", -1)),
                t("input", {
                  type: "number",
                  min: "1",
                  max: "16384",
                  placeholder: "4096",
                  value: s.value.max,
                  onChange: Ye
                }, null, 40, zl)
              ])) : m("", !0),
              t("small", null, "Field ID · " + u(s.value.id), 1),
              t("div", Bl, [
                t("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Duplicate field",
                  disabled: f.value.fields.length >= 48,
                  onClick: Ke
                }, [
                  g(p(Ne))
                ], 8, Jl),
                t("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Move field up",
                  onClick: e[25] || (e[25] = (l) => te(f.value.fields, I.value, I.value - 1))
                }, [
                  g(p(Ae))
                ]),
                t("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Move field down",
                  onClick: e[26] || (e[26] = (l) => te(f.value.fields, I.value, I.value + 1))
                }, [
                  g(p(Ve))
                ]),
                t("button", {
                  class: "kx-btn kx-btn-ghost",
                  disabled: f.value.fields.length === 1,
                  onClick: Le
                }, [
                  g(p(Ee)),
                  e[71] || (e[71] = r("Remove ", -1))
                ], 8, Wl)
              ])
            ], 64)) : (n(), o(b, { key: 1 }, [
              e[81] || (e[81] = t("h3", null, "Appearance", -1)),
              t("label", null, [
                e[73] || (e[73] = r("Layout", -1)),
                M(t("select", {
                  "onUpdate:modelValue": e[27] || (e[27] = (l) => a.value.layout = l)
                }, [...e[72] || (e[72] = [
                  t("option", { value: "grid" }, "Two columns", -1),
                  t("option", { value: "stack" }, "Stacked", -1),
                  t("option", { value: "steps" }, "Guided steps", -1)
                ])], 512), [
                  [ie, a.value.layout]
                ])
              ]),
              t("label", null, [
                e[75] || (e[75] = r("Theme", -1)),
                M(t("select", {
                  "onUpdate:modelValue": e[28] || (e[28] = (l) => a.value.theme = l)
                }, [...e[74] || (e[74] = [
                  t("option", { value: "forest" }, "Forest", -1),
                  t("option", { value: "paper" }, "Parchment", -1),
                  t("option", { value: "indigo" }, "Indigo", -1)
                ])], 512), [
                  [ie, a.value.theme]
                ])
              ]),
              t("label", null, [
                e[76] || (e[76] = r("Submit button", -1)),
                M(t("input", {
                  "onUpdate:modelValue": e[29] || (e[29] = (l) => a.value.submit = l),
                  placeholder: "Submit"
                }, null, 512), [
                  [A, a.value.submit]
                ])
              ]),
              t("label", null, [
                e[77] || (e[77] = r("Confirmation", -1)),
                M(t("textarea", {
                  rows: "2",
                  "onUpdate:modelValue": e[30] || (e[30] = (l) => a.value.thanks = l),
                  placeholder: "Thank you…"
                }, null, 512), [
                  [A, a.value.thanks]
                ])
              ]),
              e[82] || (e[82] = t("hr", null, null, -1)),
              t("h3", null, "Section " + u(P.value + 1), 1),
              t("label", null, [
                e[78] || (e[78] = r("Title", -1)),
                M(t("input", {
                  "onUpdate:modelValue": e[31] || (e[31] = (l) => f.value.title = l)
                }, null, 512), [
                  [A, f.value.title]
                ])
              ]),
              t("label", Yl, [
                M(t("input", {
                  "onUpdate:modelValue": e[32] || (e[32] = (l) => f.value.repeated = l),
                  type: "checkbox"
                }, null, 512), [
                  [fe, f.value.repeated]
                ]),
                e[79] || (e[79] = r("Allow repeated rows", -1))
              ]),
              t("div", Gl, [
                t("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Move section up",
                  onClick: e[33] || (e[33] = (l) => te(a.value.sections, P.value, P.value - 1))
                }, [
                  g(p(Ae))
                ]),
                t("button", {
                  class: "kx-iconbtn",
                  "aria-label": "Move section down",
                  onClick: e[34] || (e[34] = (l) => te(a.value.sections, P.value, P.value + 1))
                }, [
                  g(p(Ve))
                ]),
                t("button", {
                  class: "kx-btn kx-btn-ghost",
                  onClick: Le,
                  disabled: a.value.sections.length === 1
                }, [
                  g(p(Ee)),
                  e[80] || (e[80] = r("Remove ", -1))
                ], 8, Kl)
              ])
            ], 64))
          ])
        ])) : x.value === "Preview" ? (n(), o("section", Zl, [
          t("div", Ql, [
            e[83] || (e[83] = t("p", null, "Preview only. Nothing is submitted or uploaded.", -1)),
            t("button", {
              class: "kx-btn kx-btn-ghost",
              onClick: e[35] || (e[35] = (l) => R.value = !R.value)
            }, u(R.value ? "Desktop" : "Phone"), 1),
            t("button", {
              class: "kx-btn kx-btn-ghost",
              onClick: e[36] || (e[36] = (l) => ke("Preview"))
            }, "Reset")
          ]),
          t("div", {
            ref_key: "preview",
            ref: Ce,
            class: E({ compact: R.value })
          }, null, 2)
        ])) : x.value === "Publish" ? (n(), o("main", Xl, [
          t("div", _l, [
            e[88] || (e[88] = t("h2", null, "Who can respond?", -1)),
            L.value === "disabled" ? (n(), o("p", en, "Install and configure Forms Public to accept external responses.")) : m("", !0),
            (n(!0), o(b, null, S([
              { k: "internal", label: "Workspace members", icon: p(Mt) },
              { k: "invite", label: "Invitation only", icon: p(xt) },
              { k: "open", label: "Anyone with the link", icon: p(ft) }
            ], (l) => (n(), o("button", {
              key: l.k,
              class: E(["access", { chosen: (a.value.audience || "internal") === l.k }]),
              disabled: l.k !== "internal" && L.value === "disabled",
              onClick: (d) => a.value.audience = l.k
            }, [
              (n(), Q(ue(l.icon))),
              r(u(l.label), 1),
              (a.value.audience || "internal") === l.k ? (n(), Q(p(Pe), { key: 0 })) : m("", !0)
            ], 10, tn))), 128)),
            a.value.audience === "open" ? (n(), o("label", ln, [
              e[85] || (e[85] = r("Public page", -1)),
              t("select", {
                value: a.value.template || "shell",
                onChange: e[37] || (e[37] = (l) => a.value.template = l.target.value)
              }, [...e[84] || (e[84] = [
                t("option", { value: "shell" }, "Centered", -1),
                t("option", { value: "split" }, "Split cover", -1)
              ])], 40, nn)
            ])) : m("", !0),
            a.value.audience === "open" ? (n(), o("label", on, [
              e[86] || (e[86] = r("Allowed embedding origin", -1)),
              M(t("input", {
                "onUpdate:modelValue": e[38] || (e[38] = (l) => a.value.frame = l),
                placeholder: "https://pages.example.com"
              }, null, 512), [
                [
                  A,
                  a.value.frame,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ])) : m("", !0),
            t("label", null, [
              e[87] || (e[87] = r("Placement ID", -1)),
              M(t("input", {
                "onUpdate:modelValue": e[39] || (e[39] = (l) => a.value.placement = l),
                placeholder: "Optional, e.g. contact-page"
              }, null, 512), [
                [
                  A,
                  a.value.placement,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            e[89] || (e[89] = t("p", null, "Publishing replaces the live revision and revokes outstanding invitations.", -1)),
            t("button", {
              class: "kx-btn kx-btn-primary",
              onClick: e[40] || (e[40] = (l) => $(() => ee("publish"))),
              disabled: C.value
            }, " Publish revision ", 8, sn)
          ]),
          v.value?.live ? (n(), o("div", an, [
            t("h2", null, "Live · revision " + u(v.value.live), 1),
            T.value || v.value.live !== v.value.version ? (n(), o("p", un, " Your draft differs from the published revision. ")) : a.value.audience === "open" ? (n(), o(b, { key: 1 }, [
              t("a", {
                href: ae.value,
                target: "_blank",
                rel: "noopener noreferrer"
              }, [
                r(u(ae.value) + " ", 1),
                g(p(bt))
              ], 8, rn),
              t("button", {
                class: "kx-btn kx-btn-ghost",
                onClick: e[41] || (e[41] = (l) => $(() => tt(ae.value)))
              }, [
                g(p(Ne)),
                e[90] || (e[90] = r("Copy link", -1))
              ]),
              a.value.frame ? (n(), o("label", dn, [
                e[91] || (e[91] = r("Web Component", -1)),
                t("textarea", {
                  rows: "4",
                  readonly: "",
                  value: Oe.value
                }, null, 8, vn)
              ])) : m("", !0),
              a.value.frame ? (n(), o("label", pn, [
                e[92] || (e[92] = r("Embed code", -1)),
                t("textarea", {
                  rows: "4",
                  readonly: "",
                  value: '<iframe src="' + ae.value + '" title="Form" width="100%" height="720"></iframe>'
                }, null, 8, cn)
              ])) : m("", !0)
            ], 64)) : a.value.audience === "invite" ? (n(), o(b, { key: 2 }, [
              e[94] || (e[94] = t("p", null, "Each invitation allows one response within 24 hours.", -1)),
              t("button", {
                class: "kx-btn kx-btn-ghost",
                onClick: e[42] || (e[42] = (l) => $(_e)),
                disabled: C.value
              }, " Create invitation ", 8, kn),
              K.value ? (n(), o("label", yn, [
                e[93] || (e[93] = r("Private link", -1)),
                t("textarea", {
                  readonly: "",
                  value: K.value
                }, null, 8, bn)
              ])) : m("", !0),
              (n(!0), o(b, null, S(v.value.invitations, (l) => (n(), o("div", {
                class: "line",
                key: l.id
              }, [
                t("small", null, u(l.id.slice(0, 8)) + " · " + u(l.expires * 1e3 < Date.now() ? "expired" : l.state), 1),
                l.state === "active" ? (n(), o("button", {
                  key: 0,
                  class: "kx-btn kx-btn-ghost",
                  onClick: (d) => $(() => et(l.id))
                }, " Revoke ", 8, mn)) : m("", !0)
              ]))), 128))
            ], 64)) : m("", !0),
            e[95] || (e[95] = t("p", null, "Connect a workflow using the Form submissions source and this form ID.", -1)),
            t("code", null, u(v.value.id), 1),
            e[96] || (e[96] = t("hr", null, null, -1)),
            t("button", {
              class: "kx-btn kx-btn-ghost",
              disabled: C.value || T.value,
              onClick: e[43] || (e[43] = (l) => $(() => ee("withdraw")))
            }, " Withdraw publication ", 8, fn)
          ])) : m("", !0),
          v.value?.live && !T.value && v.value.live === v.value.version ? (n(), Q(Jt, {
            key: v.value.id + v.value.live,
            id: v.value.id,
            title: a.value.title,
            revision: v.value.live,
            placement: a.value.placement || "",
            audience: a.value.audience || "internal"
          }, null, 8, ["id", "title", "revision", "placement", "audience"])) : m("", !0),
          v.value?.revisions.length ? (n(), o("div", hn, [
            e[97] || (e[97] = t("h2", null, "Version history", -1)),
            (n(!0), o(b, null, S(v.value.revisions, (l) => (n(), o("div", {
              class: "line",
              key: l.revision
            }, [
              t("span", null, "Revision " + u(l.revision) + " · " + u(new Date(l.created * 1e3).toLocaleDateString()), 1),
              t("button", {
                class: "kx-btn kx-btn-ghost",
                onClick: (d) => $(() => Xe(l.revision))
              }, " Use as draft ", 8, gn)
            ]))), 128))
          ])) : m("", !0)
        ])) : (n(), o("main", wn, [
          t("div", xn, [
            t("h2", null, "Responses · " + u(ve.value), 1),
            t("button", {
              class: "kx-btn kx-btn-ghost",
              onClick: e[44] || (e[44] = (l) => $(() => ce()))
            }, "Refresh")
          ]),
          J.value.length ? m("", !0) : (n(), o("p", Cn, "Responses will appear here after the first submission.")),
          (n(!0), o(b, null, S(J.value, (l) => (n(), o("details", {
            key: l.id,
            class: "box"
          }, [
            t("summary", null, " #" + u(l.seq) + " · " + u(new Date(l.created).toLocaleString()) + " · revision " + u(l.revision), 1),
            (n(!0), o(b, null, S(l.answers, (d, h) => (n(), o("section", { key: h }, [
              t("h3", null, u(oe.value[l.revision]?.[h] ?? h), 1),
              (n(!0), o(b, null, S(d, (H) => (n(), o("dl", {
                key: H.id
              }, [
                (n(!0), o(b, null, S(H.values, (F, le) => (n(), o(b, { key: le }, [
                  t("dt", null, u(oe.value[l.revision]?.[le] ?? le), 1),
                  t("dd", null, u(l.files.find((nt) => nt.id === F)?.label ?? F), 1)
                ], 64))), 128))
              ]))), 128))
            ]))), 128)),
            l.files.length ? (n(), o("p", Mn, "Attachments are untrusted. Scan before opening.")) : m("", !0),
            (n(!0), o(b, null, S(l.files, (d) => (n(), o("button", {
              key: d.id,
              class: "kx-btn kx-btn-ghost",
              onClick: (h) => $(() => lt(d))
            }, [
              g(p(yt)),
              r(u(d.label), 1)
            ], 8, Dn))), 128))
          ]))), 128)),
          ve.value > J.value.length && J.value.length ? (n(), o("button", {
            key: 1,
            class: "kx-btn kx-btn-ghost",
            onClick: e[45] || (e[45] = (l) => $(() => ce(J.value.at(-1)?.seq)))
          }, " Load more ")) : m("", !0)
        ]))
      ], 64)) : (n(), o("main", Kt, [
        t("header", Zt, [
          e[48] || (e[48] = t("div", null, [
            t("h1", null, "Forms"),
            t("p", null, "Create a request and collect responses.")
          ], -1)),
          t("button", {
            class: "kx-btn kx-btn-ghost",
            onClick: e[1] || (e[1] = (l) => se.value = !se.value)
          }, [
            g(p(Re)),
            e[46] || (e[46] = r("From provider ", -1))
          ]),
          t("button", {
            class: "kx-btn kx-btn-primary",
            disabled: C.value,
            onClick: e[2] || (e[2] = (l) => $e("blank"))
          }, [
            g(p(He)),
            e[47] || (e[47] = r("New form ", -1))
          ], 8, Qt)
        ]),
        se.value ? (n(), o("form", {
          key: 0,
          class: "box line",
          onSubmit: e[6] || (e[6] = be((l) => $(qe), ["prevent"]))
        }, [
          t("label", null, [
            e[49] || (e[49] = r("Provider binding", -1)),
            M(t("input", {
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
            e[50] || (e[50] = r("Definition ID", -1)),
            M(t("input", {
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
            e[51] || (e[51] = r("Revision", -1)),
            M(t("input", {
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
        t("div", Xt, [
          (n(), o(b, null, S(ze, (l) => t("button", {
            key: l.key,
            class: "tile",
            disabled: C.value,
            onClick: (d) => $e(l.key)
          }, [
            t("span", {
              class: E(["picture", l.key])
            }, [
              (n(), Q(ue(l.icon))),
              e[53] || (e[53] = t("span", { class: "mini" }, [
                t("i"),
                t("i"),
                t("i")
              ], -1))
            ], 2),
            t("strong", null, u(l.name), 1)
          ], 8, _t)), 64))
        ]),
        t("div", el, [
          t("h2", null, [
            e[54] || (e[54] = r(" Workspace forms ", -1)),
            t("small", null, u(y.value.length), 1)
          ]),
          t("label", tl, [
            g(p(Fe), { class: "kx-search-ico" }),
            M(t("input", {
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
        t("div", ll, [
          (n(!0), o(b, null, S(xe.value, (l) => (n(), o("button", {
            key: l.id,
            onClick: (d) => $(() => Be(l.id)),
            disabled: C.value
          }, [
            t("span", il, [
              g(p(Re))
            ]),
            t("span", ol, [
              r(u(l.title), 1),
              t("small", null, u(new Date(l.changed * 1e3).toLocaleDateString()), 1)
            ]),
            t("span", {
              class: E(["badge", { live: l.live }])
            }, u(l.live ? "Live · v" + l.live : "Draft"), 3),
            t("span", null, u(l.seq) + " " + u(l.seq === 1 ? "response" : "responses"), 1)
          ], 8, nl))), 128)),
          xe.value.length ? m("", !0) : (n(), o("p", sl, u(C.value ? "Loading forms…" : U.value ? "No matching forms." : "Your saved forms will appear here."), 1))
        ])
      ]))
    ], 40, Wt));
  }
});
export {
  Sn as default
};
