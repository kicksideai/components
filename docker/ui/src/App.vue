<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import KxOverlay from "@kickside/ui-kit/KxOverlay.vue";
import KxDrawer from "@kickside/ui-kit/KxDrawer.vue";
import KxConfirm from "@kickside/ui-kit/KxConfirm.vue";
import KxContextMenu from "@kickside/ui-kit/KxContextMenu.vue";
import KxSearchField from "@kickside/ui-kit/KxSearchField.vue";
import KxFormField from "@kickside/ui-kit/KxFormField.vue";
import { ref, computed, watch, h, onUnmounted } from "vue";
import {
  Box,
  Boxes,
  Database,
  Network,
  Layers,
  Activity,
  Server,
  ChevronsUpDown,
  ChevronRight,
  Plus,
  ArrowUpDown,
  SlidersHorizontal,
  Ellipsis,
  Terminal,
  ScrollText,
  X,
  Check,
  Cpu,
  RefreshCw,
  Download,
  ArrowDown,
  ArrowUp,
} from "lucide-vue-next";
import {
  siNginx,
  siNodedotjs,
  siPostgresql,
  siRedis,
  siGrafana,
  siPython,
  siPrometheus,
  siRabbitmq,
  siMinio,
  siAlpinelinux,
  siElasticsearch,
} from "simple-icons";
import {
  bytes as size,
  request,
  list as asArray,
  message,
  services,
  type Event,
  type Inventory,
  type Row,
  type Permissions,
  type Stats,
} from "./engine";
const logos = [
  siNginx,
  siNodedotjs,
  siPostgresql,
  siRedis,
  siGrafana,
  siPython,
  siPrometheus,
  siRabbitmq,
  siMinio,
  siAlpinelinux,
  siElasticsearch,
];
function Logo({ image }: { image: string }) {
  const i = [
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
    "elasticsearch",
  ].indexOf(image.split("/").pop()?.split(/[:@]/)[0] ?? "");
  const l = logos[i];
  return h(
    "span",
    { class: "logo" },
    l
      ? h(
          "svg",
          { viewBox: "0 0 24 24", width: 21, height: 21, fill: "#" + l.hex },
          [h("path", { d: l.path })],
        )
      : h(Box),
  );
}
const nav = {
  Containers: Box,
  Stacks: Layers,
  Images: Boxes,
  Volumes: Database,
  Networks: Network,
};
const actions = {
  Containers: "Create container",
  Stacks: "Deploy stack",
  Images: "Pull image",
  Volumes: "Create volume",
  Networks: "Create network",
};
type Resource = keyof typeof actions;
type Draft = {
  name: string;
  image: string;
  ports: string;
  mount: string;
  volume: string;
  network: string;
  policy: string;
  env: string;
  stack: string;
  yaml?: string;
};
const hosts = ref<string[]>([]);
const host = ref("");
const rights = ref<Permissions>({
  logs: false,
  operate: false,
  manage: false,
  exec: false,
});
const empty = (): Inventory => ({
  rows: [],
  Images: [],
  Volumes: [],
  Networks: [],
  info: {},
});
const inventory = ref(empty());
const events = ref<Record<string, Event[]>>({});
const db = computed(() => ({
  ...inventory.value,
  Activity: events.value["host:" + host.value] || [],
}));
const rows = computed(() => db.value.rows);
const loading = ref(true),
  busy = ref(false),
  failure = ref(""),
  detailError = ref(""),
  waiting = ref(false);
const output = ref(""),
  stats = ref<Stats>({});
