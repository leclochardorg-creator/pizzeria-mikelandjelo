'use client'
import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-tmnt-cream">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-tmnt-dark-green mb-4">
            KONTAKT & RADNO VREME 📞
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
            Slobodno nas pozovite i naručite svoju omiljenu pizzu!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
          {/* Contact Cards */}
          <div className="space-y-4 md:space-y-6">
            {/* Phone */}
            <motion.a
              href="tel:0611585001"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="block bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all border-2 border-transparent hover:border-tmnt-orange"
            >
              <div className="flex items-center gap-4">
                <div className="bg-tmnt-orange/10 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-7 h-7 md:w-8 md:h-8 text-tmnt-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="text-base md:text-lg font-bold text-tmnt-dark-green mb-1">Telefon</h3>
                  <p className="text-xl md:text-2xl lg:text-3xl font-black text-tmnt-orange truncate">
                    061-15-85-001
                  </p>
                </div>
              </div>
            </motion.a>

            {/* Delivery */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-lg border-2 border-transparent hover:border-tmnt-green transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="bg-tmnt-green/10 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-7 h-7 md:w-8 md:h-8 text-tmnt-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="text-base md:text-lg font-bold text-tmnt-dark-green mb-1">Dostava</h3>
                  <p className="text-sm md:text-base text-gray-700">Avala i okolina</p>
                  <p className="text-sm md:text-base text-tmnt-green font-bold">
                    Besplatna preko 1000 din
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Instagram */}
            <motion.a
              href="https://www.instagram.com/pizzeriamikelandjelo/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
              className="block bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-lg border-2 border-transparent hover:border-pink-500 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-7 h-7 md:w-8 md:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="text-base md:text-lg font-bold text-tmnt-dark-green mb-1">Instagram</h3>
                  <p className="text-sm md:text-base text-gray-700 font-semibold truncate">
                    @pizzeriamikelandjelo
                  </p>
                </div>
              </div>
            </motion.a>
          </div>

          {/* Working Hours */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-tmnt-green to-tmnt-dark-green rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-2xl text-white"
          >
            <h3 className="text-2xl md:text-3xl font-black mb-6 flex items-center gap-2">
              <span className="text-3xl md:text-4xl">⏰</span>
              RADNO VREME
            </h3>
            
            <div className="space-y-3">
              <div className="bg-white/10 rounded-xl p-3 md:p-4 backdrop-blur-sm border-2 border-tmnt-yellow">
                <div className="flex justify-between items-center text-sm md:text-base">
                  <span className="font-bold">Utorak</span>
                  <span className="text-tmnt-yellow font-bold">NERADAN ❌</span>
                </div>
              </div>

              {[
                { day: 'Ponedeljak', time: '17:00 - 23:00' },
                { day: 'Sreda', time: '17:00 - 23:00' },
                { day: 'Četvrtak', time: '17:00 - 23:00' },
                { day: 'Petak', time: '17:00 - 23:00' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 5 }}
                  className="bg-white/10 rounded-xl p-3 md:p-4 backdrop-blur-sm"
                >
                  <div className="flex justify-between items-center text-sm md:text-base">
                    <span className="font-semibold">{item.day}</span>
                    <span>{item.time}</span>
                  </div>
                </motion.div>
              ))}

              {[
                { day: 'Subota', time: '14:00 - 23:00' },
                { day: 'Nedelja', time: '14:00 - 23:00' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 5 }}
                  className="bg-white/10 rounded-xl p-3 md:p-4 backdrop-blur-sm border-2 border-tmnt-orange"
                >
                  <div className="flex justify-between items-center text-sm md:text-base">
                    <span className="font-bold">{item.day}</span>
                    <span className="text-tmnt-orange font-bold">{item.time}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="tel:0611585001"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="block mt-6 bg-tmnt-orange rounded-xl md:rounded-2xl p-4 md:p-6 text-center"
            >
              <p className="text-lg md:text-xl font-black mb-1">Pozovi i naruči!</p>
              <p className="text-2xl md:text-3xl lg:text-4xl font-black">061-15-85-001</p>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
