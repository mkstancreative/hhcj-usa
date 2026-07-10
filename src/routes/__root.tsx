import React, { Suspense } from 'react';
import {
  createRootRoute,
  Outlet,
  ScrollRestoration,
} from '@tanstack/react-router';
import { Header } from '@/components/layout/header';
import { Footer } from '@/features/landing/components/footer';
import { Provider } from '@/components/ui/provider';
import { JsonLd } from '@/components/seo/json-ld';
import { organizationJsonLd, websiteJsonLd } from '@/lib/seo';

const TanStackRouterDevtools = import.meta.env.PROD
  ? () => null
  : React.lazy(() =>
      import('@tanstack/router-devtools').then((res) => ({
        default: res.TanStackRouterDevtools,
      })),
    );

export const Route = createRootRoute({
  component: () => (
    <Provider>
      <div className="antialiased font-sans min-h-screen flex flex-col">
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <Header />
        <main className="grow min-h-screen">
          <Outlet />
        </main>
        <Footer />
        <ScrollRestoration />
        <Suspense fallback={null}>
          <TanStackRouterDevtools />
        </Suspense>
      </div>
    </Provider>
  ),
});
