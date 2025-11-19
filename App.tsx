import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import svgPaths from "./imports/svg-yy0t22zn2f";
import imgGreenVelvetTop from "figma:asset/c73be35f0138000360c889d288291f66b2aabf3c.png";
import imgCableKnitJumper from "figma:asset/0137709e8e3c9be1c8ad393a3aebc64b7198dde3.png";
import imgSilkSkirt from "figma:asset/f0ae0189b8d881a603aa88dbcef146465401e9c1.png";
import imgLogo from "figma:asset/944f7bf55d07b56d19dd335e567779266417e0b1.png";
import imgDownload1 from "figma:asset/0a4e668015ad25b8bdd62e2bc0332af54db61552.png";
// Video imports - these work locally. For CI/CD, create placeholder files if needed
import videoGreenTop from "./assets/videos/green top.mp4";
import videoWhiteJumper from "./assets/videos/white jumper.mp4";
import videoSilkSkirt from "./assets/videos/silk skirt.mp4";
import videoWoolHomescreen from "./assets/videos/wool homescreen.mp4";

interface Tag {
  label: string;
  position: { x: number; y: number };
  lineStart: { x: number; y: number };
}

interface Product {
  id: number;
  name: string;
  image: string;
  video: string;
  tags: Tag[];
}

// Helper function to convert YouTube URLs to embed format
function getEmbedUrl(url: string): string {
  // Check if it's a YouTube URL
  const youtubeRegex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/;
  const match = url.match(youtubeRegex);
  
  if (match && match[1]) {
    // Convert to embed URL with autoplay and loop parameters
    return `https://www.youtube.com/embed/${match[1]}?autoplay=1&mute=1&loop=1&playlist=${match[1]}`;
  }
  
  // Return as-is if not a YouTube URL (direct video file)
  return url;
}

function isYouTubeUrl(url: string): boolean {
  return /(?:youtube\.com\/|youtu\.be\/)/.test(url);
}

const products: Product[] = [
  {
    id: 1,
    name: "Green Velvet Co Ord Top",
    image: imgGreenVelvetTop,
    video: videoGreenTop,
    tags: [
      {
        label: "Green Co Ord Top",
        position: { x: 560, y: 150 },
        lineStart: { x: 480, y: 280 },
      },
      {
        label: "100% Cotton",
        position: { x: 300, y: 520 },
        lineStart: { x: 380, y: 420 },
      },
    ],
  },
  {
    id: 2,
    name: "Cable Knit Jumper",
    image: imgCableKnitJumper,
    video: videoWhiteJumper,
    tags: [
      {
        label: "Cable Knit Jumper",
        position: { x: 560, y: 150 },
        lineStart: { x: 480, y: 280 },
      },
      {
        label: "100% Wool",
        position: { x: 300, y: 520 },
        lineStart: { x: 380, y: 420 },
      },
    ],
  },
  {
    id: 3,
    name: "Silk Midaxi Skirt",
    image: imgSilkSkirt,
    video: videoSilkSkirt,
    tags: [
      {
        label: "Silk Midaxi Skirt",
        position: { x: 560, y: 150 },
        lineStart: { x: 480, y: 280 },
      },
      {
        label: "100% Silk",
        position: { x: 300, y: 520 },
        lineStart: { x: 380, y: 420 },
      },
    ],
  },
];

function PointerCursor() {
  return (
    <div className="relative size-[40px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Pointer Cursor">
          <path d={svgPaths.p1b9b7100} fill="white" id="Vector" />
          <path d={svgPaths.p2fc2200} fill="black" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function HomeScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <>
      <video
        autoPlay
        loop
        muted
        playsInline
        className="pointer-events-none"
        style={{ 
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          objectFit: 'cover',
          objectPosition: 'center',
          margin: 0,
          padding: 0,
          border: 'none',
          outline: 'none',
          zIndex: 0,
          backgroundColor: 'transparent',
          display: 'block'
        }}
      >
        <source src={videoWoolHomescreen} type="video/mp4" />
      </video>
      <div 
        className="fixed cursor-pointer" 
        onClick={onEnter}
        data-name="MacBook Pro - 134"
        style={{ 
          margin: 0, 
          padding: 0, 
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 1,
          backgroundColor: 'transparent',
          pointerEvents: 'auto'
        }}
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10" data-name="Heading 1" style={{ zIndex: 10 }}>
          <p className="font-['Inter:Black',sans-serif] font-black leading-[96px] not-italic text-[96px] text-center text-nowrap text-white tracking-[-1.92px] whitespace-pre">FEEL YOURSELF</p>
        </div>
        <div className="absolute left-1/2 bottom-[15%] -translate-x-1/2 z-10" data-name="Paragraph" style={{ zIndex: 10 }}>
          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[28px] not-italic text-[18px] text-center text-nowrap text-white tracking-[-0.4395px] whitespace-pre">Tap anywhere to start</p>
        </div>
      </div>
    </>
  );
}

