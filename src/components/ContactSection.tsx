import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MEDIA, SavedEnquiry } from '../data/elvaraData';
import { ElvaraImage } from './ElvaraImage';

interface ContactSectionProps {
  prefillCollection?: string;
  prefillMessage?: string;
  onSaveEnquiry: (enquiry: SavedEnquiry) => void;
}

export function ContactSection({
  prefillCollection,
  prefillMessage,
  onSaveEnquiry,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState('General Enquiry');
  const [collection, setCollection] = useState('Rings');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillCollection) {
      setCollection(prefillCollection);
      setEnquiryType('Personal Consultation');
      setSubmitted(false);
    }
    if (prefillMessage) {
      setMessage(prefillMessage);
      setSubmitted(false);
    }
  }, [prefillCollection, prefillMessage]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your full name so our salon ambassador can address you.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide a valid email address for our response.');
      return;
    }
    setError('');
    const record: SavedEnquiry = {
      id: `ENQ-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      enquiryType,
      collection,
      message: message.trim(),
    };
    onSaveEnquiry(record);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setEnquiryType('General Enquiry');
    setCollection('Rings');
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="bg-pearl-white py-20 lg:py-section-lg border-b border-lavender"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT SIDE: Private Consultation Details & Jewellery Photography */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <span className="font-label text-label-lg uppercase text-royal-plum">
                Private Salon &amp; Enquiries
              </span>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-plum">
                Let&apos;s Create Something Timeless.
              </h2>
              <p className="font-body text-body-lg text-body-text text-pretty">
                Every meaningful creation begins with a conversation. Connect with ÉLVARA for
                collection enquiries, personalised assistance and exclusive jewellery
                consultations.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 border-t border-lavender pt-8">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-royal-plum">
                  Email Enquiry
                </span>
                <a
                  href="mailto:concierge@elvara-maison.com"
                  className="font-body text-body-md text-deep-plum hover:text-royal-plum transition-colors w-fit"
                >
                  concierge@elvara-maison.com
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-royal-plum">
                  Phone Consultation
                </span>
                <span className="font-body text-body-md text-deep-plum tabular-nums">
                  +33 1 42 68 55 00 — Private Salon Line
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm uppercase text-royal-plum">
                  Maison Showroom
                </span>
                <span className="font-body text-body-md text-deep-plum">
                  18 Place Vendôme, 75001 Paris
                </span>
              </div>
              <div className="flex items-center gap-8 pt-2">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-royal-plum">
                    Instagram
                  </span>
                  <span className="font-body text-body-sm text-deep-plum">
                    @elvara.maison
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm uppercase text-royal-plum">
                    Pinterest
                  </span>
                  <span className="font-body text-body-sm text-deep-plum">
                    @elvara.maison
                  </span>
                </div>
              </div>
            </div>

            <div className="border border-lavender bg-surface p-3">
              <div className="aspect-[4/3] w-full overflow-hidden bg-soft-lavender">
                <ElvaraImage
                  src={MEDIA.contactSalon}
                  alt="ÉLVARA velvet ring box with diamond solitaire on pale lavender marble"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Exclusive Enquiry Form */}
          <div className="lg:col-span-7 bg-surface border border-lavender p-6 sm:p-8 lg:p-12">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md uppercase text-deep-plum">
                      Full Name
                    </span>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3.5 bg-pearl-white border border-lavender rounded-sm font-body text-body-md text-deep-plum placeholder:text-outline focus:border-champagne-gold focus:outline-none transition-colors"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md uppercase text-deep-plum">
                      Email Address
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3.5 bg-pearl-white border border-lavender rounded-sm font-body text-body-md text-deep-plum placeholder:text-outline focus:border-champagne-gold focus:outline-none transition-colors"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md uppercase text-deep-plum">
                    Phone Number
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+33 1 42 68 55 00"
                    className="w-full px-4 py-3.5 bg-pearl-white border border-lavender rounded-sm font-body text-body-md text-deep-plum placeholder:text-outline focus:border-champagne-gold focus:outline-none transition-colors"
                  />
                </label>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md uppercase text-deep-plum">
                      Enquiry Type
                    </span>
                    <select
                      name="enquiryType"
                      value={enquiryType}
                      onChange={(e) => setEnquiryType(e.target.value)}
                      className="w-full px-4 py-3.5 bg-pearl-white border border-lavender rounded-sm font-body text-body-md text-deep-plum focus:border-champagne-gold focus:outline-none transition-colors"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Collection Enquiry">Collection Enquiry</option>
                      <option value="Custom Jewellery">Custom Jewellery</option>
                      <option value="Personal Consultation">Personal Consultation</option>
                      <option value="Product Information">Product Information</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md uppercase text-deep-plum">
                      Interested Collection
                    </span>
                    <select
                      name="collection"
                      value={collection}
                      onChange={(e) => setCollection(e.target.value)}
                      className="w-full px-4 py-3.5 bg-pearl-white border border-lavender rounded-sm font-body text-body-md text-deep-plum focus:border-champagne-gold focus:outline-none transition-colors"
                    >
                      <option value="Rings">Rings</option>
                      <option value="Necklaces">Necklaces</option>
                      <option value="Earrings">Earrings</option>
                      <option value="Bracelets">Bracelets</option>
                      <option value="High Jewellery">High Jewellery</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md uppercase text-deep-plum">
                    Your Message
                  </span>
                  <textarea
                    name="message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your occasion, preferred creation, or consultation request..."
                    className="w-full px-4 py-3.5 bg-pearl-white border border-lavender rounded-sm font-body text-body-md text-deep-plum placeholder:text-outline focus:border-champagne-gold focus:outline-none transition-colors resize-y"
                  />
                </label>

                {error && (
                  <p role="alert" className="font-body text-body-sm text-error">
                    {error}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 bg-royal-plum text-on-royal-plum border border-champagne-gold rounded-sm uppercase tracking-widest transition-colors duration-200 hover:bg-deep-plum focus-visible:outline-2 focus-visible:outline-champagne-gold cursor-pointer"
                  >
                    <span className="font-label text-label-lg">Send an Enquiry</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-12 px-4 sm:px-6 text-center flex flex-col items-center gap-6 animate-fade-in">
                <CheckCircle2
                  className="w-10 h-10 text-royal-plum"
                  strokeWidth={1.3}
                  aria-hidden="true"
                />
                <h3 className="font-headline text-headline-md text-deep-plum">
                  Your Private Enquiry Is Received.
                </h3>
                <p className="font-body text-body-lg text-body-text max-w-md text-pretty">
                  Thank you, {fullName}. An ÉLVARA salon ambassador will respond to{' '}
                  <span className="text-deep-plum">{email}</span> with personalised guidance
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="font-label text-label-lg uppercase text-royal-plum border-b border-champagne-gold pb-1 hover:text-deep-plum cursor-pointer"
                >
                  Send Another Note
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
