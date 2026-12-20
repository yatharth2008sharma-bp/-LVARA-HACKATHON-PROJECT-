import { ArrowRight } from 'lucide-react';
import {
  CollectionKey,
  SIGNATURE_COLLECTIONS,
  SignatureCollection,
} from '../data/elvaraData';
import { useReveal } from '../hooks/useReveal';
import { ElvaraImage } from './ElvaraImage';

interface SignatureCollectionsProps {
  onSelectCollection: (category: Exclude<CollectionKey, 'All'>) => void;
}

function CollectionCta({
  label,
  onClick,
  tone = 'royal',
}: {
  label: string;
  onClick: () => void;
  tone?: 'royal' | 'deep';
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex items-center gap-3 font-label text-label-lg uppercase transition-colors duration-200 cursor-pointer w-fit focus-visible:outline-2 focus-visible:outline-champagne-gold focus-visible:outline-offset-4 ${
        tone === 'deep'
          ? 'text-deep-plum hover:text-royal-plum'
          : 'text-royal-plum hover:text-deep-plum'
      }`}
    >
      <span className="nav-link-elvara">{label}</span>
      <ArrowRight
        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
        strokeWidth={1.6}
        aria-hidden="true"
      />
    </button>
  );
}

function RingEditCard({
  item,
  onSelect,
}: {
  item: SignatureCollection;
  onSelect: () => void;
}) {
  const { ref, visible } = useReveal<HTMLElement>();
  return (
    <article
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center elvara-reveal ${
        visible ? 'is-visible' : ''
      }`}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-label={`View ${item.title}`}
        className="lg:col-span-7 overflow-hidden bg-soft-lavender group cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-champagne-gold"
      >
        <div className="aspect-[4/5] w-full overflow-hidden">
          <ElvaraImage
            src={item.image}
            alt={item.alt}
            className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
        </div>
      </button>
      <div className="lg:col-span-5 lg:pl-8 flex flex-col gap-6">
        <span className="font-label text-label-lg uppercase text-royal-plum">
          {item.index}
        </span>
        <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-plum">
          {item.title}
        </h3>
        <p className="font-body text-body-lg text-body-text max-w-md text-pretty">
          {item.description}
        </p>
        <div className="w-12 h-px bg-champagne-gold" aria-hidden="true" />
        <CollectionCta label={item.ctaLabel} onClick={onSelect} />
      </div>
    </article>
  );
}

function NecklaceStoriesCard({
  item,
  onSelect,
}: {
  item: SignatureCollection;
  onSelect: () => void;
}) {
  const { ref, visible } = useReveal<HTMLElement>();
  return (
    <article
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end elvara-reveal ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="lg:col-span-5 lg:order-1 order-2 bg-pearl-white border border-lavender p-8 lg:p-10 flex flex-col gap-6">
        <span className="font-label text-label-lg uppercase text-royal-plum">
          {item.index}
        </span>
        <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-plum">
          {item.title}
        </h3>
        <p className="font-body text-body-lg text-body-text text-pretty">
          {item.description}
        </p>
        <div className="pt-2">
          <CollectionCta label={item.ctaLabel} onClick={onSelect} />
        </div>
      </div>
      <button
        type="button"
        onClick={onSelect}
        aria-label={`View ${item.title}`}
        className="lg:col-span-6 lg:col-start-7 lg:order-2 order-1 overflow-hidden bg-soft-lavender group cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-champagne-gold"
      >
        <div className="aspect-[3/4] w-full overflow-hidden">
          <ElvaraImage
            src={item.image}
            alt={item.alt}
            className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
        </div>
      </button>
    </article>
  );
}

function EarringCollectionCard({
  item,
  onSelect,
}: {
  item: SignatureCollection;
  onSelect: () => void;
}) {
  const { ref, visible } = useReveal<HTMLElement>();
  return (
    <article
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center elvara-reveal ${
        visible ? 'is-visible' : ''
      }`}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-label={`View ${item.title}`}
        className="lg:col-span-5 lg:col-start-2 overflow-hidden group border border-lavender p-3 bg-pearl-white cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-champagne-gold"
      >
        <div className="aspect-[3/4] w-full overflow-hidden bg-soft-lavender">
          <ElvaraImage
            src={item.image}
            alt={item.alt}
            className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
        </div>
      </button>
      <div className="lg:col-span-5 lg:col-start-8 flex flex-col gap-6 border-l border-champagne-gold pl-8">
        <span className="font-label text-label-lg uppercase text-royal-plum">
          {item.index}
        </span>
        <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-plum">
          {item.title}
        </h3>
        <p className="font-body text-body-lg text-body-text text-pretty">
          {item.description}
        </p>
        <CollectionCta label={item.ctaLabel} onClick={onSelect} />
      </div>
    </article>
  );
}

function BraceletCollectionCard({
  item,
  onSelect,
}: {
  item: SignatureCollection;
  onSelect: () => void;
}) {
  const { ref, visible } = useReveal<HTMLElement>();
  return (
    <article
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-soft-lavender p-6 lg:p-10 border border-lavender elvara-reveal ${
        visible ? 'is-visible' : ''
      }`}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-label={`View ${item.title}`}
        className="lg:col-span-8 overflow-hidden group cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-champagne-gold"
      >
        <div className="aspect-[16/10] w-full overflow-hidden bg-lavender/40">
          <ElvaraImage
            src={item.image}
            alt={item.alt}
            className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
        </div>
      </button>
      <div className="lg:col-span-4 flex flex-col gap-6">
        <span className="font-label text-label-lg uppercase text-royal-plum">
          {item.index}
        </span>
        <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-plum">
          {item.title}
        </h3>
        <p className="font-body text-body-lg text-body-text text-pretty">
          {item.description}
        </p>
        <div className="w-12 h-px bg-champagne-gold" aria-hidden="true" />
        <CollectionCta label={item.ctaLabel} onClick={onSelect} tone="deep" />
      </div>
    </article>
  );
}

export function SignatureCollections({ onSelectCollection }: SignatureCollectionsProps) {
  const headerReveal = useReveal<HTMLDivElement>();
  const [rings, necklaces, earrings, bracelets] = SIGNATURE_COLLECTIONS;

  return (
    <section id="collections" className="bg-surface py-20 lg:py-section-lg">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div
          ref={headerReveal.ref}
          className={`flex flex-col md:flex-row md:items-end justify-between gap-8 pb-14 lg:pb-16 border-b border-lavender elvara-reveal ${
            headerReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col gap-4">
            <span className="font-label text-label-lg uppercase text-royal-plum">
              Curated Expressions
            </span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-deep-plum">
              The Signature Collections
            </h2>
          </div>
          <p className="font-body text-body-lg text-body-text max-w-sm text-pretty">
            Discover the beauty of carefully curated expressions.
          </p>
        </div>

        <div className="pt-16 lg:pt-20 flex flex-col gap-20 lg:gap-28">
          <RingEditCard
            item={rings}
            onSelect={() => onSelectCollection(rings.category)}
          />
          <NecklaceStoriesCard
            item={necklaces}
            onSelect={() => onSelectCollection(necklaces.category)}
          />
          <EarringCollectionCard
            item={earrings}
            onSelect={() => onSelectCollection(earrings.category)}
          />
          <BraceletCollectionCard
            item={bracelets}
            onSelect={() => onSelectCollection(bracelets.category)}
          />
        </div>
      </div>
    </section>
  );
}