const autoRefresh = ref(false);
const tabs = computed(() => [
  "Overview",
  ...(rights.value.logs ? ["Logs"] : []),
  ...(rights.value.exec ? ["Terminal"] : []),
  "Inspect",
]);
let generation = 0;
let detailVersion = 0;
function record(name: string, action: string) {
  const key = "host:" + host.value;
  events.value[key] = [
    {
      name,
      action,
      id: crypto.randomUUID(),
      time: new Date().toLocaleTimeString(),
    },
    ...(events.value[key] || []),
  ].slice(0, 100);
}
async function refresh(selectedHost = host.value) {
  const version = ++generation;
  failure.value = "";
  loading.value = true;
  selected.value = [];
  drawer.value = null;
  menu.value = "";
  try {
    const access = await request<{ hosts: string[]; rights: Permissions }>(
      "hosts",
    );
    if (generation !== version) return;
    rights.value = access.rights;
    hosts.value = asArray(access.hosts);
    host.value = hosts.value.includes(selectedHost)
      ? selectedHost
      : hosts.value[0] || "";
    if (!host.value) {
      inventory.value = empty();
      return;
    }
    const data = await request<Inventory>("inventory", host.value);
    if (generation !== version) return;
    inventory.value = {
      rows: asArray(data.rows),
      Networks: asArray(data.Networks),
      Volumes: asArray(data.Volumes),
      Images: asArray(data.Images),
      info: data.info,
    };
  } catch (e) {
    if (generation === version) {
      failure.value = message(e);
      inventory.value = empty();
    }
  } finally {
    if (generation === version) loading.value = false;
  }
}
async function detail() {
  const row = drawer.value;
  const version = ++detailVersion;
  if (tab.value !== "Logs") output.value = "";
  stats.value = {};
  inspection.value = null;
  detailError.value = "";
  waiting.value = false;
  if (!row?.image) return;
  const readLogs = tab.value === "Logs";
  const inspect = tab.value === "Inspect";
  if (
    !inspect &&
    !readLogs &&
    (tab.value !== "Overview" || row.state !== "Running")
  )
    return;
  waiting.value = true;
  try {
    const fields = { id: row.id };
    if (inspect) {
      const result = await request<Record<string, unknown>>(
        "inspect",
        host.value,
        fields,
      );
      if (detailVersion === version) inspection.value = result;
    } else if (readLogs) {
      const result = await request<{ text: string }>(
        "logs",
        host.value,
        fields,
      );
      if (detailVersion === version) output.value = result.text;
    } else {
      const result = await request<Stats>("stats", host.value, fields);
      if (detailVersion === version) stats.value = result;
    }
  } catch (e) {
    if (version === detailVersion) {
      autoRefresh.value = false;
      output.value = "";
      detailError.value = message(e);
    }
  } finally {
    if (version === detailVersion) waiting.value = false;
  }
}
const logs = computed(() =>
  output.value
    .split("\n")
    .filter((l) => l.toLowerCase().includes(logq.value.toLowerCase()))
    .join("\n"),
);
const page = ref<Resource>("Containers"),
  query = ref(""),
  filter = ref("All"),
  stack = ref(""),
  sort = ref(""),
  dir = ref(1),
  selected = ref<string[]>([]),
  menu = ref(""),
  toast = ref(""),
  drawer = ref<Row | null>(null),
  tab = ref("Overview"),
  modal = ref(""),
  form = ref<Draft>(emptyForm()),
  err = ref(""),
  logq = ref(""),
  term = ref<string[]>([]),
  input = ref(""),
  pending = ref({ label: "", description: "", run: () => {} }),
  context = ref<{ x: number; y: number; row: Row } | null>(null);
const progress = ref("");
const inspection = ref<Record<string, unknown> | null>(null);
watch(drawer, (row) => {
  if (!row) {
    term.value = [];
    input.value = "";
    logq.value = "";
  }
});
watch([drawer, tab], () => {
  autoRefresh.value = false;
  output.value = "";
  void detail();
});
watch(autoRefresh, (enabled, _, cleanup) => {
  if (!enabled) return;
  const handle = window.setInterval(() => {
    if (
      !document.hidden &&
      !waiting.value &&
      !busy.value &&
      !modal.value &&
      tab.value === "Logs" &&
      drawer.value
    )
      void detail();
  }, 5000);
  cleanup(() => window.clearInterval(handle));
});
onUnmounted(() => {
  generation++;
  detailVersion++;
  clearTimeout(timer);
});
let timer: number;
function notify(s: string) {
  toast.value = s;
  clearTimeout(timer);
  timer = setTimeout(() => (toast.value = ""), 2700);
}
function go(p: Resource) {
  page.value = p;
  drawer.value = null;

  query.value = "";
  filter.value = "All";
  stack.value = "";
  sort.value = "";
  selected.value = [];
  menu.value = "";
}
function open(r: Row, t = "Overview") {
  drawer.value = r;
  tab.value = t;
  term.value = [];
  input.value = "";
  logq.value = "";
  menu.value = "";
}
function toggle(n: string) {
  menu.value = menu.value === n ? "" : n;
}
function more(e: MouseEvent, r: Row) {
  const button = e.currentTarget as HTMLElement;
  const rect = button.getBoundingClientRect();
  menu.value = "";
  context.value = { x: rect.left, y: rect.bottom, row: r };
}
const stacks = computed(() =>
  [
    ...new Set(rows.value.map((r) => r.stack).filter((s): s is string => !!s)),
  ].map((name) => ({
    name,
    id: name,
  })),
);
const list = computed<Row[]>(() =>
  page.value === "Containers"
    ? rows.value
    : page.value === "Stacks"
      ? stacks.value
      : db.value[page.value] || [],
);
const visible = computed(() =>
  list.value
    .filter(
      (r) =>
        (filter.value === "All" || r.state === filter.value) &&
        (!stack.value || stack.value === r.stack) &&
        [r.name, r.image, r.id, r.ports, r.stack]
          .join(" ")
          .toLowerCase()
          .includes(query.value.toLowerCase()),
    )
    .sort((a, b) =>
      !sort.value
        ? 0
        : dir.value *
          String(a[sort.value as keyof Row]).localeCompare(
            String(b[sort.value as keyof Row]),
            "en",
            {
              numeric: true,
            },
          ),
    ),
);
function order(k: string) {
  dir.value = sort.value === k ? -dir.value : 1;
  sort.value = k;
}
const chosen = computed(() =>
  visible.value.filter((r) => selected.value.includes(r.id)),
);
const connections = computed(() => {
  const index = new Map<string, Row[]>();
  for (const row of rows.value) {
    const keys =
      page.value === "Images"
        ? [row.imageID]
        : page.value === "Stacks"
          ? [row.stack]
          : page.value === "Networks"
            ? asArray(row.networks ?? [])
            : asArray(row.volumes ?? []);
    for (const key of keys)
      if (key) {
        const group = index.get(key);
        if (group) group.push(row);
        else index.set(key, [row]);
      }
  }
  return index;
});
const linked = (row: Row) =>
  connections.value.get(page.value === "Images" ? row.id : row.name) ?? [];
