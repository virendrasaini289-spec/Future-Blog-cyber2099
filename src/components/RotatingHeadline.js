"use client";

import { useEffect, useState } from "react";

const PHRASES = [
  "Welcome to Cyber 2099",
  "Signals From The Future",
  "Ideas Encoded In Light",
  "Hope You Love The Future ❤️",
];

export default function RotatingHeadline() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % PHRASES.length), 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <h1 className="text-4xl md:text-6xl font-black gradient-text transition-opacity duration-500">
      {PHRASES[i]}
    </h1>
  );
}
