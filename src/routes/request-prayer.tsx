import { PageMetadata } from '@/components/seo/page-metadata';
import { createFileRoute } from '@tanstack/react-router';
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Heart } from 'lucide-react';
import { useState } from 'react';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  phone: z.string().min(10, {
    message: 'Please enter a valid phone number.',
  }),
  city: z.string().min(2, {
    message: 'City must be at least 2 characters.',
  }),
  purpose: z.string().min(1, {
    message: 'Please select a purpose.',
  }),
  prayerRequest: z.string().optional(),
});

/**
 * Prayer Request page
 */
function PrayerRequestPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      city: '',
      purpose: '',
      prayerRequest: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate form submission
    console.log(values);
    setTimeout(() => {
      setIsSubmitting(false);
      alert(
        'Thank you for your prayer request. We will keep you in our prayers.',
      );
      form.reset();
    }, 1000);
  }

  return (
    <>
      <PageMetadata title="Prayer Requests" description="Submit a prayer request to the Handmaids of the Holy Child Jesus USA Province and let our sisters pray with you and for you." />
      {/* Hero Section */}
      <section className="py-20 bg-linear-to-br from-primary/10 via-secondary/20 to-background">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Heart className="w-8 h-8 text-primary" />
              </div>
            </div>
            <p className="text-sm font-medium text-black mb-3 tracking-wide uppercase">
              We Pray For You
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6">
              Prayer Request
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Submit your prayer intentions and our sisters will pray for you.
              No request is too small or too great for God&apos;s love.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Prayer Request Form */}
      <section className="py-20 bg-background">
        <Container size="narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-secondary/20 p-8 md:p-12 rounded-3xl">
              <div className="mb-8 text-center">
                <h2 className="font-serif text-3xl mb-4">
                  Share Your Prayer Request
                </h2>
                <p className="text-muted-foreground">
                  Fill out the form below and our community will lift your
                  intentions in prayer.
                </p>
              </div>

              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Your full name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email *</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="your.email@example.com"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone *</FormLabel>
                          <FormControl>
                            <Input
                              type="tel"
                              placeholder="(123) 456-7890"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>City *</FormLabel>
                          <FormControl>
                            <Input placeholder="Your city" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="purpose"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Purpose *</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a purpose" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="general">
                                General enquiry
                              </SelectItem>
                              <SelectItem value="prayer">
                                Prayer request
                              </SelectItem>
                              <SelectItem value="feedback">Feedback</SelectItem>
                              <SelectItem value="volunteer">
                                Serve / Volunteer opportunity
                              </SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="prayerRequest"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Prayer Request (Optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Please share your prayer intentions here. Your request will be held in confidence."
                            className="min-h-[150px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="pt-4">
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full rounded-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Prayer Request'}
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Encouragement Section */}
      <section className="py-20 bg-muted">
        <Container size="narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="p-8 bg-background rounded-3xl border-2 border-primary/20">
              <p className="text-2xl font-serif text-primary mb-4 italic">
                &quot;Ask and it will be given to you; seek and you will find;
                knock and the door will be opened to you.&quot;
              </p>
              <p className="text-muted-foreground">Matthew 7:7</p>
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  );
}

export const Route = createFileRoute('/request-prayer')({
  component: PrayerRequestPage,
});
