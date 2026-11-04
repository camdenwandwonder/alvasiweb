import type { ReactNode } from "react";

/**
 * A capture view renders real portal components with fixture data from
 * voorbeeldbedrijf.ts. The capture script opens /opname/<name> in a browser,
 * waits until the view reports it is ready, and takes the screenshot.
 */
export type OpnameView = {
  /** What the view shows, for the manifest and for reviewers. */
  omschrijving: string;
  /** Viewport width; default 1280. Use 390 for a phone view. */
  breedte?: number;
  /** Render the view wrapped in the app shell (sidebar + header). Default "app". */
  shell?: "app" | "admin" | "geen";
  /** Which role's navigation to show in the shell. Default "medewerker". */
  rol?: "medewerker" | "beheerder" | "superadmin";
  /** Browser storage to set before the page loads (e.g. a filled cart). */
  localStorage?: Record<string, string>;
  /** Current path for the sidebar's active item, e.g. "/products". */
  pad?: string;
  render: () => ReactNode;
};
