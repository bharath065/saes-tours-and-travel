import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, RotateCcw, Send } from 'lucide-react';
import { SEO } from '@/components/common/SEO';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  email: z.string().trim().email('Please enter a valid email'),
  subject: z.string().trim().min(3, 'Please enter a subject'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters'),
});

type ContactValues = z.infer<typeof contactSchema>;

export const ContactPage: React.FC = () => {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setSent(true);
    toast.success('Demo contact form validated — no external email sent.');
  };

  const inputCls =
    'w-full rounded-2xl border border-ivory/15 bg-midnight px-4 py-3 text-sm text-ivory placeholder:text-muted-grey focus:border-gold focus:outline-none';

  return (
    <div className="bg-obsidian pb-20 pt-28 text-ivory">
      <SEO title="Contact SAES Tours & Travels" path="/contact" />

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="border-b border-ivory/10 pb-8">
          <p className="font-tech text-[11px] text-gold">GET IN TOUCH</p>
          <h1 className="mt-2 font-display text-5xl font-bold uppercase text-ivory sm:text-6xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-mist">
            Company address, phone, and WhatsApp values below are clearly marked placeholders pending final client verification.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details Placeholders */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-ivory/10 bg-cinema-card p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl uppercase text-ivory">SAES Tours &amp; Travels</h2>
                <Badge variant="amber">Placeholder Details</Badge>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <span className="block font-medium text-ivory">Registered Office (Placeholder)</span>
                    <span className="text-muted-grey">
                      SAES Travel House, Anna Salai / Nungambakkam, Chennai, Tamil Nadu, India (Pending final address)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <span className="block font-medium text-ivory">Telephone (Placeholder)</span>
                    <span className="text-muted-grey">+91 44 XXXX XXXX (Pending verified line)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <span className="block font-medium text-ivory">WhatsApp Desk (Placeholder)</span>
                    <span className="text-muted-grey">+91 98XXX XXXXX (Pending verified business number)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <span className="block font-medium text-ivory">Email (Placeholder)</span>
                    <span className="text-muted-grey">hello@saestravels.example</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <span className="block font-medium text-ivory">Business Hours</span>
                    <span className="text-gold">Monday – Saturday, 9:30 AM – 6:30 PM IST</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            {sent ? (
              <div className="rounded-3xl border border-gold/30 bg-cinema-card p-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <h2 className="mt-4 font-display text-3xl uppercase text-ivory">
                  Demo Message Validated
                </h2>
                <p className="mt-2 text-sm text-slate-mist">
                  Frontend Demonstration: Your contact form passed validation cleanly. No real email or support ticket was transmitted.
                </p>
                <Button
                  className="mt-6"
                  variant="outline"
                  icon={<RotateCcw className="h-4 w-4" />}
                  onClick={() => {
                    setSent(false);
                    reset();
                  }}
                >
                  Send Another Demo Message
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-4 rounded-3xl border border-ivory/10 bg-cinema-card p-6 sm:p-8"
              >
                <Badge variant="gold">Demo Contact Form — No Real Email Sent</Badge>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cnt-name" className="mb-1.5 block font-tech text-[10px] text-gold">
                      Name *
                    </label>
                    <input id="cnt-name" type="text" className={inputCls} {...register('name')} />
                    {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="cnt-email" className="mb-1.5 block font-tech text-[10px] text-gold">
                      Email *
                    </label>
                    <input id="cnt-email" type="email" className={inputCls} {...register('email')} />
                    {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="cnt-subj" className="mb-1.5 block font-tech text-[10px] text-gold">
                    Subject *
                  </label>
                  <input id="cnt-subj" type="text" className={inputCls} {...register('subject')} />
                  {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject.message}</p>}
                </div>

                <div>
                  <label htmlFor="cnt-msg" className="mb-1.5 block font-tech text-[10px] text-gold">
                    Message *
                  </label>
                  <textarea id="cnt-msg" rows={4} className={inputCls} {...register('message')} />
                  {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message.message}</p>}
                </div>

                <div className="flex gap-3">
                  <Button type="submit" loading={loading} icon={<Send className="h-4 w-4" />}>
                    Send Demo Message
                  </Button>
                  <Button type="button" variant="ghost" onClick={() => reset()}>
                    Reset
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
