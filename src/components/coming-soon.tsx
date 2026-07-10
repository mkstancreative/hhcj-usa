import { Container } from './layout/container';

interface ComingSoonProps {
  title: string;
  subtitle?: string;
}

/**
 * Reusable Coming Soon component for placeholder pages
 */
export function ComingSoon({ title, subtitle }: ComingSoonProps) {
  return (
    <section className="py-32 bg-secondary/10">
      <Container>
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl mb-6">{title}</h1>
          {subtitle && (
            <p className="text-xl text-muted-foreground mb-8">{subtitle}</p>
          )}
          <div className="inline-block px-6 py-3 bg-primary/10 rounded-full">
            <p className="text-primary font-medium">Coming Soon</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
