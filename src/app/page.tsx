"use client";
import { Suspense } from "react";
import Posts from "./posts/page";

export default function Home() {
  return (
    <div>
      <Suspense fallback={<div>Loading posts...</div>}>
        <Posts />
      </Suspense>
    </div>
  );
}
