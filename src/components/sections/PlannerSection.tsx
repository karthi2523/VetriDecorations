import { SmartImage } from '../common/SmartImage';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, RotateCcw } from 'lucide-react';
import {
  plannerBudgetRanges,
  plannerColorThemes,
  plannerEventTypes,
  plannerStyles,
} from '../../data/planner';
import { galleryItems } from '../../data/gallery';
import type { PlannerFormData } from '../../types';
import { buildPlannerEnquiryMessage, buildWhatsAppUrl } from '../../utils/whatsapp';
import { useToast } from '../ui/ToastProvider';
import { SectionHeading } from '../common/SectionHeading';

const STORAGE_KEY = 'vetri_decor_planner_draft';

const STEPS = [
  'Event Type',
  'Décor Style',
  'Colour Theme',
  'Budget (INR)',
  'Date & Venue',
  'Your Details',
  'Review',
];

const INITIAL_DATA: PlannerFormData = {
  eventType: '',
  decorStyle: '',
  colorTheme: '',
  budgetRange: '',
  eventDate: '',
  location: '',
  guestCount: '',
  inspirationLook: '',
  name: '',
  phone: '',
  email: '',
  notes: '',
};

export function PlannerSection() {
  const { showToast } = useToast();
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<PlannerFormData>(() => {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) return { ...INITIAL_DATA, ...JSON.parse(raw) };
    } catch {
      // ignore storage errors
    }
    return INITIAL_DATA;
  });

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
  }, [data]);

  const update = (patch: Partial<PlannerFormData>) => {
    setError(null);
    setData((prev) => ({ ...prev, ...patch }));
  };

  const today = new Date().toLocaleDateString('sv-SE');

  const validateCurrentStep = (): string | null => {
    if (step === 0 && !data.eventType) return 'Please select an event type to continue.';
    if (step === 1 && !data.decorStyle) return 'Please choose a decoration style.';
    if (step === 2 && !data.colorTheme) return 'Please select a preferred colour theme.';
    if (step === 3 && !data.budgetRange) return 'Please choose an indicative budget range.';
    if (step === 4) {
      if (!data.eventDate) return 'Please choose your event date.';
      if (!data.location.trim()) return 'Please enter your city or venue.';
    }
    if (step === 5) {
      if (data.name.trim().length < 2) return 'Please enter your full name.';
      if (data.phone.trim().length < 8) return 'Please enter a valid contact phone number.';
      if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        return 'Please enter a valid email address or leave it blank.';
      }
    }
    return null;
  };

  const next = () => {
    const message = validateCurrentStep();
    if (message) {
      setError(message);
      return;
    }
    setError(null);
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };

  const back = () => {
    setError(null);
    setStep((s) => Math.max(0, s - 1));
  };

  const handleReset = () => {
    setData(INITIAL_DATA);
    setStep(0);
    setError(null);
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    showToast({ title: 'Planner cleared', variant: 'info' });
  };

  const handleSendWhatsApp = () => {
    const url = buildWhatsAppUrl(buildPlannerEnquiryMessage(data));
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast({
      title: 'Opening WhatsApp summary',
      description: 'Review your décor brief and tap send in WhatsApp.',
      variant: 'success',
    });
  };

  const progressPct = ((step + 1) / STEPS.length) * 100;

  return (
    <section className="py-16 sm:py-24 bg-ivory">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Interactive Wedding Planner"
          title="Design your décor"
          italicWord="step by step"
          description="Share your vision in seven quick steps. Your choices are preserved as you browse and compiled into a ready-to-send WhatsApp brief."
          align="center"
        />

        {/* Progress indicator */}
        <div className="mt-12 mb-8">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-muted mb-3">
            <span>
              Step {step + 1} of {STEPS.length} —{' '}
              <strong className="text-burgundy font-medium">{STEPS[step]}</strong>
            </span>
            <span>{Math.round(progressPct)}%</span>
          </div>
          <div className="h-[3px] w-full bg-beige-deep overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-burgundy via-gold to-gold-light"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <div className="hidden md:flex justify-between mt-3">
            {STEPS.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => idx <= step && setStep(idx)}
                disabled={idx > step}
                className={`text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  idx === step
                    ? 'text-burgundy font-semibold'
                    : idx < step
                      ? 'text-gold hover:text-burgundy cursor-pointer'
                      : 'text-muted/50 cursor-default'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Step container */}
        <div className="bg-ivory-soft border border-beige-deep p-6 sm:p-10 min-h-[400px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* STEP 1: Event Type */}
              {step === 0 && (
                <div>
                  <h3 className="font-serif text-3xl text-burgundy mb-6">
                    Which celebration are we styling?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {plannerEventTypes.map((opt) => {
                      const active = data.eventType === opt.label;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => update({ eventType: opt.label })}
                          className={`group text-left border transition-all overflow-hidden bg-ivory ${
                            active
                              ? 'border-burgundy ring-1 ring-burgundy shadow-md'
                              : 'border-beige-deep hover:border-gold'
                          }`}
                        >
                          {opt.look ? (
                            <div className="aspect-[16/10] overflow-hidden bg-beige">
                              <SmartImage
                                src={opt.look.image}
                                alt={opt.look.alt}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>
                          ) : (
                            <div className="aspect-[16/10] bg-gradient-to-br from-beige to-blush/35 flex items-center justify-center">
                              <span className="font-serif italic text-xl text-burgundy/70">
                                {opt.label.split(' ')[0]}
                              </span>
                            </div>
                          )}
                          <div className="p-4 flex items-start justify-between gap-2">
                            <div>
                              <p className="font-serif text-xl text-burgundy leading-tight">
                                {opt.label}
                              </p>
                              <p className="text-xs text-muted mt-1">{opt.subtitle}</p>
                            </div>
                            {active && (
                              <Check className="w-4 h-4 text-burgundy shrink-0 mt-1" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 2: Decor Style */}
              {step === 1 && (
                <div>
                  <h3 className="font-serif text-3xl text-burgundy mb-6">
                    Choose your preferred décor mood
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {plannerStyles.map((style) => {
                      const active = data.decorStyle === style.label;
                      return (
                        <button
                          key={style.id}
                          type="button"
                          onClick={() => update({ decorStyle: style.label })}
                          className={`group text-left border bg-ivory overflow-hidden transition-all ${
                            active
                              ? 'border-burgundy ring-1 ring-burgundy shadow-md'
                              : 'border-beige-deep hover:border-gold'
                          }`}
                        >
                          <div className="aspect-[16/10] overflow-hidden bg-beige">
                            <SmartImage
                              src={style.look?.image}
                              alt={style.look?.alt ?? style.label}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                          <div className="p-4 flex items-start justify-between gap-2">
                            <div>
                              <p className="font-serif text-2xl text-burgundy">
                                {style.label}
                              </p>
                              <p className="text-xs text-muted mt-1">{style.subtitle}</p>
                            </div>
                            {active && <Check className="w-4 h-4 text-burgundy shrink-0 mt-1" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 3: Colour Theme */}
              {step === 2 && (
                <div>
                  <h3 className="font-serif text-3xl text-burgundy mb-6">
                    Select a preferred colour palette
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {plannerColorThemes.map((theme) => {
                      const active = data.colorTheme === theme.label;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => update({ colorTheme: theme.label })}
                          className={`flex items-center justify-between gap-4 p-5 border bg-ivory text-left transition-all ${
                            active
                              ? 'border-burgundy ring-1 ring-burgundy shadow-md'
                              : 'border-beige-deep hover:border-gold'
                          }`}
                        >
                          <div>
                            <p className="font-serif text-2xl text-burgundy">
                              {theme.label}
                            </p>
                            <div className="flex items-center gap-2 mt-3">
                              {theme.swatches.map((hex) => (
                                <span
                                  key={hex}
                                  className="w-7 h-7 rounded-full border border-beige-deep shadow-xs"
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                            </div>
                          </div>
                          {active && <Check className="w-5 h-5 text-burgundy shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 4: Budget Range */}
              {step === 3 && (
                <div>
                  <h3 className="font-serif text-3xl text-burgundy mb-2">
                    Indicative budget range (INR)
                  </h3>
                  <p className="text-sm text-muted mb-6">
                    Helps us suggest realistic floral volumes, structures, and lighting options.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {plannerBudgetRanges.map((b) => {
                      const active = data.budgetRange === b.label;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => update({ budgetRange: b.label })}
                          className={`p-5 border bg-ivory text-left transition-all ${
                            active
                              ? 'border-burgundy ring-1 ring-burgundy shadow-md'
                              : 'border-beige-deep hover:border-gold'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-serif text-2xl text-burgundy">{b.label}</p>
                            {active && <Check className="w-4 h-4 text-burgundy shrink-0 mt-1" />}
                          </div>
                          <p className="text-xs text-muted mt-1.5">{b.note}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 5: Date & Location */}
              {step === 4 && (
                <div className="space-y-5">
                  <h3 className="font-serif text-3xl text-burgundy">
                    When &amp; where is your event?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="planner-date"
                        className="block text-xs uppercase tracking-[0.16em] font-medium text-burgundy mb-2"
                      >
                        Event Date *
                      </label>
                      <input
                        id="planner-date"
                        type="date"
                        min={today}
                        value={data.eventDate}
                        onChange={(e) => update({ eventDate: e.target.value })}
                        className="w-full px-4 py-3 bg-ivory border border-beige-deep focus:border-gold focus:outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="planner-location"
                        className="block text-xs uppercase tracking-[0.16em] font-medium text-burgundy mb-2"
                      >
                        City or Venue *
                      </label>
                      <input
                        id="planner-location"
                        type="text"
                        value={data.location}
                        onChange={(e) => update({ location: e.target.value })}
                        placeholder="e.g., Chennai / Taj Resort"
                        className="w-full px-4 py-3 bg-ivory border border-beige-deep focus:border-gold focus:outline-none text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="planner-guests"
                        className="block text-xs uppercase tracking-[0.16em] font-medium text-burgundy mb-2"
                      >
                        Estimated Guest Count (Optional)
                      </label>
                      <input
                        id="planner-guests"
                        type="text"
                        value={data.guestCount || ''}
                        onChange={(e) => update({ guestCount: e.target.value })}
                        placeholder="e.g., 250 guests"
                        className="w-full px-4 py-3 bg-ivory border border-beige-deep focus:border-gold focus:outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="planner-look"
                        className="block text-xs uppercase tracking-[0.16em] font-medium text-burgundy mb-2"
                      >
                        Portfolio Inspiration (Optional)
                      </label>
                      <select
                        id="planner-look"
                        value={data.inspirationLook || ''}
                        onChange={(e) => update({ inspirationLook: e.target.value })}
                        className="w-full px-4 py-3 bg-ivory border border-beige-deep focus:border-gold focus:outline-none text-sm"
                      >
                        <option value="">Help me choose</option>
                        {galleryItems.map((item) => (
                          <option key={item.id} value={item.title}>
                            {item.title} ({item.category})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 6: Contact Details */}
              {step === 5 && (
                <div className="space-y-5">
                  <h3 className="font-serif text-3xl text-burgundy">
                    Your contact details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="planner-name"
                        className="block text-xs uppercase tracking-[0.16em] font-medium text-burgundy mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="planner-name"
                        type="text"
                        value={data.name}
                        onChange={(e) => update({ name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 bg-ivory border border-beige-deep focus:border-gold focus:outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="planner-phone"
                        className="block text-xs uppercase tracking-[0.16em] font-medium text-burgundy mb-2"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="planner-phone"
                        type="tel"
                        value={data.phone}
                        onChange={(e) => update({ phone: e.target.value })}
                        placeholder="+91 ..."
                        className="w-full px-4 py-3 bg-ivory border border-beige-deep focus:border-gold focus:outline-none text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="planner-email"
                      className="block text-xs uppercase tracking-[0.16em] font-medium text-burgundy mb-2"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="planner-email"
                      type="email"
                      value={data.email || ''}
                      onChange={(e) => update({ email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 bg-ivory border border-beige-deep focus:border-gold focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="planner-notes"
                      className="block text-xs uppercase tracking-[0.16em] font-medium text-burgundy mb-2"
                    >
                      Special Requests or Notes (Optional)
                    </label>
                    <textarea
                      id="planner-notes"
                      rows={3}
                      value={data.notes || ''}
                      onChange={(e) => update({ notes: e.target.value })}
                      placeholder="Specific rituals, floral preferences, venue restrictions..."
                      className="w-full px-4 py-3 bg-ivory border border-beige-deep focus:border-gold focus:outline-none text-sm resize-y"
                    />
                  </div>
                </div>
              )}

              {/* STEP 7: Review Summary */}
              {step === 6 && (
                <div>
                  <h3 className="font-serif text-3xl text-burgundy">
                    Review your décor brief
                  </h3>
                  <p className="text-sm text-muted mt-1 mb-6">
                    Everything looks ready. Tap below to open WhatsApp with your complete enquiry summary.
                  </p>
                  <div className="bg-ivory border border-beige-deep divide-y divide-beige-deep/70">
                    {[
                      ['Event Type', data.eventType],
                      ['Décor Style', data.decorStyle],
                      ['Colour Theme', data.colorTheme],
                      ['Budget Range', data.budgetRange],
                      ['Event Date', data.eventDate],
                      ['City / Venue', data.location],
                      ['Guests', data.guestCount || 'Not specified'],
                      ['Inspiration Look', data.inspirationLook || 'Help me choose'],
                      ['Contact Name', data.name],
                      ['Phone', data.phone],
                      ['Email', data.email || 'Not provided'],
                      ['Notes', data.notes || 'None'],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="px-5 py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm"
                      >
                        <span className="text-xs uppercase tracking-[0.16em] text-muted">
                          {label}
                        </span>
                        <span className="text-burgundy font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {error && (
            <p
              role="alert"
              className="mt-6 text-sm text-burgundy bg-blush/35 border border-blush-deep px-4 py-2.5"
            >
              {error}
            </p>
          )}

          {/* Navigation Controls */}
          <div className="mt-8 pt-6 border-t border-beige-deep flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={back}
                disabled={step === 0}
                className="inline-flex items-center gap-2 rounded-full border border-beige-deep px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-burgundy hover:border-gold disabled:opacity-40 disabled:pointer-events-none transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-burgundy px-2 py-2 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Start Over</span>
              </button>
            </div>

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={next}
                className="inline-flex items-center gap-2 rounded-full bg-burgundy text-ivory px-7 py-3 text-xs uppercase tracking-[0.16em] font-medium hover:bg-burgundy-mid transition-colors"
              >
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="inline-flex items-center gap-2 rounded-full bg-burgundy text-ivory px-7 py-3 text-xs uppercase tracking-[0.16em] font-medium hover:bg-burgundy-mid transition-colors"
              >
                <span>Send Enquiry via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
