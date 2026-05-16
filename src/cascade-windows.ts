import { open, showHUD, showToast, Toast } from "@raycast/api";
import { getPrefs } from "./lib/preferences";
import {
  isHammerspoonAvailable,
  cascadeViaHammerspoon,
} from "./lib/hammerspoon";

const HAMMERSPOON_HOMEPAGE = "https://www.hammerspoon.org/";

export default async function Command() {
  if (!(await isHammerspoonAvailable())) {
    await showToast({
      style: Toast.Style.Failure,
      title: "Hammerspoon not installed",
      message: "Install Hammerspoon to cascade windows",
      primaryAction: {
        title: "Open hammerspoon.org",
        onAction: () => open(HAMMERSPOON_HOMEPAGE),
      },
    });
    return;
  }

  try {
    await cascadeViaHammerspoon(getPrefs());
    await showHUD("🪟 Windows cascaded");
  } catch (error) {
    await showToast({
      style: Toast.Style.Failure,
      title: "Cascade failed",
      message: error instanceof Error ? error.message : String(error),
    });
  }
}
