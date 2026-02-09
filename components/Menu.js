'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('pizze')

  const menuData = {
    pizze: [
      { name: 'Margarita', ingredients: 'pelat, mozarela, parmezan, maslinovo ulje', prices: { 32: 950, 42: 1350, 50: 1750 } },
      { name: 'Capricciosa', ingredients: 'pelat, mozarela, šunka, pečurke, maslinovo ulje, origano, zelena maslina', prices: { 32: 1050, 42: 1450, 50: 1850 } },
      { name: 'Mortadela e pistacchio', ingredients: 'beli sos, mozarela, mortadela, pistaći', prices: { 32: 1250, 42: 1650, 50: 2050 } },
      { name: 'Quatro formagi', ingredients: 'pelat, 4 vrste sira - mozarela, gorgonzola, dimlj, provolone, parmezan, maslinovo ulje', prices: { 32: 1150, 42: 1550, 50: 1950 } },
      { name: 'Quatro stagioni', ingredients: 'pelat, mozarela, šunka, pečurke, jaje, kulen, slanina, pavlaka, crne masline', prices: { 32: 1150, 42: 1550, 50: 1950 } },
      { name: 'Vesuvio', ingredients: 'pelat, mozarela, šunka, zelene masline, origano', prices: { 32: 1050, 42: 1450, 50: 1850 } },
      { name: 'Oliva Verde', ingredients: 'pelat, mozarela, pečurke, crne i zelene maslino, maslinovo ulje, origano', prices: { 32: 1050, 42: 1450, 50: 1850 } },
      { name: 'Diavola', ingredients: 'pelat, mozarela, šunka, kulen, feferoni, crna maslina, maslinovo ulje, origano, chili sos po želji', prices: { 32: 1150, 42: 1550, 50: 1950 } },
      { name: 'Rustico Parma', ingredients: 'pelat, mozarela, pršuta, rukola, parmezan, maslinovo ulje', prices: { 32: 1250, 42: 1650, 50: 2050 } },
      { name: 'Calzona - piroška', ingredients: 'pelat, mozarela, šunka, pečurke, pavlaka, origano', prices: { 32: 1150, 42: 1550, 50: 1950 } },
      { name: 'Balkanika', ingredients: 'pelat, mozarela, kulen, slanina, feferoni, ajvar, paprika, crveni luk, maslinovo ulje', prices: { 32: 1200, 42: 1600, 50: 2000 } },
      { name: 'Verde Rosso Bianco', ingredients: 'pelat, mozarela, čeri paradajz, rukola, pršuta, pavlaka, maslinovo ulje', prices: { 32: 1250, 42: 1650, 50: 2150 } },
      { name: 'Mikelandjelo supreme', ingredients: 'pelat, mozarela, goveđa pršuta, slanina, pečurke, dimlj, provolone, zelene i crne masline, maslinovo ulje, origano', prices: { 32: 1300, 42: 1750, 50: 2200 } }
    ],
    sendvici: [
      { name: 'Mikelandjelo', ingredients: 'sv, pršuta, chedar sir, iceberg/paradajz po želji, majonez/pavlaka/burger sos po želji', price: 720 },
      { name: 'Rafaelo', ingredients: 'goveđa pršuta, kajmak, mozarela, iceberg/paradajz po želji', price: 770 },
      { name: 'Donatelo', ingredients: 'šunka, mozarela, iceberg/paradajz po želji, majonez/pavlaka/burger sos po želji', price: 680 },
      { name: 'Leonardo', ingredients: 'kulen, mozarela, iceberg/paradajz po želji, majonez/pavlaka/burger sos po želji', price: 700 }
    ],
    palacinke: {
      slane: [
        { name: 'Šunka, mozarela, pavlaka', price: 370 },
        { name: 'Svinj. pršuta, mozarela, pavlaka', price: 390 },
        { name: 'Gov. pršuta, mozarela, pavlaka', price: 410 },
        { name: 'Kulen, mozarela, pavlaka', price: 380 }
      ],
      slatke: [
        { name: 'Nutella', price: 380 },
        { name: 'Ferrero', price: 410 },
        { name: 'Kinder bueno krem', price: 400 },
        { name: 'Pistaći krem', price: 470 },
        { name: 'Oreo', price: 400 },
        { name: 'Jagoda nadev', price: 380 }
      ],
      dodaci: [
        { name: 'Plazma', price: 60 },
        { name: 'Banana', price: 60 },
        { name: 'Višnja', price: 100 }
      ]
    },
    pica: [
      { name: 'Coca Cola 1.5L', price: 250 },
      { name: 'Coca Cola 0.33L', price: 130 },
      { name: 'Zaječarsko pivo 0.5L', price: 150 },
      { name: 'Heineken pivo 0.5L', price: 180 }
    ]
  }

  const categories = [
    { id: 'pizze', name: 'Pizze', icon: '🍕', color: 'bg-tmnt-orange' },
    { id: 'sendvici', name: 'Sendviči', icon: '🥪', color: 'bg-tmnt-green' },
    { id: 'palacinke', name: 'Palačinke', icon: '🥞', color: 'bg-tmnt-yellow' },
    { id: 'pica', name: 'Piće', icon: '🥤', color: 'bg-blue-500' }
  ]

  return (
    <section id="menu" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-tmnt-dark-green mb-4">
            NAŠ MENI 📋
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
            Sve pravimo sa ljubavlju i najsvežijim sastojcima!
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 md:px-6 py-2 md:py-3 rounded-full font-bold text-sm md:text-base transition-all duration-300 ${
                activeCategory === category.id
                  ? `${category.color} text-white shadow-lg`
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="mr-1 md:mr-2">{category.icon}</span>
              {category.name}
            </motion.button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {/* PIZZE */}
          {activeCategory === 'pizze' && menuData.pizze.map((pizza, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="pizza-card p-4 md:p-6"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg md:text-xl font-bold text-tmnt-dark-green pr-2">
                  {pizza.name}
                </h3>
                <span className="text-2xl flex-shrink-0">🍕</span>
              </div>
              <p className="text-gray-600 text-xs md:text-sm mb-4 leading-relaxed">
                {pizza.ingredients}
              </p>
              <div className="pt-3 border-t border-gray-100 space-y-1">
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-gray-500 font-semibold">32cm</span>
                  <span className="font-bold text-tmnt-orange">{pizza.prices[32]} RSD</span>
                </div>
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-gray-500 font-semibold">42cm</span>
                  <span className="font-bold text-tmnt-orange">{pizza.prices[42]} RSD</span>
                </div>
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-gray-500 font-semibold">50cm</span>
                  <span className="font-bold text-tmnt-orange">{pizza.prices[50]} RSD</span>
                </div>
              </div>
            </motion.div>
          ))}

          {/* SENDVICI */}
          {activeCategory === 'sendvici' && menuData.sendvici.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="pizza-card p-4 md:p-6"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg md:text-xl font-bold text-tmnt-dark-green pr-2">
                  {item.name}
                </h3>
                <span className="text-2xl flex-shrink-0">🥪</span>
              </div>
              <p className="text-gray-600 text-xs md:text-sm mb-4">
                {item.ingredients}
              </p>
              <div className="pt-3 border-t border-gray-100">
                <span className="text-xl md:text-2xl font-bold text-tmnt-green">{item.price} RSD</span>
              </div>
            </motion.div>
          ))}

          {/* PALACINKE */}
          {activeCategory === 'palacinke' && (
            <>
              <div className="col-span-full">
                <h3 className="text-2xl md:text-3xl font-bold text-tmnt-dark-green text-center mb-6">
                  Slane Palačinke 🧂
                </h3>
              </div>
              {menuData.palacinke.slane.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="pizza-card p-4 md:p-6 flex items-center justify-between"
                >
                  <h3 className="text-base md:text-lg font-bold text-tmnt-dark-green">
                    {item.name}
                  </h3>
                  <span className="text-lg md:text-xl font-bold text-tmnt-yellow">{item.price} RSD</span>
                </motion.div>
              ))}
              
              <div className="col-span-full mt-6">
                <h3 className="text-2xl md:text-3xl font-bold text-tmnt-dark-green text-center mb-6">
                  Slatke Palačinke 🍫
                </h3>
              </div>
              {menuData.palacinke.slatke.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="pizza-card p-4 md:p-6 flex items-center justify-between"
                >
                  <h3 className="text-base md:text-lg font-bold text-tmnt-dark-green">
                    {item.name}
                  </h3>
                  <span className="text-lg md:text-xl font-bold text-tmnt-yellow">{item.price} RSD</span>
                </motion.div>
              ))}

              <div className="col-span-full mt-6">
                <h3 className="text-2xl md:text-3xl font-bold text-tmnt-dark-green text-center mb-6">
                  Dodaci 🍓
                </h3>
              </div>
              {menuData.palacinke.dodaci.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="pizza-card p-4 md:p-6 flex items-center justify-between"
                >
                  <h3 className="text-base md:text-lg font-bold text-tmnt-dark-green">
                    {item.name}
                  </h3>
                  <span className="text-lg md:text-xl font-bold text-tmnt-yellow">{item.price} RSD</span>
                </motion.div>
              ))}
            </>
          )}

          {/* PICA */}
          {activeCategory === 'pica' && menuData.pica.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="pizza-card p-4 md:p-6 flex items-center justify-between"
            >
              <h3 className="text-base md:text-lg font-bold text-tmnt-dark-green">
                {item.name}
              </h3>
              <span className="text-lg md:text-xl font-bold text-blue-500">{item.price} RSD</span>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a href="tel:0611585001" className="btn-primary text-base md:text-lg">
            📞 Naruči: 061-15-85-001
          </a>
        </motion.div>
      </div>
    </section>
  )
}
