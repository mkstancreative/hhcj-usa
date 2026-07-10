'use client';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Globe2,
  GraduationCap,
  Heart,
  HeartPulse,
  Mail,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { Container } from '@/components/layout/container';
import { GradientText } from '@/components/ui/gradient-text';
import { MotionSection } from '@/components/ui/motion-section';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { fadeInUp, scaleIn, staggerContainer } from '@/lib/animations';

export const paypalDonationUrl =
  import.meta.env.VITE_PAYPAL_DONATION_URL ??
  'https://www.paypal.com/donate/?hosted_button_id=6DM4KH6J9FMDW&sdkMeta=eyJ1cmwiOiJodHRwczovL3d3dy5wYXlwYWxvYmplY3RzLmNvbS9kb25hdGUvc2RrL2RvbmF0ZS1zZGsuanMiLCJhdHRycyI6eyJkYXRhLXVpZCI6InVpZF9wb2t1aW9tbmJnc293cGhpc2F1Z2VianVpb21iamsifX0&targetMeta=eyJ6b2lkVmVyc2lvbiI6IjlfMF81OCIsInRhcmdldCI6IkRPTkFURSIsInNka1ZlcnNpb24iOiIwLjkuMCJ9';

const missionAreas = [
  {
    title: 'Education & Formation',
    description:
      'Help provide school support, formation resources, and opportunities that shape confident young people and future servant leaders.',
    icon: GraduationCap,
  },
  {
    title: 'Healthcare & Compassion',
    description:
      "Support medical outreach, practical relief, and care for vulnerable families through the sisters' day-to-day ministry.",
    icon: HeartPulse,
  },
  {
    title: 'Mission Across Borders',
    description:
      'Extend pastoral outreach and community care in the United States and throughout the places where the congregation serves.',
    icon: Globe2,
  },
];

const givingHighlights = [
  'Secure online giving',
  'One-time or recurring support',
  'Mission-led impact across communities',
];

const givingStats = [
  { value: '90+', label: 'Years of service' },
  { value: '20+', label: 'Countries reached' },
  { value: '100%', label: 'Mission-centered giving' },
];

