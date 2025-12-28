"use client";
import PostsGrid from "@/posts-grid";
import { Suspense } from "react";

export default function Home() {
  return (
    <div>
      <Suspense fallback={<div>Loading posts...</div>}>
        <PostsGrid />
      </Suspense>
    </div>
  );
}
