import { api as s } from "@wippy-fe/proxy";
import { ref as i } from "vue";
let n;
function o() {
  if (!n) {
    let e;
    try {
      e = Promise.resolve(s.get("/api/v1/settings/tabs"));
    } catch {
      e = Promise.reject(new Error("unavailable"));
    }
    n = e.then(
      (t) => {
        const r = t?.data;
        return r?.success !== !0 || !Array.isArray(r.tabs) ? /* @__PURE__ */ new Set() : new Set(r.tabs.map((a) => a?.key).filter((a) => typeof a == "string"));
      },
      () => /* @__PURE__ */ new Set()
    );
  }
  return n;
}
function u(e) {
  return o().then((t) => t.has(e));
}
function f(e) {
  const t = i(!1);
  return u(e).then((r) => {
    t.value = r;
  }), t;
}
export {
  f as u
};
