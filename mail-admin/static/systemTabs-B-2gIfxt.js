import { api as s, on as j } from "@wippy-fe/proxy";
import { reactive as W, onBeforeUnmount as J, defineComponent as N, openBlock as I, createElementBlock as F, createElementVNode as $, toDisplayString as S, renderSlot as L, createCommentVNode as z, useModel as Q, createBlock as X, unref as _, withCtx as v, createVNode as A, createTextVNode as Z, mergeModels as ee, ref as te } from "vue";
import ae from "primevue/accordion";
import ne from "primevue/accordioncontent";
import se from "primevue/accordionheader";
import ie from "primevue/accordionpanel";
function Ie() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
class o extends Error {
  kind;
  details;
  retryable;
  status;
  constructor(t, a, n) {
    super(t.message ?? t.error ?? `${a} failed`), this.name = "ApiError", this.kind = t.kind, this.details = t.details, this.retryable = t.retryable, this.status = n;
  }
}
function f(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function H(e, t, a) {
  const n = f(e) ? e : {};
  return new o({
    message: typeof n.message == "string" ? n.message : void 0,
    error: typeof n.error == "string" ? n.error : void 0,
    kind: typeof n.kind == "string" ? n.kind : void 0,
    details: f(n.details) ? n.details : void 0,
    retryable: typeof n.retryable == "boolean" ? n.retryable : void 0
  }, t, a);
}
function re(e, t) {
  if (e instanceof o) return e;
  if (f(e) && f(e.response) && f(e.response.data)) {
    const { data: a, status: n } = e.response;
    return H(a, t, typeof n == "number" ? n : void 0);
  }
  return e instanceof Error ? e : new o({ kind: "UNAVAILABLE" }, t);
}
async function i(e, t) {
  let a;
  try {
    a = (await e()).data;
  } catch (n) {
    throw re(n, t);
  }
  if (a?.success === !0 && a.data !== void 0) return a.data;
  throw a?.success === !1 ? H(a, t) : new o({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
}
const x = W({});
async function R(e) {
  const t = [...new Set(e.flatMap((a) => a.origin?.kind === "agent" ? [a.origin.id] : []))];
  if (t.length)
    try {
      const { data: a } = await s.get("/api/v1/agents/by-name", { params: { agents: t.join(",") } });
      for (const n of t) {
        const r = a?.agents?.[n];
        r ? x[n] = r : delete x[n];
      }
    } catch (a) {
      console.warn("Mail could not read agent names", a);
    }
}
const d = "/api/v1/mail", u = (e) => `${d}/library/${e.kind}/${encodeURIComponent(e.name)}`;
function b(e) {
  const t = {};
  for (const [a, n] of Object.entries(e)) n !== void 0 && n !== "" && (t[a] = String(n));
  return t;
}
function M(e) {
  const { kind: t, name: a, title: n, description: r, html: c, text: p, base: m, subject: k, schema: g, samples: y } = e;
  return t === "message" ? { kind: t, name: a, title: n, description: r, html: c, text: p, base: m, subject: k, schema: g, samples: y } : { kind: t, name: a, title: n, description: r, html: c, text: p, schema: g, samples: y };
}
const oe = (e) => e.kind === "message" ? e.name : "notice";
async function w(e, t) {
  const a = await i(
    () => s.post(`${d}/library/preview`, { message: oe(e), ...t }),
    "Review changes"
  ), n = a.errors?.[0];
  if (n)
    throw new o({ kind: "INVALID", message: n.message, details: {
      ...n,
      errors: a.errors,
      dependent_messages: a.dependent_messages
    } }, "Review changes");
  if (!a.preview_id) throw new o({ message: "Mail did not return a preview ID." }, "Review changes");
  return a.preview_id;
}
const de = 15e3;
async function h(e, t, a) {
  const n = de, r = a?.signal;
  let c = () => {
  };
  const p = j("mail.library", () => c());
  try {
    const m = await t();
    if ("kind" in m) return m;
    const k = Date.now() + n;
    for (; ; ) {
      r?.aborted;
      let g = !1;
      const y = new Promise((l) => {
        c = () => {
          g = !0, l();
        };
      });
      try {
        const l = await le.get(e);
        if ((l.seq ?? 0) >= m.seq) return l;
      } catch (l) {
        if (!me(l)) throw l;
      }
      if (g) continue;
      const U = k - Date.now();
      if (U <= 0)
        throw new o(
          { kind: "TIMEOUT", message: "Mail saved the change, but the updated resource did not appear in time.", retryable: !0, details: { code: "projection_timeout", seq: m.seq } },
          "Save resource"
        );
      await new Promise((l, C) => {
        const E = () => {
          T(), C(new o({ kind: "ABORTED", message: "Waiting for Mail update was cancelled." }, "Save resource"));
        }, G = setTimeout(() => {
          T(), C(new o(
            { kind: "TIMEOUT", message: "Mail saved the change, but the updated resource did not appear in time.", retryable: !0, details: { code: "projection_timeout", seq: m.seq } },
            "Save resource"
          ));
        }, U), T = () => {
          clearTimeout(G), r?.removeEventListener("abort", E);
        };
        r?.aborted, r?.addEventListener("abort", E, { once: !0 }), y.then(() => {
          T(), l();
        });
      });
    }
  } finally {
    c = () => {
    }, p();
  }
}
async function B(e, t) {
  const a = { ...e, note: t ?? ("note" in e ? e.note : void 0) }, n = await w(e, { create: a }), r = crypto.randomUUID();
  return h(e, () => i(
    () => s.post(`${d}/library`, { ...a, preview_id: n, command_id: r }),
    "Create resource"
  ));
}
function ce(e = {}) {
  const { names: t, ...a } = e;
  return i(
    () => s.get(`${d}/library`, { params: b({ limit: 100, ...a, names: t?.join(",") }) }),
    "Mail library"
  );
}
const le = {
  page: ce,
  get: async (e) => {
    const t = await i(() => s.get(u(e)), "Mail resource");
    return R(t.used_by?.recent_senders ?? []), t;
  },
  history: (e, t) => i(
    () => s.get(`${u(e)}/history`, { params: b({ cursor: t }) }),
    "Resource history"
  ),
  revision: (e, t) => i(
    () => s.get(`${u(e)}/history`, { params: b({ seq: t }) }),
    "Resource version"
  ),
  copy: (e) => B(e),
  create: (e, t) => B(M(e), t),
  async update(e, t, a) {
    const n = { ...M(e), expected_revision: t, note: a }, r = await w(e, { resources: [n] }), c = crypto.randomUUID();
    return h(e, () => i(
      () => s.put(u(e), { ...n, preview_id: r, command_id: c }),
      "Save resource"
    ));
  },
  async reset(e, t) {
    const a = { expected_revision: t }, n = e.kind === "asset" ? void 0 : await w(e, { reset: { ...e, ...a } }), r = crypto.randomUUID();
    return h(e, () => i(
      () => s.post(`${u(e)}/reset`, { ...a, preview_id: n, command_id: r }),
      "Reset resource"
    ));
  },
  async restore(e, t, a, n) {
    const r = { seq: t, expected_revision: a, note: n }, c = e.kind === "asset" ? void 0 : await w(e, { restore: { ...e, ...r } }), p = crypto.randomUUID();
    return h(e, () => i(
      () => s.post(`${u(e)}/restore`, { ...r, preview_id: c, command_id: p }),
      "Restore revision"
    ));
  },
  remove: (e, t) => {
    const a = crypto.randomUUID();
    return i(
      () => s.delete(u(e), { data: { expected_revision: t, command_id: a } }),
      "Delete resource"
    );
  },
  preview: (e, t) => i(() => s.post(`${d}/library/preview`, t.length ? { message: e, resources: t.map(M) } : { message: e }), "Preview"),
  sendTest: (e) => i(() => s.post(`${d}/library/send-test`, { message: e }), "Send test"),
  async addAsset(e) {
    const t = { kind: "asset", name: e.name }, a = crypto.randomUUID();
    return h(t, () => i(
      () => s.post(`${d}/library`, { kind: t.kind, ...e, command_id: a }),
      "Add image"
    ));
  },
  async replaceAsset(e, t) {
    const a = { kind: "asset", name: e.name }, n = crypto.randomUUID();
    return h(a, () => i(
      () => s.put(u(a), { ...e, expected_revision: t, command_id: n }),
      "Replace image"
    ));
  }
}, Se = {
  // The platform upload flow: the file becomes the caller's upload, which Mail adopts as an asset once the platform
  // reports it completed.
  async add(e) {
    const t = new FormData();
    return t.append("file", e), t.append("metadata", JSON.stringify({ filename: e.name })), i(async () => {
      const n = (await s.post("/api/v1/uploads", t, { headers: { "Content-Type": "multipart/form-data" } })).data;
      return { data: n?.success && n.uuid ? { success: !0, data: { uuid: n.uuid } } : { success: !1, error: n?.error } };
    }, "Upload").then((a) => a.uuid);
  },
  // The upload's processing status and the component whose public meta changes at each upload milestone.
  async state(e) {
    return i(async () => {
      const a = (await s.get(`/api/v1/uploads/${encodeURIComponent(e)}`)).data;
      return a?.success && a.upload && a.component_id ? { data: { success: !0, data: { component_id: a.component_id, status: String(a.upload.status ?? ""), error: a.upload.error } } } : { data: { success: !1, error: a?.error } };
    }, "Upload");
  }
}, xe = {
  capabilities: () => i(() => s.get(`${d}/capabilities`), "Mail access")
}, Re = {
  list: async (e) => {
    const t = await i(() => s.get(`${d}/activity`, { params: b({ limit: 50, ...e }) }), "Mail activity");
    return R(t.items), t;
  },
  get: async (e) => {
    const t = await i(() => s.get(`${d}/activity/${encodeURIComponent(e)}`), "Mail message");
    return R([t]), t;
  },
  resend: (e) => i(() => s.post(`${d}/activity/${encodeURIComponent(e)}/resend`, {}), "Send again")
}, Ue = {
  status: () => i(() => s.get(`${d}/delivery`), "Delivery status"),
  sendTest: () => i(() => s.post(`${d}/delivery/send-test`, {}), "Send test email")
};
function ue(e) {
  if (!(e instanceof o)) return;
  const t = e.details?.code;
  return typeof t == "string" ? t : void 0;
}
function Ce(e) {
  return e instanceof o && (e.status === 403 || e.kind === "PERMISSION_DENIED");
}
function me(e) {
  return e instanceof o && (e.status === 404 || e.kind === "NOT_FOUND");
}
const Ee = { message: "Message", base: "Base template", part: "Part", asset: "Image" }, Fe = { message: "Messages", base: "Base templates", part: "Parts", asset: "Images" }, Be = { message: "tabler:mail", base: "tabler:layout", part: "tabler:puzzle", asset: "tabler:photo" }, qe = {
  created: "Created",
  edited: "Edited",
  base_changed: "Base template changed",
  reset: "Reset to the original",
  restored: "Restored",
  archived: "Archived",
  deleted: "Deleted"
};
function Pe(e) {
  return e.action !== "archived" && e.action !== "deleted";
}
function je(e, t) {
  return e?.label ?? t ?? "";
}
function q(e) {
  return e === void 0 ? "" : e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${Math.round(e / 1024)} KB` : `${(e / 1024 / 1024).toFixed(1)} MB`;
}
const Ne = { queued: "Pending", sent: "Sent", failed: "Failed" }, Le = { queued: "secondary", sent: "success", failed: "danger" }, pe = {
  workflow: "Workflow",
  agent: "Agent",
  automation: "Automation",
  test: "Test send",
  resend: "Sent again"
};
function He(e) {
  if (!e) return "";
  const t = pe[e.kind];
  if (!t) return e.label;
  if (e.kind === "test" || e.kind === "resend") return t;
  const a = e.kind === "agent" && x[e.id] || e.label;
  return a && a !== t ? `${t} · ${a}` : t;
}
const K = 1440 * 60 * 1e3, O = new Intl.DateTimeFormat(void 0, { month: "short", day: "numeric" }), Y = new Intl.DateTimeFormat(void 0, { month: "short", day: "numeric", year: "numeric" }), he = new Intl.DateTimeFormat(void 0, { hour: "2-digit", minute: "2-digit" }), ge = new Intl.DateTimeFormat(void 0, { dateStyle: "medium", timeStyle: "short" });
function V(e) {
  const t = new Date(e);
  return t.setHours(0, 0, 0, 0), t.getTime();
}
function fe(e, t = Date.now()) {
  if (!e) return "—";
  const a = V(t);
  return e >= a ? "Today" : e >= a - K ? "Yesterday" : new Date(e).getFullYear() === new Date(t).getFullYear() ? O.format(e) : Y.format(e);
}
function Ke(e, t = Date.now()) {
  const a = fe(e, t);
  return a === "Today" || a === "Yesterday" ? a.toLowerCase() : "on " + a;
}
function Oe(e, t = Date.now()) {
  const a = V(t);
  return e >= a ? he.format(e) : e >= a - K ? "Yesterday" : new Date(e).getFullYear() === new Date(t).getFullYear() ? O.format(e) : Y.format(e);
}
function Ye(e) {
  return e ? ge.format(e) : "—";
}
function Ve(e) {
  return e.length ? e.length === 1 ? `To ${e[0]}` : `To ${e[0]} +${e.length - 1}` : "";
}
function Ge(e, t, a = t + "s") {
  return `${e} ${e === 1 ? t : a}`;
}
const P = {
  mail_revision_conflict: "Someone saved this resource while you were looking at it. The latest version is shown now; review it and try again.",
  mail_resource_not_found: "This resource no longer exists.",
  mail_revision_not_found: "That version is no longer in History.",
  mail_resource_is_shipped: "An included resource cannot be deleted. Reset it to the original instead.",
  mail_resource_not_customized: "This resource already matches the original.",
  mail_library_denied: "Ask an administrator to grant you access to the mail library.",
  mail_delivery_denied: "Ask an administrator to grant you access to mail delivery.",
  mail_send_denied: "Ask an administrator to grant you permission to send mail.",
  mail_library_sharing_denied: "Ask an administrator to grant you permission to share the mail library.",
  mail_library_service_grant: "Mail keeps this access for its own services, so it cannot be changed here.",
  mail_library_unknown_subject: "This person or role is no longer in the directory. Choose someone from the list.",
  mail_library_read_denied: "The mail templates are not shared with you. Ask an administrator to share them with you.",
  mail_library_write_denied: "The mail templates are shared with you to view only. Ask an administrator to let you edit them.",
  mail_content_unavailable: "This message can no longer be sent again because its content was not kept.",
  mail_projection_failed: "Email could not switch to this version, so nothing was saved. Try again in a moment.",
  duplicate_template_name: "Two installed modules include a resource with this name. Ask an administrator to remove one of them.",
  mail_resource_collision: "An installed module now includes a resource with this name. Rename yours to keep both.",
  invalid_mail_asset: "Use a PNG, JPEG or GIF image of 1 MB or less.",
  mail_resource_in_use: "Messages still use this resource. Remove it from them first.",
  invalid_config: "Mail delivery is not set up yet. Ask an administrator to set it up.",
  from_name_invalid: "The sender name in the delivery settings cannot be used in email. Correct it in Settings → Mail.",
  invalid_request: "This is more than Mail accepts in one go. Shorten what you entered and try again.",
  invalid_mail_filter: "Mail could not use this search or filter. Clear the search and try again.",
  invalid_mail_resource: "Check the required fields. A reference takes up to 128 characters and a title up to 4,096.",
  mail_resource_too_large: "The HTML, plain text, and description can total up to 512 KiB.",
  invalid_revision_note: "Keep the note for History under 4,096 characters.",
  invalid_mail_resources: "Mail could not read this draft. Reload the page and try again.",
  invalid_mail_draft: "Mail could not read this draft. Reload the page and try again.",
  invalid_mail_revision: "That version is not in History any more. Reload History and try again.",
  invalid_template_vars: "The sample values are larger than Mail accepts. Keep them under 64 KB.",
  html_too_large: "The email’s HTML is larger than Mail can send. Keep it under 256 KB.",
  text_too_large: "The email’s plain text is larger than Mail can send. Keep it under 256 KB.",
  invalid_subject: "The subject has a line break or a character email cannot carry. Remove it and try again.",
  invalid_content_id: "An attachment shown inside the email is not attached as an inline image.",
  attachment_empty: "An attachment is empty. Attach the file again.",
  incomplete_attachment: "An attachment changed while the message was being sent. Send it again.",
  message_too_large: "The message with its attachments is larger than the delivery service accepts.",
  upload_still_processing: "The image is still being processed. Mail adds it as soon as it is ready."
};
function We(e, t, a = "in Settings → Mail") {
  switch (e) {
    case "credentials_invalid":
      return { lead: `${t} refused the credentials.`, next: `Check the API key ${a}, save, and send again.` };
    case "authorization_refused":
      return { lead: `${t} refused to send for this account.`, next: `Check the API key’s sending permission and the account’s credits with ${t}.` };
    case "sender_or_recipient_not_allowed":
      return { lead: `${t} did not accept the sender or a recipient.`, next: `Verify the From address’s domain with ${t}, or check its restrictions on recipients.` };
    case "request_rejected":
      return { lead: `${t} rejected the request.`, next: `Check the API key and the From address ${a}.` };
    case "quota_exhausted":
      return { lead: `${t} reports the sending quota is used up.`, next: `Sending resumes when the quota renews, or after the plan changes with ${t}.` };
    case "rate_limited":
      return { lead: `${t} is limiting how fast mail is sent.`, next: "Mail tries again on its own." };
    case "message_rejected":
      return { lead: `${t} rejected the message itself.`, next: "Check the recipients, the subject and the attachments." };
    case "invalid_config":
    case "settings_read_failed":
    case "provider_endpoint_invalid":
    case "driver_not_admitted":
    case "invalid_transport_status":
      return { lead: "The delivery settings are not complete.", next: `Check the settings ${a}, save, and send again.` };
    case "from_name_invalid":
      return { lead: "The sender name cannot be used in email.", next: `Correct the From name ${a}.` };
    default:
      return;
  }
}
function Je(e, t) {
  if (!(e instanceof o) || e.status === void 0) return `${t} Check your connection and try again.`;
  const a = ue(e);
  return a && P[a] ? P[a] : e.status >= 500 ? `${t} Try again in a moment.` : e.message || t;
}
function ze(e) {
  return e.code === "gmail_html_clipping" && e.bytes && e.threshold_bytes ? `Gmail may clip this email: its HTML is ${q(e.bytes)}, above Gmail’s ${q(e.threshold_bytes)}. Readers then see only the start until they open the rest.` : e.message;
}
function Qe(e) {
  return e.trim().toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64);
}
const Xe = "Use lower-case letters, digits, hyphens and underscores, starting with a letter or digit.";
function Ze(e, t) {
  const a = j(e, t);
  J(a);
}
const ye = { class: "system-section-head" }, _e = { class: "system-section-head-text" }, ve = {
  key: 0,
  class: "kx-head-actions"
}, et = /* @__PURE__ */ N({
  __name: "SettingsSectionHead",
  props: {
    title: {},
    description: {}
  },
  setup(e) {
    return (t, a) => (I(), F("header", ye, [
      $("div", _e, [
        $("h1", null, S(e.title), 1),
        $("p", null, S(e.description), 1)
      ]),
      t.$slots.actions ? (I(), F("div", ve, [
        L(t.$slots, "actions")
      ])) : z("", !0)
    ]));
  }
}), tt = /* @__PURE__ */ N({
  __name: "Disclosure",
  props: /* @__PURE__ */ ee({
    label: {}
  }, {
    open: { type: Boolean, default: !1 },
    openModifiers: {}
  }),
  emits: ["update:open"],
  setup(e) {
    const t = Q(e, "open");
    return (a, n) => (I(), X(_(ae), {
      class: "kx-disclosure",
      value: t.value ? "content" : void 0,
      "onUpdate:value": n[0] || (n[0] = (r) => t.value = r === "content")
    }, {
      default: v(() => [
        A(_(ie), {
          class: "kx-disclosure-panel",
          value: "content"
        }, {
          default: v(() => [
            A(_(se), { class: "kx-disclosure-toggle" }, {
              default: v(() => [
                Z(S(e.label), 1)
              ]),
              _: 1
            }),
            A(_(ne), { pt: {
              transition: { name: "kx-disclosure-motion" },
              contentWrapper: { class: "kx-disclosure-content" }
            } }, {
              default: v(() => [
                L(a.$slots, "default")
              ]),
              _: 3
            })
          ]),
          _: 3
        })
      ]),
      _: 3
    }, 8, ["value"]));
  }
});
function at(e, t) {
  e?.dispatchEvent(new CustomEvent("navigate", { detail: { path: t }, bubbles: !0, composed: !0 }));
}
let D;
function we() {
  if (!D) {
    let e;
    try {
      e = Promise.resolve(s.get("/api/v1/settings/tabs"));
    } catch {
      e = Promise.reject(new Error("unavailable"));
    }
    D = e.then(
      (t) => {
        const a = t?.data;
        return a?.success !== !0 || !Array.isArray(a.tabs) ? /* @__PURE__ */ new Set() : new Set(a.tabs.map((n) => n?.key).filter((n) => typeof n == "string"));
      },
      () => /* @__PURE__ */ new Set()
    );
  }
  return D;
}
function be(e) {
  return we().then((t) => t.has(e));
}
function nt(e) {
  const t = te(!1);
  return be(e).then((a) => {
    t.value = a;
  }), t;
}
export {
  o as A,
  We as B,
  Ne as C,
  Le as D,
  Re as E,
  Ve as F,
  Oe as G,
  xe as H,
  Ue as I,
  H as J,
  re as K,
  et as _,
  je as a,
  q as b,
  Fe as c,
  Je as d,
  ue as e,
  Be as f,
  Ie as g,
  tt as h,
  Ce as i,
  qe as j,
  Ee as k,
  le as l,
  Ye as m,
  Pe as n,
  He as o,
  Ge as p,
  Ke as q,
  me as r,
  fe as s,
  nt as t,
  Ze as u,
  at as v,
  ze as w,
  Se as x,
  Qe as y,
  Xe as z
};
