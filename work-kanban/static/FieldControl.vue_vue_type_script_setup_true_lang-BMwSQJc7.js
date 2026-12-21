import { defineComponent as ee, ref as N, shallowRef as ce, onScopeDispose as ae, watch as J, computed as q, openBlock as m, createElementBlock as w, createElementVNode as A, toDisplayString as W, createBlock as M, unref as a, withModifiers as Y, createCommentVNode as I, useModel as ie, useId as me, createVNode as E, withDirectives as ne, Fragment as fe, renderList as ve, withCtx as G, vShow as oe, renderSlot as we, mergeModels as re, nextTick as ge, normalizeClass as xe, createTextVNode as Ve } from "vue";
import { loadByTagName as te } from "@wippy-fe/proxy";
import T from "primevue/button";
import Ce from "primevue/checkbox";
import Se from "primevue/datepicker";
import qe from "primevue/inputnumber";
import se from "primevue/inputtext";
import $e from "primevue/multiselect";
import de from "primevue/select";
import { M as Ne, s as Me, v as Be, m as Ee, r as Ie, a as Le, t as Te, j as _, q as ze } from "./kanban-page-CVi5nPZe.js";
import { Icon as ue } from "@iconify/vue";
import De from "primevue/popover";
import Pe from "primevue/textarea";
const Ue = /^(```|~~~)/;
function Oe(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function be(e) {
  return new RegExp("(^|[^\\w/#-])(" + Oe(e) + "-\\d+)(?![\\w-])", "g");
}
function Re(e, o, v) {
  if (!o) return e;
  const l = be(o);
  let s = !1;
  return e.split(`
`).map((d) => Ue.test(d.trimStart()) ? (s = !s, d) : s ? d : d.split(/(`[^`]*`|\[[^\]]*\]\([^)]*\)|<[^>]+>)/).map((y, V) => V % 2 ? y : y.replace(l, (g, $, u) => {
    const b = v(u);
    return b ? $ + "[" + u + "](" + b + ")" : g;
  })).join("")).join(`
`);
}
function Fe(e, o) {
  return o ? [...new Set(Array.from(e.matchAll(be(o)), (v) => v[2]))] : [];
}
function pe(e, o, v) {
  const l = e.lastIndexOf(`
`, o - 1) + 1, s = e.indexOf(`
`, v);
  return [l, s < 0 ? e.length : s];
}
function Ke(e, o, v, l) {
  const s = e.slice(o, v), d = (f, p, k) => {
    const L = s || k;
    return { text: e.slice(0, o) + f + L + p + e.slice(v), start: o + f.length, end: o + f.length + L.length };
  };
  if (l === "bold") return d("**", "**", "bold text");
  if (l === "italic") return d("_", "_", "italic text");
  if (l === "code") return s.includes(`
`) ? d("```\n", "\n```", "code") : d("`", "`", "code");
  if (l === "link") {
    const f = s || "link text", p = e.slice(0, o) + "[" + f + "](https://)" + e.slice(v), k = o + f.length + 3;
    return { text: p, start: k, end: k + 8 };
  }
  const [y, V] = pe(e, o, v), g = e.slice(y, V).split(`
`), $ = (f) => l === "bullet" ? "- " : l === "number" ? f + 1 + ". " : l === "check" ? "- [ ] " : "> ", b = g.map((f, p) => $(p) + f).join(`
`);
  return { text: e.slice(0, y) + b + e.slice(V), start: y + $(0).length, end: y + b.length };
}
const je = /^(\s*)(- \[[ xX]\] |[-*+] |(\d+)\. |> )(.*)$/;
function Ae(e, o) {
  const [v] = pe(e, o, o), l = e.slice(v, o), s = je.exec(l);
  if (!s) return;
  const [, d, y, V, g] = s;
  if (!g.trim())
    return { text: e.slice(0, v) + e.slice(o), start: v, end: v };
  const $ = V !== void 0 ? Number(V) + 1 + ". " : y.startsWith("- [") ? "- [ ] " : y, u = `
` + d + $;
  return { text: e.slice(0, o) + u + e.slice(o), start: o + u.length, end: o + u.length };
}
const Je = [
  ["year", 31536e3],
  ["month", 2592e3],
  ["week", 604800],
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60]
];
function Nt(e, o = Date.now()) {
  const v = new Date(e).valueOf();
  if (Number.isNaN(v)) return "";
  const l = Math.round((v - o) / 1e3), s = new Intl.RelativeTimeFormat(void 0, { numeric: "auto" });
  for (const [d, y] of Je)
    if (Math.abs(l) >= y) return s.format(Math.round(l / y), d);
  return "just now";
}
function Mt(e) {
  const o = new Date(e);
  return Number.isNaN(o.valueOf()) ? e : o.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
const We = { class: "kanban-markdown" }, He = ["data-collapsed", "data-overflowing"], Qe = ["source"], Xe = {
  key: 1,
  class: "kanban-markdown-body kanban-markdown-plain",
  dir: "auto"
}, Ge = 20, Ye = /* @__PURE__ */ ee({
  __name: "MarkdownView",
  props: {
    source: {},
    collapsible: { type: Boolean }
  },
  setup(e) {
    const o = e, v = Ne(), l = N(!1), s = N(), d = N(!1), y = N(!1), V = ce(/* @__PURE__ */ new Map());
    let g = !0;
    ae(() => {
      g = !1;
    }), te("wc-render-markdown", { timeoutMs: 8e3 }).then(() => {
      g && (l.value = !0);
    }, () => {
    }), J([() => o.source, () => v.board.value, () => v.schema.value?.key_prefix], async ([b, f, p]) => {
      const k = Fe(b, p).slice(0, Ge);
      if (!f || !k.length) return;
      const L = await Promise.all(k.map((C) => v.resolve(C).then((D) => [C, D], () => {
      })));
      !g || f !== v.board.value || (V.value = new Map(L.filter((C) => !!C)));
    }, { immediate: !0 });
    const $ = q(() => {
      const b = v.board.value, f = V.value;
      return !b || !f.size ? o.source : Re(
        o.source,
        v.schema.value?.key_prefix,
        (p) => f.has(p) ? new URL(Me + "/" + Be(b, f.get(p)), document.baseURI).href : void 0
      );
    });
    let u;
    return J(s, (b) => {
      if (u?.disconnect(), !b || !o.collapsible) return;
      u = new ResizeObserver(() => {
        y.value = b.scrollHeight > b.clientHeight + 1;
      }), u.observe(b);
      const f = b.firstElementChild;
      f && u.observe(f);
    }), ae(() => u?.disconnect()), (b, f) => (m(), w("div", We, [
      A("div", {
        ref_key: "content",
        ref: s,
        class: "kanban-markdown-content",
        "data-collapsed": e.collapsible && !d.value || void 0,
        "data-overflowing": y.value || void 0
      }, [
        l.value ? (m(), w("wc-render-markdown", {
          key: 0,
          class: "kanban-markdown-body",
          source: $.value
        }, null, 8, Qe)) : (m(), w("div", Xe, W(e.source), 1))
      ], 8, He),
      e.collapsible && (y.value || d.value) ? (m(), M(a(T), {
        key: 0,
        type: "button",
        text: "",
        size: "small",
        class: "kanban-markdown-more",
        label: d.value ? "Show less" : "Show more",
        "aria-expanded": d.value,
        onClick: f[0] || (f[0] = Y((p) => d.value = !d.value, ["stop"]))
      }, null, 8, ["label", "aria-expanded"])) : I("", !0)
    ]));
  }
}), Ze = ["data-open", "data-disabled"], _e = ["aria-label"], et = {
  class: "kanban-editor-modes",
  role: "group",
  "aria-label": "Editor mode"
}, tt = { class: "kanban-editor-tools" }, lt = ["aria-label"], at = {
  key: 2,
  class: "kanban-editor-foot"
}, it = { class: "kanban-editor-hint" }, nt = {
  key: 1,
  role: "status"
}, ot = /* @__PURE__ */ ee({
  __name: "MarkdownEditor",
  props: /* @__PURE__ */ re({
    label: {},
    placeholder: {},
    disabled: { type: Boolean },
    compact: { type: Boolean },
    submitLabel: {},
    autofocus: { type: Boolean }
  }, {
    modelValue: { default: "" },
    modelModifiers: {},
    mentions: { default: () => [] },
    mentionsModifiers: {}
  }),
  emits: /* @__PURE__ */ re(["submit", "cancel"], ["update:modelValue", "update:mentions"]),
  setup(e, { expose: o, emit: v }) {
    const l = e, s = ie(e, "modelValue"), d = ie(e, "mentions"), y = v, V = me(), g = N(), $ = N(), u = N("write"), b = N(!1), f = N(!1), p = ce(), k = q(() => !l.compact || b.value || !!s.value || u.value === "preview"), L = Ee(() => p.value ? [p.value] : []), C = [
      { format: "bold", icon: "tabler:bold", label: "Bold", keys: "B" },
      { format: "italic", icon: "tabler:italic", label: "Italic", keys: "I" },
      { format: "code", icon: "tabler:code", label: "Code", keys: "E" },
      { format: "link", icon: "tabler:link", label: "Link", keys: "K" },
      { format: "bullet", icon: "tabler:list", label: "Bulleted list" },
      { format: "number", icon: "tabler:list-numbers", label: "Numbered list" },
      { format: "check", icon: "tabler:list-check", label: "Checklist" },
      { format: "quote", icon: "tabler:quote", label: "Quote" }
    ], D = /mac/i.test(navigator.platform) ? "⌘" : "Ctrl+";
    function B() {
      return g.value?.querySelector("textarea") ?? void 0;
    }
    function z(i) {
      b.value = i.relatedTarget instanceof Node && !!g.value?.contains(i.relatedTarget);
    }
    async function O(i) {
      s.value = i.text, await ge();
      const n = B();
      n?.focus(), n?.setSelectionRange(i.start, i.end);
    }
    function H(i) {
      const n = B();
      !n || l.disabled || O(Ke(s.value, n.selectionStart, n.selectionEnd, i));
    }
    function P(i) {
      const n = B();
      if (!n || i.isComposing) return;
      const r = i.metaKey || i.ctrlKey;
      if (r && i.key === "Enter") {
        i.preventDefault(), s.value.trim() && y("submit");
        return;
      }
      if (i.key === "Escape") {
        i.preventDefault(), i.stopPropagation(), y("cancel");
        return;
      }
      if (r && !i.altKey) {
        const h = C.find((R) => R.keys === i.key.toUpperCase());
        if (h) {
          i.preventDefault(), H(h.format);
          return;
        }
      }
      if (i.key === "Enter" && !i.shiftKey && n.selectionStart === n.selectionEnd) {
        const h = Ae(s.value, n.selectionStart);
        h && (i.preventDefault(), O(h));
      }
    }
    function Z(i) {
      const n = i.target, r = n.selectionStart;
      i.data === "@" && (r === 1 || /\s/.test(s.value[r - 2] ?? "")) && Q(n);
    }
    async function Q(i) {
      try {
        await te("wc-principal-picker"), f.value = !0;
      } catch {
        f.value = !1;
      }
      $.value?.show(new Event("click"), i ?? B());
    }
    function U(i) {
      const n = i.detail, r = n?.type, h = n?.id ?? n?.principal_id;
      r !== "user" && r !== "group" || !h || (p.value = { kind: r, id: h });
    }
    return J(() => p.value && L(p.value), async (i) => {
      const n = p.value;
      if (!n || !i) return;
      p.value = void 0, $.value?.hide(), d.value.some((X) => X.id === n.id && X.kind === n.kind) || (d.value = [...d.value, n]);
      const h = B()?.selectionStart ?? s.value.length, R = s.value[h - 1] === "@", F = "@" + i.replace(/\s+/g, " ") + " ", K = R ? h - 1 : h;
      await O({ text: s.value.slice(0, K) + F + s.value.slice(h), start: K + F.length, end: K + F.length });
    }), o({ focus: () => B()?.focus() }), (i, n) => (m(), w("div", {
      ref_key: "root",
      ref: g,
      class: "kanban-editor",
      "data-open": k.value || void 0,
      "data-disabled": e.disabled || void 0,
      onFocusin: n[6] || (n[6] = (r) => b.value = !0),
      onFocusout: z
    }, [
      k.value ? (m(), w("div", {
        key: 0,
        class: "kanban-editor-bar",
        role: "toolbar",
        "aria-label": e.label + " formatting"
      }, [
        A("div", et, [
          E(a(T), {
            type: "button",
            text: u.value !== "write",
            severity: "secondary",
            size: "small",
            label: "Write",
            "aria-pressed": u.value === "write",
            onClick: n[0] || (n[0] = (r) => u.value = "write")
          }, null, 8, ["text", "aria-pressed"]),
          E(a(T), {
            type: "button",
            text: u.value !== "preview",
            severity: "secondary",
            size: "small",
            label: "Preview",
            "aria-pressed": u.value === "preview",
            disabled: !s.value.trim(),
            onClick: n[1] || (n[1] = (r) => u.value = "preview")
          }, null, 8, ["text", "aria-pressed", "disabled"])
        ]),
        ne(A("div", tt, [
          (m(), w(fe, null, ve(C, (r) => E(a(T), {
            key: r.format,
            type: "button",
            text: "",
            size: "small",
            severity: "secondary",
            class: "kanban-editor-tool",
            "aria-label": r.label,
            title: r.label + (r.keys ? " (" + a(D) + r.keys + ")" : ""),
            disabled: e.disabled,
            onMousedown: n[2] || (n[2] = Y(() => {
            }, ["prevent"])),
            onClick: (h) => H(r.format)
          }, {
            icon: G(() => [
              E(a(ue), {
                icon: r.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            _: 2
          }, 1032, ["aria-label", "title", "disabled", "onClick"])), 64)),
          E(a(T), {
            type: "button",
            text: "",
            size: "small",
            severity: "secondary",
            class: "kanban-editor-tool",
            "aria-label": "Mention someone",
            title: "Mention someone (@)",
            disabled: e.disabled,
            onMousedown: n[3] || (n[3] = Y(() => {
            }, ["prevent"])),
            onClick: n[4] || (n[4] = (r) => Q(r.currentTarget))
          }, {
            icon: G(() => [
              E(a(ue), {
                icon: "tabler:at",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"])
        ], 512), [
          [oe, u.value === "write"]
        ])
      ], 8, _e)) : I("", !0),
      ne(E(a(Pe), {
        id: a(V),
        modelValue: s.value,
        "onUpdate:modelValue": n[5] || (n[5] = (r) => s.value = r),
        class: "kanban-editor-input",
        "aria-label": e.label,
        placeholder: e.placeholder,
        disabled: e.disabled,
        rows: k.value ? 4 : 1,
        "auto-resize": "",
        fluid: "",
        dir: "auto",
        autofocus: e.autofocus,
        onKeydown: P,
        onInput: Z
      }, null, 8, ["id", "modelValue", "aria-label", "placeholder", "disabled", "rows", "autofocus"]), [
        [oe, u.value === "write"]
      ]),
      u.value === "preview" ? (m(), w("div", {
        key: 1,
        class: "kanban-editor-preview",
        tabindex: "0",
        "aria-label": e.label + " preview"
      }, [
        E(Ye, { source: s.value }, null, 8, ["source"])
      ], 8, lt)) : I("", !0),
      k.value ? (m(), w("div", at, [
        A("small", it, "Markdown supported · " + W(a(D)) + "Enter to " + W((e.submitLabel ?? "save").toLowerCase()), 1),
        we(i.$slots, "actions")
      ])) : I("", !0),
      E(a(De), {
        ref_key: "mentionPopover",
        ref: $,
        "append-to": "self",
        pt: { root: { class: "kanban-mention-popover" } },
        "aria-label": "Mention someone"
      }, {
        default: G(() => [
          f.value ? (m(), w("wc-principal-picker", {
            key: 0,
            "aria-label": "Mention someone",
            value: "{}",
            kinds: "user,group",
            placeholder: "Search people…",
            onConfigChanged: U
          }, null, 32)) : (m(), w("span", nt, "The people picker is unavailable."))
        ]),
        _: 1
      }, 512)
    ], 40, Ze));
  }
}), rt = ["tabindex"], st = ["for"], dt = {
  key: 0,
  "aria-hidden": "true"
}, ut = ["inert"], ct = ["id", "aria-label", "value", "placeholder"], mt = ["role"], ft = {
  key: 3,
  class: "issue-selected-principals"
}, vt = {
  key: 0,
  role: "alert"
}, Bt = /* @__PURE__ */ ee({
  __name: "FieldControl",
  props: {
    field: {},
    modelValue: { type: [String, Number, Boolean, Object, Array, null] },
    required: { type: Boolean },
    disabled: { type: Boolean },
    autofocus: { type: Boolean },
    inline: { type: Boolean },
    board: {},
    work: {}
  },
  emits: ["update:modelValue", "chosen"],
  setup(e, { expose: o, emit: v }) {
    const l = e, s = v, d = me(), y = N(), V = N(!1), g = N(!1), $ = q(() => Ie.includes(l.field.code)), u = q(() => ["set", "list"].includes(l.field.cardinality ?? "")), b = q(() => l.field.type === "principal" || l.field.form === "principal"), f = q(() => l.field.type === "item"), p = q(() => [...l.field.options ?? []].sort((t, c) => (t.order ?? 0) - (c.order ?? 0)).map((t) => ({ id: t.id, label: t.label ?? t.id }))), k = q(() => typeof l.modelValue == "string" ? l.modelValue : void 0), L = q(() => typeof l.modelValue == "number" ? l.modelValue : void 0), C = q(() => Array.isArray(l.modelValue) ? l.modelValue : []), D = q(() => {
      if (!k.value) return;
      const t = new Date(/^\d{4}-\d{2}-\d{2}$/.test(k.value) ? k.value + "T00:00:00" : k.value);
      return Number.isNaN(t.valueOf()) ? void 0 : t;
    }), B = q(() => {
      const t = l.modelValue;
      return t && typeof t == "object" && "item" in t ? t : void 0;
    }), z = Le((t) => {
      const c = l.field.config?.item_type, x = l.field.config?.item_states, S = [
        ...c ? [{ field: "type", op: "eq", value: c }] : [],
        ...x?.length ? [{ field: "state", op: "in", value: x }] : []
      ], j = S.length > 1 ? { and: S } : S[0];
      return ze(l.work, l.board, { where: j, limit: 20, after: t });
    }, (t) => t.id), { rows: O, after: H, error: P } = z, Z = q(() => {
      const t = O.value.map((c) => ({ id: c.id, label: c.key + " · " + Te(c) }));
      return B.value && !t.some((c) => c.id === B.value?.item) && t.push({ id: B.value.item, label: "Current reference" }), t;
    }), Q = q(() => u.value ? "{}" : JSON.stringify(l.modelValue ?? {})), U = q(() => l.inline ? "self" : "body"), i = N("");
    J(() => l.modelValue, (t) => {
      if (u.value && !b.value && !p.value.length && !f.value) {
        const c = Array.isArray(t) ? t.map(String) : [];
        JSON.stringify(n(i.value)) !== JSON.stringify(c) && (i.value = c.join(", "));
      }
    }, { immediate: !0 }), J(b, async (t, c, x) => {
      if (!t) return;
      let S = !0;
      x(() => {
        S = !1;
      });
      try {
        await te("wc-principal-picker"), S && (V.value = !0);
      } catch {
        S && (g.value = !0);
      }
    }, { immediate: !0 });
    function n(t) {
      return t.split(",").map((c) => c.trim()).filter(Boolean);
    }
    function r(t) {
      s("update:modelValue", t ?? void 0);
    }
    function h(t) {
      r(t), s("chosen");
    }
    function R(t) {
      i.value = t ?? "";
      const c = n(i.value);
      ["int", "dec"].includes(l.field.form ?? "") ? r(c.map(Number).filter(Number.isFinite)) : r(c);
    }
    function F(t) {
      const c = t.detail, x = c?.type, S = c?.id ?? c?.principal_id;
      if (x !== "user" && x !== "group" || !S) return;
      const j = { kind: x, id: S };
      u.value ? C.value.some((le) => _(le)?.id === S && _(le)?.kind === x) || r([...C.value, j]) : h(j);
    }
    function K(t) {
      r(C.value.filter((c, x) => x !== t));
    }
    function X(t) {
      h(t ? { board: l.board, item: t } : void 0);
    }
    function ye(t) {
      typeof t == "string" || t == null ? r(t) : t instanceof Date && r(t.toISOString());
    }
    function ke(t) {
      return _(t)?.kind === "group" ? "Selected group" : "Selected person";
    }
    function he() {
      ((b.value ? void 0 : y.value?.querySelector('input, textarea, [role="combobox"], button')) ?? y.value)?.focus({ preventScroll: !0 });
    }
    return o({ focus: he }), (t, c) => (m(), w("div", {
      ref_key: "root",
      ref: y,
      class: "issue-field-control",
      tabindex: e.inline ? -1 : void 0
    }, [
      A("label", {
        for: a(d),
        class: xe({ "kanban-visually-hidden": e.inline })
      }, [
        Ve(W(e.field.title) + " ", 1),
        e.required ? (m(), w("span", dt, "*")) : I("", !0)
      ], 10, st),
      b.value ? (m(), w("div", {
        key: 0,
        inert: e.disabled || void 0,
        class: "issue-principal-picker"
      }, [
        V.value ? (m(), w("wc-principal-picker", {
          key: 0,
          id: a(d),
          "aria-label": e.field.title,
          value: Q.value,
          kinds: "user,group",
          placeholder: u.value ? "Add a person or group…" : "Person or group",
          onConfigChanged: F
        }, null, 40, ct)) : (m(), w("span", {
          key: 1,
          role: g.value ? "alert" : "status"
        }, W(g.value ? "The principal picker is unavailable." : "Loading people…"), 9, mt)),
        !u.value && e.modelValue && !e.required ? (m(), M(a(T), {
          key: 2,
          type: "button",
          size: "small",
          text: "",
          label: "Clear " + e.field.title,
          onClick: c[0] || (c[0] = (x) => h(void 0))
        }, null, 8, ["label"])) : I("", !0),
        u.value && C.value.length ? (m(), w("ul", ft, [
          (m(!0), w(fe, null, ve(C.value, (x, S) => (m(), w("li", { key: S }, [
            E(a(T), {
              type: "button",
              size: "small",
              text: "",
              label: "Remove " + ke(x).toLowerCase() + " " + (S + 1),
              onClick: (j) => K(S)
            }, null, 8, ["label", "onClick"])
          ]))), 128))
        ])) : I("", !0)
      ], 8, ut)) : u.value && p.value.length ? (m(), M(a($e), {
        key: 1,
        class: "issue-field-select",
        "input-id": a(d),
        "aria-label": e.field.title,
        "aria-required": e.required,
        "model-value": C.value,
        options: p.value,
        "option-label": "label",
        "option-value": "id",
        disabled: e.disabled,
        "append-to": U.value,
        fluid: "",
        "onUpdate:modelValue": r
      }, null, 8, ["input-id", "aria-label", "aria-required", "model-value", "options", "disabled", "append-to"])) : p.value.length ? (m(), M(a(de), {
        key: 2,
        class: "issue-field-select",
        "input-id": a(d),
        "aria-label": e.field.title,
        "aria-required": e.required,
        "model-value": k.value,
        options: p.value,
        "option-label": "label",
        "option-value": "id",
        placeholder: e.field.code === "priority" ? "Select priority" : "Choose an option",
        "show-clear": !e.required,
        disabled: e.disabled,
        "append-to": U.value,
        fluid: "",
        "onUpdate:modelValue": h
      }, null, 8, ["input-id", "aria-label", "aria-required", "model-value", "options", "placeholder", "show-clear", "disabled", "append-to"])) : f.value ? (m(), M(a(de), {
        key: 3,
        "input-id": a(d),
        "aria-label": e.field.title,
        "aria-required": e.required,
        "model-value": B.value?.item,
        options: Z.value,
        "option-label": "label",
        "option-value": "id",
        "show-clear": !e.required,
        disabled: e.disabled,
        "append-to": U.value,
        fluid: "",
        onShow: c[2] || (c[2] = (x) => !a(z).loaded.value && a(z).load()),
        "onUpdate:modelValue": X
      }, {
        footer: G(() => [
          a(P) ? (m(), w("span", vt, "Could not load references.")) : I("", !0),
          a(H) || a(P) ? (m(), M(a(T), {
            key: 1,
            type: "button",
            text: "",
            size: "small",
            label: a(P) ? "Retry" : "Load more",
            onClick: c[1] || (c[1] = Y((x) => a(P) ? a(z).retry() : a(z).load(!0), ["stop"]))
          }, null, 8, ["label"])) : I("", !0)
        ]),
        _: 1
      }, 8, ["input-id", "aria-label", "aria-required", "model-value", "options", "show-clear", "disabled", "append-to"])) : u.value ? (m(), M(a(se), {
        key: 4,
        id: a(d),
        "model-value": i.value,
        placeholder: "Separate values with commas",
        required: e.required,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": R
      }, null, 8, ["id", "model-value", "required", "disabled"])) : e.field.form === "int" || e.field.form === "dec" ? (m(), M(a(qe), {
        key: 5,
        "input-id": a(d),
        "aria-label": e.field.title,
        "model-value": L.value,
        "max-fraction-digits": e.field.form === "int" ? 0 : 16,
        "use-grouping": !1,
        required: e.required,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": r
      }, null, 8, ["input-id", "aria-label", "model-value", "max-fraction-digits", "required", "disabled"])) : e.field.form === "time" ? (m(), M(a(Se), {
        key: 6,
        "input-id": a(d),
        "aria-label": e.field.title,
        "model-value": D.value,
        "date-format": "yy-mm-dd",
        "show-time": e.field.config?.format !== "date",
        required: e.required,
        disabled: e.disabled,
        "append-to": U.value,
        fluid: "",
        "update-model-type": e.field.config?.format === "date" ? "string" : "date",
        "onUpdate:modelValue": ye
      }, null, 8, ["input-id", "aria-label", "model-value", "show-time", "required", "disabled", "append-to", "update-model-type"])) : e.field.form === "bool" ? (m(), M(a(Ce), {
        key: 7,
        "input-id": a(d),
        "model-value": e.modelValue === !0,
        binary: "",
        disabled: e.disabled,
        "onUpdate:modelValue": r
      }, null, 8, ["input-id", "model-value", "disabled"])) : $.value ? (m(), M(ot, {
        key: 8,
        "model-value": k.value ?? "",
        label: e.field.title,
        disabled: e.disabled,
        placeholder: "Write " + e.field.title.toLowerCase() + "…",
        "onUpdate:modelValue": r
      }, null, 8, ["model-value", "label", "disabled", "placeholder"])) : (m(), M(a(se), {
        key: 9,
        id: a(d),
        "model-value": k.value,
        required: e.required,
        disabled: e.disabled,
        autofocus: e.autofocus,
        dir: "auto",
        fluid: "",
        "onUpdate:modelValue": r
      }, null, 8, ["id", "model-value", "required", "disabled", "autofocus"]))
    ], 8, rt));
  }
});
export {
  Bt as _,
  Ye as a,
  ot as b,
  Mt as e,
  Nt as r
};
