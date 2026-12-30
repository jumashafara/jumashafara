"use client";

import { PROFILES } from "@/lib/config";

export default function ErrorPage() {
  return (
    <div className="wrap min-h-[60vh] py-20">
      <h1 className="text-4xl md:text-5xl">This page did not load</h1>
      <p className="mt-4">Try again in a minute. If you need me now, find me on <a className="link" href={PROFILES[0][1]}>LinkedIn</a>.</p>
      <button type="button" className="btn btn-primary mt-8" onClick={() => window.location.reload()}>Try again</button>
    </div>
  );
}
