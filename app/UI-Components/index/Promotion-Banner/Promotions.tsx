"use client";

import Image from "next/image";
import { StaticImageData } from "next/image";

import promotionalBanner1 from "@/public/promotional-banner-img1.png";
import promotionalBanner2 from "@/public/promotional-banner-img2.png";
import promotionalBanner3 from "@/public/promotional-banner-img3.png";
import Link from "next/link";

type BannerType = {
  image: StaticImageData;
  heading: string;
};

const banners: BannerType[] = [
  { image: promotionalBanner1, heading: "Bluetooth Speker" },
  { image: promotionalBanner2, heading: "Beat Pro X3" },
  { image: promotionalBanner3, heading: "Season for mobiles" },
];

export default function Promotions() {
  return (
    <div className="px-[6%] lg:px-[4%] py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {banners.map((banner, index) => (
          <div
            key={index}
            className="relative h-[280x] rounded-lg overflow-hidden"
          >
            <Image
              src={banner.image}
              alt={`Banner ${index + 1}`}
              className="w-full h-full"
            />
            <div className="banner-content absolute bottom-[5%] left-[5%]">
              <h2 className="Merienda font-bold text-3xl leading-11 whitespace-pre-line bg-[var(--prim-color)] px-2 text-white rounded-lg">
                {banner.heading}
              </h2>
              <Link href="/UI-Component/Shop">
              <button className="px-5 py-3 rounded-full text-white font-bold mt-5 bg-[var(--prim-color)] hover:bg-white hover:text-[var(--prim-color)] transition-all duration-300 cursor-pointer">
                Shop Now <i className="bi bi-arrow-right ps-2"></i>{" "}
              </button></Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
