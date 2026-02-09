'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-tmnt-dark-green">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        {/* Animated blobs */}
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-tmnt-orange opacity-10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-64 h-64 bg-tmnt-yellow opacity-10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="container-custom section-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            {/* Logo */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="mb-6 flex justify-center lg:justify-start"
            >
              <div className="relative w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64">
                <Image
                  src="/logo.png"
                  alt="Pizzeria Mikelandjelo Logo"
                  fill
                  className="object-contain drop-shadow-2xl"
                  priority
                />
              </div>
            </motion.div>

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block bg-tmnt-orange text-white px-4 py-2 rounded-full text-xs md:text-sm font-bold mb-4"
            >
              Dostava za 30-45 minuta! 🚀
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-7xl font-black text-white mb-4 leading-tight"
            >
              NAJBOLJA
              <br />
              PIZZA
              <br />
              <span className="text-tmnt-yellow">U GRADU</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-tmnt-cream mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Autentična italijanska pizza spremljena sa ljubavlju. 
              Besplatna dostava za Avalu i okolinu! 🍕
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a href="#menu" className="btn-primary">
                Pogledaj Meni 📋
              </a>
              <a href="tel:0611585001" className="btn-secondary">
                Naruči: 061-15-85-001
              </a>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-8 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0"
            >
              <div className="text-center">
                <div className="text-2xl md:text-3xl mb-1">🍕</div>
                <div className="text-xs md:text-sm text-tmnt-cream font-semibold">Autentično</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl mb-1">🇮🇹</div>
                <div className="text-xs md:text-sm text-tmnt-cream font-semibold">Italijansko</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl mb-1">😋</div>
                <div className="text-xs md:text-sm text-tmnt-cream font-semibold">Ukusno</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Hero pizza image */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, type: "spring" }}
            className="relative order-1 lg:order-2"
          >
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-tmnt-orange opacity-30 rounded-full blur-3xl scale-110"></div>
              
              {/* Main pizza image */}
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <Image
                  src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=90"
                  alt="Delicious Pizza"
                  fill
                  className="object-cover rounded-full shadow-2xl"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Small floating pizzas around main image */}
              <motion.div
                className="absolute -top-8 -left-8 w-24 h-24 md:w-32 md:h-32 hidden sm:block"
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&q=80"
                  alt="Pizza"
                  fill
                  className="object-cover rounded-full shadow-xl"
                />
              </motion.div>

              <motion.div
                className="absolute -bottom-8 -right-8 w-24 h-24 md:w-32 md:h-32 hidden sm:block"
                animate={{
                  rotate: -360,
                }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&q=80"
                  alt="Pizza"
                  fill
                  className="object-cover rounded-full shadow-xl"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator - minimal and elegant */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-white rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}