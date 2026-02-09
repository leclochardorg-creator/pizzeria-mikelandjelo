'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Process() {
  const steps = [
    {
      step: 'KORAK 01',
      title: 'Sveže Testo, Ručno Razvučeno',
      description: 'Svaki dan pravimo sveže testo od najboljih sastojaka. Ručno razvlačimo svaku pizzu sa pažnjom i ljubavlju.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80',
      color: 'bg-tmnt-orange'
    },
    {
      step: 'KORAK 02',
      title: 'Pažljivo Birani Sastojci',
      description: 'Biramo samo najsvežije sastojke - od paradajza do mocarele. Svaki zalogaj je savršen!',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80',
      color: 'bg-tmnt-green'
    },
    {
      step: 'KORAK 03',
      title: 'Pečeno i Spremno za Dostavu',
      description: 'Pečemo u profesionalnoj peći na pravoj temperaturi. Tvoja pizza stiže vruća i ukusna!',
      image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600&q=80',
      color: 'bg-tmnt-yellow'
    }
  ]

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 right-0 w-32 h-32 opacity-5">
        <Image
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&q=80"
          alt="Pizza decoration"
          fill
          className="object-contain"
        />
      </div>
      <div className="absolute bottom-20 left-0 w-32 h-32 opacity-5">
        <Image
          src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&q=80"
          alt="Pizza decoration"
          fill
          className="object-contain"
        />
      </div>

      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-tmnt-orange/10 text-tmnt-orange px-6 py-2 rounded-full text-sm font-bold mb-4">
            PROCES IZRADE
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-tmnt-dark-green mb-4">
            KAKO PRAVIMO NAŠU PIZZU
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
            Svaka pizza je naša mala umetnička dela. Od testa do pečenja, 
            sve radimo sa pažnjom kako bi vaša pizza bila savršena!
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="space-y-16 md:space-y-24">
          {steps.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Image */}
              <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </motion.div>
              </div>

              {/* Content */}
              <div className={`${index % 2 === 1 ? 'md:order-1' : ''}`}>
                <div className={`inline-block ${item.color} text-white px-4 py-2 rounded-full text-xs font-bold mb-4`}>
                  {item.step}
                </div>
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-tmnt-dark-green mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                  {item.description}
                </p>
                
                {/* Decorative icon */}
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="text-6xl md:text-7xl opacity-20"
                >
                  🍕
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-tmnt-green to-tmnt-dark-green rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-black mb-4">
              Spremni za najukusniju pizzu? 🍕
            </h3>
            <p className="text-tmnt-cream mb-6 text-sm md:text-base">
              Pozovi nas i naruči odmah! Besplatna dostava za porudžbine preko 1000 din.
            </p>
            <a href="tel:0611585001" className="btn-primary">
              📞 Pozovi: 061-15-85-001
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
