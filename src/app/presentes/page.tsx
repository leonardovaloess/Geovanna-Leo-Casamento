'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

// Gift categories and items
const giftCategories = [
  { id: 'all', name: 'Todos' },
  { id: 'cozinha', name: 'Cozinha' },
  { id: 'casa', name: 'Casa' },
  { id: 'quarto', name: 'Quarto' },
  { id: 'experiencias', name: 'Experiências' },
];

interface Gift {
  id: number;
  name: string;
  category: string;
  price: string;
  description: string;
}

const gifts: Gift[] = [
  {
    id: 1,
    name: 'Jogo de Panelas',
    category: 'cozinha',
    price: 'R$ 450,00',
    description: 'Conjunto completo para nossa cozinha',
  },
  {
    id: 2,
    name: 'Cafeteira Expresso',
    category: 'cozinha',
    price: 'R$ 380,00',
    description: 'Para começar as manhãs com energia',
  },
  {
    id: 3,
    name: 'Jogo de Cama King',
    category: 'quarto',
    price: 'R$ 320,00',
    description: 'Lençóis 400 fios de algodão',
  },
  {
    id: 4,
    name: 'Aspirador Robô',
    category: 'casa',
    price: 'R$ 650,00',
    description: 'Limpeza inteligente do lar',
  },
  {
    id: 5,
    name: 'Jantar Romântico',
    category: 'experiencias',
    price: 'R$ 400,00',
    description: 'Uma noite especial para nós',
  },
  {
    id: 6,
    name: 'Air Fryer',
    category: 'cozinha',
    price: 'R$ 280,00',
    description: 'Refeições saudáveis e práticas',
  },
  {
    id: 7,
    name: 'Smart TV 55"',
    category: 'casa',
    price: 'R$ 2.200,00',
    description: 'Para nossas noites de filme',
  },
  {
    id: 8,
    name: 'Jogo de Toalhas',
    category: 'quarto',
    price: 'R$ 180,00',
    description: 'Toalhas macias de algodão',
  },
  {
    id: 9,
    name: 'Lua de Mel',
    category: 'experiencias',
    price: 'R$ 1.500,00',
    description: 'Contribua para nossa viagem dos sonhos',
  },
  {
    id: 10,
    name: 'Liquidificador',
    category: 'cozinha',
    price: 'R$ 220,00',
    description: 'Potente para sucos e vitaminas',
  },
  {
    id: 11,
    name: 'Edredom King',
    category: 'quarto',
    price: 'R$ 350,00',
    description: 'Aconchego para noites frias',
  },
  {
    id: 12,
    name: 'Spa Day',
    category: 'experiencias',
    price: 'R$ 300,00',
    description: 'Um dia de relaxamento para dois',
  },
];

