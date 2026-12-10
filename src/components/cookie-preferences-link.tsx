"use client";

import { reopenCookiePreferences } from "@/lib/consent";
import { useChrome } from "@/components/site-chrome";

export function CookiePreferencesLink() {
  const { t } = useChrome();
  return (
    <button type="button" onClick={reopenCookiePreferences} className="text-inherit">
      {t.cookies.preferences}
    </button>
  );
}
