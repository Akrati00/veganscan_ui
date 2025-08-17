"use client";
import { useState, useEffect, ReactElement } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  CheckCircle2,
  PlusCircle,
  MessageSquare,
  Download,
  Leaf,
  ArrowLeft,
  ArrowRight,
  Info,
  Settings,
} from "lucide-react";

// --- Types ---
type Feature = {
  icon: ReactElement;
  title: string;
  description: string;
  images: string[];
};

type PhoneMockupProps = {
  images: string[];
};

// --- Feature Data ---
const features: Feature[] = [
  {
    icon: <Camera className="w-8 h-8 text-green-600" />,
    title: "Smart Barcode Scanner",
    description:
      "Choose Live Scanning or upload an image. Instantly detects product barcodes to fetch details.",
    images: ["welcome.png", "scanner-view-1.png", "scanner-view-2.png"],
  },
  {
    icon: <CheckCircle2 className="w-8 h-8 text-green-600" />,
    title: "Vegan Product Analysis",
    description:
      "Clearly shows if a product is ✅ Vegan, ❌ Not Vegan, or ⚠️ Maybe Vegan for instant decisions. Displays a detailed ingredient list categorized as 🌿 Vegan, 🥩 Non-Vegan, or ❓ Unknown.",
    images: ["analysis-view-1.png", "analysis-view-2.png", "analysis-view-3.png"],
  },
  {
    icon: <PlusCircle className="w-8 h-8 text-green-600" />,
    title: "Community Contribution",
    description:
      "If details are missing, our Contribution Form lets you help the community by adding product info. Also added OCR to extract text from images for better accuracy.",
    images: ["contribution-form-1.png", "contribution-form-2.png"],
  },
  {
    icon: <MessageSquare className="w-8 h-8 text-green-600" />,
    title: "User Feedback System",
    description:
      "Share thoughts or report issues through our Feedback Form to help us improve VeganScan.",
    images: ["feedback-form-1.png", "feedback-form-2.png"],
  },
  {
    icon: <Info className="w-8 h-8 text-green-600" />,
    title: "About & Mission",
    description:
      "Learn about our mission, meet the team, and get your new vegan fact of the day.",
    images: ["about-1.png", "about-2.png"],
  },
  {
    icon: <Settings className="w-8 h-8 text-green-600" />,
    title: "Customizable Settings",
    description:
      "Customize font size, manage sound effects, clear cache, and reset preferences to tailor the app to your needs.",
    images: ["settings-1.png", "settings-2.png"],
  },
];

// --- Reusable Phone Mockup with Image Slideshow ---
const PhoneMockup = ({ images }: PhoneMockupProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  useEffect(() => {
    setCurrentImageIndex(0);

    if (images.length > 1) {
      const slideshowInterval = setInterval(() => {
        setCurrentImageIndex(
          (prevIndex) => (prevIndex + 1) % images.length
        );
      }, 3000);

      return () => clearInterval(slideshowInterval);
    }
  }, [images]);

  return (
    <div className="relative mx-auto border-gray-900 bg-gray-800 border-[14px] rounded-[2.5rem] h-[550px] w-[270px] md:h-[600px] md:w-[300px] shadow-2xl">
      <div className="w-[148px] h-[18px] bg-gray-800 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute"></div>
      <div className="rounded-[2rem] overflow-hidden w-full h-full bg-white">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImageIndex}
            src={`/images/${images[currentImageIndex]}`}
            alt={images[currentImageIndex]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5}}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
      </div>
    </div>
  );
};

// --- Main Page Component ---
export default function VeganScanLandingPage() {
  const [[activeIndex, direction], setActiveIndex] = useState<[number, number]>([0, 0]);

  const paginate = (newDirection: number) => {
    const newIndex =
      (activeIndex + newDirection + features.length) % features.length;
    setActiveIndex([newIndex, newDirection]);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: { zIndex: 1, x: 0, opacity: 1 },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? "100%" : "-100%",
      opacity: 0,
    }),
  };

  const currentFeature = features[activeIndex];

  return (
    <div className="relative min-h-screen bg-green-50 font-sans text-gray-800 flex flex-col justify-between overflow-x-hidden">
      {/* Background decoration */}
      <Leaf className="absolute top-0 left-0 w-72 h-72 text-green-200/40 opacity-50 -translate-x-1/2 -translate-y-1/2" />
      <Leaf className="absolute bottom-0 right-0 w-72 h-72 text-green-200/40 opacity-50 translate-x-1/2 translate-y-1/2" />

      {/* Header */}
      <header className="text-center pt-20 pb-12 px-6 z-10">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-green-700 to-green-500 text-transparent bg-clip-text"
        >
          🌱 VeganScan
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-4 text-lg md:text-xl max-w-xl mx-auto text-gray-600"
        >
          Scan → Analyze → Decide → Contribute. <br /> Finding vegan products has never been this easy.
        </motion.p>
      </header>

      {/* Features Carousel Section */}
      <main className="flex-grow flex flex-col items-center justify-center container mx-auto px-4 relative">
        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
          {/* Carousel Container */}
          <div className="relative h-[400px] md:h-[300px] md:col-start-2 overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.4 },
                }}
                className="w-full absolute top-1/2 -translate-y-1/2 flex flex-col items-center text-center md:items-start md:text-left"
              >
                <div className="bg-green-100 p-4 rounded-full mb-4">
                  {currentFeature.icon}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                  {currentFeature.title}
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mt-3 max-w-sm">
                  {currentFeature.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Phone Mockup */}
          <div className="relative h-[550px] w-[270px] md:h-[600px] md:w-[300px] mx-auto md:col-start-1 md:row-start-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 1 }}
                className="absolute inset-0"
              >
                <PhoneMockup images={currentFeature.images} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="mt-8 md:mt-0 flex justify-center items-center gap-4 w-full max-w-5xl z-10">
          <button
            onClick={() => paginate(-1)}
            className="bg-white/80 p-3 rounded-full shadow-md hover:bg-green-100 transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </button>
          <div className="flex gap-2">
            {features.map((_, i) => (
              <div
                key={i}
                onClick={() => {
                  const newDirection = i > activeIndex ? 1 : -1;
                  setActiveIndex([i, newDirection]);
                }}
                className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all duration-300 ${
                  activeIndex === i ? "bg-green-600 scale-125" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => paginate(1)}
            className="bg-white/80 p-3 rounded-full shadow-md hover:bg-green-100 transition-colors"
          >
            <ArrowRight className="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </main>

      {/* Footer / CTA */}
      <footer className="text-center py-12 px-6 mt-12 z-10">
        {/* <motion.a
          href="#"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-3 bg-green-600 text-white font-bold py-4 px-8 rounded-full shadow-lg shadow-green-500/30 hover:bg-green-700 transition-all text-lg"
        >
          <Download className="w-6 h-6" />
          Download the App
        </motion.a> */}
        <p className="text-gray-500 mt-8 text-sm">
          © 2025 VeganScan. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