// Header Component for Presentes page
function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm py-3">
      <nav className="w-full max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="font-display text-2xl md:text-3xl">
          <span className="text-[#1a1a1a]">G</span>
          <span className="text-[#c9a959] mx-2">&</span>
          <span className="text-[#1a1a1a]">L</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className="nav-link text-sm font-medium tracking-wider uppercase text-[#1a1a1a]"
          >
            Home
          </Link>
          <Link
            href="/#local"
            className="nav-link text-sm font-medium tracking-wider uppercase text-[#1a1a1a]"
          >
            Local
          </Link>
          <Link
            href="/presentes"
            className="nav-link text-sm font-medium tracking-wider uppercase text-[#c9a959]"
          >
            Presentes
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
          aria-label="Menu"
        >
          <span className={`w-6 h-0.5 bg-[#1a1a1a] transition-all duration-300 origin-center ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-[#1a1a1a] transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-[#1a1a1a] transition-all duration-300 origin-center ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </nav>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{
          height: mobileMenuOpen ? 'auto' : 0,
          opacity: mobileMenuOpen ? 1 : 0
        }}
        transition={{ duration: 0.3 }}
        className="md:hidden bg-white/98 backdrop-blur-md overflow-hidden"
      >
        <div className="px-6 py-4 flex flex-col items-center gap-2">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#1a1a1a] text-sm font-medium tracking-wider uppercase py-3 w-full text-center"
          >
            Home
          </Link>
          <Link
            href="/#local"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#1a1a1a] text-sm font-medium tracking-wider uppercase py-3 w-full text-center"
          >
            Local
          </Link>
          <Link
            href="/presentes"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#c9a959] text-sm font-medium tracking-wider uppercase py-3 w-full text-center"
          >
            Presentes
          </Link>
        </div>
      </motion.div>
    </header>
  );
}

// Hero Section for Gifts page
function GiftsHero() {
  return (
    <section className="pt-28 md:pt-32 pb-12 md:pb-16 bg-[#f5f1eb]">
      <div className="w-full flex flex-col items-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-[#c9a959] mb-4">
            Geovanna & Leonardo
          </p>
          <h1 className="font-display text-section-title text-[#1a1a1a] mb-5">
            Lista de Presentes
          </h1>
          <div className="elegant-divider text-[#c9a959] mb-6">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 6h-2.18c.11-.31.18-.65.18-1 0-1.66-1.34-3-3-3-1.05 0-1.96.54-2.5 1.35l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z"/>
            </svg>
          </div>
          <p className="text-[#6b6b6b] text-base leading-relaxed max-w-xl">
            Sua presença é o nosso maior presente! Mas se desejar nos presentear,
            aqui estão algumas sugestões para começarmos nossa vida a dois.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Image Placeholder Component
function ImagePlaceholder() {
  return (
    <div className="w-full aspect-square bg-[#f5f1eb] rounded-lg flex flex-col items-center justify-center mb-4 group-hover:bg-[#ebe5db] transition-colors duration-300">
      <svg
        className="w-12 h-12 text-[#c9a959]/60 mb-2"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
      <span className="text-xs text-[#6b6b6b]/60 tracking-wide">Foto do produto</span>
    </div>
  );
}

// Gift Card Component
function GiftCard({ gift, index }: { gift: Gift; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.03 }}
      layout
      className="gift-card group"
    >
      <div className="gift-card-content">
        {/* Image Placeholder */}
        <ImagePlaceholder />

        {/* Gift Info */}
        <h3 className="font-display text-lg sm:text-xl text-[#1a1a1a] mb-1.5 sm:mb-2 leading-tight">
          {gift.name}
        </h3>
        <p className="text-xs sm:text-sm text-[#6b6b6b] mb-3 sm:mb-4 leading-relaxed">
          {gift.description}
        </p>

        {/* Price */}
        <p className="text-[#c9a959] font-medium text-base sm:text-lg mb-4 sm:mb-5">
          {gift.price}
        </p>

        {/* CTA Button */}
        <button className="w-full btn-outline-gold text-xs py-2.5 sm:py-3 group-hover:bg-[#c9a959] group-hover:text-white mt-auto">
          Quero Presentear
        </button>
      </div>
    </motion.div>
  );
}

// Gift List Section
function GiftListSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredGifts = selectedCategory === 'all'
    ? gifts
    : gifts.filter(gift => gift.category === selectedCategory);

  return (
    <section className="section-padding bg-white">
      <div className="w-full flex flex-col items-center">
        {/* Category Filters - Centralizados */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-10 px-6"
        >
          {giftCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`category-btn ${
                selectedCategory === category.id
                  ? 'category-btn-active'
                  : 'category-btn-inactive'
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Gift Grid - Cards lado a lado */}
        <motion.div
          layout
          className="w-full max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredGifts.map((gift, index) => (
              <GiftCard key={gift.id} gift={gift} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 w-full max-w-2xl px-6"
        >
          <div className="info-box text-center">
            <svg className="w-10 h-10 sm:w-12 sm:h-12 text-[#c9a959] mx-auto mb-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            <h3 className="font-display text-2xl md:text-3xl text-[#1a1a1a] mb-4">
              Dúvidas ou Sugestões?
            </h3>
            <p className="text-[#6b6b6b] text-base leading-relaxed mb-6">
              Se tiver alguma dúvida sobre a lista de presentes ou preferir nos
              presentear de outra forma, entre em contato conosco. Ficaremos
              felizes em ajudar!
            </p>
            <a
              href="mailto:contato@example.com"
              className="btn-gold inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Fale Conosco
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// PIX Section
function PixSection() {
  const [copied, setCopied] = useState(false);
  const pixKey = 'seupix@email.com';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="section-padding bg-[#1a1a1a] text-white">
      <div className="w-full flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center"
        >
          <p className="text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[#c9a959] mb-3">
            Contribuição via
          </p>
          <h2 className="font-display text-section-title mb-4 sm:mb-5">
            PIX
          </h2>
          <div className="elegant-divider text-[#c9a959] mb-5 sm:mb-6">
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z"/>
            </svg>
          </div>
          <p className="text-white/80 text-base leading-relaxed mb-8 max-w-lg text-center">
            Se preferir contribuir com qualquer valor para nossa nova vida juntos,
            você pode usar a chave PIX abaixo. Cada contribuição será muito especial
            para nós!
          </p>

          <div className="pix-box w-full max-w-sm mx-auto">
            <p className="text-xs sm:text-sm text-white/60 mb-2 text-center">Chave PIX (E-mail)</p>
            <div className="flex items-center justify-center gap-2 sm:gap-3">
              <span className="text-sm sm:text-base md:text-lg text-[#c9a959] break-all">
                {pixKey}
              </span>
              <button
                onClick={copyToClipboard}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors flex-shrink-0"
                title="Copiar chave PIX"
              >
                {copied ? (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                )}
              </button>
            </div>
            {copied && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-green-400 text-xs sm:text-sm mt-3"
              >
                Chave copiada!
              </motion.p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-[#f5f1eb] py-16">
      <div className="w-full flex flex-col items-center px-6">
        <Link href="/" className="font-display text-4xl inline-block mb-6">
          <span className="text-[#1a1a1a]">G</span>
          <span className="text-[#c9a959] mx-2">&</span>
          <span className="text-[#1a1a1a]">L</span>
        </Link>

        <p className="text-[#6b6b6b] mb-6">
          18 de Julho de 2026
        </p>

        <div className="flex items-center justify-center gap-6 mb-8">
          <Link href="/" className="text-sm text-[#6b6b6b] hover:text-[#c9a959] transition-colors">
            Home
          </Link>
          <span className="text-[#c9a959]">•</span>
          <Link href="/#local" className="text-sm text-[#6b6b6b] hover:text-[#c9a959] transition-colors">
            Local
          </Link>
          <span className="text-[#c9a959]">•</span>
          <Link href="/presentes" className="text-sm text-[#6b6b6b] hover:text-[#c9a959] transition-colors">
            Presentes
          </Link>
        </div>

        <div className="elegant-divider text-[#c9a959] mb-6">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </div>

        <p className="text-sm text-[#6b6b6b]">
          Feito com amor para celebrar nossa união
        </p>
      </div>
    </footer>
  );
}

// Main Presentes Page
export default function PresentesPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <GiftsHero />
      <GiftListSection />
      <PixSection />
      <Footer />
    </main>
  );
}
