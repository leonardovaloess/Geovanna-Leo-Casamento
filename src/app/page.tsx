'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Wedding date: July 18, 2026
const WEDDING_DATE = new Date('2026-07-18T00:00:00');

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(): TimeLeft {
  const difference = +WEDDING_DATE - +new Date();

  if (difference > 0) {
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  return { days: 0, hours: 0, minutes: 0, seconds: 0 };
}

// Header Component
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <nav className="w-full max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="font-display text-2xl md:text-3xl">
          <span className={`transition-colors duration-300 ${scrolled ? 'text-[#1a1a1a]' : 'text-white'}`}>
            G
          </span>
          <span className="text-[#c9a959] mx-2">&</span>
          <span className={`transition-colors duration-300 ${scrolled ? 'text-[#1a1a1a]' : 'text-white'}`}>
            L
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className={`nav-link text-sm font-medium tracking-wider uppercase transition-colors duration-300 ${
              scrolled ? 'text-[#1a1a1a]' : 'text-white'
            }`}
          >
            Home
          </Link>
          <Link
            href="#local"
            className={`nav-link text-sm font-medium tracking-wider uppercase transition-colors duration-300 ${
              scrolled ? 'text-[#1a1a1a]' : 'text-white'
            }`}
          >
            Local
          </Link>
          <Link
            href="/presentes"
            className={`nav-link text-sm font-medium tracking-wider uppercase transition-colors duration-300 ${
              scrolled ? 'text-[#1a1a1a]' : 'text-white'
            }`}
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
          <span className={`w-6 h-0.5 transition-all duration-300 origin-center ${
            scrolled ? 'bg-[#1a1a1a]' : 'bg-white'
          } ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-6 h-0.5 transition-all duration-300 ${
            scrolled ? 'bg-[#1a1a1a]' : 'bg-white'
          } ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.5 transition-all duration-300 origin-center ${
            scrolled ? 'bg-[#1a1a1a]' : 'bg-white'
          } ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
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
            href="#local"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#1a1a1a] text-sm font-medium tracking-wider uppercase py-3 w-full text-center"
          >
            Local
          </Link>
          <Link
            href="/presentes"
            onClick={() => setMobileMenuOpen(false)}
            className="text-[#1a1a1a] text-sm font-medium tracking-wider uppercase py-3 w-full text-center"
          >
            Presentes
          </Link>
        </div>
      </motion.div>
    </header>
  );
}

// Hero Section
function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/couple-1.jpeg"
          alt="Geovanna e Leonardo"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
        <div className="hero-overlay absolute inset-0"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full w-full flex flex-col items-center justify-center text-center text-white px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-sm tracking-[0.3em] uppercase mb-4 font-light"
        >
          Nós vamos nos casar
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-display text-hero-title font-light mb-6"
        >
          <span>Geovanna</span>
          <span className="text-[#c9a959] mx-4">&</span>
          <span>Leonardo</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="elegant-divider text-[#c9a959] my-6"
        >
          <svg className="w-6 h-6 heart-beat" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-xl tracking-widest font-light"
        >
          18 de Julho de 2026
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="absolute bottom-10 left-0 right-0 flex justify-center"
        >
          <Link href="#countdown" className="flex flex-col items-center gap-2 text-white/80 hover:text-white transition-colors">
            <span className="text-xs tracking-widest uppercase">Role para baixo</span>
            <motion.svg
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </motion.svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// Countdown Section
function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { value: timeLeft.days, label: 'Dias' },
    { value: timeLeft.hours, label: 'Horas' },
    { value: timeLeft.minutes, label: 'Minutos' },
    { value: timeLeft.seconds, label: 'Segundos' },
  ];

  if (!mounted) {
    return (
      <section id="countdown" className="section-padding bg-[#f5f1eb]">
        <div className="h-64"></div>
      </section>
    );
  }

  return (
    <section id="countdown" className="section-padding bg-[#f5f1eb]">
      <div className="w-full flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-[#6b6b6b] mb-4">
            Contagem Regressiva
          </p>
          <h2 className="font-display text-section-title text-[#1a1a1a] mb-4">
            Falta Pouco!
          </h2>
          <div className="elegant-divider text-[#c9a959]">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full max-w-3xl mx-auto px-6">
          {timeUnits.map((unit, index) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="countdown-number"
            >
              <span className="font-display text-5xl md:text-6xl text-[#1a1a1a] leading-none">
                {unit.value.toString().padStart(2, '0')}
              </span>
              <span className="text-xs tracking-[0.2em] uppercase text-[#6b6b6b]">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 text-[#6b6b6b] text-base font-light text-center"
        >
          18 de Julho de 2026 • São José dos Pinhais, PR
        </motion.p>
      </div>
    </section>
  );
}

// Our Story Section
function StorySection() {
  return (
    <section className="section-padding bg-white">
      <div className="w-full max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative w-full max-w-lg mx-auto lg:mx-0"
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/couple-2.jpeg"
                alt="Geovanna e Leonardo"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="hidden md:block absolute -bottom-6 -right-6 w-32 h-32 border-2 border-[#c9a959] rounded-2xl -z-10"></div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <p className="text-sm tracking-[0.3em] uppercase text-[#c9a959] mb-4">
              Nossa História
            </p>
            <h2 className="font-display text-section-title text-[#1a1a1a] mb-6">
              Um Amor que Cresce a Cada Dia
            </h2>
            <div className="w-16 h-0.5 bg-[#c9a959] mb-8"></div>
            <p className="text-[#6b6b6b] leading-relaxed mb-6 text-base max-w-lg">
              Cada momento juntos é uma nova página da nossa história. Dos primeiros
              olhares às risadas compartilhadas, construímos um amor que nos inspira
              a ser melhores a cada dia.
            </p>
            <p className="text-[#6b6b6b] leading-relaxed mb-10 text-base max-w-lg">
              Agora, estamos prontos para dar o próximo passo e celebrar nossa união
              com as pessoas mais especiais das nossas vidas. Você faz parte dessa história.
            </p>
            <Link href="/presentes" className="btn-gold">
              Ver Lista de Presentes
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Venue Gallery Component - Mobile Carousel
function VenueGalleryMobile() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    { src: '/images/foto_espaco_1.jpeg', alt: 'Fachada do Espaço Carbelle' },
    { src: '/images/foto_espaco_2.jpeg', alt: 'Jardim do Espaço Carbelle' },
  ];

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="relative w-full">
      <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
        {images.map((image, index) => (
          <motion.div
            key={index}
            initial={false}
            animate={{ opacity: index === currentIndex ? 1 : 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              priority={index === 0}
            />
          </motion.div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white active:bg-black/50"
          aria-label="Foto anterior"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={goToNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white active:bg-black/50"
          aria-label="Proxima foto"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dots inside image */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'w-6 bg-[#c9a959]' : 'w-2 bg-white/60'
              }`}
              aria-label={`Ir para foto ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Location Section
function LocationSection() {
  return (
    <section id="local" className="section-padding bg-[#1a1a1a] text-white">
      <div className="w-full max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-[#c9a959] mb-4">
            Cerimonia & Recepcao
          </p>
          <h2 className="font-display text-section-title mb-4">
            Local do Evento
          </h2>
          <div className="elegant-divider text-[#c9a959]">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
          </div>
        </motion.div>

        {/* Desktop Layout - Gallery + Info side by side */}
        <div className="hidden md:grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Photos Gallery - First */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden group">
              <Image
                src="/images/foto_espaco_1.jpeg"
                alt="Fachada do Espaco Carbelle"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden group mt-8">
              <Image
                src="/images/foto_espaco_2.jpeg"
                alt="Jardim do Espaco Carbelle"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </div>
          </motion.div>

          {/* Info Card - Second */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center md:text-left"
          >
            <h3 className="font-display text-4xl lg:text-5xl text-[#c9a959] mb-4">
              Espaco Carbelle
            </h3>
            <p className="text-white/70 text-lg mb-6">
              Sao Jose dos Pinhais, Parana
            </p>

            <div className="w-16 h-px bg-[#c9a959]/50 mb-6 mx-auto md:mx-0" />

            <div className="mb-8">
              <p className="text-sm text-white/50 tracking-wider uppercase mb-2">
                Data do Evento
              </p>
              <p className="font-display text-2xl text-white">
                18 de Julho de 2026
              </p>
              <p className="text-white/60 mt-1">
                Sabado
              </p>
            </div>

            <a
              href="https://www.google.com/maps/search/Espaço+Carbelle+São+José+dos+Pinhais"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#c9a959] text-[#c9a959] rounded-full hover:bg-[#c9a959] hover:text-[#1a1a1a] transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              Ver no Mapa
            </a>
          </motion.div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
          {/* Info Card - First */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-10"
          >
            <h3 className="font-display text-3xl text-[#c9a959] mb-3">
              Espaco Carbelle
            </h3>
            <p className="text-white/70 mb-6">
              Sao Jose dos Pinhais, Parana
            </p>

            <div className="mb-6 py-4 border-y border-white/10">
              <p className="text-sm text-white/50 tracking-wider uppercase mb-1">
                Data do Evento
              </p>
              <p className="font-display text-xl text-white">
                18 de Julho de 2026
              </p>
              <p className="text-white/60 text-sm">
                Sabado
              </p>
            </div>

            <a
              href="https://www.google.com/maps/search/Espaço+Carbelle+São+José+dos+Pinhais"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#c9a959] text-[#c9a959] rounded-full"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              Ver no Mapa
            </a>
          </motion.div>

          {/* Gallery - Second */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <VenueGalleryMobile />
          </motion.div>
        </div>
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
          <Link href="#local" className="text-sm text-[#6b6b6b] hover:text-[#c9a959] transition-colors">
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

// Main Page Component
export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <CountdownSection />
      <StorySection />
      <LocationSection />
      <Footer />
    </main>
  );
}
