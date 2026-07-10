import { createFileRoute, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/about/contact')({
  beforeLoad: () => {
    throw redirect({ to: '/contact' });
  },
  component: () => null,
});
