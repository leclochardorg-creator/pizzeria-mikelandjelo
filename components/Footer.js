'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-tmnt-dark-green text-white relative overflow-hidden">
      <div className="container-custom py-12 md:py-16 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo and Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center sm:text-left"
          >
            <div className="relative w-24 h-24 md:w-32 md:h-32 mx-auto sm:mx-0 mb-4">
              <Image
                src="/logo.png"
                alt="Logo"
                fill
                className="object-contain"
              />
            </div>
            <h3 className="text-xl md:text-2xl font-black text-tmnt-yellow mb-2">
              PIZZERIA<br/>MIKELANDJELO
            </h3>
            <p className="text-tmnt-cream text-sm">
              Pizza sa dušom! 🍕❤️
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center sm:text-left"
          >
            <h4 className="text-lg md:text-xl font-bold text-tmnt-yellow mb-4">Brzi Linkovi</h4>
            <nav className="space-y-2 text-sm md:text-base">
              <a href="#menu" className="block hover:text-tmnt-orange transition-colors">
                Meni
              </a>
              <a href="#contact" className="block hover:text-tmnt-orange transition-colors">
                Kontakt
              </a>
              <a 
                href="https://www.instagram.com/pizzeriamikelandjelo/" 
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-tmnt-orange transition-colors"
              >
                Instagram
              </a>
            </nav>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center sm:text-left"
          >
            <h4 className="text-lg md:text-xl font-bold text-tmnt-yellow mb-4">Kontakt</h4>
            <div className="space-y-2 text-sm md:text-base">
              <a 
                href="tel:0611585001"
                className="block text-xl md:text-2xl font-bold hover:text-tmnt-orange transition-colors"
              >
                📞 061-15-85-001
              </a>
              <p className="text-tmnt-cream">
                Dostava: Avala i okolina
              </p>
            </div>
          </motion.div>

          {/* Hours Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center sm:text-left"
          >
            <h4 className="text-lg md:text-xl font-bold text-tmnt-yellow mb-4">Radno Vreme</h4>
            <div className="space-y-1 text-sm">
              <p className="text-tmnt-cream">Pon-Pet: 17:00 - 23:00</p>
              <p className="text-tmnt-cream">Sub-Ned: 14:00 - 23:00</p>
              <p className="text-tmnt-yellow font-bold">Utorak: NERADAN</p>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-tmnt-green my-8"></div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-tmnt-cream text-xs md:text-sm"
        >
          <p className="mb-2">
            © {currentYear} Pizzeria Mikelandjelo. Sva prava zadržana.
          </p>
          <p>
            Pravimo najbolju pizzu sa ljubavlju! 🐢🍕
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
