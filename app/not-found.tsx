import React from 'react';
import Link from 'next/link';

export default function RootNotFound() {
  return (
    <html lang="en" dir="ltr">
      <body className="flex min-h-screen items-center justify-center bg-[#FFFFFF] px-6 text-[#111111] font-sans">
        <div className="max-w-md text-center space-y-4">
          <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#2F7D00]">
            404
          </p>
          <h1 className="text-3xl font-medium">Page not found</h1>
          <p className="text-sm text-[#5C5C5C]">
            The requested page could not be located.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#111111] px-7 py-3 text-sm font-medium text-[#FFFFFF]"
            >
              Return home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
