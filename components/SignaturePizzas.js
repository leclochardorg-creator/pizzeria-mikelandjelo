'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

export default function SignaturePizzas() {
  const [activeIndex, setActiveIndex] = useState(0)

  const pizzas = [
    {
      name: 'Margarita',
      description: 'Klasik koji nikad ne izlazi iz mode',
      ingredients: 'Pelat, mozarela, parmezan, maslinovo ulje',
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=90',
      price: 'od 950 RSD'
    },
    {
      name: 'Capricciosa',
      description: 'Bogata kombinacija ukusa',
      ingredients: 'Pelat, mozarela, šunka, pečurke, maslinovo ulje',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=90',
      price: 'od 1050 RSD'
    },
    {
      name: 'Quatro Formagi',
      description: 'Za ljubitelje sira!',
      ingredients: '4 vrste sira - mozarela, gorgonzola, dimlj, provolone',
      image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=600&q=90',
      price: 'od 1150 RSD'
    },
    {
      name: 'Mikelandjelo Supreme',
      description: 'Naša specijalna kreacija!',
      ingredients: 'Goveđa pršuta, slanina, pečurke, zelene i crne masline',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=90',
      price: 'od 1300 RSD'
    }
  ]

  return (
    <section className="section-padding bg-tmnt-beige relative overflow-hidden">
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-tmnt-dark-green mb-4">
            NAŠI <span className="text-tmnt-orange">SPECIJALITETI</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
            Naše najpopularnije pizze koje morate probati! 🍕
          </p>
        </motion.div>

        {/* Pizza Carousel - Desktop */}
        <div className="hidden md:grid md:grid-cols-4 gap-6 mb-8">
          {pizzas.map((pizza, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
              onClick={() => setActiveIndex(index)}
            >
              <div className="relative aspect-square rounded-full overflow-hidden mb-4 shadow-xl ring-4 ring-white group-hover:ring-tmnt-orange transition-all duration-300">
                <Image
                  src={pizza.image}
                  alt={pizza.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
              </div>
              <h3 className="text-lg font-bold text-tmnt-dark-green text-center group-hover:text-tmnt-orange transition-colors">
                {pizza.name}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 hide-scrollbar">
            {pizzas.map((pizza, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-64 snap-center"
                onClick={() => setActiveIndex(index)}
              >
                <div className="relative aspect-square rounded-full overflow-hidden mb-3 shadow-xl">
                  <Image
                    src={pizza.image}
                    alt={pizza.name}
                    fill
                    className="object-cover"
                    sizes="256px"
                  />
                </div>
                <h3 className="text-base font-bold text-tmnt-dark-green text-center">
                  {pizza.name}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Active Pizza Details */}
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl p-6 md:p-10 shadow-2xl max-w-4xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center">
            {/* Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl">
              <Image
                src={pizzas[activeIndex].image}
                alt={pizzas[activeIndex].name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Details */}
            <div>
              <div className="inline-block bg-tmnt-orange text-white px-4 py-2 rounded-full text-xs font-bold mb-4">
                NAJPRODAVANIJE
              </div>
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-tmnt-dark-green mb-3">
                {pizzas[activeIndex].name}
              </h3>
              <p className="text-tmnt-orange text-lg md:text-xl font-bold mb-4">
                {pizzas[activeIndex].price}
              </p>
              <p className="text-gray-700 text-base md:text-lg mb-4">
                {pizzas[activeIndex].description}
              </p>
              <p className="text-gray-600 text-sm md:text-base mb-6">
                <span className="font-bold text-tmnt-dark-green">Sastojci:</span> {pizzas[activeIndex].ingredients}
              </p>
              <a href="tel:0611585001" className="btn-primary inline-block">
                Naruči Odmah 📞
              </a>
            </div>
          </div>
        </motion.div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {pizzas.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeIndex === index ? 'bg-tmnt-orange w-8' : 'bg-gray-300'
              }`}
              aria-label={`Pizza ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
