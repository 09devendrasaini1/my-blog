'use client';

import { trpc } from "@/lib/trpcClient";

export default function HomePage() {
  const { data: posts, isLoading } = trpc.post.getAll.useQuery();

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">All Blog Posts</h1>
      {posts?.map((p) => (
        <div key={p.id} className="border-b py-3">
          <h2 className="text-xl font-semibold">{p.title}</h2>
          <p className="text-sm text-gray-600">{p.slug}</p>
        </div>
      ))}
    </div>
  );
}
