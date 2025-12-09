"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";

export default function Hero() {
  const slides = [
    {
      title: "Xbox One Pro",
      highlight: "Wireless",
      subtitle: "Controller",
      description: "Revolution Pro Controller.",
      image: "/hero-img1.png",
    },
    {
      title: "PlayStation 5",
      highlight: "DualSense",
      subtitle: "Controller",
      description: "Experience next-gen gaming.",
      image: "/hero-img2.png",
    },
    {
      title: "Nintendo Switch",
      highlight: "Joy-Con",
      subtitle: "Controller",
      description: "Fun for everyone.",
      image: "/hero-img2.png",
    },
  ];

  return (
    <div className="w-full h-[500px] relative">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        navigation
        loop
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            {/* Background Blur */}
            <div
              className="w-full h-full relative"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-white bg-opacity-20 backdrop-blur-sm"></div>

              {/* Flex Content */}
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between h-full px-5 md:px-20 gap-10">
                {/* Text */}
                <div className="text-left max-w-lg">
                  <h1 className="text-4xl md:text-5xl font-bold mb-2">
                    {slide.title}{" "}
                    <span className="text-blue-600">{slide.highlight}</span>{" "}
                    {slide.subtitle}
                  </h1>
                  <p className="text-gray-700 mb-4">{slide.description}</p>{" "}
                  <button className="px-5 py-3 rounded-full text-white font-bold mt-5 bg-[var(--prim-color)] hover:bg-white hover:text-[var(--prim-color)] transition-all duration-300 cursor-pointer">
                    Shop Now <i className="bi bi-arrow-right ps-2"></i>{" "}
                  </button>
                </div>

                {/* Product Image */}
                <div className="md:w-1/2 flex justify-center">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="rounded-lg shadow-lg max-h-[400px]"
                  />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
