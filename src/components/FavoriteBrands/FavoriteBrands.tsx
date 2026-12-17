import useFetchData from "../../hooks/useFetchData";
import type { FavroriteBrands } from "../../types/type";
import star from "../../assets/images/starSvg.svg"
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const FavoriteBrands = () => {
    const {data}=useFetchData<FavroriteBrands>("favoriteBrands")
    return ( 
        <section className="max-w-329 mx-auto mt-4 flex flex-col gap-2 lg:border lg:border-gray-300 lg:rounded-xl lg:px-4 lg:py-6">
            <div className="w-full flex items-center gap-2 font-bold">
                <img src={star} alt="" />
                <h2>محبوب ترین برندها</h2>
            </div>
            <div className="w-full">
                <Swiper
                slidesPerView={3.5}
                spaceBetween={10}
                breakpoints={{
                    640:{
                        slidesPerView:6.2
                    },
                    768:{
                        slidesPerView:7.5
                    },
                    1024:{
                        slidesPerView:9.5
                    },
                    1280:{
                        slidesPerView:12
                    }
                }}
                className="mySwiper w-full">
                    {data.map(elem=>{
                        return <SwiperSlide key={elem.id} className="flex flex-col gap-2 bg-white border border-gray-300 rounded-lg overflow-hidden text-xs font-bold cursor-pointer">
                            <img className="h-24.5 w-full object-contain" src={elem.image} alt={elem.title} />
                            <div className="w-full py-1">
                                <h4 className="text-center">{elem.title}</h4>
                            </div>
                        </SwiperSlide>
                    })}
                </Swiper>
            </div>
        </section>
     );
}
 
export default FavoriteBrands;