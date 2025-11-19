import { motion } from "motion/react";

interface ProductTagProps {
  label: string;
  position: { x: number; y: number };
  lineStart: { x: number; y: number };
  delay?: number;
}

export function ProductTag({ label, position, lineStart, delay = 0 }: ProductTagProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5, type: "spring" }}
      className="absolute"
      style={{ left: position.x, top: position.y }}
    >
      {/* Tag Box */}
      <div className="relative">
        <div className="bg-[#9d2f26] opacity-90 px-6 py-3 whitespace-nowrap">
          <p className="font-['Playfair_Display',serif] text-[#f4f2eb] text-[14px] text-center">
            {label}
          </p>
        </div>
        
        {/* Connecting Line */}
        <motion.svg
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: delay + 0.3, duration: 0.6 }}
          className="absolute pointer-events-none"
          style={{
            left: lineStart.x - position.x,
            top: lineStart.y - position.y,
            width: Math.abs(lineStart.x - position.x) + 20,
            height: Math.abs(lineStart.y - position.y) + 20,
          }}
        >
          <motion.path
            d={`M 0 0 L ${lineStart.x - position.x} ${lineStart.y - position.y}`}
            stroke="#A6433B"
            strokeWidth="1"
            fill="none"
          />
        </motion.svg>
      </div>
    </motion.div>
  );
}
