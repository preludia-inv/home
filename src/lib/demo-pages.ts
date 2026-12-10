import { demos } from "../demos";

export type DemoId = (typeof demos)[number]["id"];

export const demoPagePath = (id: string) =>
  `${import.meta.env.BASE_URL}demos/${id}/`;

export function demoIdFromPath(pathname: string): DemoId | undefined {
  const directory = pathname.replace(/\/index\.html$/, "/");
  const normalizedPath = directory.endsWith("/") ? directory : `${directory}/`;
  return demos.find((demo) => demoPagePath(demo.id) === normalizedPath)?.id;
}
