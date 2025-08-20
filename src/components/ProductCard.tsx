import { motion } from "framer-motion";
import { ShoppingCart, Heart, Eye, Star } from "lucide-react";
import { useState } from "react";

interface Product {
  id: number;
  name: string;
  commonName: string;
  price: number;
  image: string;
  rarity: string;
  size: string;
  origin: string;
  description: string;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "Ultra Raro":
        return "from-purple-500 to-pink-500";
      case "Exclusivo":
        return "from-red-500 to-orange-500";
      case "Premium":
        return "from-amber-500 to-yellow-500";
      case "Raro":
        return "from-blue-500 to-cyan-500";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  return (
    <motion.div
      className="relative group"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      {/* Glowing effect on hover */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-2xl blur-xl"
        animate={{
          opacity: isHovered ? 0.6 : 0,
          scale: isHovered ? 1.05 : 1,
        }}
        transition={{ duration: 0.3 }}
      />

      <div className="relative bg-gradient-to-br from-gray-900 to-black rounded-2xl border border-gray-800 overflow-hidden">
        {/* Rarity badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className={`px-3 py-1 bg-gradient-to-r ${getRarityColor(product.rarity)} text-white text-xs font-bold rounded-full`}>
            {product.rarity}
          </span>
        </div>

        {/* Favorite button */}
        <motion.button
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full backdrop-blur-sm"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsFavorite(!isFavorite)}
        >
          <Heart
            size={16}
            className={`${isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"} transition-colors`}
          />
        </motion.button>

        {/* Product image */}
        <div className="relative h-64 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
          <motion.div
            className="text-8xl"
            animate={{
              rotate: isHovered ? [0, 5, -5, 0] : 0,
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.5 }}
          >
            {product.image}
          </motion.div>
          
          {/* Hover overlay */}
          <motion.div
            className="absolute inset-0 bg-black/60 flex items-center justify-center space-x-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.button
              className="p-3 bg-amber-500 text-black rounded-full hover:bg-amber-400 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Eye size={20} />
            </motion.button>
            <motion.button
              className="p-3 bg-amber-500 text-black rounded-full hover:bg-amber-400 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ShoppingCart size={20} />
            </motion.button>
          </motion.div>
        </div>

        {/* Product info */}
        <div className="p-6">
          <div className="mb-4">
            <h3 className="text-xl font-bold text-white mb-1">{product.name}</h3>
            <p className="text-amber-400 text-sm">{product.commonName}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
            <div>
              <span className="text-gray-400">Tamaño:</span>
              <p className="text-white font-medium">{product.size}</p>
            </div>
            <div>
              <span className="text-gray-400">Origen:</span>
              <p className="text-white font-medium">{product.origin}</p>
            </div>
          </div>

          <p className="text-gray-400 text-sm mb-4 line-clamp-2">
            {product.description}
          </p>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-amber-400">
                ${product.price}
              </span>
              <span className="text-gray-400 text-sm ml-1">USD</span>
            </div>
            
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={`${i < 4 ? "fill-amber-400 text-amber-400" : "text-gray-600"}`}
                />
              ))}
              <span className="text-gray-400 text-sm ml-2">(4.8)</span>
            </div>
          </div>

          <motion.button
            className="w-full mt-4 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-black font-bold rounded-lg hover:from-amber-400 hover:to-orange-500 transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Agregar al Carrito
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;