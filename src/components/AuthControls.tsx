"use client";

import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

export function AuthControls() {
  return (
    <>
      <SignedOut>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link
            href="/sign-in"
            className="rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium transition hover:border-primary-ui hover:text-primary-ui sm:px-3 sm:text-sm"
          >
            Giriş yap
          </Link>
          <Link
            href="/sign-up"
            className="rounded-lg bg-primary-ui px-2.5 py-1.5 text-xs font-medium text-white transition hover:bg-primary-hover sm:px-3 sm:text-sm"
          >
            Hesap aç
          </Link>
        </div>
      </SignedOut>
      <SignedIn>
        <UserButton
          afterSignOutUrl="/"
          appearance={{
            elements: {
              avatarBox: "h-8 w-8",
            },
          }}
        />
      </SignedIn>
    </>
  );
}
