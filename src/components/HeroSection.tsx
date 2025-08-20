import { motion } from "framer-motion";
import { ArrowRight, Star, Shield, Truck } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900 to-black">
        <motion.div
          animate={{
            background: [
              "radial-gradient(circle at 20% 50%, rgba(251, 191, 36, 0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 50%, rgba(251, 191, 36, 0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 20% 50%, rgba(251, 191, 36, 0.1) 0%, transparent 50%)",
            ],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-6"
            >
              <span className="inline-block px-4 py-2 bg-amber-500/20 text-amber-400 rounded-full text-sm font-medium mb-4">
                🦂 Colección Exclusiva 2024
              </span>
              <h2 className="text-5xl lg:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                  ESCORPIONES
                </span>
                <br />
                <span className="text-white">AFRICANOS</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Descubre la elegancia letal de los escorpiones más exóticos de África. 
                Especímenes únicos, cuidados premium y experiencia garantizada.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(251, 191, 36, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-black font-bold rounded-lg flex items-center justify-center space-x-2 hover:from-amber-400 hover:to-orange-500 transition-all"
              >
                <span>Explorar Colección</span>
                <ArrowRight size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-amber-500 text-amber-400 font-bold rounded-lg hover:bg-amber-500 hover:text-black transition-all"
              >
                Guía de Cuidados
              </motion.button>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-6"
            >
              {[
                { icon: Star, text: "Calidad Premium" },
                { icon: Shield, text: "Garantía Total" },
                { icon: Truck, text: "Envío Seguro" },
              ].map((feature, index) => (
                <div key={index} className="text-center">
                  <feature.icon className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-400">{feature.text}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Animated Scorpion */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="relative">
              {/* Glowing effect */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-full blur-3xl"
              />
              
              {/* Main scorpion display */}
              <div className="relative bg-gradient-to-br from-gray-800 to-black p-8 rounded-3xl border border-amber-500/30">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity }}
                  className="text-center"
                >
                  <div className="text-8xl mb-4">🦂</div>
                  <h3 className="text-2xl font-bold text-amber-400 mb-2">
                    Pandinus imperator
                  </h3>
                  <p className="text-gray-400">Emperador Africano</p>
                  <div className="mt-4 flex justify-center space-x-4">
                    <span className="px-3 py-1 bg-amber-500/20 text-amber-400 rounded-full text-sm">
                      Premium
                    </span>
                    <span className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm">
                      Exclusivo
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;