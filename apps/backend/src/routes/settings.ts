import { Hono } from "hono";
import { getSiteSettings } from "../lib/site-settings";

export const settingsRoutes = new Hono();

settingsRoutes.get("/", async (c) => {
  const settings = await getSiteSettings();
  return c.json({ settings });
});
