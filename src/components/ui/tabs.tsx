"use client";

import * as React from "react";
import { cn } from "cn";

function TabsList({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="tablist"
      data-slot="tabs-list"
      className={cn(
        "inline-flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200/85 bg-zinc-100/90 p-1 shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)]",
        className
      )}
      {...props}
    />
  );
}

interface TabsTriggerProps extends React.ComponentProps<"button"> {
  active?: boolean;
}

function TabsTrigger({
  className,
  active = false,
  type = "button",
  ...props
}: TabsTriggerProps) {
  return (
    <button
      type={type}
      role="tab"
      aria-selected={active}
      data-slot="tabs-trigger"
      data-state={active ? "active" : "inactive"}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 sm:px-4.5 sm:text-sm",
        active
          ? "bg-white font-semibold text-zinc-950 shadow-[0_1px_3px_rgba(15,23,42,0.08),0_1px_1px_rgba(15,23,42,0.04)] ring-1 ring-zinc-950/6"
          : "text-zinc-600 hover:bg-white/55 hover:text-zinc-950",
        className
      )}
      {...props}
    />
  );
}

export { TabsList, TabsTrigger };
