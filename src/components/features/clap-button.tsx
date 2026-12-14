"use client";

import { useState, useTransition } from "react";
import { Hand } from "lucide-react";
import { cn } from "@/lib/utils";

interface ClapButtonProps {
  id: string;
  initialCount: number;
  onClap: (id: string) => Promise<void>;
}

export function ClapButton({ id, initialCount, onClap }: ClapButtonProps) {
  const [count, setCount] = useState(initialCount);
  const [clapped, setClapped] = useState(false);
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending || clapped}
      onClick={() => {
        setCount((c) => c + 1);
        setClapped(true);
        startTransition(() => onClap(id));
      }}
      className={cn("btn", clapped ? "btn-solid" : "btn-hollow")}
    >
      <Hand className={cn("h-4 w-4", clapped && "fill-current")} />
      <span className="tabular-nums">{count}</span>
    </button>
  );
}