export default function App() {
  const [showHome, setShowHome] = useState(true);
  const [currentProductIndex, setCurrentProductIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showCursor, setShowCursor] = useState(false);
  const [rubProgress, setRubProgress] = useState(0);
  const [isRubbing, setIsRubbing] = useState(false);

  const currentProduct = products[currentProductIndex];
  const rubThreshold = 300; // pixels of movement needed
  
  if (showHome) {
    return <HomeScreen onEnter={() => setShowHome(false)} />;
  }

  const handleBack = () => {
    if (isZoomed) {
      // If video is playing, just close it and return to product image
      setIsZoomed(false);
    } else {
      // If on product image, go back to home screen
      setShowHome(true);
      setIsZoomed(false);
      setCurrentProductIndex(0);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsRubbing(true);
    setRubProgress(0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isRubbing) {
      const movement = Math.abs(e.movementX) + Math.abs(e.movementY);
      const newProgress = rubProgress + movement;
      setRubProgress(newProgress);
      
      if (newProgress >= rubThreshold) {
        setIsZoomed(true);
        setIsRubbing(false);
        setRubProgress(0);
      }
    }
  };

  const handleMouseUp = () => {
    setIsRubbing(false);
    // Reset progress after a short delay if threshold not met
    setTimeout(() => setRubProgress(0), 500);
  };

  const handleMouseLeave = () => {
    setIsRubbing(false);
    setTimeout(() => setRubProgress(0), 500);
  };

  const handleProductSelect = (index: number) => {
    setCurrentProductIndex(index);
    setIsZoomed(false); // Close video view when selecting new product
    setShowMenu(false);
  };

  return (
    <div className="bg-[#f7f7f7] relative w-full min-h-screen overflow-hidden">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-40">
        {/* Back Button */}
        <button
          onClick={handleBack}
          className="absolute left-[48px] top-[52px] size-[24px] hover:opacity-70 transition-opacity"
        >
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
            <g clipPath="url(#clip0_1_102)">
              <path d={svgPaths.p8d2f900} fill="black" />
            </g>
            <defs>
              <clipPath id="clip0_1_102">
                <rect fill="white" height="24" width="24" />
              </clipPath>
            </defs>
          </svg>
        </button>

        {/* Logo */}
        <div className="absolute left-1/2 top-[56px] -translate-x-1/2 flex items-center justify-center">
          <img
            alt="MATALAN"
            className="h-[16px] w-auto pointer-events-none"
            src={imgLogo}
          />
        </div>

        {/* Menu Button */}
        {!showMenu && (
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="absolute right-[48px] top-[52px] h-[24px] w-[24px] flex items-center justify-center hover:opacity-70 transition-opacity"
          >
            <div className="h-[12px] w-[17px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 13">
                <line stroke="black" x2="17" y1="0.5" y2="0.5" />
                <line stroke="black" x2="17" y1="6.5" y2="6.5" />
                <line stroke="black" x2="17" y1="12.5" y2="12.5" />
              </svg>
            </div>
          </button>
        )}
      </header>

      {/* Main Content */}
      <main className="relative w-full h-screen">
        <AnimatePresence mode="wait">
          {!isZoomed ? (
            <motion.div
              key="product-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              transition={{ duration: 0.6 }}
              className="relative w-full h-full"
            >
              {/* Product Image */}
              <div
                className="absolute h-[448px] left-[calc(50%+0.5px)] top-1/2 translate-x-[-50%] translate-y-[-50%] w-[457px] cursor-pointer select-none"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseLeave}
                onMouseEnter={() => setShowCursor(true)}
              >
                <div className="absolute inset-0 pointer-events-none">
                  <img
                    alt={currentProduct.name}
                    className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
                    src={currentProduct.image}
                    draggable={false}
                  />
                </div>
                
                {/* Rub Progress Indicator */}
                {isRubbing && rubProgress > 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 rounded-full px-4 py-2 shadow-lg"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-[#9d2f26]"
                          style={{ width: `${(rubProgress / rubThreshold) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs">Rub to feel</span>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Top Tag - "Green Co Ord Top" */}
              <div className="absolute contents left-[calc(58.33%+15px)] top-[226px]">
                <motion.div
                  key={`top-tag-${currentProduct.id}`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7, duration: 0.5, type: "spring" }}
                >
                  <div className="absolute bg-[#9d2f26] h-[44px] left-[calc(58.33%+25px)] opacity-90 top-[226px] w-[154px]" />
                  <div className="absolute flex flex-col font-['Playfair_Display',serif] font-normal justify-center leading-[0] left-[calc(58.33%+101.5px)] text-[#f4f2eb] text-[14px] text-center text-nowrap top-[248px] translate-x-[-50%] translate-y-[-50%]">
                    <p className="leading-[1.4] whitespace-pre">{currentProduct.tags[0].label}</p>
                  </div>
                </motion.div>

                {/* Connecting Line */}
                <motion.div
                  key={`top-line-${currentProduct.id}`}
                  className="absolute flex h-[12px] items-center justify-center left-[calc(58.33%+15px)] top-[281px] w-[163.5px]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 0.6 }}
                >
                  <div className="flex-none rotate-[180deg]">
                    <div className="h-[12px] relative w-[163.5px]">
                      <div className="absolute bottom-[-4.17%] left-0 right-[-0.22%] top-[-2.95%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 164 13">
                          <motion.path
                            d={svgPaths.p392ee800}
                            stroke="#A6433B"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ delay: 1, duration: 0.6 }}
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Bottom Tag - "100% Cotton" */}
              <div className="absolute contents left-[calc(33.33%+0.5px)] top-[710px]">
                <motion.div
                  key={`bottom-tag-${currentProduct.id}`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9, duration: 0.5, type: "spring" }}
                >
                  <div className="absolute bg-[#9d2f26] h-[44px] left-[calc(33.33%+0.5px)] opacity-90 top-[710px] w-[120px]" />
                  <p className="absolute font-['Playfair_Display',serif] font-normal leading-[1.4] left-[calc(33.33%+60.5px)] text-[#f4f2eb] text-[14px] text-center top-[722px] translate-x-[-50%] w-[83px]">
                    {currentProduct.tags[1].label}
                  </p>
                </motion.div>

                {/* Connecting Line */}
                <motion.div
                  key={`bottom-line-${currentProduct.id}`}
                  className="absolute h-[12px] left-[33.33%] top-[687px] w-[130px]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                >
                  <div className="absolute bottom-[-4.17%] left-0 right-[-0.27%] top-[-2.95%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 131 13">
                      <motion.path
                        d="M0 12.3536H118L130 0.353553"
                        stroke="#A6433B"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: 1.2, duration: 0.6 }}
                      />
                    </svg>
                  </div>
                </motion.div>
              </div>

              {/* Cursor Indicator */}
              {showCursor && !isRubbing && rubProgress === 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute left-[calc(50%+18px)] top-[522px]"
                >
                  <div className="flex flex-col items-center justify-center gap-2">
                    <div className="rotate-[315deg]">
                      <PointerCursor />
                    </div>
                    <p className="text-sm text-gray-700 bg-white/80 px-3 py-1 rounded-full">
                      Rub to feel the fabric
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="video-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="fixed inset-0 w-screen h-screen bg-black z-10"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeInOut", delay: 0.2 }}
                className="absolute inset-0 w-full h-full"
              >
                {isYouTubeUrl(currentProduct.video) ? (
                  <iframe
                    src={getEmbedUrl(currentProduct.video)}
                    className="w-full h-full"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    style={{ border: 'none' }}
                  />
                ) : (
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    <source src={currentProduct.video} type="video/mp4" />
                  </video>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Product Menu Overlay */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-[100]"
            onClick={() => setShowMenu(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="absolute right-0 top-0 bottom-0 w-[400px] bg-white shadow-2xl p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-['Playfair_Display',serif] text-2xl">Products</h2>
                <button
                  onClick={() => setShowMenu(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M18 6L6 18M6 6L18 18"
                      stroke="black"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                {products.map((product, index) => (
                  <button
                    key={product.id}
                    onClick={() => handleProductSelect(index)}
                    className={`
                      w-full p-4 rounded-lg border-2 transition-all text-left
                      ${
                        index === currentProductIndex
                          ? "border-[#9d2f26] bg-[#9d2f26]/5"
                          : "border-gray-200 hover:border-gray-300"
                      }
                    `}
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-20 object-cover rounded"
                      />
                      <div>
                        <p className="font-['Playfair_Display',serif] text-lg">
                          {product.name}
                        </p>
                        <p className="text-sm text-gray-600">Product {index + 1}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
