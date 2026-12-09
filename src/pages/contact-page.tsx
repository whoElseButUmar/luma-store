import { useState } from 'react';
import { Mail, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/features/language/language-context';

type ContactForm = {
  name: string;
  email: string;
  message: string;
};

const emptyForm: ContactForm = {
  name: '',
  email: '',
  message: '',
};

export function ContactPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState<ContactForm>(emptyForm);
  const [isSent, setIsSent] = useState(false);

  function updateField(field: keyof ContactForm, value: string) {
    setForm((currentForm) => {
      return {
        ...currentForm,
        [field]: value,
      };
    });
  }

  return (
    <div className="pb-20 md:pb-28">
      <section className="border-b border-black/5 bg-[#faf9f7]">
        <div className="container-page py-14 md:py-20">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
            Contact
          </p>
          <h1 className="mt-4 text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#111111] sm:text-[56px]">
            We’re here to help.
          </h1>
          <p className="mt-5 max-w-[560px] text-base leading-8 text-[#666666]">
            Have a question about an order, a product, or anything else? Send us a message and we’ll get back to you.
          </p>
        </div>
      </section>

      <div className="container-page grid gap-12 pt-10 md:pt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#f6f5f3]">
                <Mail className="h-5 w-5 text-[#111111]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#111111]">{t('contact.email')}</p>
                <p className="mt-2 text-sm leading-7 text-[#666666]">hello@luma.store</p>
                <p className="text-sm leading-7 text-[#666666]">{t('contact.emailText')}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#f6f5f3]">
                <Clock className="h-5 w-5 text-[#111111]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#111111]">{t('contact.hours')}</p>
                <p className="mt-2 text-sm leading-7 text-[#666666]">{t('contact.hoursWeek')}</p>
                <p className="text-sm leading-7 text-[#666666]">{t('contact.hoursSat')}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#f6f5f3]">
                <MapPin className="h-5 w-5 text-[#111111]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#111111]">{t('contact.location')}</p>
                <p className="mt-2 text-sm leading-7 text-[#666666]">{t('contact.locationCity')}</p>
                <p className="text-sm leading-7 text-[#666666]">{t('contact.locationText')}</p>
              </div>
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-[28px] bg-[#f6f5f3]">
            <img
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80"
              alt="Minimal clothing rack"
              className="h-[320px] w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        <div className="rounded-[28px] bg-[#faf9f7] p-6 sm:p-8">
          {isSent ? (
            <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
              <p className="text-2xl font-semibold tracking-[-0.02em] text-[#111111]">
                Message sent.
              </p>
              <p className="mt-3 max-w-[340px] text-sm leading-7 text-[#666666]">
                Thanks for reaching out. This is a demo form, but in a real store your message would be delivered to our team.
              </p>
              <Button
                className="mt-8 rounded-full px-8"
                variant="outline"
                onClick={() => {
                  setForm(emptyForm);
                  setIsSent(false);
                }}
              >
                Send another message
              </Button>
            </div>
          ) : (
            <form
              className="space-y-5"
              onSubmit={(event) => {
                event.preventDefault();
                setIsSent(true);
              }}
            >
              <div className="grid gap-2">
                <Label htmlFor="name">{t('contact.name')}</Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(event) => {
                    updateField('name', event.target.value);
                  }}
                  placeholder={t('contact.yourName')}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="contactEmail">{t('contact.email')}</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={form.email}
                  onChange={(event) => {
                    updateField('email', event.target.value);
                  }}
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="message">{t('contact.message')}</Label>
                <textarea
                  id="message"
                  value={form.message}
                  onChange={(event) => {
                    updateField('message', event.target.value);
                  }}
                  placeholder={t('contact.howCanWeHelp')}
                  required
                  rows={6}
                  className="w-full rounded-3xl border border-[hsl(var(--input))] bg-white px-4 py-3 text-sm text-[#111111] outline-none transition-colors placeholder:text-[#888888] focus:border-[#111111] focus:ring-1 focus:ring-[#111111]"
                />
              </div>
              <Button type="submit" size="lg" className="rounded-full px-8">
                Send message
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
