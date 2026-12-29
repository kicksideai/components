<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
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
  Search,
  ArrowUpDown,
  SlidersHorizontal,
  Ellipsis,
  Terminal,
  ScrollText,
  Play,
  Pause,
  Square,
  RotateCw,
  Trash2,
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
  ].indexOf(image.split(/[:/]/)[0]);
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
  output.value = "";
  stats.value = {};
  detailError.value = "";
  waiting.value = false;
  if (!row?.image) return;
  const readLogs = tab.value === "Logs";
  if (!readLogs && (tab.value !== "Overview" || row.state !== "Running"))
    return;
  waiting.value = true;
  try {
    const result = await request<Stats & { text: string }>(
      readLogs ? "logs" : "stats",
      host.value,
      { id: row.id },
    );
    if (detailVersion === version) {
      if (readLogs) output.value = result.text;
      else stats.value = result;
    }
  } catch (e) {
    if (version === detailVersion) detailError.value = message(e);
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
  anchor = ref({});
const surface = ref<HTMLElement | null>(null);
watch(
  [drawer, modal],
  () => {
    surface.value
      ?.querySelector<HTMLElement>(
        ".center .dialog button, .drawer:not([inert]) button",
      )
      ?.focus();
  },
  { flush: "post" },
);
watch([drawer, tab], detail);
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
  if (!surface.value || !(e.currentTarget instanceof HTMLElement)) return;
  const host = surface.value.getBoundingClientRect(),
    row = e.currentTarget.getBoundingClientRect();
  anchor.value = {
    right: Math.max(4, host.right - row.right) + "px",
    top:
      Math.max(4, Math.min(host.height - 245, row.bottom - host.top + 4)) +
      "px",
  };
  toggle(r.id);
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
const linked = (r: Row) =>
  rows.value.filter((x) => {
    switch (page.value) {
      case "Images":
        return x.imageID === r.id;
      case "Networks":
        return asArray(x.networks || []).includes(r.name);
      case "Volumes":
        return asArray(x.volumes || []).includes(r.name);
      case "Stacks":
        return x.stack === r.name;
      default:
        return false;
    }
  });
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
const hasRowActions = computed(
  () =>
    rights.value.logs || rights.value.exec || allowedActions.value.length > 0,
);
async function perform(action: string, items: { name: string; id: string }[]) {
  if (busy.value) return;
  busy.value = true;
  const failed: string[] = [];
  let reason = "";
  try {
    for (const r of items) {
      try {
        await request(action, host.value, { id: r.id });
        record(r.name, action);
      } catch (e) {
        failed.push(r.name);
        reason = message(e);
        record(r.name, action + " failed");
      }
    }
    await refresh();
    if (failed.length) {
      modal.value = "Operation failed";
      err.value = reason + " Affected: " + failed.join(", ");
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
    action +
      " " +
      group.length +
      " of " +
      targets.length +
      " selected containers on " +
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
    ref="surface"
    class="shell"
    :aria-busy="busy || loading"
    @click="menu = ''"
    @keydown.esc.stop="escape"
  >
    <main @scroll="menu = ''" :inert="busy || !!drawer || !!modal">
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
              title="Switch host"
              :aria-expanded="menu === 'host'"
              @click.stop="toggle('host')"
            >
              <Server />{{ host }}<ChevronsUpDown />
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
        No Docker engines configured. Ask your administrator to configure
        KICKSIDE_DOCKER_HOSTS.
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
              <div class="search">
                <Search /><input
                  type="search"
                  :placeholder="'Search ' + page.toLowerCase() + '…'"
                  v-model="query"
                  @input="selected = []"
                />
              </div>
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
              ><button v-for="a in allowedActions" @click="act(a, chosen)">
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
                          <button class="text">{{ r.name }}</button><code>{{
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
                        <div
                          class="popup context"
                          :style="anchor"
                          v-if="menu === r.id"
                        >
                          <button
                            v-for="(ico, a) in {
                              Start: Play,
                              Resume: Play,
                              Pause: Pause,
                              Stop: Square,
                              Restart: RotateCw,
                              Remove: Trash2,
                            }"
                            v-show="available(a, r)"
                            :class="{ danger: a === 'Remove' }"
                            @click="act(a, [r])"
                          >
                            <component :is="ico" />{{ a }}
                          </button>
                        </div>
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
              No matching {{ page.toLowerCase()
              }}<button class="link" @click="go(page)">Clear filters</button>
            </div>
            <footer>
              Showing {{ visible.length }} of {{ list.length }}
              {{ page.toLowerCase() }}
            </footer>
          </article>
        </section></template
      >
    </main>
    <div v-if="drawer" class="shade" @click.self="!busy && (drawer = null)">
      <div
        class="drawer"
        :inert="busy || !!modal"
        role="dialog"
        aria-label="Details"
      >
        <div class="title">
          <Logo v-if="drawer.image" :image="drawer.image" />
          <h2>{{ drawer.name }}</h2>
          <div class="spacer" />
          <button title="Close" @click="drawer = null"><X /></button>
        </div>
        <template v-if="drawer.image">
          <div class="bar">
            <span class="badge" :class="drawer.state"
              ><i />{{ drawer.state }}</span
            >{{ drawer.age }}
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
          <p v-if="waiting">Loading…</p>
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
                v-model="logq"
                placeholder="Filter logs…"
                type="search"
              /><button
                class="kx-btn kx-btn-ghost"
                title="Refresh logs"
                @click="detail"
              >
                <RefreshCw /></button
              ><button
                title="Download logs"
                @click="download(logs, drawer.name + '.log')"
              >
                <Download />
              </button>
            </div>
            <pre>{{ logs || "No matching lines" }}</pre>
          </template>
          <template v-if="tab === 'Terminal'"
            ><p v-if="drawer.state !== 'Running'">
              Start the container to open a command session.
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
                /></label></form></template
          ></template>
          <template v-if="tab === 'Inspect'"
            ><button
              class="link"
              @click="
                download(JSON.stringify(drawer, null, 2), drawer.name + '.json')
              "
            >
              <Download />Download inventory JSON
            </button>
            <pre>{{ JSON.stringify(drawer, null, 2) }}</pre>
          </template>
        </template>
        <template v-else>
          <div class="pair" v-for="(v, k) in drawer">
            {{ k }}<b>{{ k === "size" ? size(Number(v)) : v }}</b>
          </div>
          <div class="bar" v-if="page === 'Stacks'">
            <button
              class="kx-btn kx-btn-ghost"
              v-for="a in allowedActions"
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
        </template>
      </div>
    </div>
    <div class="shade center" v-if="modal" @click.self="!busy && (modal = '')">
      <div class="dialog" :inert="busy" role="dialog" :aria-label="modal">
        <div class="title">
          <h2>{{ modal === "Confirm" ? pending.label : modal }}</h2>
          <div class="spacer" />
          <button title="Close dialog" @click="modal = ''"><X /></button>
        </div>
        <template v-if="modal === 'Host details'"
          ><div class="pair" v-for="(v, k) in db.info">
            {{ k }}<b>{{ k === "Memory" ? size(Number(v)) : v }}</b>
          </div></template
        >
        <template v-else-if="modal === 'Operation failed'"
          ><p role="alert">{{ err }}</p></template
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
          <p>Operations from this session only.</p>
          <div v-for="a in db.Activity" :key="a.id" class="pair">
            <b>{{ a.name }}</b>{{ a.action }} · {{ a.time }}
          </div></template
        >
        <template v-else-if="modal === 'Confirm'"
          ><p>{{ pending.description }}</p>
          <div class="end">
            <button class="kx-btn kx-btn-ghost" @click="modal = ''">
              Cancel</button
            ><button
              class="kx-btn kx-btn-primary"
              @click="
                modal = '';
                pending.run();
              "
            >
              {{ pending.label }}
            </button>
          </div></template
        >
        <form v-else @submit.prevent="submit">
          <p>Target engine · {{ host }}</p>
          <label
            >{{ page === "Images" ? "Image reference" : "Name"
            }}<input
              required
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
            <label
              >Port mappings (loopback TCP)<input
                v-model.trim="form.ports"
                placeholder="8088:80, 8443:443"
            /></label>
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
            ><button class="kx-btn kx-btn-primary">{{ modal }}</button>
          </div>
        </form>
      </div>
    </div>
    <div class="toast" role="status" v-if="busy">Waiting for the engine…</div>
    <div v-else-if="toast" class="toast" role="status">{{ toast }}</div>
  </div>
</template>
