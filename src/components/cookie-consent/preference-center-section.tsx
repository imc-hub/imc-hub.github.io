"use client";

import { ConsentProvider } from "./consent-provider";
import { PreferenceCenter } from "./preference-center";

export function PreferenceCenterSection() {
  return (
    <section id="preference-center" className="mt-12">
      <ConsentProvider>
        <PreferenceCenter />
      </ConsentProvider>
    </section>
  );
}
