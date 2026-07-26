import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { AuthControls } from "@/components/AuthControls";
import { ThemeToggle } from "@/components/ThemeToggle";

export function AppHeader({
  title,
  actions,
}: {
  title?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image
            src="/myuni-logo.png"
            alt="MyUNI"
            width={88}
            height={28}
            className="h-6 w-auto sm:h-7 dark:hidden"
            priority
          />
          <Image
            src="/myuni-logo-dark.png"
            alt="MyUNI"
            width={88}
            height={28}
            className="hidden h-6 w-auto sm:h-7 dark:block"
            priority
          />
        </Link>

        {title ? (
          <>
            <span className="hidden h-5 w-px shrink-0 bg-border sm:block" />
            <h1 className="min-w-0 flex-1 truncate text-sm font-medium text-foreground sm:text-base">
              {title}
            </h1>
          </>
        ) : (
          <div className="min-w-0 flex-1" />
        )}

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {actions}
          <ThemeToggle />
          <AuthControls />
        </div>
      </div>
    </header>
  );
}