const metrics = computed(() => [
  {
    label: "Containers running",
    icon: Box,
    value: rows.value.filter((r) => r.state === "Running").length,
    context: "of " + rows.value.length,
  },
  {
    label: "Local images",
    icon: Boxes,
    value: db.value.Images.length,
    context: "",
  },
  {
    label: "Engine capacity",
    icon: Cpu,
    value: db.value.info.CPUs + " CPUs",
    context: size(Number(db.value.info.Memory)),
  },
]);
function confirmAction(label: string, description: string, run: () => void) {
  pending.value = { label, description, run };
  modal.value = "Confirm";
}
function available(a: string, row: Row) {
  if (a === "Remove")
    return (
      rights.value.manage &&
      ["Stopped", "Created", "Dead"].includes(row.state || "")
    );
  if (!rights.value.operate) return false;
  if (a === "Start") return ["Stopped", "Created"].includes(row.state || "");
  if (a === "Resume") return row.state === "Paused";
  return row.state === "Running";
}
const allowedActions = computed(() => [
  ...(rights.value.operate
    ? ["Start", "Stop", "Restart", "Pause", "Resume"]
    : []),
  ...(rights.value.manage ? ["Remove"] : []),
]);
const eligible = (items: Row[]) =>
  allowedActions.value.filter((a) => items.some((r) => available(a, r)));
