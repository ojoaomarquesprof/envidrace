'use client';

import type { FormEvent } from 'react';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Mail,
  MapPin,
  Maximize2,
  PanelsTopLeft,
  ShieldCheck,
  Wind,
  X,
} from 'lucide-react';
import { FaInstagram, FaWhatsapp } from 'react-icons/fa6';

const WHATSAPP_NUMBER = '554330208987';
const whatsappBudgetUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Olá! Gostaria de solicitar um orçamento para meu projeto.',
)}`;
const instagramUrl = 'https://www.instagram.com/envidracealuminios/';

const heroProofs = [
  '38 anos de experiência',
  'Projetos sob medida',
  'Instalação especializada',
];

const products = [
  {
    icon: Maximize2,
    title: 'Envidraçamento de sacadas',
    description:
      'Proteção contra vento, chuva e poeira, com abertura prática e integração visual ao ambiente.',
  },
  {
    icon: PanelsTopLeft,
    title: 'Esquadrias de alumínio',
    description:
      'Soluções sob medida com perfis resistentes, acabamento preciso e longa durabilidade.',
  },
  {
    icon: ShieldCheck,
    title: 'Guarda-corpo de vidro',
    description:
      'Segurança e leveza visual para sacadas, varandas, escadas e áreas de convivência.',
  },
];

const benefits = [
  'Proteção contra ventos, chuvas e poeira',
  'Isolamento acústico e térmico',
  'Mais segurança para crianças e pets',
  'Melhor aproveitamento da luz natural',
  'Redução da entrada de sujeira',
  'Mais vida útil para móveis e acabamentos',
  'Valorização do imóvel',
  'Conforto durante o ano inteiro',
];

const galleryImages = [
  {
    src: '/images/sacada-01.jpg',
    alt: 'Sacada ampla fechada com painéis de vidro e vista urbana',
    width: 600,
    height: 600,
  },
  {
    src: '/images/sacada-03.webp',
    alt: 'Envidraçamento panorâmico em sacada com vista para o mar',
    width: 1535,
    height: 2048,
  },
  {
    src: '/images/sacada-04.jpg',
    alt: 'Sacada aberta com folhas de vidro recolhidas',
    width: 512,
    height: 340,
  },
  {
    src: '/images/sacada-05.jpg',
    alt: 'Fechamento de sacada embutido no guarda-corpo com vista para a praia',
    width: 1000,
    height: 750,
  },
  {
    src: '/images/sacada-06.jpg',
    alt: 'Sacada protegida por painéis de vidro com vista para a orla',
    width: 600,
    height: 400,
  },
  {
    src: '/images/sacada-07.jpg',
    alt: 'Fechamento de sacada em vidro transparente com vista urbana',
    width: 1280,
    height: 960,
  },
  {
    src: '/images/sacada-08.jpg',
    alt: 'Detalhe das folhas de vidro recolhidas em uma lateral',
    width: 600,
    height: 800,
  },
  {
    src: '/images/sacada-09.jpg',
    alt: 'Sistema de vidro de correr recolhido em uma sacada',
    width: 600,
    height: 800,
  },
  {
    src: '/images/galeria-sacada-residencial.jpg',
    alt: 'Sacada residencial envidraçada e integrada ao ambiente',
  },
  {
    src: '/images/galeria-esquadrias-fachada.jpg',
    alt: 'Esquadrias de alumínio instaladas em fachada comercial',
  },
  {
    src: '/images/galeria-sacada-panoramica.jpg',
    alt: 'Fechamento panorâmico de sacada em vidro',
  },
  {
    src: '/images/galeria-porta-veneziana.jpg',
    alt: 'Porta veneziana de alumínio com acabamento branco',
  },
  {
    src: '/images/galeria-fechamento-comercial.jpg',
    alt: 'Fechamento comercial com grandes painéis de vidro',
  },
  {
    src: '/images/galeria-janela-basculante-01.jpg',
    alt: 'Janela basculante de alumínio instalada em ambiente escolar',
  },
  {
    src: '/images/galeria-janela-correr.jpg',
    alt: 'Janela de correr em alumínio com folhas de vidro',
  },
  {
    src: '/images/galeria-porta-correr.jpg',
    alt: 'Porta de correr em alumínio com vidro e veneziana',
  },
  {
    src: '/images/galeria-janela-basculante-02.jpg',
    alt: 'Conjunto de janelas basculantes em alumínio e vidro',
  },
];

export default function EnvidraceLanding() {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const activeGalleryImage = galleryImages[activeGalleryIndex];
  const selectedImage = selectedImageIndex === null ? null : galleryImages[selectedImageIndex];

  const showPreviousGalleryImage = () => {
    setActiveGalleryIndex((current) => (current - 1 + galleryImages.length) % galleryImages.length);
  };

  const showNextGalleryImage = () => {
    setActiveGalleryIndex((current) => (current + 1) % galleryImages.length);
  };

  const showPreviousExpandedImage = () => {
    if (selectedImageIndex === null) return;

    const previousIndex = (selectedImageIndex - 1 + galleryImages.length) % galleryImages.length;
    setSelectedImageIndex(previousIndex);
    setActiveGalleryIndex(previousIndex);
  };

  const showNextExpandedImage = () => {
    if (selectedImageIndex === null) return;

    const nextIndex = (selectedImageIndex + 1) % galleryImages.length;
    setSelectedImageIndex(nextIndex);
    setActiveGalleryIndex(nextIndex);
  };

  useEffect(() => {
    if (selectedImageIndex === null) return;

    const handleGalleryKeyboard = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedImageIndex(null);
      }

      if (event.key === 'ArrowLeft') {
        const previousIndex = (selectedImageIndex - 1 + galleryImages.length) % galleryImages.length;
        setSelectedImageIndex(previousIndex);
        setActiveGalleryIndex(previousIndex);
      }

      if (event.key === 'ArrowRight') {
        const nextIndex = (selectedImageIndex + 1) % galleryImages.length;
        setSelectedImageIndex(nextIndex);
        setActiveGalleryIndex(nextIndex);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleGalleryKeyboard);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleGalleryKeyboard);
    };
  }, [selectedImageIndex]);

  const handleWhatsAppSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('nome') ?? '').trim();
    const phone = String(data.get('telefone') ?? '').trim();
    const interest = String(data.get('interesse') ?? '').trim();
    const projectType = String(data.get('tipoObra') ?? '').trim();

    const message = [
      'Olá! Gostaria de solicitar um orçamento.',
      `Meu nome é ${name}.`,
      `Meu telefone é ${phone}.`,
      `Tenho interesse em: ${interest}.`,
      `Tipo de obra: ${projectType}.`,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#071426] text-slate-50 selection:bg-[#eab623] selection:text-[#071426]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#071426]/95 shadow-xl shadow-slate-950/10 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:h-24 sm:px-6">
          <a
            href="#inicio"
            aria-label="Envidrace - voltar ao início"
            className="relative h-16 w-32 shrink-0 overflow-hidden sm:h-20 sm:w-44"
          >
            <Image
              src="/images/envidrace-logo-white.png"
              alt="Envidrace Vidros e Alumínios"
              fill
              priority
              sizes="(max-width: 640px) 128px, 176px"
              className="scale-[2.05] object-contain"
            />
          </a>

          <nav aria-label="Navegação principal" className="hidden items-center gap-5 text-sm font-semibold lg:flex xl:gap-7">
            <a href="#produtos" className="text-slate-200 transition hover:text-white">Produtos</a>
            <a href="#vantagens" className="text-slate-200 transition hover:text-white">Vantagens</a>
            <a href="#sobre" className="text-slate-200 transition hover:text-white">Sobre nós</a>
            <a href="#galeria" className="text-slate-200 transition hover:text-white">Galeria</a>
            <a href="#contato" className="text-slate-200 transition hover:text-white">Contato</a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Envidrace"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-pink-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <FaInstagram className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={whatsappBudgetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center rounded-full bg-[#eab623] px-4 text-sm font-bold text-[#071426] shadow-lg shadow-amber-950/20 transition hover:-translate-y-0.5 hover:bg-[#f2c84b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-5"
            >
              Orçamento
            </a>
          </div>
        </div>
      </header>

      <main>
        <section id="inicio" aria-labelledby="hero-title" className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#071426] pt-24">
          <div className="absolute inset-y-0 right-0 w-full md:w-[78%] lg:w-[64%]">
            <Image
              src="/images/sacada-03.webp"
              alt="Sacada envidraçada com vista para a cidade"
              fill
              priority
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 78vw, 64vw"
              className="object-cover object-[62%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#071426] via-[#071426]/85 to-[#071426]/30 md:hidden" />
            <div
              className="absolute inset-0 hidden md:block"
              style={{
                background:
                  'linear-gradient(90deg, #071426 0%, rgba(7, 20, 38, 0.98) 12%, rgba(7, 20, 38, 0.68) 30%, rgba(7, 20, 38, 0.2) 48%, rgba(7, 20, 38, 0) 62%)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/35 via-transparent to-[#071426]/10" />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:py-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl"
            >
              <h1 id="hero-title" className="text-balance text-[clamp(2.5rem,5.7vw,5.25rem)] font-black leading-[0.94] tracking-[-0.05em] text-white">
                Envidraçamento de sacadas
              </h1>
              <p className="mt-5 max-w-2xl text-balance text-xl font-semibold leading-snug text-white sm:text-2xl lg:text-3xl">
                Sua sacada protegida, valorizada e pronta para ser aproveitada o ano inteiro.
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Projetos sob medida em vidro e alumínio, com acabamento de alto padrão e instalação especializada em Londrina e região.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappBudgetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-center text-base font-bold text-white shadow-xl shadow-green-950/30 transition hover:-translate-y-0.5 hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                  Solicitar orçamento
                </a>
                <a
                  href="#produtos"
                  className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Conheça nossas soluções
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </div>

              <ul className="mt-6 flex flex-col gap-3 text-sm text-slate-200 sm:flex-row sm:flex-wrap sm:gap-x-6" aria-label="Diferenciais da Envidrace">
                {heroProofs.map((proof) => (
                  <li key={proof} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#eab623]" aria-hidden="true" />
                    {proof}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        <section id="produtos" className="scroll-mt-24 bg-[#f5f2eb] px-4 py-20 text-[#0b1e38] sm:px-6 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#ad7d00]">Vidros e alumínios</p>
              <h2 className="text-balance text-4xl font-black tracking-tight sm:text-5xl">Soluções para proteger e valorizar seu imóvel</h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
                A Envidrace vai além do fechamento de sacadas, oferecendo projetos completos para residências, condomínios e espaços comerciais.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {products.map((product, index) => (
                <motion.article
                  key={product.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.1 }}
                  className="group rounded-[2rem] border border-[#0b1e38]/10 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:p-8"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0b1e38] text-[#f0bd28] transition group-hover:scale-105">
                    <product.icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight">{product.title}</h3>
                  <p className="mt-4 leading-relaxed text-slate-600">{product.description}</p>
                  <a href="#contato" className="mt-6 inline-flex items-center gap-2 font-bold text-[#0b5fa5] transition hover:gap-3">
                    Solicitar orçamento <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="vantagens" className="scroll-mt-24 border-y border-white/10 bg-[#0b2342] px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="relative min-h-[460px] overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl sm:min-h-[620px]"
            >
              <Image
                src="/images/sacada-05.jpg"
                alt="Sacada envidraçada com vista para o mar"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061224]/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                <div className="inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-[#071426]/80 px-5 py-4 backdrop-blur-xl">
                  <Wind className="h-8 w-8 text-[#eab623]" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-white">Proteção sem perder a vista</p>
                    <p className="mt-1 text-sm text-slate-300">Mais conforto para aproveitar cada metro da sacada.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#f0bd28]">Vantagens do envidraçamento</p>
              <h2 className="text-balance text-4xl font-black tracking-tight text-white sm:text-5xl">Conforto em todas as estações</h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
                Um sistema bem projetado transforma a sacada em um ambiente mais protegido, funcional e agradável para toda a família.
              </p>

              <div className="mt-9 grid gap-3 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#f0bd28]" aria-hidden="true" />
                    <span className="font-medium leading-snug text-slate-100">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="sobre" className="scroll-mt-24 bg-white px-4 py-20 text-[#0b1e38] sm:px-6 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#ad7d00]">Sobre a Envidrace</p>
              <h2 className="text-balance text-4xl font-black tracking-tight sm:text-5xl">Experiência que se reflete em cada detalhe</h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                Há 38 anos, a Envidrace desenvolve soluções em vidros e alumínios com compromisso, pontualidade e atendimento personalizado do início ao fim do projeto.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                Trabalhamos com materiais de alto padrão, equipe qualificada e instalação profissional para entregar segurança, durabilidade e um acabamento que valoriza a arquitetura do imóvel.
              </p>

              <div className="mt-9 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-[#f5f2eb] p-5">
                  <p className="text-4xl font-black text-[#0b5fa5]">38</p>
                  <p className="mt-1 text-sm font-semibold text-slate-600">anos de experiência</p>
                </div>
                <div className="rounded-2xl bg-[#f5f2eb] p-5">
                  <BadgeCheck className="h-9 w-9 text-[#0b5fa5]" aria-hidden="true" />
                  <p className="mt-2 text-sm font-semibold text-slate-600">Materiais selecionados</p>
                </div>
                <div className="rounded-2xl bg-[#f5f2eb] p-5">
                  <Clock3 className="h-9 w-9 text-[#0b5fa5]" aria-hidden="true" />
                  <p className="mt-2 text-sm font-semibold text-slate-600">Compromisso e pontualidade</p>
                </div>
              </div>

            </div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="relative min-h-[500px] overflow-hidden rounded-[2rem] shadow-2xl sm:min-h-[650px]"
            >
              <Image
                src="/images/sacada-07.jpg"
                alt="Projeto de fechamento de sacada com vista panorâmica"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="scale-[1.04] object-cover saturate-[0.85] blur-[2px]"
              />
              <div className="absolute inset-0 bg-[#071426]/50" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/45 via-transparent to-[#071426]/20" />
              <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-10">
                <div className="relative h-56 w-[84%] max-w-md overflow-hidden sm:h-64">
                  <Image
                    src="/images/envidrace-logo-white.png"
                    alt="Envidrace Vidros e Alumínios"
                    fill
                    sizes="(max-width: 640px) 84vw, 448px"
                    className="scale-[1.75] object-contain drop-shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
                  />
                </div>
              </div>
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10" />
            </motion.div>
          </div>
        </section>

        <section id="galeria" className="scroll-mt-24 bg-[#071426] px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#f0bd28]">Projetos realizados</p>
              <h2 className="text-balance text-4xl font-black tracking-tight text-white sm:text-5xl">Inspiração para o seu espaço</h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
                Conheça diferentes possibilidades em vidro e alumínio. Use as setas ou as miniaturas para navegar pelos projetos.
              </p>
            </div>

            <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#091a30] shadow-2xl">
              <div className="relative h-[340px] sm:h-[460px] lg:h-[520px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.button
                    key={activeGalleryImage.src}
                    type="button"
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    onClick={() => setSelectedImageIndex(activeGalleryIndex)}
                    aria-label={`Ampliar foto: ${activeGalleryImage.alt}`}
                    className="absolute inset-0 block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#f0bd28]"
                  >
                    <Image
                      src={activeGalleryImage.src}
                      alt={activeGalleryImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 1024px"
                      className="object-contain"
                    />
                  </motion.button>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071426]/90 via-transparent to-black/20" aria-hidden="true" />

                <div className="pointer-events-none absolute right-4 top-4 z-10 rounded-full border border-white/15 bg-[#071426]/80 px-3 py-1.5 text-sm font-bold text-white backdrop-blur-md sm:right-6 sm:top-6">
                  {activeGalleryIndex + 1} / {galleryImages.length}
                </div>

                <button
                  type="button"
                  onClick={showPreviousGalleryImage}
                  aria-label="Ver projeto anterior"
                  className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#071426]/80 text-white shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-[#0b2342] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0bd28] sm:left-6 sm:h-12 sm:w-12"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={showNextGalleryImage}
                  aria-label="Ver próximo projeto"
                  className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#071426]/80 text-white shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-[#0b2342] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0bd28] sm:right-6 sm:h-12 sm:w-12"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5 sm:p-8">
                  <p className="max-w-3xl text-lg font-bold text-white sm:text-2xl">{activeGalleryImage.alt}</p>
                  <p className="mt-1 text-sm font-medium text-slate-300">Clique na imagem para ampliar</p>
                </div>
              </div>
            </div>

            <div className="mx-auto mt-5 flex max-w-5xl snap-x snap-mandatory gap-3 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {galleryImages.map((image, index) => {
                const isActive = index === activeGalleryIndex;

                return (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setActiveGalleryIndex(index)}
                    aria-label={`Exibir foto ${index + 1}: ${image.alt}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative h-20 w-28 shrink-0 snap-start overflow-hidden rounded-xl bg-slate-900 transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0bd28] sm:h-24 sm:w-36 ${
                      isActive
                        ? 'ring-2 ring-[#f0bd28] ring-offset-2 ring-offset-[#071426]'
                        : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 112px, 144px"
                      className="object-cover"
                    />
                    <span className="absolute bottom-1.5 right-1.5 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#071426]/85 px-1.5 text-xs font-bold text-white">
                      {index + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contato" className="scroll-mt-24 border-t border-white/10 bg-[#0b2342] px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#f0bd28]">Fale com a Envidrace</p>
              <h2 className="text-balance text-4xl font-black tracking-tight text-white sm:text-5xl">Vamos transformar seu projeto em realidade?</h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
                Entre em contato conosco e vamos falar sobre o seu projeto!
              </p>

              <div className="mt-10 space-y-5">
                <div className="flex items-center gap-4 text-slate-200">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#f0bd28]">
                    <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-400">Telefone / WhatsApp</p>
                    <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-lg font-bold hover:text-white">(43) 3020-8987</a>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-slate-200">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#f0bd28]">
                    <MapPin className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-400">Atendimento</p>
                    <p className="text-lg font-bold">Londrina e região</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-slate-200">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#f0bd28]">
                    <Mail className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-400">E-mail</p>
                    <a href="mailto:envidracealuminios.adm@gmail.com" className="break-all text-base font-bold hover:text-white sm:text-lg">envidracealuminios.adm@gmail.com</a>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
            >
              <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
                <div>
                  <label htmlFor="nome" className="mb-2 block text-sm font-semibold text-slate-200">Nome completo</label>
                  <input
                    id="nome"
                    type="text"
                    name="nome"
                    autoComplete="name"
                    required
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-white outline-none transition placeholder:text-slate-500 focus:border-[#f0bd28] focus:ring-2 focus:ring-[#f0bd28]/30"
                    placeholder="Como podemos chamar você?"
                  />
                </div>

                <div>
                  <label htmlFor="telefone" className="mb-2 block text-sm font-semibold text-slate-200">Telefone / WhatsApp</label>
                  <input
                    id="telefone"
                    type="tel"
                    name="telefone"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-white outline-none transition placeholder:text-slate-500 focus:border-[#f0bd28] focus:ring-2 focus:ring-[#f0bd28]/30"
                    placeholder="(43) 99999-9999"
                  />
                </div>

                <div>
                  <label htmlFor="interesse" className="mb-2 block text-sm font-semibold text-slate-200">Produto de interesse</label>
                  <select
                    id="interesse"
                    name="interesse"
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-white/10 bg-[#102b4f] px-4 py-3.5 text-white outline-none transition focus:border-[#f0bd28] focus:ring-2 focus:ring-[#f0bd28]/30"
                  >
                    <option value="" disabled>Selecione uma opção</option>
                    <option value="Envidraçamento de sacadas">Envidraçamento de sacadas</option>
                    <option value="Esquadrias de alumínio">Esquadrias de alumínio</option>
                    <option value="Guarda-corpo de vidro">Guarda-corpo de vidro</option>
                    <option value="Outro projeto em vidro ou alumínio">Outro projeto</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="tipoObra" className="mb-2 block text-sm font-semibold text-slate-200">Tipo de obra</label>
                  <select
                    id="tipoObra"
                    name="tipoObra"
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-white/10 bg-[#102b4f] px-4 py-3.5 text-white outline-none transition focus:border-[#f0bd28] focus:ring-2 focus:ring-[#f0bd28]/30"
                  >
                    <option value="" disabled>Selecione uma opção</option>
                    <option value="Residencial">Residencial</option>
                    <option value="Condomínio">Condomínio</option>
                    <option value="Comercial">Comercial</option>
                  </select>
                </div>

                <button type="submit" className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 text-lg font-bold text-white shadow-xl shadow-green-950/25 transition hover:-translate-y-0.5 hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
                  Enviar mensagem no WhatsApp
                </button>
              </form>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#061224] px-4 py-12 text-slate-400 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">
          <a href="#inicio" aria-label="Envidrace - voltar ao início" className="relative h-24 w-40 overflow-hidden">
            <Image
              src="/images/envidrace-logo-white.png"
              alt="Envidrace Vidros e Alumínios"
              fill
              sizes="160px"
              className="scale-[2.05] object-contain"
            />
          </a>

          <div>
            <p className="text-sm">© {new Date().getFullYear()} Envidrace. Todos os direitos reservados.</p>
            <p className="mt-1 text-xs text-slate-500">Desenvolvido por Sonus Prime Agência</p>
          </div>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]">
              <FaInstagram className="h-5 w-5" aria-hidden="true" />
            </span>
            @envidracealuminios
          </a>
        </div>
      </footer>

      <motion.a
        href={whatsappBudgetUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a Envidrace pelo WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.8 }}
        className="group fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-green-950/30 transition hover:scale-110 hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
      >
        <FaWhatsapp className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true" />
        <span className="pointer-events-none absolute right-[calc(100%+0.75rem)] hidden whitespace-nowrap rounded-lg bg-white px-4 py-2 text-sm font-bold text-[#071426] opacity-0 shadow-lg transition-opacity group-hover:opacity-100 sm:block">
          Fale conosco
        </span>
      </motion.a>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Foto ampliada do projeto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={() => setSelectedImageIndex(null)}
          >
            <div className="absolute left-4 top-4 z-20 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-bold text-white backdrop-blur-md sm:left-6 sm:top-6">
              {(selectedImageIndex ?? 0) + 1} / {galleryImages.length}
            </div>

            <button
              type="button"
              aria-label="Fechar foto ampliada"
              className="absolute right-4 top-4 z-20 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:right-6 sm:top-6"
              onClick={() => setSelectedImageIndex(null)}
            >
              <X className="h-7 w-7" aria-hidden="true" />
            </button>

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', damping: 26, stiffness: 280 }}
              className="relative h-[82vh] w-full max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selectedImage.src}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={showPreviousExpandedImage}
                aria-label="Ver foto anterior ampliada"
                className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white shadow-xl backdrop-blur-md transition hover:scale-105 hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:left-5 sm:h-12 sm:w-12"
              >
                <ChevronLeft className="h-7 w-7" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNextExpandedImage}
                aria-label="Ver próxima foto ampliada"
                className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white shadow-xl backdrop-blur-md transition hover:scale-105 hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:right-5 sm:h-12 sm:w-12"
              >
                <ChevronRight className="h-7 w-7" aria-hidden="true" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
