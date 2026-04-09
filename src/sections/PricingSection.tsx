import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

const plans = [
  {
    name: 'Inicio',
    description: 'Perfecto para emprendedores y pequeños negocios',
    monthlyPrice: 4990,
    yearlyPrice: 39990,
    features: [
      '1 GB Almacenamiento SSD',
      '10 GB Transferencia mensual',
      '1 Dominio incluido',
      'Certificado SSL Gratis',
      '5 Cuentas de email',
      'Soporte por email',
    ],
    popular: false,
  },
  {
    name: 'Kavac',
    description: 'Ideal para empresas en crecimiento',
    monthlyPrice: 9990,
    yearlyPrice: 79990,
    features: [
      '10 GB Almacenamiento SSD',
      '100 GB Transferencia mensual',
      'Dominio ilimitados',
      'Certificado SSL Gratis',
      'Cuentas de email ilimitadas',
      'Soporte prioritario 24/7',
      'Backup diario automatizado',
      'CDN incluido',
    ],
    popular: true,
  },
  {
    name: 'Zythron',
    description: 'Para proyectos de alta demanda',
    monthlyPrice: 24990,
    yearlyPrice: 199990,
    features: [
      '50 GB Almacenamiento SSD',
      'Transferencia ilimitada',
      'Dominios ilimitados',
      'Certificado SSL Wildcard',
      'Cuentas de email ilimitadas',
      'Soporte VIP 24/7',
      'Backup en tiempo real',
      'CDN Premium',
      'IP Dedicada',
      'Recursos dedicados',
    ],
    popular: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

function formatPrice(price: number) {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0,
  }).format(price);
}

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <section id="pricing" className="relative py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-[#03bfcc]/10 text-[#03bfcc] mb-4 border border-[#03bfcc]/20">
            <Sparkles className="w-4 h-4" />
            Planes de Hosting
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-heading)] text-[#0b1e33] mb-4">
            Elige el plan <span className="text-[#03bfcc]">perfecto para ti</span>
          </h2>
          <p className="text-lg text-[#0b1e33]/60 max-w-2xl mx-auto mb-8">
            Servidores LiteSpeed en Chile con 99.9% uptime garantizado. Sin contratos, cancela cuando quieras.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm ${!isYearly ? 'text-[#0b1e33] font-medium' : 'text-[#0b1e33]/50'}`}>
              Mensual
            </span>
            <Switch
              checked={isYearly}
              onCheckedChange={setIsYearly}
              className="data-[state=checked]:bg-[#03bfcc]"
            />
            <span className={`text-sm ${isYearly ? 'text-[#0b1e33] font-medium' : 'text-[#0b1e33]/50'}`}>
              Anual
            </span>
            <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-medium bg-[#03bfcc]/20 text-[#03bfcc]">
              Ahorra 33%
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className={`relative rounded-2xl overflow-hidden ${
                plan.popular ? 'md:-mt-4 md:mb-4' : ''
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-[#03bfcc] text-white text-center py-2 text-sm font-semibold z-10">
                  Más Popular
                </div>
              )}

              <div
                className={`h-full p-8 ${
                  plan.popular
                    ? 'bg-[#0b1e33] text-white'
                    : 'bg-white border border-[#0b1e33]/10'
                } rounded-2xl ${plan.popular ? 'pt-14' : ''}`}
              >
                {/* Plan Header */}
                <div className="mb-6">
                  <h3 className={`text-2xl font-bold font-[family-name:var(--font-heading)] mb-2 ${
                    plan.popular ? 'text-white' : 'text-[#0b1e33]'
                  }`}>
                    {plan.name}
                  </h3>
                  <p className={`text-sm ${plan.popular ? 'text-white/70' : 'text-[#0b1e33]/60'}`}>
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className={`text-4xl font-bold ${plan.popular ? 'text-white' : 'text-[#0b1e33]'}`}>
                      {formatPrice(isYearly ? plan.yearlyPrice : plan.monthlyPrice)}
                    </span>
                    <span className={plan.popular ? 'text-white/50' : 'text-[#0b1e33]/50'}>
                      /{isYearly ? 'año' : 'mes'}
                    </span>
                  </div>
                  {isYearly && (
                    <p className={`text-sm mt-1 ${plan.popular ? 'text-[#03bfcc]' : 'text-[#03bfcc]'}`}>
                      Ahorras {formatPrice((plan.monthlyPrice * 12) - plan.yearlyPrice)} al año
                    </p>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          plan.popular ? 'bg-[#03bfcc]/20' : 'bg-[#03bfcc]/10'
                        }`}
                      >
                        <Check className={`w-3 h-3 ${plan.popular ? 'text-[#03bfcc]' : 'text-[#03bfcc]'}`} />
                      </div>
                      <span className={`text-sm ${plan.popular ? 'text-white/80' : 'text-[#0b1e33]/80'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    className={`w-full py-6 font-semibold ${
                      plan.popular
                        ? 'bg-[#03bfcc] text-white hover:bg-white hover:text-[#0b1e33]'
                        : 'bg-[#0b1e33] text-white hover:bg-[#03bfcc]'
                    }`}
                  >
                    Comenzar ahora
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 text-[#0b1e33]/60"
        >
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-[#03bfcc]" />
            <span className="text-sm">Garantía de 30 días</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-[#03bfcc]" />
            <span className="text-sm">Sin tarjeta de crédito</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-[#03bfcc]" />
            <span className="text-sm">Cancela cuando quieras</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
