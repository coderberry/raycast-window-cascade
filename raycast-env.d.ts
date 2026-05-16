/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** Cascade Offset (px) - Pixels between each window's top-left corner. */
  "cascadeOffset": string,
  /** Left Inset (px) - Distance from the left edge of the screen to the first window. */
  "startX": string,
  /** Top Inset (px) - Distance from the top of the screen to the first window. */
  "startY": string,
  /** Right Margin (px) - Empty space kept to the right of the last window. */
  "rightMargin": string,
  /** Bottom Margin (px) - Empty space kept below the last window. */
  "bottomMargin": string,
  /** Minimum Window Width (px) - Each window will be at least this wide. */
  "minWidth": string,
  /** Minimum Window Height (px) - Each window will be at least this tall. */
  "minHeight": string
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `cascade-windows` command */
  export type CascadeWindows = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `cascade-windows` command */
  export type CascadeWindows = {}
}