const contextItems = computed(() => {
  const row = context.value?.row;
  return row
    ? eligible([row]).map((label) => ({
        label,
        danger: label === "Remove",
        action: () => act(label, [row]),
      }))
    : [];
});
const hasRowActions = computed(
  () =>
    rights.value.logs || rights.value.exec || allowedActions.value.length > 0,
);
async function perform(action: string, items: { name: string; id: string }[]) {
  if (busy.value) return;
  busy.value = true;
  const failed: string[] = [];

  try {
    for (const [index, r] of items.entries()) {
      progress.value = action + " · " + (index + 1) + " of " + items.length;
      try {
        await request(action, host.value, { id: r.id });
        record(r.name, action);
      } catch (e) {
        failed.push(r.name + " — " + message(e));
        record(r.name, action + " failed");
      }
    }
    progress.value = "";
    await refresh();
    if (failed.length) {
      modal.value = "Operation failed";
      err.value = failed.join("\n");
    } else notify(action + " completed · " + items.length);
  } finally {
    busy.value = false;
  }
}
function act(action: string, targets: Row[]) {
  menu.value = "";
  const group = targets.filter((r) => available(action, r));
  if (!group.length) return notify("No eligible containers");
  confirmAction(
    action,
    targets.length === 1
      ? action + " " + group[0].name + " on " + host.value + "?"
      : action +
          " " +
          group.length +
          " of " +
          targets.length +
          " containers on " +
          host.value +
          "? " +
          group.map((r) => r.name).join(", "),
    () => perform(action, group),
  );
}
function removeResource(r: Row) {
  const action = {
    Images: "removeImage",
    Networks: "removeNetwork",
    Volumes: "removeVolume",
  }[page.value as "Images" | "Networks" | "Volumes"];
  if (!action) return;
  confirmAction(
    "Remove",
    "Remove " + r.name + " from " + host.value + "? This cannot be undone.",
    () => perform(action, [r]),
  );
}
function emptyForm(image = ""): Draft {
  return {
    name: "",
    image,
    network: "bridge",
    ports: "",
    volume: "",
    mount: "/data",
    policy: "unless-stopped",
    env: "",
    stack: "",
    yaml: 'services:\n  web:\n    image: nginx:alpine\n    ports:\n      - "8088:80"\n  cache:\n    image: redis:7-alpine',
  };
}
function create(image = "") {
  err.value = "";
  form.value = emptyForm(image);
  modal.value = actions[page.value];
}
const plan = computed(() => {
  if (page.value !== "Stacks" || modal.value !== actions.Stacks) return null;
  try {
    const items = services(form.value.yaml || "");
    const local = new Set(
      db.value.Images.flatMap((image) => [
        image.name,
        ...asArray(image.tags ?? []),
      ]),
    );
    const missing = [
      ...new Set(
        items
          .map((item) => item.image)
          .filter(
            (image) => !local.has(image) && !local.has(image + ":latest"),
          ),
      ),
    ];
    return { items, missing, error: "" };
  } catch (e) {
    return { items: [], missing: [], error: message(e) };
  }
});
async function submit() {
  if (busy.value) return;
  const f = form.value;
  const action = {
    Containers: "create",
    Stacks: "compose",
    Images: "pull",
    Volumes: "createVolume",
    Networks: "createNetwork",
  }[page.value];
  busy.value = true;
  err.value = "";
  try {
    const input =
      page.value === "Containers"
        ? { ...f, yaml: undefined }
        : page.value === "Stacks"
          ? { name: f.name, services: services(f.yaml || "") }
          : { name: f.name };
    await request(action, host.value, input);
    record(f.name, action);
    modal.value = "";
    form.value = emptyForm();
    await refresh();
    notify(f.name + " added");
  } catch (e) {
    err.value = message(e);
    record(f.name, action + " failed");
  } finally {
    busy.value = false;
  }
}
async function command() {
  const r = drawer.value;
  const cmd = input.value.trim();
  if (!cmd || !r || busy.value) return;
  busy.value = true;
  input.value = "";
  detailError.value = "";
  try {
    const out = await request<{ text: string; code: number }>(
      "exec",
      host.value,
      { id: r.id, command: cmd },
    );
    term.value = [
      ...term.value,
      "$ " + cmd,
      out.text,
      "Exit " + out.code,
    ].slice(-30);
    record(r.name, "Command · exit " + out.code);
  } catch (e) {
    detailError.value = message(e);
    record(r.name, "Command failed");
  } finally {
    busy.value = false;
  }
}
function download(s: string, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([s]));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function runImage(name: string) {
  go("Containers");
  create(name);
}
function escape() {
  if (busy.value) return;
  if (modal.value) modal.value = "";
  else if (menu.value) menu.value = "";
  else {
    drawer.value = null;
  }
}
void refresh();
</script>
<template>
  <div
    class="shell"
    :aria-busy="busy || loading"
    @click="menu = ''"
    @keydown.esc.stop="escape"
  >
    <main @scroll="menu = ''" :inert="busy && !drawer && !modal">
      <div class="kx-head">
        <div class="kx-head-icon"><Boxes /></div>
        <div class="kx-head-text">
          <h1 class="kx-title">Docker</h1>
          <div class="kx-head-sub">
            {{
              loading
                ? "Loading engines…"
                : host
                  ? rights.manage
                    ? "Resource management"
                    : rights.operate
                      ? "Container operations"
                      : "Engine inventory"
                  : "No engine selected"
            }}
          </div>
        </div>
        <div class="kx-head-actions">
          <div v-if="hosts.length" class="rel host">
            <button
              class="kx-btn kx-btn-ghost"
              :title="'Switch engine · ' + host"
              :aria-expanded="menu === 'host'"
              @click.stop="toggle('host')"
            >
              <Server /><span>{{ host }}</span
              ><ChevronsUpDown />
            </button>
            <div class="popup" v-if="menu === 'host'">
              <button
                v-for="name in hosts"
                @click="
                  go(page);
                  refresh(name);
                "
              >
                {{ name }}<Check v-if="host === name" />
              </button>
            </div>
          </div>
          <button
            class="kx-btn kx-btn-primary"
            v-if="host && !failure && !loading && rights.manage"
            :title="actions[page]"
            :aria-label="actions[page]"
            @click="create()"
          >
            <component :is="page === 'Images' ? Download : Plus" />{{
              actions[page]
            }}
          </button>
          <button
            class="kx-iconbtn"
            title="Refresh inventory"
            :disabled="loading"
            @click="refresh()"
          >
            <RefreshCw />
          </button>
          <div class="rel" v-if="host && !failure && !loading">
            <button
              class="kx-iconbtn"
              title="Host options"
              aria-label="Host options"
              @click.stop="toggle('options')"
            >
              <Ellipsis />
            </button>
            <div v-if="menu === 'options'" class="popup right">
              <button @click="modal = 'Host details'">
                <Server />Host details</button
              ><button @click="modal = 'Activity'"><Activity />Activity</button>
            </div>
          </div>
        </div>
      </div>
      <div class="empty" v-if="loading" role="status">
        Loading Docker inventory…
      </div>
      <div class="empty" v-else-if="failure" role="alert">
        {{ failure }}<button class="link" @click="refresh()">Retry</button>
      </div>
      <div class="empty" v-else-if="!host">
        <Server /><strong>No Docker engines configured</strong>Ask your
        administrator to connect an engine.
      </div>
      <template v-else>
        <div class="resources" aria-label="Docker resources">
          <button
            v-for="(icon, n) in nav"
            :aria-pressed="page === n"
            @click="go(n)"
          >
            <component :is="icon" />{{ n }}
          </button>
        </div>
        <section>
          <div class="charts" v-if="page === 'Containers'">
            <article v-for="m in metrics" :key="m.label">
              <div class="metric"><component :is="m.icon" />{{ m.label }}</div>
              <div class="numbers">
                {{ m.value }} <small>{{ m.context }}</small>
              </div>
            </article>
          </div>
          <article class="tablebox">
            <div class="tools">
              <div class="tabs" v-if="page === 'Containers'">
                <button
                  v-for="n in ['All', 'Running', 'Stopped', 'Paused']"
                  :class="{ current: filter === n }"
                  @click="
                    filter = n;
                    selected = [];
                  "
                >
                  <i v-if="n !== 'All'" :class="n" />{{ n
                  }}<small>{{
                    n === "All"
                      ? rows.length
                      : rows.filter((r) => r.state === n).length
                  }}</small>
                </button>
              </div>
              <div class="spacer" />
              <KxSearchField
                class="search"
                v-model="query"
                :placeholder="'Search ' + page.toLowerCase() + '…'"
                @update:model-value="selected = []"
              />
              <div class="rel" v-if="page === 'Containers'">
                <button
                  class="kx-btn kx-btn-ghost"
                  :class="{ active: stack }"
                  @click.stop="toggle('filter')"
                >
                  <SlidersHorizontal />{{ stack || "Filter" }}
                </button>
                <div class="popup right" v-if="menu === 'filter'">
                  <label>Stack</label
                  ><button
                    v-for="v in ['', ...stacks.map((s) => s.name)]"
                    @click="
                      stack = v;
                      selected = [];
                    "
                  >
                    {{ v || "All stacks" }}<Check v-if="stack === v" />
                  </button>
                </div>
              </div>
            </div>
            <div v-if="chosen.length" class="bulk">
              <b>{{ chosen.length }} selected</b
              ><button v-for="a in eligible(chosen)" @click="act(a, chosen)">
                {{ a }}</button
              ><button @click="selected = []" title="Clear selection">
                <X />
              </button>
            </div>
            <div class="scroll" @scroll="menu = ''">
              <table class="containers" v-if="page === 'Containers'">
                <thead>
                  <tr>
                    <th v-show="allowedActions.length">
                      <input
                        v-if="allowedActions.length"
                        aria-label="Select all"
                        type="checkbox"
                        :checked="
                          !!visible.length && chosen.length === visible.length
                        "
                        :indeterminate="
                          chosen.length > 0 && chosen.length < visible.length
                        "
                        @change="
                          selected = ($event.target as HTMLInputElement).checked
                            ? visible.map((r) => r.id)
                            : []
                        "
                      />
                    </th>
                    <th
                      v-for="(label, k) in {
                        name: 'Name',
                        state: 'Status',
                        image: 'Image',
                        ports: 'Ports',
                        stack: 'Stack',
                        age: 'Status detail',
                      }"
                    >
                      <button @click="order(k)">
                        {{ label
                        }}<component
                          v-if="k !== 'ports'"
                          :is="
                            sort === k
                              ? dir === 1
                                ? ArrowUp
                                : ArrowDown
                              : ArrowUpDown
                          "
                        />
                      </button>
                    </th>
                    <th>{{ hasRowActions ? "Actions" : "" }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="r in visible"
                    :key="r.id"
                    @click="open(r)"
                    :class="{ picked: selected.includes(r.id) }"
                  >
                    <td v-show="allowedActions.length" @click.stop>
                      <input
                        type="checkbox"
                        v-if="allowedActions.length"
                        :aria-label="'Select ' + r.name"
                        :value="r.id"
                        v-model="selected"
                      />
                    </td>
                    <td>
                      <div class="name">
                        <Logo :image="r.image ?? r.name" />
                        <div>
                          <button class="text" :title="r.name">
                            {{ r.name }}</button><code>{{
                            r.id.slice(0, 12)
                          }}</code>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span class="badge" :class="r.state"
                        ><i />{{ r.state }}</span
                      >
                    </td>
                    <td>
                      <span class="clip" :title="r.image">{{ r.image }}</span>
                    </td>
                    <td>
                      <span class="ports" v-if="r.ports"
                        >{{ r.ports.split(",")[0]
                        }}<small v-if="r.ports?.includes(',')">
                          +{{ r.ports.split(",").length - 1 }}</small
                        ></span
                      ><template v-else>—</template>
                    </td>
                    <td>{{ r.stack || "—" }}</td>
                    <td>{{ r.age }}</td>
                    <td>
                      <ChevronRight v-if="!hasRowActions" aria-hidden="true" />
                      <div v-else class="icons" @click.stop>
                        <button
                          v-if="rights.logs"
                          title="Logs"
                          @click="open(r, 'Logs')"
                        >
                          <ScrollText /></button
                        ><button
                          :disabled="r.state !== 'Running'"
                          v-if="rights.exec"
                          title="Terminal"
                          @click="open(r, 'Terminal')"
                        >
                          <Terminal /></button
                        ><button
                          v-if="allowedActions.some((a) => available(a, r))"
                          title="Container actions"
                          @click="more($event, r)"
                        >
                          <Ellipsis />
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
              <table v-else>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>
                      {{
                        page === "Stacks"
                          ? "Status"
                          : page === "Networks"
                            ? "Subnet"
                            : page === "Volumes"
                              ? "Driver"
                              : "Size"
                      }}
                    </th>
                    <th>Containers</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="r in visible" @click="open(r)">
                    <td>
                      <div class="name">
                        <Logo
                          v-if="page === 'Images'"
                          :image="r.name"
                        /><component v-else :is="nav[page]" /><button
                          class="text"
                        >
                          {{ r.name }}
                        </button>
                      </div>
                    </td>
                    <td>
                      {{
                        page === "Stacks"
                          ? linked(r).filter((x) => x.state === "Running")
                              .length + " running"
                          : page === "Volumes"
                            ? r.driver
                            : page === "Networks"
                              ? r.subnet || "—"
                              : size(r.size)
                      }}
                    </td>
                    <td>{{ linked(r).length }}</td>
                    <td><ChevronRight /></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="empty" v-if="!visible.length">
              <template v-if="list.length"
                >No matching {{ page.toLowerCase()
                }}<button class="link" @click="go(page)">
                  Clear filters
                </button></template
              >
              <template v-else
                ><component :is="nav[page]" /><strong
                  >No {{ page.toLowerCase() }} on {{ host }}</strong
                >
                <button
                  v-if="rights.manage"
                  class="kx-btn kx-btn-ghost"
                  @click="create()"
                >
                  {{ actions[page] }}
                </button></template
              >
            </div>
            <footer>
              Showing {{ visible.length }} of {{ list.length }}
              {{ page.toLowerCase() }}
            </footer>
          </article>
        </section></template
      >
    </main>
    <KxContextMenu
      v-if="context"
      :x="context.x"
      :y="context.y"
      :items="contextItems"
      @close="context = null"
    />
    <KxDrawer
      :open="!!drawer"
      :title="drawer?.name ?? ''"
      @close="!busy && (drawer = null)"
    >
      <div v-if="drawer" class="drawer" :inert="busy">
        <template v-if="drawer.image">
          <div class="bar">
            <span class="badge" :class="drawer.state"
              ><i />{{ drawer.state }}</span
            ><span
              v-if="drawer.age?.toLowerCase() !== drawer.state?.toLowerCase()"
              >{{ drawer.age }}</span
            >
            <div class="spacer" />
            <template v-for="a in allowedActions"
              ><button
                v-if="available(a, drawer)"
                class="kx-btn kx-btn-ghost"
                @click="act(a, [drawer])"
              >
                {{ a }}
              </button></template
            >
          </div>
          <p v-if="detailError" role="alert" class="danger">
            {{ detailError }}
          </p>
          <p v-if="waiting && !output" role="status">Loading…</p>
          <div class="tabs">
            <button
              v-for="n in tabs"
              :class="{ current: tab === n }"
              @click="tab = n"
            >
              {{ n }}
            </button>
          </div>
          <template v-if="tab === 'Overview'"
            ><div class="bar" v-if="drawer.state === 'Running'">
              CPU {{ stats.cpu == null ? "—" : stats.cpu.toFixed(1) + "%" }} ·
              Memory {{ size(stats.mem) }} / {{ size(stats.limit)
              }}<button title="Refresh statistics" @click="detail">
                <RefreshCw />
              </button>
            </div>
            <div
              class="pair"
              v-for="(v, k) in {
                'Container ID': drawer.id,
                Image: drawer.image,
                Stack: drawer.stack,
                Ports: drawer.ports,
                Network: drawer.network,
                Volumes: drawer.volume,
              }"
            >
              {{ k }}<b>{{ v || "—" }}</b>
            </div></template
          >
          <template v-if="tab === 'Logs'"
            ><div class="bar">
              <input
                aria-label="Filter logs"
                v-model="logq"
                placeholder="Filter logs…"
                type="search"
              /><button
                class="kx-btn kx-btn-ghost"
                title="Refresh logs"
                :disabled="waiting"
                @click="detail"
              >
                <RefreshCw /></button
              ><button
                title="Download logs"
                :disabled="!logs"
                @click="download(logs, drawer.name + '.log')"
              >
                <Download />
              </button>
            </div>
            <div class="log-options">
              <span>Last 200 lines</span
              ><label
                ><input type="checkbox" v-model="autoRefresh" /> Refresh every 5
                seconds</label
              >
            </div>
            <pre v-if="!detailError && (!waiting || output)">{{
              logs || (output ? "No matching lines" : "No log output")
            }}</pre>
          </template>
          <template v-if="tab === 'Terminal'"
            ><p v-if="drawer.state !== 'Running'">
              Start the container to run commands.
            </p>
            <template v-else
              ><p>
                Runs a single shell command inside the selected container.
                Output is limited. A timeout does not stop the process.
              </p>
              <form class="console" @submit.prevent="command">
                <pre>{{ term.join("\n") }}</pre>
                <label
                  >$
                  <input
                    aria-label="Command"
                    maxlength="4096"
                    autocomplete="off"
                    v-model="input"
                  /><button type="submit" :disabled="!input.trim()">
                    Run
                  </button></label
                >
              </form></template
            ></template
          >
          <template v-if="tab === 'Inspect' && inspection">
            <div class="bar">
              <span>Engine details · sensitive fields omitted</span
              ><button
                class="link"
                @click="
                  download(
                    JSON.stringify(inspection, null, 2),
                    drawer.name + '.json',
                  )
                "
              >
                <Download />Export
              </button>
            </div>
            <pre>{{ JSON.stringify(inspection, null, 2) }}</pre>
          </template>
        </template>
        <template v-else>
          <div class="pair" v-for="(v, k) in drawer">
            {{ k }}<b>{{ k === "size" ? size(Number(v)) : v }}</b>
          </div>
          <div class="bar" v-if="page === 'Stacks'">
            <button
              class="kx-btn kx-btn-ghost"
              v-for="a in eligible(linked(drawer))"
              @click="act(a, linked(drawer))"
            >
              {{ a }}
            </button>
          </div>
          <div class="bar" v-else>
            <button
              v-if="rights.manage && page === 'Images'"
              class="kx-btn kx-btn-primary"
              @click="runImage(drawer.name)"
            >
              Run image</button
            ><button
              v-if="rights.manage"
              class="kx-btn kx-btn-ghost danger"
              :disabled="
                !!linked(drawer).length ||
                (page === 'Networks' &&
                  ['bridge', 'host', 'none'].includes(drawer.name))
              "
              @click="removeResource(drawer)"
            >
              Remove
            </button>
          </div>
          <h3>Connected containers</h3>
          <p v-if="!linked(drawer).length">No connected containers</p>
          <button
            class="pair"
            v-for="r in linked(drawer)"
            @click="
              go('Containers');
              open(r);
            "
          >
            <Logo :image="r.image ?? r.name" />{{ r.name }}
            <div class="spacer" />
            {{ r.state }}<ChevronRight />
          </button>
        </template></div
    ></KxDrawer>
    <KxConfirm
      :open="modal === 'Confirm'"
      :title="pending.label"
      :confirm-label="pending.label"
      :danger="pending.label === 'Remove'"
      :busy="busy"
      @cancel="modal = ''"
      @confirm="
        modal = '';
        pending.run();
      "
      >{{ pending.description }}</KxConfirm
    >
    <KxOverlay
      :open="!!modal && modal !== 'Confirm'"
      kind="dialog"
      :dismissible="!busy"
      @close="modal = ''"
    >
      <div
        class="dialog"
        :inert="busy"
        role="dialog"
        aria-modal="true"
        :aria-label="modal"
      >
        <div class="title">
          <h2>{{ modal }}</h2>
          <div class="spacer" />
          <button title="Close dialog" @click="modal = ''"><X /></button>
        </div>
        <template v-if="modal === 'Host details'"
          ><div class="pair" v-for="(v, k) in db.info">
            {{ k }}<b>{{ k === "Memory" ? size(Number(v)) : v }}</b>
          </div></template
        >
        <template v-else-if="modal === 'Operation failed'"
          ><p class="failure-list" role="alert">{{ err }}</p></template
        ><template v-else-if="modal === 'Activity'"
          ><div class="bar">
            <b>{{ host }}</b>
            <div class="spacer" />
            <button
              class="kx-btn kx-btn-ghost"
              @click="
                download(JSON.stringify(db.Activity, null, 2), 'events.json')
              "
            >
              <Download />Export
            </button>
          </div>
          <p>
            {{
              db.Activity.length
                ? "Operations from this session only."
                : "No operations in this session."
            }}
          </p>
          <div v-for="a in db.Activity" :key="a.id" class="pair">
            <b>{{ a.name }}</b>{{ a.action }} · {{ a.time }}
          </div></template
        >
        <form v-else @submit.prevent="submit">
          <p>Target engine · {{ host }}</p>
          <label
            >{{ page === "Images" ? "Image reference" : "Name"
            }}<input
              required
              data-overlay-initial
              v-model.trim="form.name"
              :pattern="
                page === 'Images' ? '[a-zA-Z0-9._/:\\-]+' : '[a-zA-Z0-9._\\-]+'
              "
              :placeholder="page === 'Images' ? 'nginx:alpine' : 'my-service'"
          /></label>
          <template v-if="page === 'Containers'">
            <label
              >Image<input
                aria-label="Image"
                required
                v-model.trim="form.image"
                list="images"
                placeholder="nginx:alpine"
              /><datalist id="images">
                <option v-for="r in db.Images">{{ r.name }}</option>
              </datalist></label
            >
            <KxFormField
              label="Port mappings"
              help="Local TCP only. Enter host:container pairs separated by commas."
              ><input v-model.trim="form.ports" placeholder="8088:80, 8443:443"
            /></KxFormField>
            <div class="two">
              <label
                >Network<select v-model="form.network">
                  <option
                    v-for="r in db.Networks.filter((n) => n.name !== 'host')"
                  >
                    {{ r.name }}
                  </option>
                </select></label
              ><label
                >Restart policy<select v-model="form.policy">
                  <option
                    v-for="n in [
                      'unless-stopped',
                      'always',
                      'on-failure',
                      'no',
                    ]"
                  >
                    {{ n }}
                  </option>
                </select></label
              >
            </div>
            <div class="two">
              <label
                >Volume<select v-model="form.volume">
                  <option value="">None</option>
                  <option v-for="r in db.Volumes">{{ r.name }}</option>
                </select></label
              ><label
                >Mount path<input
                  :disabled="!form.volume"
                  v-model="form.mount"
                  required
                  pattern="/.*"
              /></label>
            </div>
            <label
              >Environment variables<textarea
                v-model="form.env"
                placeholder="KEY=value"
              ></textarea>
            </label>
          </template>
          <label v-if="page === 'Stacks'"
            >Compose YAML · image and ports only<textarea
              rows="11"
              v-model="form.yaml"
              required
            ></textarea>
          </label>
          <template v-if="plan"
            ><p v-if="plan.error" class="danger">{{ plan.error }}</p>
            <div v-else class="plan">
              <strong>Deployment preview</strong>
              <div v-for="item in plan.items" :key="item.name" class="pair">
                {{ item.name
                }}<b
                  >{{ item.image }}{{ item.ports ? " · " + item.ports : "" }}</b
                >
              </div>
              <p v-if="plan.missing.length" class="kx-notice warn">
                Check local images before deploying. Pull any missing images in
                Images. Unmatched references · {{ plan.missing.join(", ") }}
              </p>
            </div>
          </template>
          <p v-if="page === 'Networks'">
            Creates a bridge network with an engine-assigned subnet.
          </p>
          <p v-if="page === 'Volumes'">Uses the local volume driver.</p>
          <p v-if="err" class="danger" role="alert">{{ err }}</p>
          <div class="end">
            <button
              type="button"
              class="kx-btn kx-btn-ghost"
              @click="modal = ''"
            >
              Cancel</button
            ><button class="kx-btn kx-btn-primary" :disabled="!!plan?.error">
              {{ modal }}
            </button>
          </div>
        </form>
      </div>
    </KxOverlay>
    <div class="toast" role="status" v-if="busy">
      {{ progress || "Waiting for the engine…" }}
    </div>
    <div v-else-if="toast" class="toast" role="status">{{ toast }}</div>
  </div>
</template>
