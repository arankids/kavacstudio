import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Phone, Server, Globe, Mail, Code, Palette, Sparkles, Cpu, Users, BarChart3, Calendar, Ticket, Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Service icons data
const serviceIcons = [
  { icon: Server, label: 'Hosting', subtitle: 'Rápido y seguro.' },
  { icon: Globe, label: 'Dominio', subtitle: 'Tu nombre online.' },
  { icon: Mail, label: 'Correos', subtitle: 'Profesionales.' },
  { icon: Code, label: 'Desarrollos', subtitle: 'Web a medida.' },
  { icon: Palette, label: 'Imagen', subtitle: 'Corporativa.' },
];

// Slides data with specific features for each
const slides = [
  {
    id: 1,
    badge: 'Merchandising & Regalería',
    headline: 'Destaca tu marca con productos corporativos',
    subheadline: 'Merchandising, artículos promocionales, regalería corporativa e instalación de impresos. Haz que tu marca sea memorable.',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a5638d48?w=1200&h=800&fit=crop',
    cta: 'Ver productos corporativos',
    features: [
      { icon: Palette, value: '+500', label: 'Productos personalizables' },
      { icon: Sparkles, value: '100%', label: 'Calidad garantizada' },
      { icon: Users, value: 'Express', label: 'Entrega rápida' },
    ],
  },
  {
    id: 2,
    badge: 'Hosting Profesional',
    headline: 'Tu presencia online segura y rápida',
    subheadline: 'Alojamiento web, correos corporativos y dominios. Todo lo que necesitas para estar en internet con profesionalismo.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&h=800&fit=crop',
    cta: 'Ver planes de hosting',
    features: [
      { icon: Server, value: '99.9%', label: 'Uptime garantizado' },
      { icon: Globe, value: '24/7', label: 'Soporte técnico' },
      { icon: Mail, value: 'SSL', label: 'Certificado gratis' },
    ],
  },
  {
    id: 3,
    badge: 'Automatización',
    headline: 'Optimiza tus procesos con tecnología',
    subheadline: 'Automatiza tareas repetitivas, integra sistemas y ahorra tiempo. La tecnología trabajando para tu negocio.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=800&fit=crop',
    cta: 'Descubre automatización',
    features: [
      { icon: Cpu, value: '+20h', label: 'Ahorro semanal' },
      { icon: Sparkles, value: 'IA', label: 'Inteligencia artificial' },
      { icon: Code, value: 'API', label: 'Integraciones' },
    ],
  },
  {
    id: 4,
    badge: 'CRM Zytron',
    headline: 'Gestiona tus ventas como un profesional',
    subheadline: 'Sistema CRM integral para ventas B2B. Dashboard 360°, cotizaciones inteligentes, ticketing y reportes avanzados.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop',
    cta: 'Solicitar demo gratuita',
    features: [
      { icon: BarChart3, value: '85%', label: 'Menos tiempo en cotizaciones' },
      { icon: Calendar, value: '60%', label: 'Más conversión de ventas' },
      { icon: Ticket, value: '3x', label: 'Velocidad en seguimiento' },
    ],
  },
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-play interval
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000); // 8 segundos para dar tiempo a leer

    return () => clearInterval(interval);
  }, [isPaused]);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  const currentSlideData = slides[currentSlide];

  return (
    <section id="home" className="relative bg-white overflow-hidden">
      {/* Slider */}
      <div 
        className="relative h-[600px] lg:h-[700px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <AnimatePresence mode="wait">
          {slides.map((slide, index) => (
            index === currentSlide && (
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${slide.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/60" />
              </motion.div>
            )
          ))}
        </AnimatePresence>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center h-full pt-24 pb-12">
            {/* Left Content */}
            <div className="max-w-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#03bfcc]/10 border border-[#03bfcc]/20 mb-6">
                    <span className="w-2 h-2 rounded-full bg-[#03bfcc] animate-pulse" />
                    <span className="text-sm text-[#03bfcc] font-medium">{currentSlideData.badge}</span>
                  </div>

                  {/* Headline */}
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-heading)] text-[#0b1e33] leading-tight mb-6">
                    {currentSlideData.headline}
                  </h1>

                  {/* Subheadline */}
                  <p className="text-lg text-[#0b1e33]/70 mb-8 leading-relaxed">
                    {currentSlideData.subheadline}
                  </p>

                  {/* CTA */}
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      size="lg"
                      className="bg-[#0b1e33] text-white font-semibold px-8 py-6 text-lg hover:bg-[#03bfcc] transition-all"
                      asChild
                    >
                      <a href="https://wa.me/56955321254" target="_blank" rel="noopener noreferrer">
                        {currentSlideData.cta}
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </a>
                    </Button>
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Controls */}
              <div className="flex items-center gap-4 mt-10">
                <button
                  onClick={prevSlide}
                  className="p-2 rounded-full border border-[#0b1e33]/30 text-[#0b1e33] hover:bg-[#0b1e33] hover:text-white transition-colors"
                  aria-label="Slide anterior"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                
                {/* Dots */}
                <div className="flex gap-2">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === currentSlide 
                          ? 'w-8 bg-[#03bfcc]' 
                          : 'w-2 bg-[#0b1e33]/30 hover:bg-[#0b1e33]/50'
                      }`}
                      aria-label={`Ir al slide ${index + 1}`}
                    />
                  ))}
                </div>
                
                <button
                  onClick={nextSlide}
                  className="p-2 rounded-full border border-[#0b1e33]/30 text-[#0b1e33] hover:bg-[#0b1e33] hover:text-white transition-colors"
                  aria-label="Siguiente slide"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Pause/Play Button */}
                <button
                  onClick={togglePause}
                  className={`p-2 rounded-full border transition-colors ml-2 ${
                    isPaused 
                      ? 'border-[#03bfcc] bg-[#03bfcc] text-white' 
                      : 'border-[#0b1e33]/30 text-[#0b1e33] hover:bg-[#0b1e33] hover:text-white'
                  }`}
                  aria-label={isPaused ? 'Reproducir' : 'Pausar'}
                  title={isPaused ? 'Reproducir carrusel' : 'Pausar carrusel'}
                >
                  {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>
              </div>

              {/* Status indicator */}
              <p className="text-xs text-[#0b1e33]/40 mt-3">
                {isPaused ? 'Carrusel pausado' : 'Carrusel en reproducción'}
              </p>
            </div>

            {/* Right - Stats Card - Connected to current slide */}
            <div className="hidden lg:block">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-3xl shadow-2xl shadow-[#0b1e33]/10 p-8 border border-[#0b1e33]/10"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <img 
                      src="/logo.png" 
                      alt="Kavac Studio" 
                      className="w-12 h-12 object-contain"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-[#0b1e33]">KavacStudio</h3>
                      <p className="text-sm text-[#03bfcc]">{currentSlideData.badge}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {currentSlideData.features.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + index * 0.1 }}
                        className="flex items-center gap-4 p-4 rounded-xl bg-[#0b1e33]/5 hover:bg-[#03bfcc]/10 transition-colors"
                      >
                        <div className="w-12 h-12 rounded-xl bg-[#03bfcc]/10 flex items-center justify-center flex-shrink-0">
                          <feature.icon className="w-6 h-6 text-[#03bfcc]" />
                        </div>
                        <div>
                          <span className="text-lg font-bold text-[#0b1e33]">{feature.value}</span>
                          <p className="text-sm text-[#0b1e33]/70">{feature.label}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#0b1e33]/10">
                    <a 
                      href="https://wa.me/56955321254" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-[#03bfcc]/10 text-[#0b1e33] font-semibold hover:bg-[#03bfcc] hover:text-white transition-colors"
                    >
                      <Phone className="w-5 h-5" />
                      Contactar por WhatsApp
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Service Icons Bar */}
      <div className="service-icons-bar bg-white py-8 border-t border-[#0b1e33]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {serviceIcons.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center text-center group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-xl bg-[#0b1e33]/5 flex items-center justify-center mb-3 group-hover:bg-[#03bfcc] transition-colors">
                  <service.icon className="w-7 h-7 text-[#03bfcc] group-hover:text-white transition-colors" />
                </div>
                <span className="font-semibold text-[#0b1e33] text-sm">{service.label}</span>
                <span className="text-xs text-[#0b1e33]/60">{service.subtitle}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
