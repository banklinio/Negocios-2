"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() !== "") {
      router.push(`/buscar?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center max-w-md mx-auto mb-6 bg-white rounded-lg shadow px-3 py-2"
    >
      <Search className="text-gray-500 mr-2" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar productos..."
        className="flex-1 p-2 text-gray-900 placeholder-gray-500 bg-transparent outline-none"
      />
      <button
        type="submit"
        className="ml-2 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
      >
        Buscar
      </button>
    </form>
  );
}
