'use client';

import { ClerkProvider, useAuth } from '@clerk/nextjs';
import type { ReactNode } from 'react';
import { ConvexReactClient } from 'convex/react';
import { ConvexProviderWithClerk } from 'convex/react-clerk';
import Header from './_components/Header';

const convex = new ConvexReactClient(
  process.env.NEXT_PUBLIC_CONVEX_URL!
);

export function Provider({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <ClerkProvider
      afterSignOutUrl="/"
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
    >
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        <Header />
        {children}
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
}

export default Provider;