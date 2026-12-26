"use client";

import React from "react";
import { REQUEST_DEMO_EVENT } from "@/components/ContactForm";

export function RequestDemoButton({ projectName }: { projectName: string }) {
  return (
    <button
      type="button"
      className="btn btn-outline"
      onClick={() => {
        window.dispatchEvent(new CustomEvent(REQUEST_DEMO_EVENT, { detail: projectName }));
      }}
    >
      Request Demo →
    </button>
  );
}
