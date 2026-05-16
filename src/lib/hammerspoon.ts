import { promises as fs } from "node:fs";
import { promisify } from "node:util";
import { execFile } from "node:child_process";
import type { Prefs } from "./preferences";

const execFileAsync = promisify(execFile);

const HAMMERSPOON_APP_PATH = "/Applications/Hammerspoon.app";

export async function isHammerspoonAvailable(): Promise<boolean> {
  try {
    await fs.access(HAMMERSPOON_APP_PATH);
    return true;
  } catch {
    return false;
  }
}

export async function cascadeViaHammerspoon(prefs: Prefs): Promise<void> {
  const params = new URLSearchParams({
    offset: String(prefs.cascadeOffset),
    startX: String(prefs.startX),
    startY: String(prefs.startY),
    rightMargin: String(prefs.rightMargin),
    bottomMargin: String(prefs.bottomMargin),
    minWidth: String(prefs.minWidth),
    minHeight: String(prefs.minHeight),
  });

  const url = `hammerspoon://cascadewindows?${params.toString()}`;
  await execFileAsync("/usr/bin/open", [url]);
}
