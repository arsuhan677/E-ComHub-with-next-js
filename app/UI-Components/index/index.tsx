import Categories from "./Categoris/Categories";
import Deals from "./Deals/Deals";
import Hero from "./Headre/Hero";
import Offers from "./Offers-Banner/Offers";
import Promotions from "./Promotion-Banner/Promotions";
import TopSelling from "./Top-Selling/TopSelling";

export default function Index() {
  return (
    <div>
        <Hero />
        <Categories />
        <Promotions />
        <Deals />
        <Offers />
        <TopSelling />
      
    </div>
  )
}
