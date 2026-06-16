"use client";

import dynamic from "next/dynamic";

const HomePageClient = dynamic(() => import("@/components/home-page-client"), {
  ssr: false,
  loading: () => <div className="h-24 bg-[#edf7ff]" />
});

export function HomeLazyContent() {
  return <HomePageClient />;
}
