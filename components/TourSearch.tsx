"use client";
import { useState } from "react";

interface Props {
  onSearch: (value: string) => void;
}

export default function TourSearch({ onSearch }: Props) {
  const [value, setValue] = useState("");

  const handleSearch = () => {
    onSearch(value);
  };

  return (
    <div className="flex gap-4 w-full max-w-xl">
      <input
        type="text"
        placeholder="Search tours..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none"
      />

      <button
        onClick={handleSearch}
        className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600"
      >
        Search
      </button>
    </div>
  );
}
