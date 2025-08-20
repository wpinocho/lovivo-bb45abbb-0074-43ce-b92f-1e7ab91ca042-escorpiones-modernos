import { motion } from "framer-motion";
import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    name: "Pandinus imperator",
    commonName: "Emperador Africano",
    price: 299,
    image: "🦂",
    rarity: "Premium",
    size: "20-25cm",
    origin: "Ghana, Togo",
    description: "El rey de los escorpiones africanos. Imponente y majestuoso.",
  },
  {
    id: 2,
    name: "Heterometrus spinifer",
    commonName: "Escorpión Gigante",
    price: 399,
    image: "🦂",
    rarity: "Exclusivo",
    size: "18-22cm",
    origin: "Malasia, Tailandia",
    description: "Uno de los escorpiones más grandes del mundo.",
  },
  {
    id: 3,
    name: "Pandinus cavimanus",
    commonName: "Escorpión Rojo",
    price: 249,
    image: "🦂",
    rarity: "Raro",
    size: "15-18cm",
    origin: "Tanzania, Kenia",
    description: "Coloración única y temperamento fascinante.",
  },
  {
    id: 4,
    name: "Scorpio maurus",
    commonName: "Escorpión del Desierto",
    price: 199,
    image: "🦂",
    rarity: "Común",
    size: "12-15cm",
    origin: "Marruecos, Argelia",
    description: "Resistente y perfecto para principiantes.",
  },
  {
    id: 5,
    name: "Parabuthus transvaalicus",
    commonName: "Escorpión Dorado",
    price: 599,
    image: "🦂",
    rarity: "Ultra Raro",
    size: "14-16cm",
    origin: "Sudáfrica",
    description: "El más venenoso y codiciado de África.",
  },
  {
    id: 6,
    name: "Hadogenes troglodytes",
    commonName: "Escorpión Plano",
    price: 349,
    image: "🦂",
    rarity: "Premium",
    size: "16-20cm",
    origin: "Zimbabue, Botswana",
    description: "Forma única adaptada a las grietas rocosas.",
  },
];

const ProductGrid = () => {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              Colección Exclusiva
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Cada escorpión es seleccionado cuidadosamente por nuestros expertos. 
            Garantizamos la máxima calidad y autenticidad.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;