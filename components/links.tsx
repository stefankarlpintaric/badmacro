"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

export function CampaignLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const [query, setQuery] = useState("");
  useEffect(() => {
    const params = new URLSearchParams();
    for (const [key, value] of new URLSearchParams(window.location.search)) {
      if (/^utm_(source|medium|campaign|content|term|id)$/.test(key)) params.set(key, value);
    }
    setQuery(params.size ? "?" + params : "");
  }, []);
  const [path, hash] = href.split("#");
  return (
    <Link className={className} href={path + query + (hash ? "#" + hash : "")}>
      {children}
    </Link>
  );
}
