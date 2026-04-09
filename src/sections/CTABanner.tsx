import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTABanner() {
  return (
    <section className="relative py-24 overflow-hidden bg-[#0b1e33]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(3, 191, 204, 0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Animated Gradient Orbs */}
      <motion.div
        className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full -translate-y-1/2"
        style={{
          background: 'radial-gradient(circle, rgba(3, 191, 204, 0.15) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute top-1/2 right-1/4 w-80 h-80 rounded-full -translate-y-1/2"
        style={{
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1.3, 1, 1.3],
          x: [0, -50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 5,
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          {/* Icon */}
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-8 bg-[#03bfcc]/10"
            animate={{
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <MessageCircle className="w-8 h-8 text-[#03bfcc]" />
          </motion.div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-heading)] text-white mb-6 leading-tight">
            ¿Listo para dejar de perder clientes por no tener{' '}
            <span className="text-[#03bfcc]">presencia digital?</span>
          </h2>

          {/* Subheadline */}
          <p className="text-lg text-white/70 max-w-2xl mx-auto mb-10">
            Más de 150 negocios chilenos ya confían en nosotros. Únete a ellos y lleva tu marca al siguiente nivel.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                size="lg"
                className="bg-[#03bfcc] text-white font-semibold px-8 py-6 text-lg hover:bg-white hover:text-[#0b1e33] transition-all"
                asChild
              >
                <a href="https://wa.me/56955321254" target="_blank" rel="noopener noreferrer">
                  Empezar ahora — es gratis cotizar
                  <ArrowRight className="w-5 h-5 ml-2" />
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Trust Text */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 text-sm text-white/40"
          >
            Respuesta en menos de 24 horas • Sin compromiso
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
