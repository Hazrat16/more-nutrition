"use client";

import dynamic from "next/dynamic";

// three.js touches window/WebGL, so the canvas renders only in the browser.
const JarScene = dynamic(() => import("./JarScene"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center">
      <div className="size-10 animate-spin rounded-full border-4 border-white/40 border-t-white" />
    </div>
  ),
});

export default function Jar() {
  return <JarScene />;
}
