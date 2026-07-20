"use client";

import dynamic from "next/dynamic";

const HomeAnimations = dynamic(() => import("./HomeAnimations"), {
  ssr: false,
});

export default function HomeAnimationsClient() {
  return <HomeAnimations />;
}
