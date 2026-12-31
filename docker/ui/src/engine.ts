// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { api } from "@wippy-fe/proxy";
import { parse } from "yaml";

export interface Permissions {
  logs: boolean;
  operate: boolean;
  manage: boolean;
  exec: boolean;
}
export type Row = {
  id: string;
  name: string;
  image?: string;
  imageID?: string;
  ports?: string;
  volume?: string;
  volumes?: string[];
  network?: string;
  networks?: string[];
  state?: string;
  age?: string;
  stack?: string;
  driver?: string;
  size?: number;
  subnet?: string;
  tags?: string[];
};
export type Inventory = {
  rows: Row[];
  Images: Row[];
  Networks: Row[];
  Volumes: Row[];
  info: Record<string, string | number>;
};
export type Event = { name: string; action: string; id: string; time: string };
export type Stats = { mem?: number; limit?: number; cpu?: number };

export const list = <T>(items: T[]) => (Array.isArray(items) ? items : []);
export function bytes(n?: number) {
  if (n == null) return "—";
  const power = Math.max(
    0,
    Math.min(4, Math.floor(Math.log(Math.max(n, 1)) / Math.log(1024))),
  );
  return (
    +(n / 1024 ** power).toFixed(2) +
    " " +
    ["B", "KiB", "MiB", "GiB", "TiB"][power]
  );
}
export function message(error: unknown) {
  return error instanceof Error ? error.message : "The engine request failed.";
}
export async function request<T>(
  action: string,
  host = "",
  fields: Record<string, unknown> = {},
): Promise<T> {
  try {
    if (["hosts", "inventory", "stats", "inspect"].includes(action)) {
      const params = new URLSearchParams({
        action,
        host,
        id: String(fields.id ?? ""),
      });
      return (await api.get<T>("/api/v1/docker/inventory?" + params)).data;
    }
    const group =
      action === "logs" || action === "exec"
        ? action
        : ["Start", "Stop", "Restart", "Pause", "Resume"].includes(action)
          ? "operate"
          : "manage";
    return (
      await api.post<T>("/api/v1/docker/" + group, { ...fields, host, action })
    ).data;
  } catch (e) {
    const failure = e as {
      response?: { status?: number; data?: { message?: string } };
    };
    if (failure.response?.status === 403)
      throw Error(
        "Permission denied. Ask an administrator to review your Docker permissions.",
      );
    throw Error(
      failure.response?.data?.message ||
        "Could not complete the Docker request. Refresh to check the current state.",
    );
  }
}
export function services(text: string) {
  const doc = parse(text, { maxAliasCount: 0 }) as {
    services: Record<string, { image: string; ports?: string[] }>;
  };
  if (
    !doc?.services ||
    Object.keys(doc).length !== 1 ||
    Array.isArray(doc.services)
  )
    throw Error("Provide only a services section.");
  const entries = Object.entries(doc.services);
  if (!entries.length || entries.length > 20)
    throw Error("Specify between 1 and 20 services.");
  return entries.map(([name, v]) => {
    if (
      typeof v?.image !== "string" ||
      Object.keys(v).some((k) => !["image", "ports"].includes(k)) ||
      (v.ports !== undefined &&
        (!Array.isArray(v.ports) ||
          !v.ports.every((x) => typeof x === "string" && /^\d+:\d+$/.test(x))))
    )
      throw Error(
        "Each service requires an image and supports optional host:container port pairs only.",
      );
    return { name, image: v.image, ports: v.ports?.join(",") || "" };
  });
}
