"use client";

import Image from "next/image";
import { StaticImageData } from "next/image";

import { Swiper , SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import Category1 from "@/public/Category1.png";
import Category2 from "@/public/Category2.png";
import Category3 from "@/public/Category3.png";
import Category4 from "@/public/Category4.png";
import Category5 from "@/public/Category5.png";
import Category6 from "@/public/Category6.png";
import Category7 from "@/public/Category7.png";
import Category8 from "@/public/Category8.png";

type CategoryType = {
    image: StaticImageData;
    title: string;
    products: String;
}

const categories: CategoryType[] = [
{ image: Category1, title: "Vegetables", products: "125+ Products" },
{ image: Category2, title: "Fish & Meats", products: "90+ Products" },
{ image: Category3, title: "Desserts", products: "80+ Products" },
{ image: Category4, title: "Drinks & Juice", products: "60+ Products" },
{ image: Category5, title: "Animals Food", products: "100+ Products" },
{ image: Category6, title: "Fresh Fruits", products: "70+ Products" },
{ image: Category7, title: "Yummy Candy", products: "50+ Products" },
{ image: Category8, title: "Dairy & Eggs", products: "45+ Products" },
]

export default function Categories() {
  return (
    <div className="px-[6%] lg:px-[4%] py-10">
      <Swiper slidesPerView={6}
      spaceBetween={20}
      loop={true}
      modules={[ Autoplay ]}
      autoplay={{
        delay: 1500,
      }}
      speed={1500}
      breakpoints={{
        1400: { slidesPerView: 5 },
        1200: { slidesPerView: 4.5 },
        800: { slidesPerView: 4 },
        900: { slidesPerView: 3 },
        1500: { slidesPerView: 2 },
        1000: { slidesPerView: 1 },
      }}
      className="ctg-swiper"
      >

        {categories.map((category, index) => (
            <SwiperSlide key={index}>
                <div className="category-wrap flex flex-col justify-between items-center cursor-pointer  shadow-xl rounded-lg">
                    <div className="category-image h-[130px]">
                        <Image 
                    src={category.image}
                    alt={category.title}
                    className="transition-all duration-300 h-full object-cover"
                    />
                    </div>
                    <div className="category-info my-2 text-center">
                        <h2 className="text-lg font-bold hover:text-[var(--prim-color)] transition-all duration-300">{category.title}</h2>
                        <p>{category.products}</p>
                    </div>

                </div>
            </SwiperSlide>
        ))}

      </Swiper>
    </div>
  )
}
