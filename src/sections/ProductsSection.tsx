import { motion } from 'framer-motion';
import { ShoppingCart, Star, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const products = [
  {
    name: 'Acrílicos Corporativos',
    category: 'Merchandising',
    price: 12990,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a5638d48?w=400&h=400&fit=crop',
    badge: 'Más vendido',
    badgeColor: '#0b1e33',
  },
  {
    name: 'Poleras Personalizadas',
    category: 'Merchandising',
    price: 24990,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    badge: null,
    badgeColor: null,
  },
  {
    name: 'Tazas Corporativas',
    category: 'Merchandising',
    price: 8990,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop',
    badge: 'Nuevo',
    badgeColor: '#03bfcc',
  },
  {
    name: 'Plan Hosting Kavac',
    category: 'Servicios Digitales',
    price: 79990,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=400&fit=crop',
    badge: 'Popular',
    badgeColor: '#0b1e33',
    isYearly: true,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

export function ProductsSection() {
  return (
    <section id="products" className="relative py-24 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-[#03bfcc]/10 text-[#03bfcc] mb-4 border border-[#03bfcc]/20">
              <TrendingUp className="w-4 h-4" />
              Productos Destacados
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-heading)] text-[#0b1e33]">
              Destaca tu <span className="text-[#03bfcc]">marca</span>
            </h2>
          </div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              variant="outline"
              className="border-[#0b1e33]/30 text-[#0b1e33] hover:bg-[#0b1e33] hover:text-white"
            >
              Ver tienda completa
            </Button>
          </motion.div>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {products.map((product, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="relative rounded-2xl bg-white border border-[#0b1e33]/10 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#0b1e33]/5 hover:border-[#03bfcc]/30">
                {/* Badge */}
                {product.badge && (
                  <div
                    className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-semibold text-white"
                    style={{ background: product.badgeColor }}
                  >
                    {product.badge}
                  </div>
                )}

                {/* Image */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-60" />
                  
                  {/* Quick Add Button */}
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ scale: 1.05 }}
                    className="absolute bottom-4 right-4 p-3 rounded-xl bg-[#0b1e33] text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#03bfcc]"
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </motion.button>
                </div>

                {/* Content */}
                <div className="p-5">
                  <span className="text-xs text-[#0b1e33]/50 uppercase tracking-wider">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-semibold text-[#0b1e33] mt-1 mb-2 group-hover:text-[#03bfcc] transition-colors">
                    {product.name}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
                    <Star className="w-4 h-4 fill-[#03bfcc] text-[#03bfcc]" />
                    <span className="text-sm text-[#0b1e33]/70">{product.rating}</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xl font-bold text-[#0b1e33]">
                        {formatPrice(product.price)}
                      </span>
                      {product.isYearly && (
                        <span className="text-xs text-[#0b1e33]/50 ml-1">/año</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
