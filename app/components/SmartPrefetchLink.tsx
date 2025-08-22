"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export function SmartPrefetchLink({
  href,
  children,
  critical = false,
}: {
  href: string;
  children: React.ReactNode;
  critical?: boolean;
}) {
  const [active, setActive] = useState(false);
  const router = useRouter();

  const triggerPrefetch = () => {
    if (!active) {
      router.prefetch(href);
      setActive(true);
      console.log(`Prefetch déclenché pour : ${href}`);
    }
  };

  useEffect(() => {
    if (!critical) {
      const timer = setTimeout(() => {
        if (!active) {
          router.prefetch(href);
          setActive(true);
          console.log(`Fallback prefetch pour : ${href}`);
        }
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [href, active, critical, router]);

  return (
    <Link
      href={href}
      prefetch={critical ? true : false}
      onMouseEnter={!critical ? triggerPrefetch : undefined}
      onFocus={!critical ? triggerPrefetch : undefined}
      onTouchStart={!critical ? triggerPrefetch : undefined}
      className="text-blue-600 hover:underline mx-2"
    >
      {children}
    </Link>
  );
}
