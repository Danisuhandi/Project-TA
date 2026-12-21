"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_SITE_SETTINGS,
  type PublicSiteSettings,
} from "@spmb/shared";

let cachedClientSettings: PublicSiteSettings | null = null;
let cachedAt = 0;
let inflightPromise: Promise<PublicSiteSettings> | null = null;
const CLIENT_TTL_MS = 30_000;

async function fetchPublicSettings(): Promise<PublicSiteSettings> {
  const now = Date.now();
  if (cachedClientSettings && now - cachedAt < CLIENT_TTL_MS) {
    return cachedClientSettings;
  }
  if (inflightPromise) return inflightPromise;

  inflightPromise = fetch("/api/settings")
    .then(async (res) => {
      if (!res.ok) return cachedClientSettings ?? DEFAULT_SITE_SETTINGS;
      const data = (await res.json()) as { settings?: PublicSiteSettings };
      if (data.settings) {
        cachedClientSettings = data.settings;
        cachedAt = Date.now();
        return data.settings;
      }
      return DEFAULT_SITE_SETTINGS;
    })
    .catch(() => cachedClientSettings ?? DEFAULT_SITE_SETTINGS)
    .finally(() => {
      inflightPromise = null;
    });

  return inflightPromise;
}

export function useSiteSettings() {
  const [settings, setSettings] = useState<PublicSiteSettings>(
    cachedClientSettings ?? DEFAULT_SITE_SETTINGS
  );
  const [loaded, setLoaded] = useState(Boolean(cachedClientSettings));

  useEffect(() => {
    let active = true;
    void fetchPublicSettings().then((data) => {
      if (active) {
        setSettings(data);
        setLoaded(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return { settings, loaded };
}
