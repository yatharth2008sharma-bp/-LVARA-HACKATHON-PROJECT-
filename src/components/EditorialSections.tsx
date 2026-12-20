import { FormEvent, useState } from 'react';
import { MEDIA } from '../data/elvaraData';
import { useReveal } from '../hooks/useReveal';
import { BrandCrest, BrandLogoShowcase } from './BrandMark';
import { ElvaraImage } from './ElvaraImage';

export function CampaignSection() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <section className="relative w-full min-h-[600px] lg:min-h-[760px] bg-deep-plum overflow-hidden flex items-center">
      <div className="absolute inset-0">
        <ElvaraImage
          src={MEDIA.campaignEditorial}
          alt="ÉLVARA High-Fashion Jewellery Campaign in deep plum and royal lavender lighting"
          fallbackTone="dark"
          className="w-full h-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-plum/90 via-royal-plum/55 to-deep-plum/30" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 py-20 lg:py-section-lg">
        <div
          ref={reveal.ref}
          className={`max-w-2xl flex flex-col gap-6 elvara-reveal ${
            reveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-champagne-gold" aria-hidden="true" />
            <span className="font-label text-label-lg uppercase text-lavender">
              Autumn / Eternal Campaign
            </span>
          </div>
          <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-pearl-white">
            An Expression <em className="italic font-normal text-lavender">of You.</em>
          </h2>
          <p className="font-body text-body-lg text-soft-lavender max-w-lg text-pretty">
            Some things are more than beautiful. They become part of your story.
          </p>
        </div>
      </div>
    </section>
  );
}

export function PhilosophySection() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <section className="bg-surface py-20 lg:py-section-lg border-b border-lavender">
      <div
        ref={reveal.ref}
        className={`max-w-3xl mx-auto px-5 sm:px-8 lg:px-12 text-center flex flex-col items-center gap-8 elvara-reveal ${
          reveal.visible ? 'is-visible' : ''
        }`}
      >
        <BrandLogoShowcase className="w-full max-w-[440px] sm:max-w-[540px]" />

        <h2 className="sr-only">ÉLVARA — Where Elegance Becomes Eternal.</h2>

        <p className="font-body text-body-lg text-body-text text-pretty">
          Our philosophy is rooted in the belief that true elegance is never temporary. It lives
          in thoughtful details, meaningful creations and the beauty of individuality.
        </p>
      </div>
    </section>
  );
}

interface NewsletterSectionProps {
  subscribedEmail: string | null;
  onSubscribe: (email: string) => void;
}

export function NewsletterSection({
  subscribedEmail,
  onSubscribe,
}: NewsletterSectionProps) {
  const reveal = useReveal<HTMLDivElement>();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    onSubscribe(email.trim());
    setEmail('');
  };

  return (
    <section className="bg-soft-lavender py-16 lg:py-section-md">
      <div
        ref={reveal.ref}
        className={`max-w-3xl mx-auto px-5 sm:px-8 lg:px-12 text-center flex flex-col items-center gap-6 elvara-reveal ${
          reveal.visible ? 'is-visible' : ''
        }`}
      >
        <span className="font-label text-label-lg uppercase text-royal-plum">
          Private Correspondence
        </span>
        <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-plum">
          A Note from ÉLVARA.
        </h2>
        <p className="font-body text-body-lg text-body-text max-w-xl text-pretty">
          Discover new collections, inspirations and stories from our world of fine jewellery.
        </p>

        {!subscribedEmail ? (
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-xl flex flex-col sm:flex-row gap-3 pt-4"
            noValidate
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address for ÉLVARA newsletter"
              placeholder="Enter your email address"
              className="flex-1 px-5 py-4 bg-pearl-white border border-lavender rounded-sm font-body text-body-md text-deep-plum placeholder:text-outline focus:border-champagne-gold focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center px-7 py-4 bg-royal-plum text-on-royal-plum border border-royal-plum rounded-sm uppercase tracking-widest transition-colors duration-200 hover:bg-deep-plum whitespace-nowrap cursor-pointer"
            >
              <span className="font-label text-label-lg">Join ÉLVARA</span>
            </button>
          </form>
        ) : (
          <p className="font-body text-body-md text-royal-plum pt-2 animate-fade-in">
            Welcome to the world of ÉLVARA. Your invitation for{' '}
            <span className="text-deep-plum font-medium">{subscribedEmail}</span> is confirmed.
          </p>
        )}
        {error && (
          <p role="alert" className="font-body text-body-sm text-error">
            {error}
          </p>
        )}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-deep-plum text-on-deep-plum pt-20 lg:pt-24 pb-12 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-royal-plum">
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3.5">
              <BrandCrest className="w-10 h-10 sm:w-11 sm:h-11" />
              <span className="font-display text-headline-md tracking-[0.16em] text-pearl-white uppercase">
                ÉLVARA
              </span>
            </div>
            <p className="font-label text-label-md uppercase text-lavender">
              Where Elegance Becomes Eternal.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-4">
            <span className="font-label text-label-md uppercase text-lavender">Explore</span>
            <ul className="flex flex-col gap-3 font-body text-body-md text-soft-lavender">
              <li>
                <a href="#hero" className="hover:text-champagne-gold transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-champagne-gold transition-colors">
                  Collections
                </a>
              </li>
              <li>
                <a href="#high-jewellery" className="hover:text-champagne-gold transition-colors">
                  High Jewellery
                </a>
              </li>
              <li>
                <a href="#our-story" className="hover:text-champagne-gold transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#craftsmanship" className="hover:text-champagne-gold transition-colors">
                  Craftsmanship
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col gap-4">
            <span className="font-label text-label-md uppercase text-lavender">Assistance</span>
            <ul className="flex flex-col gap-3 font-body text-body-md text-soft-lavender">
              <li>
                <a href="#contact" className="hover:text-champagne-gold transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-champagne-gold transition-colors">
                  Collection Enquiries
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-champagne-gold transition-colors">
                  Personal Consultation
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-champagne-gold transition-colors">
                  Private Salon
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col gap-4">
            <span className="font-label text-label-md uppercase text-lavender">
              Follow ÉLVARA
            </span>
            <ul className="flex flex-col gap-3 font-body text-body-md text-soft-lavender">
              <li>
                <a href="#contact" className="hover:text-champagne-gold transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-champagne-gold transition-colors">
                  Pinterest
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Official Brand Logo Showcase */}
        <div className="py-12 border-b border-royal-plum flex justify-center">
          <BrandLogoShowcase className="w-full max-w-[340px] sm:max-w-[440px]" />
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-label text-label-sm uppercase text-lavender">
            © 2026 ÉLVARA. All Rights Reserved.
          </p>
          <span className="font-label text-label-sm uppercase text-lavender">
            Haute Joaillerie Maison
          </span>
        </div>
      </div>
    </footer>
  );
}