export function DonatePageContent() {
  return (
    <div className="bg-background">
      <section className="relative overflow-hidden bg-linear-to-br from-primary/10 via-background to-secondary/25 py-16 sm:py-20 lg:py-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/30 to-transparent" />
          <div className="absolute -left-16 top-16 size-48 rounded-full bg-primary/10 blur-3xl sm:size-72" />
          <div className="absolute right-0 top-10 size-56 rounded-full bg-secondary/30 blur-3xl sm:size-80" />
          <div
            className="absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(37,114,222,0.18) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
        </div>

        <Container className="relative">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-3xl"
            >
              <motion.div variants={fadeInUp}>
                <span className="inline-flex min-h-11 items-center rounded-full border border-primary/15 bg-background/70 px-4 py-2 text-xs font-semibold tracking-[0.24em] text-primary uppercase backdrop-blur-sm">
                  Support Our Mission
                </span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="mt-6 font-serif text-4xl leading-tight text-balance sm:text-5xl lg:text-6xl"
              >
                Give with purpose.{' '}
                <GradientText as="span" variant="navy-to-blue">
                  Strengthen lives through every gift.
                </GradientText>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg"
              >
                Your generosity helps the Handmaids of the Holy Child Jesus
                continue works of education, healthcare, pastoral ministry, and
                compassionate outreach in the communities we serve.
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              >
                <Button
                  asChild
                  size="lg"
                  className="min-h-12 rounded-full px-6 shadow-lg shadow-primary/20"
                >
                  <a href={paypalDonationUrl} target="_blank" rel="noreferrer">
                    Donate Now
                    <ArrowRight data-icon="inline-end" />
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="min-h-12 rounded-full px-6"
                >
                  <a href="#donation-support">Questions About Giving?</a>
                </Button>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3"
              >
                {givingStats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-primary/10 bg-background/75 p-5 backdrop-blur-sm"
                  >
                    <p className="text-3xl font-semibold tracking-tight text-foreground">
                      {item.value}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={scaleIn}
              className="relative"
            >
              <div className="absolute inset-x-8 bottom-0 h-16 rounded-full bg-primary/20 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] bg-gradient-primary p-px shadow-[0_24px_80px_rgba(37,114,222,0.18)]">
                <div className="relative rounded-[calc(2rem-1px)] bg-[#0f1836] px-6 py-7 text-white sm:px-8 sm:py-9">
                  <div className="absolute -right-16 -top-16 size-40 rounded-full bg-white/10 blur-3xl" />
                  <div className="absolute bottom-8 right-8 size-24 rounded-full border border-white/10" />

                  <div className="relative">
                    <div className="flex items-center gap-3">
                      <div className="flex size-11 items-center justify-center rounded-2xl bg-white/12">
                        <Heart className="size-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold tracking-[0.2em] text-white/65 uppercase">
                          Giving Portal
                        </p>
                        <p className="mt-1 text-lg font-medium">
                          Simple, secure, and mission-first
                        </p>
                      </div>
                    </div>

                    <blockquote className="mt-8 text-2xl leading-relaxed font-serif text-white sm:text-3xl">
                      &quot;Your life and action all through the day should
                      reflect God&apos;s presence in you.&quot;
                    </blockquote>

                    <div className="mt-8 flex flex-wrap gap-3">
                      {givingHighlights.map((item) => (
                        <span
                          key={item}
                          className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm text-white/90"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 rounded-3xl border border-white/12 bg-white/8 p-5 backdrop-blur-sm">
                      <div className="flex items-start gap-3">
                        <ShieldCheck className="mt-0.5 size-5 text-white/90" />
                        <div>
                          <p className="font-medium text-white">
                            You will be redirected to PayPal to complete your
                            gift securely.
                          </p>
                          <p className="mt-2 text-sm leading-6 text-white/70">
                            Thank you for partnering with us to sustain works of
                            faith, compassion, and service.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <MotionSection
            className="mx-auto max-w-3xl text-center"
            variant="fadeUp"
          >
            <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase">
              Where Your Support Goes
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl">
              A giving experience that reflects the care behind the mission
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              Every contribution helps sustain practical, faith-filled service
              where it is needed most.
            </p>
          </MotionSection>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            {missionAreas.map((area) => {
              const Icon = area.icon;

              return (
                <motion.div key={area.title} variants={fadeInUp}>
                  <Card className="h-full rounded-[1.75rem] border-primary/10 bg-background/80 py-0 shadow-lg shadow-primary/5 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
                    <CardHeader className="px-6 pt-6">
                      <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Icon className="size-6" />
                      </div>
                      <CardTitle className="font-serif text-2xl">
                        {area.title}
                      </CardTitle>
                      <CardDescription className="text-base leading-7">
                        {area.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="px-6 pb-6">
                      <div className="rounded-2xl bg-secondary/30 p-4 text-sm leading-6 text-foreground/80">
                        Thoughtful giving helps us remain present, responsive,
                        and rooted in community.
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <MotionSection
              className="rounded-[2rem] bg-linear-to-br from-[#f7fbff] via-white to-[#eef4ff] p-8 shadow-lg shadow-primary/5 sm:p-10"
              variant="fadeLeft"
            >
              <p className="text-sm font-medium tracking-[0.2em] text-primary uppercase">
                Why It Matters
              </p>
              <h3 className="mt-4 font-serif text-3xl sm:text-4xl">
                Your gift helps us stay close to people, not just programs.
              </h3>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
                We believe generosity is most powerful when it creates presence:
                in classrooms, in homes, in times of illness, and in moments
                when hope needs a faithful companion.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  'Prayerful service',
                  'Human dignity',
                  'Lasting accompaniment',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-primary/10 bg-background/90 px-4 py-4 text-sm font-medium text-foreground/80"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </MotionSection>

            <MotionSection variant="fadeRight">
              <Card className="h-full rounded-[2rem] border-primary/10 py-0 shadow-lg shadow-primary/5">
                <CardHeader className="px-6 pt-6">
                  <div className="flex items-center gap-3">
                    <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <ShieldCheck className="size-5" />
                    </div>
                    <div>
                      <CardTitle className="font-serif text-2xl">
                        Need help before you donate?
                      </CardTitle>
                      <CardDescription className="mt-1 text-base leading-7">
                        We&apos;re happy to answer questions about giving,
                        acknowledgements, or the mission areas you&apos;d like
                        to support.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent id="donation-support" className="px-6 pb-6">
                  <div className="flex flex-col gap-4 rounded-3xl bg-secondary/25 p-5">
                    <a
                      href="mailto:hhcjusam@gmail.com"
                      className="flex min-h-11 items-center gap-3 rounded-2xl bg-background px-4 py-3 text-sm font-medium transition-colors hover:text-primary"
                    >
                      <Mail className="size-4 text-primary" />
                      hhcjusam@gmail.com
                    </a>
                    <a
                      href="tel:2816920098"
                      className="flex min-h-11 items-center gap-3 rounded-2xl bg-background px-4 py-3 text-sm font-medium transition-colors hover:text-primary"
                    >
                      <Phone className="size-4 text-primary" />
                      281-692-0098
                    </a>
                  </div>

                  <Button asChild className="mt-6 w-full min-h-12 rounded-full">
                    <a
                      href={paypalDonationUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Continue to PayPal
                      <ArrowRight data-icon="inline-end" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </MotionSection>
          </div>
        </Container>
      </section>
    </div>
  );
}
