import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowUpRight,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { buildContactEnquiryMessage, buildWhatsAppUrl } from '../../utils/whatsapp';
import { useToast } from '../ui/ToastProvider';
import { SectionHeading } from '../common/SectionHeading';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(80),
  phone: z
    .string()
    .trim()
    .min(8, 'Please enter a valid phone number')
    .max(20),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address')
    .optional()
    .or(z.literal('')),
  eventDate: z.string().optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Tell us a little about your event (at least 10 characters)')
    .max(1000),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactSection() {
  const { contact } = siteConfig;
  const { showToast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (values: ContactFormValues) => {
    const message = buildContactEnquiryMessage(values);
    const url = buildWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast({
      title: 'Opening WhatsApp enquiry',
      description: 'Review and send your message to connect with our team.',
      variant: 'success',
    });
    reset();
  };

  const today = new Date().toLocaleDateString('sv-SE');

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-beige/55 border-t border-beige-deep/70"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Contact info */}
          <div className="lg:col-span-5 space-y-8">
            <SectionHeading
              eyebrow="Get In Touch"
              title="Let us design your"
              italicWord="celebration"
              description="Share your date, venue, and inspiration—we will respond via WhatsApp to arrange your personal consultation."
            />

            <div className="space-y-5 pt-2">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${siteConfig.brandName}, I would like to book a consultation.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group"
              >
                <span className="w-11 h-11 rounded-full bg-ivory border border-beige-deep flex items-center justify-center text-burgundy group-hover:border-gold transition-colors shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-gold font-medium">
                    WhatsApp Enquiry
                  </p>
                  <p className="text-sm text-burgundy mt-0.5 group-hover:underline underline-offset-4">
                    {contact.phoneDisplay || 'Start a WhatsApp conversation'}
                  </p>
                </div>
              </a>

              {contact.phoneHref && (
                <a href={contact.phoneHref} className="flex items-start gap-4 group">
                  <span className="w-11 h-11 rounded-full bg-ivory border border-beige-deep flex items-center justify-center text-burgundy group-hover:border-gold transition-colors shrink-0">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-gold font-medium">
                      Telephone
                    </p>
                    <p className="text-sm text-burgundy mt-0.5">{contact.phoneDisplay}</p>
                  </div>
                </a>
              )}

              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-start gap-4 group"
                >
                  <span className="w-11 h-11 rounded-full bg-ivory border border-beige-deep flex items-center justify-center text-burgundy group-hover:border-gold transition-colors shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-gold font-medium">
                      Email
                    </p>
                    <p className="text-sm text-burgundy mt-0.5">{contact.email}</p>
                  </div>
                </a>
              )}

              {contact.instagramUrl && (
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <span className="w-11 h-11 rounded-full bg-ivory border border-beige-deep flex items-center justify-center text-burgundy group-hover:border-gold transition-colors shrink-0">
                    <Instagram className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-gold font-medium">
                      Instagram
                    </p>
                    <p className="text-sm text-burgundy mt-0.5">
                      {contact.instagramHandle || contact.instagramUrl}
                    </p>
                  </div>
                </a>
              )}

              {contact.address && (
                <div className="flex items-start gap-4">
                  <span className="w-11 h-11 rounded-full bg-ivory border border-beige-deep flex items-center justify-center text-burgundy shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-gold font-medium">
                      Studio
                    </p>
                    <p className="text-sm text-muted mt-0.5 leading-relaxed">
                      {contact.address}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-full bg-ivory border border-beige-deep flex items-center justify-center text-burgundy shrink-0">
                  <Clock className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-gold font-medium">
                    Consultation Hours
                  </p>
                  <ul className="mt-1 space-y-1 text-sm text-muted">
                    {contact.workingHours.map((item) => (
                      <li key={item.days}>
                        <span className="text-ink/85 font-medium">{item.days}:</span>{' '}
                        {item.hours}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="bg-ivory border border-beige-deep p-7 sm:p-10 shadow-[0_14px_40px_rgba(44,20,25,0.05)] space-y-6"
            >
              <div className="pb-4 border-b border-beige-deep/70">
                <h3 className="font-serif text-3xl text-burgundy">Send an Enquiry</h3>
                <p className="text-xs text-muted mt-1">
                  This opens a pre-filled WhatsApp message—no account or payment required.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs uppercase tracking-[0.16em] font-medium text-burgundy mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    {...register('name')}
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-ivory-soft border border-beige-deep focus:border-gold focus:outline-none text-sm text-ink placeholder:text-muted/60"
                  />
                  {errors.name && (
                    <p className="text-xs text-burgundy mt-1.5">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs uppercase tracking-[0.16em] font-medium text-burgundy mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    {...register('phone')}
                    placeholder="+91 ..."
                    className="w-full px-4 py-3 bg-ivory-soft border border-beige-deep focus:border-gold focus:outline-none text-sm text-ink placeholder:text-muted/60"
                  />
                  {errors.phone && (
                    <p className="text-xs text-burgundy mt-1.5">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs uppercase tracking-[0.16em] font-medium text-burgundy mb-2"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    {...register('email')}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-ivory-soft border border-beige-deep focus:border-gold focus:outline-none text-sm text-ink placeholder:text-muted/60"
                  />
                  {errors.email && (
                    <p className="text-xs text-burgundy mt-1.5">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-date"
                    className="block text-xs uppercase tracking-[0.16em] font-medium text-burgundy mb-2"
                  >
                    Event Date (Optional)
                  </label>
                  <input
                    id="contact-date"
                    type="date"
                    min={today}
                    {...register('eventDate')}
                    className="w-full px-4 py-3 bg-ivory-soft border border-beige-deep focus:border-gold focus:outline-none text-sm text-ink"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs uppercase tracking-[0.16em] font-medium text-burgundy mb-2"
                >
                  Tell Us About Your Event *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  {...register('message')}
                  placeholder="Share your venue city, ceremony type, preferred flowers or palette..."
                  className="w-full px-4 py-3 bg-ivory-soft border border-beige-deep focus:border-gold focus:outline-none text-sm text-ink placeholder:text-muted/60 resize-y"
                />
                {errors.message && (
                  <p className="text-xs text-burgundy mt-1.5">{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-burgundy text-ivory px-8 py-3.5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-burgundy-mid transition-colors"
              >
                <span>Send via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>

            {contact.googleMapsEmbedUrl && (
              <div className="mt-8 border border-beige-deep overflow-hidden h-64 bg-beige">
                <iframe
                  title={`${siteConfig.brandName} Studio Location`}
                  src={contact.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
