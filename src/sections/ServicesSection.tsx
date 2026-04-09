import { motion } from 'framer-motion';
import { Server, Code, Paintbrush, Bot, ArrowUpRight } from 'lucide-react';

const services = [
  {
    icon: Server,
    title: 'Hosting Profesional',
    description: 'Servidores LiteSpeed en Chile. Tu sitio carga en menos de 1 segundo.',
    features: ['99.9% Uptime', 'SSL Gratis', 'Backup Diario'],
  },
  {
    icon: Code,
    title: 'Desarrollo Web',
    description: 'Sitios a medida que convierten visitantes en clientes.',
    features: ['Responsive', 'SEO Optimizado', 'Alto Rendimiento'],
  },
  {
    icon: Paintbrush,
    title: 'Imagen Corporativa',
    description: 'Desde logo hasta merchandising. Tu marca, profesional.',
    features: ['Logo & Branding', 'Material POP', 'Merchandising'],
  },
  {
    icon: Bot,
    title: 'Automatización IA',
    description: 'Ahorra +20 horas semanales automatizando procesos repetitivos.',
    features: ['Chatbots', 'Workflows', 'Integraciones'],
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

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-[#03bfcc]/10 text-[#03bfcc] mb-4 border border-[#03bfcc]/20">
            Nuestros Servicios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-heading)] text-[#0b1e33] mb-4">
            Todo lo que necesitas para{' '}
            <span className="text-[#03bfcc]">crecer online</span>
          </h2>
          <p className="text-lg text-[#0b1e33]/60 max-w-2xl mx-auto">
            Soluciones integrales diseñadas para impulsar tu presencia digital y maximizar tus resultados.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative"
            >
              <div className="relative p-8 rounded-2xl bg-white border border-[#0b1e33]/10 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#0b1e33]/5 hover:border-[#03bfcc]/30 h-full">
                {/* Gradient Border on Hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(135deg, rgba(3, 191, 204, 0.1) 0%, transparent 50%)`,
                  }}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 bg-[#03bfcc]/10">
                    <service.icon className="w-7 h-7 text-[#03bfcc]" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-[#0b1e33] mb-3 flex items-center gap-2">
                    {service.title}
                    <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-[#03bfcc]" />
                  </h3>

                  {/* Description */}
                  <p className="text-[#0b1e33]/60 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, fIndex) => (
                      <span
                        key={fIndex}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-[#03bfcc]/10 text-[#03bfcc]"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Corner Decoration */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full opacity-5 group-hover:opacity-10 transition-opacity duration-300 bg-[#03bfcc]" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
