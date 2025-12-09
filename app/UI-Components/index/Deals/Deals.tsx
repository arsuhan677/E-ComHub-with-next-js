"use client";

import Image from "next/image";
import { StaticImageData } from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import Deal1 from "@/public/Deals-bg2.png";
import Deal2 from "@/public/Category3.png";
import Deal3 from "@/public/Category4.png";

type DealType = {
  image: StaticImageData;
  title: string;
  description: String;
  className?: string;
};

const dealsData: DealType[] = [
  {
    image: Deal1,
    title: "THE NEW 356 CAMERAS",
    description: "125+ Products",
    className: "Starting at $100",
  },
  {
    image: Deal2,
    title: "Fish & Meats",
    description: "90+ Products",
    className: "Starting at $70",
  },
  {
    image: Deal3,
    title: "kitchen appliances",
    description: "80+ Products",
    className: "Starting at $80",
  },
];

import products from "@/app/JsonData/BestDeals.json";
import Link from "next/link";
import toast from "react-hot-toast";

export default function Deals() {

  const handleAddTocart = (product: any) => {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingProduct = cart.find((item: any) => item.Id === product.Id);

    if (existingProduct) {
      toast(`${product.title} is already in the cart!`, {
        icon: '⚠️',
        style: {
          border: '1px solid #facc15',
          padding: '16px',
          color: '#333',
          background: '#fff9c4',
        },
      })
      
    } else {
      cart.push({...product, qty: 1});
      localStorage.setItem("cart", JSON.stringify(cart));
      window.dispatchEvent(new Event("storageUpdaet"));

      toast.success(`${product.title} added to cart!`);
    }
  };
  
  
  return (
    <div className="px-[6%] lg:px-[4%] py-10">
      <div className="title my-10 flex flex-col lg:flex-row justify-between items-start gap-4">
        <h1 className="text-4xl Unbounded">Today's Best Deals.</h1>
      </div>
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
          900: { slidesPerView: 2 },
          1500: { slidesPerView: 1 },
          1000: { slidesPerView: 1 },
        }}
        className="deal-swiper"
      >
        {dealsData.map((deal, index) => (
          <SwiperSlide>
            <div
              key={index}
              className={`deals-wrap px-5 py-6 rounded-2xl flex flex-col lg:flex-row justify-between items-center border border-gray-100 lg:h-[250px] h-full`}
            >
              <div className="w-full lg:w-1/2 deal-image">
                <Image src={deal.image} alt={deal.title} />
              </div>

              <div className="w-full lg:w-1/2 deal-info">
                <h2 className="Merienda font-bold text-3xl leading-11 whitespace-pre-line">
                  {deal.title}
                </h2>
                <p className="my-2 text-gray-800 font-normal">
                  {deal.description}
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

      {/* Best deals products */}
      <div className="my-20">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {products.map((product, index) => (
            <div
              key={index}
              className="product-wrap border border-gray-300 rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-all hover:border-[var(--prim-color)] cursor-pointer duration-300"
            >
              <div className="relative flex justify-center items-center w-full h-50">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={160}
                  height={180}
                  className="object-contain mt-10"
                />
                <div
                onClick={() => handleAddTocart(product)}
                 className="absolute top-0 right-0 flex justify-between items-center mt-0.1">
                  <button
                    className="px-4 py-2 flex gap-2 font-semibold text-[var(--prim-color)] bg-[var(--prim-light)]
                      rounded-full text-md hover:bg-[var(--prim-color)] hover:text-white cursor-pointer transition"
                  >
                    Add <div className="bi bi-cart"></div>
                  </button>
                </div>
              </div>
              <Link href={{
                pathname: "/UI-Component/Shop",
                query: { id: product.Id }
              }}
              >
                <div className="space-y-1 mt-5 product-info">
                  <h2 className="text-lg font-bold my-2 transtiton duration-300 lg:line-clamp-1 line-clamp-1 hover:text-blue-700">{product.title}</h2>
                  <span className="flex items-center text-yellow-400 te
                  xt-md">
                    <i className="bi bi-star-fill me-1"></i>{product.review}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500 text-sm line-through">{product.lessprice}</span>
                    <span className="text-xl font-semibold">{product.price}</span><span className="text-gray-500 text-sm">/Qty</span>
                  </div>
                </div>

              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
