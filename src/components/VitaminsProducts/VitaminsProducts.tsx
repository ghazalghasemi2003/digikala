import { ChevronLeft } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import useFetchData from "../../hooks/useFetchData";
import type { Products } from "../../types/type";
import ProductCard from "../ProductCard/ProductCard";

const VitaminsProducts = () => {
    const {data}=useFetchData<Products>("vitaminProducts")
    return ( 
        <section className="max-w-329 mx-auto mt-8 border border-gray-300 flex flex-col gap-4 xl:gap-6 p-4 rounded-2xl">
            <div className="w-full flex items-center justify-between">
                <div className="flex flex-col gap-2">
                    <h2 className="font-bold text-base lg:text-xl">ویتامین‌ها و مواد معدنی</h2>
                    <span className="text-xs lg:text-sm">بر اساس سلیقه شما</span>
                </div>
                <button className="flex items-center gap-2 p-2 cursor-pointer lg:bg-gray-200 rounded-lg font-bold">
                    <span className="text-xs hidden lg:block">مشاهده همه</span>
                    <span className="lg:hidden text-xs">همه</span>
                    <ChevronLeft size={15}/>
                </button>
            </div>
            <div className="w-full">
                <Swiper
                spaceBetween={6}
                slidesPerView={2.4}
                breakpoints={{
                    640:{
                        slidesPerView:4.2
                    },
                    768:{
                        slidesPerView:5
                    },
                    1024:{
                        slidesPerView:6
                    },
                    1280:{
                        slidesPerView:7
                    }
                }}
                className="mySwiper w-full rounded-lg">
                    {data.map(elem=>{
                        return <SwiperSlide key={elem.id} className="h-full! w-full bg-white border border-gray-300 rounded-lg overflow-hidden">
                            <ProductCard image={elem.productImage} title={elem.productTitle} oldprice={elem.oldPrice} discount={elem.discount} rating={elem.rating}/>
                        </SwiperSlide>
                    })}
                </Swiper>
            </div>
        </section>
     );
}
 
export default VitaminsProducts;