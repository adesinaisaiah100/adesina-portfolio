import React, { Suspense } from "react";
import { HomeClient } from "@/components/HomeClient";

export default function HomePage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "#070709" }} />}>
      <HomeClient />
    </Suspense>
  );
}
