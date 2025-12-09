"use client";

import Image from "next/image";
import { StaticImageData } from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import Promotional from "@/public/promotional-banner-img3.png";
import Promotional1 from "@/public/promotional-banner-img4.png";

type PromotionalType = {
  image: StaticImageData;
  title: string;
  description: String;
  className?: string;
};

const promotionalData: PromotionalType[] = [
  {
    image: Promotional,
    title: "THE NEW 356 CAMERAS",
    description: "125+ Products",
    className: "Starting at $100",
  },
  {
    image: Promotional1,
    title: "Fish & Meats",
    description: "90+ Products",
    className: "Starting at $70",
  },
];

// import products from "@/app/JsonData/BestDeals.json";
import Link from "next/link";

export default function Deals() {
  
  
  return (
    <div className="px-[6%] lg:px-[4%] my-1">
      <Swiper
        slidesPerView={2}
        spaceBetween={20}
        loop={true}
        modules={[Autoplay]}
        autoplay={{
          delay: 1500,
        }}
        speed={1500}
        breakpoints={{
          1200: { slidesPerView: 2 },
          800: { slidesPerView: 2 },
        }}
        className="deal-swiper"
      >
        {promotionalData.map((promotional, index) => (
          <SwiperSlide>
            <div
              key={index}
              className={`deals-wrap px-5 py-6 rounded-2xl flex flex-col lg:flex-row justify-between items-center border border-gray-100 lg:h-[250px] h-full`}
            >
              <div className="w-full lg:w-1/2 deal-image">
                <Image src={promotional.image} alt={promotional.title} />
              </div>

              <div className="w-full lg:w-1/2 deal-info">
                <h2 className="Merienda font-bold text-3xl leading-11 whitespace-pre-line">
                  {promotional.title}
                </h2>
                <p className="my-2 text-gray-800 font-normal">
                  {promotional.description}
                </p>

                <Link href="?UI-Component/Shop">
                  <button className="px-5 py-3 rounded-full text-white font-bold mt-5 bg-[var(--prim-color)] hover:bg-white hover:text-[var(--prim-color)] transition-all duration-300 cursor-pointer">
                    Shop Now <i className="bi bi-arrow-right ps-2"></i>
                  </button>
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

    </div>
  );
}
