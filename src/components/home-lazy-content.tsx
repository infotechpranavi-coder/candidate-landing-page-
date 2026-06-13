"use client";

import dynamic from "next/dynamic";

const HomePageClient = dynamic(() => import("@/components/home-page-client"), {
  ssr: false,
  loading: () => <div className="h-24 bg-[#f7f8f4]" />
});

export function HomeLazyContent() {
  return <HomePageClient />;
}
