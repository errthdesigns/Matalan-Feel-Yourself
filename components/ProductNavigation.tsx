import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Product {
  id: number;
  name: string;
  image: string;
  video: string;
}

interface ProductNavigationProps {
  products: Product[];
  currentIndex: number;
  onSelectProduct: (index: number) => void;
}

export function ProductNavigation({
  products,
  currentIndex,
  onSelectProduct,
}: ProductNavigationProps) {
  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-50">
      {products.map((product, index) => {
        const isActive = index === currentIndex;
        const offset = index - currentIndex;
        
        return (
          <motion.button
            key={product.id}
            onClick={() => onSelectProduct(index)}
            className="relative group"
            initial={{ opacity: 0, x: 50 }}
            animate={{
              opacity: isActive ? 1 : 0.4,
              x: 0,
              scale: isActive ? 1.2 : 0.8,
              y: offset * 10,
            }}
            whileHover={{ opacity: 1, scale: isActive ? 1.2 : 1 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className={`
                relative overflow-hidden rounded-lg border-2 transition-all
                ${isActive ? "border-[#9d2f26] shadow-lg" : "border-gray-300"}
              `}
            >
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-16 h-16 object-cover"
              />
              
              {isActive && (
                <motion.div
                  layoutId="active-indicator"
                  className="absolute inset-0 border-2 border-[#9d2f26] pointer-events-none"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </div>

            {/* Product Name Tooltip */}
            <div
              className={`
                absolute right-full mr-4 top-1/2 -translate-y-1/2
                bg-[#9d2f26] text-[#f4f2eb] px-4 py-2 rounded
                whitespace-nowrap opacity-0 group-hover:opacity-90
                transition-opacity pointer-events-none
                font-['Playfair_Display',serif] text-sm
              `}
            >
              {product.name}
            </div>
          </motion.button>
        );
      })}

      {/* Navigation Dots */}
      <div className="flex flex-col items-center gap-2 mt-4">
        {products.map((_, index) => (
          <button
            key={index}
            onClick={() => onSelectProduct(index)}
            className={`
              w-2 h-2 rounded-full transition-all
              ${index === currentIndex ? "bg-[#9d2f26] w-2 h-6" : "bg-gray-300"}
            `}
          />
        ))}
      </div>
    </div>
  );
}
