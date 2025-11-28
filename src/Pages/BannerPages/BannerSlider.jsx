import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

import carImg1 from "../../../public/assets/car/car1.jpg";
import carImg2 from "../../../public/assets/car/car2.jpg";
import carImg3 from "../../../public/assets/car/car3.jpg";

const slides = [
    {
        id: 1,
        title: "YOUR BEST",
        highlight: "CAR BOOKING",
        subtitle: "EXPERIENCE",
        image: carImg1
    },
    {
        id: 2,
        title: "FIND YOUR",
        highlight: "PERFECT RIDE",
        subtitle: "ENJOY THE JOURNEY",
        image: carImg2
    },
    {
        id: 3,
        title: "LUXURY &",
        highlight: "COMFORT",
        subtitle: "RIDE IN STYLE",
        image: carImg3
    },
];

export default function BannerSlider() {
    const [current, setCurrent] = useState(0);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    useEffect(() => {
        let loadedCount = 0;
        const imagePromises = slides.map((slide) => {
            return new Promise((resolve) => {
                const img = new Image();
                img.onload = () => {
                    loadedCount++;
                    if (loadedCount === slides.length) {
                        setImagesLoaded(true);
                    }
                    resolve();
                };
                img.onerror = () => resolve();
                img.src = slide.image;
            });
        });

        Promise.all(imagePromises);
    }, []);

    const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);
    const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);

    useEffect(() => {
        const timer = setInterval(nextSlide, 5000);
        return () => clearInterval(timer);
    }, [current]);

    return (
        <div className="relative w-full h-screen overflow-hidden bg-black">

            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
                        }`}
                >
                    <img
                        src={slide.image}
                        className="w-full h-full object-cover"
                        alt="banner"
                        loading={index === 0 ? "eager" : "lazy"}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30"></div>



                    {index === current && (
                        <div className="absolute top-[15%] sm:top-[18%] left-5 sm:left-10 md:left-10 text-white z-20 max-w-[90%] sm:max-w-[700px] animate-fade-in">
                            <h2 className="text-xl sm:text-2xl md:text-4xl font-bold tracking-wide animate-slide-left">
                                {slide.title}
                            </h2>

                            <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold leading-tight mt-2 sm:mt-3 animate-slide-right">
                                <span className="text-white">{slide.highlight.split(" ")[0]}</span>{" "}
                                <span className="text-yellow-500">{slide.highlight.split(" ")[1]}</span>
                            </h1>

                            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mt-2 sm:mt-3 animate-slide-left animation-delay-200">
                                {slide.subtitle}
                            </h2>


                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mt-6 sm:mt-8 animate-slide-left animation-delay-400">
                                <button className="bg-yellow-500 text-black font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl flex items-center gap-2 hover:bg-yellow-600 transition text-sm sm:text-base">
                                    Read More
                                    <ArrowRight size={18} className="text-black sm:w-5 sm:h-5" />
                                </button>

                                <div className="flex items-center gap-2 sm:gap-3 cursor-pointer group">
                                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/20 backdrop-blur-lg border border-white/40 flex justify-center items-center group-hover:bg-white/30 transition">
                                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/60 flex justify-center items-center">
                                            <div className="w-0 h-0 border-l-[10px] sm:border-l-[12px] border-l-yellow-500 border-t-[6px] sm:border-t-[8px] border-t-transparent border-b-[6px] sm:border-b-[8px] border-b-transparent ml-1"></div>
                                        </div>
                                    </div>
                                    <span className="text-base sm:text-lg font-semibold text-yellow-500 group-hover:text-yellow-400 transition">
                                        Watch Video
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            ))}


            <div className="hidden lg:flex absolute right-5 sm:right-10 top-1/2 -translate-y-1/2 flex-col gap-4 sm:gap-6 z-30">
                <button
                    onClick={prevSlide}
                    className="w-12 h-12 sm:w-14 sm:h-14 bg-white/30 backdrop-blur-md hover:bg-white/50 rounded-full flex justify-center items-center transition"
                >
                    <ChevronLeft size={24} className="text-white sm:w-[30px] sm:h-[30px]" />
                </button>
                <button
                    onClick={nextSlide}
                    className="w-12 h-12 sm:w-14 sm:h-14 bg-white/30 backdrop-blur-md hover:bg-white/50 rounded-full flex justify-center items-center transition"
                >
                    <ChevronRight size={24} className="text-white sm:w-[30px] sm:h-[30px]" />
                </button>
            </div>

            <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideLeft {
          from { 
            opacity: 0;
            transform: translateX(-50px);
          }
          to { 
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideRight {
          from { 
            opacity: 0;
            transform: translateX(50px);
          }
          to { 
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }
        
        .animate-slide-left {
          animation: slideLeft 0.8s ease-out;
        }
        
        .animate-slide-right {
          animation: slideRight 0.8s ease-out;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        
        .animation-delay-400 {
          animation-delay: 0.4s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
      `}</style>
        </div>
    );
}