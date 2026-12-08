"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    const cleaned = query.trim();
    if (!cleaned) return;

    router.push(`/products/search/${encodeURIComponent(cleaned)}`);
  };

  return (
    <form onSubmit={handleSearch} className="flex w-full max-w-md gap-2">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar accesorios..."
        className="w-full rounded-xl border border-default-300 bg-transparent px-4 py-2"
      />
      <button
        type="submit"
        className="rounded-xl bg-accent px-5 py-2 font-medium text-white"
      >
        Buscar
      </button>
    </form>
  );
}
