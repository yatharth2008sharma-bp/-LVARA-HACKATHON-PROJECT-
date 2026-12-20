import { useEffect, useState } from 'react';
import { AccountDrawer } from './components/AccountDrawer';
import { BagDrawer } from './components/BagDrawer';
import { ContactSection } from './components/ContactSection';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { CreationDetailModal } from './components/CreationDetailModal';
import {
  CampaignSection,
  Footer,
  NewsletterSection,
  PhilosophySection,
} from './components/EditorialSections';
import { HeroSection } from './components/HeroSection';
import { HighJewellerySection } from './components/HighJewellerySection';
import { IntroOverlay } from './components/IntroOverlay';
import { Navbar } from './components/Navbar';
import { ScrollStorySection } from './components/ScrollStorySection';
import { SearchOverlay } from './components/SearchOverlay';
import { SignatureCollections } from './components/SignatureCollections';
import { StorySection } from './components/StorySection';
import {
  BagItem,
  CollectionKey,
  JewelleryCreation,
  SavedEnquiry,
} from './data/elvaraData';

const STORAGE_KEYS = {
  bag: 'elvara_bag_v1',
  wishlist: 'elvara_wishlist_v1',
  enquiries: 'elvara_enquiries_v1',
  newsletter: 'elvara_newsletter_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<CollectionKey>('All');
  const [selectedCreation, setSelectedCreation] = useState<JewelleryCreation | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const [bag, setBag] = useState<BagItem[]>(() => readStorage(STORAGE_KEYS.bag, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.wishlist, [])
  );
  const [enquiries, setEnquiries] = useState<SavedEnquiry[]>(() =>
    readStorage(STORAGE_KEYS.enquiries, [])
  );
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() =>
    readStorage(STORAGE_KEYS.newsletter, null)
  );

  const [prefillCollection, setPrefillCollection] = useState<string | undefined>(undefined);
  const [prefillMessage, setPrefillMessage] = useState<string | undefined>(undefined);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bag));
    } catch {
      // Ignore storage quota issues
    }
  }, [bag]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota issues
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.enquiries, JSON.stringify(enquiries));
    } catch {
      // Ignore storage quota issues
    }
  }, [enquiries]);

  useEffect(() => {
    try {
      if (subscribedEmail) {
        window.localStorage.setItem(
          STORAGE_KEYS.newsletter,
          JSON.stringify(subscribedEmail)
        );
      }
    } catch {
      // Ignore storage quota issues
    }
  }, [subscribedEmail]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const showToast = (msg: string) => setToast(msg);

  const handleSelectCollection = (category: Exclude<CollectionKey, 'All'>) => {
    setActiveFilter(category);
    const el = document.getElementById('high-jewellery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleWishlist = (id: string) => {
    setWishlist((prev) => {
      if (prev.includes(id)) {
        showToast('Removed from your saved pieces.');
        return prev.filter((item) => item !== id);
      }
      showToast('Saved to your Client Salon.');
      return [...prev, id];
    });
  };

  const handleAddToBag = (creation: JewelleryCreation, size: string) => {
    setBag((prev) => {
      const existing = prev.find(
        (entry) => entry.creationId === creation.id && entry.size === size
      );
      if (existing) {
        return prev.map((entry) =>
          entry.creationId === creation.id && entry.size === size
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { creationId: creation.id, size, quantity: 1 }];
    });
    setSelectedCreation(null);
    setBagOpen(true);
    showToast(`${creation.name} added to your bag.`);
  };

  const handleQuickAdd = (creation: JewelleryCreation) => {
    const defaultSize = creation.sizes[Math.min(1, creation.sizes.length - 1)] || creation.sizes[0];
    handleAddToBag(creation, defaultSize);
  };

  const handleUpdateQty = (creationId: string, size: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((entry) =>
          entry.creationId === creationId && entry.size === size
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveBagItem = (creationId: string, size: string) => {
    setBag((prev) =>
      prev.filter((entry) => !(entry.creationId === creationId && entry.size === size))
    );
  };

  const handleRequestViewing = (creation: JewelleryCreation, size: string) => {
    setPrefillCollection(creation.category);
    setPrefillMessage(
      `I would like to arrange a private salon viewing for ${creation.name} (${creation.reference}, ${creation.sizeLabel}: ${size}).`
    );
    setSelectedCreation(null);
    setTimeout(() => {
      const el = document.getElementById('contact');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleSaveEnquiry = (enquiry: SavedEnquiry) => {
    setEnquiries((prev) => [enquiry, ...prev]);
    showToast('Your private enquiry has been recorded.');
  };

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-surface text-body-text font-body overflow-x-hidden">
      <IntroOverlay />
      <Navbar
        bagCount={bagCount}
        wishlistCount={wishlist.length}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenBag={() => setBagOpen(true)}
      />

      <main>
        <HeroSection />
        <StorySection />
        <SignatureCollections onSelectCollection={handleSelectCollection} />
        <HighJewellerySection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          wishlistIds={wishlist}
          onToggleWishlist={handleToggleWishlist}
          onOpenCreation={setSelectedCreation}
          onQuickAdd={handleQuickAdd}
        />
        <ScrollStorySection />
        <CraftsmanshipSection />
        <CampaignSection />
        <PhilosophySection />
        <ContactSection
          prefillCollection={prefillCollection}
          prefillMessage={prefillMessage}
          onSaveEnquiry={handleSaveEnquiry}
        />
        <NewsletterSection
          subscribedEmail={subscribedEmail}
          onSubscribe={(email) => {
            setSubscribedEmail(email);
            showToast('Welcome to the world of ÉLVARA.');
          }}
        />
      </main>

      <Footer />

      {/* Interactive Overlays & Drawers */}
      <CreationDetailModal
        creation={selectedCreation}
        saved={selectedCreation ? wishlist.includes(selectedCreation.id) : false}
        onClose={() => setSelectedCreation(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={handleAddToBag}
        onRequestViewing={handleRequestViewing}
      />

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectCreation={setSelectedCreation}
        onSelectCollection={handleSelectCollection}
      />

      <BagDrawer
        open={bagOpen}
        items={bag}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveBagItem}
        onClearBag={() => setBag([])}
      />

      <AccountDrawer
        open={accountOpen}
        wishlistIds={wishlist}
        enquiries={enquiries}
        onClose={() => setAccountOpen(false)}
        onRemoveWishlist={handleToggleWishlist}
        onInspectCreation={setSelectedCreation}
      />

      {/* Subtle Toast Confirmation */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[90] px-5 py-3.5 bg-deep-plum text-pearl-white border border-champagne-gold rounded-sm shadow-lg animate-modal-up font-body text-body-sm"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
