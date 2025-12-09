"use client";

import Image from "next/image";
// import Link from "next/link";
import toast from "react-hot-toast";

import Products from "@/app/JsonData/TopSelling.json";

export default function TopSelling() {
  const handleAddTocart = (product: any) => {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingProduct = cart.find((item: any) => item.Id === product.Id);

    if (existingProduct) {
      toast(`${product.title} is already in the cart!`, {
        icon: "⚠️",
        style: {
          border: "1px solid #facc15",
          padding: "16px",
          color: "#333",
          background: "#fff9c4",
        },
      });
    } else {
      cart.push({ ...product, qty: 1 });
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

      {/* best selling products */}

      <div className="my-10">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {Products.map((product, index) => (
            <div
              key={`${product.Id}-${index}`}
              className="border border-gray-300 bg-white p-4 shadow-sm hover:shadow-md transition-all cursor-pointer duration-300 "
            >
              <div className="relative flex justify-center items-center w-full h-50">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={180}
                  height={180}
                  className="object-contain mt-10"
                />
                
                <div
                  onClick={() => handleAddTocart(product)}
                  className="absolute top-0 right-0 flex justify-between items-center mt-0.1"
                >
                  <button
                    className="px-4 py-2 flex gap-2 font-semibold 
                                      rounded-full text-md  hover:text-white cursor-pointer transition"
                  >
                    Add <div className="bi bi-cart"></div>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
