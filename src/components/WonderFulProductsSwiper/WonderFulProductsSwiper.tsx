import { ChevronLeft } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import useFetchData from "../../hooks/useFetchData";
import type { Products } from "../../types/type";
import ProductCard from "../ProductCard/ProductCard";
// import React  from "react";
const WonderFulProductsSwiper = () => {
    const {data:productsData}=useFetchData<Products>("wonderfulProducts")
    return ( 
        <section className="mt-8 w-full max-w-329 mx-auto bg-(--color-red) py-2 rounded-xl lg:py-4 flex max-lg:flex-col lg:flex-row gap-4 lg:gap-0 overflow-hidden justify-between *:shrink-0">
            <div className="flex w-full lg:w-fit lg:flex-col lg:justify-center items-center justify-between text-white px-3 lg:gap-4">
                <div className="flex lg:flex-col items-center gap-2 lg:gap-8">
                    <img className="w-8 lg:w-18" src="https://dkstatics-public.digikala.com/digikala-static/0d072059918d0c22b88320554ce4b3e07d0472f2_1746354551.svg" alt="" />
                    <img className="w-28" src="https://dkstatics-public.digikala.com/digikala-static/e0c05f5d67bf71be7605ec22cb3ee6be57d43e94_1746354561.svg" alt="" />
                    {/* <span className="countdown font-mono text-2xl">
                        <span style={{"--value":10} as React.CSSProperties } aria-live="polite" aria-label={counter}>10</span>:
                        <span style={{"--value":24} as React.CSSProperties } aria-live="polite" aria-label={counter}>24</span>:
                        <span style={{"--value":59, "--digits":2} as React.CSSProperties } aria-live="polite" aria-label={counter}>59</span>
                    </span> */}
                </div>
                <a className="cursor-pointer flex gap-2 items-center text-xs lg:bg-white rounded-lg lg:text-black lg:p-2">
                    <span className="lg:hidden">همه</span>
                    <span className="hidden lg:block">مشاهده همه</span>
                    <ChevronLeft size={15}/>
                </a>
            </div>
            <div className="lg:w-[90%] max-lg:pr-4">
                <Swiper
                spaceBetween={3}
                slidesPerView={2.7}
                
                breakpoints={{
                    640:{
                        slidesPerView:4.8
                    },
                    768:{
                        slidesPerView:5.8
                    },
                    1024:{
                        slidesPerView:5.8
                    },
                    1280:{
                        slidesPerView:7
                    }
                }}
                className="mySwiper w-full rounded-lg h-full">
                    {productsData.map(product=>{
                        return <SwiperSlide key={product.id} className="h-full! w-full bg-white">
                            <ProductCard image={product.productImage} title={product.productTitle} oldprice={product.oldPrice} discount={product.discount} rating={product.rating}/>
                        </SwiperSlide>
                    })}
                </Swiper>
            </div>
        </section>
     );
}
 
export default WonderFulProductsSwiper;