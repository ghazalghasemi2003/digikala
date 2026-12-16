import { ChevronLeft } from "lucide-react";
import deliverImage from "../../assets/images/deliverySoon.webp"
import { Swiper, SwiperSlide } from "swiper/react";
import ProductCard from "../ProductCard/ProductCard";
import type { Products } from "../../types/type";
import useFetchData from "../../hooks/useFetchData";
const DeliverNow = () => {
    const {data}=useFetchData<Products>("deliveryNow")
    return ( <section className="max-w-329 mx-auto bg-orange-100 mt-4 flex flex-col gap-4 p-4 rounded-xl">
        <div className="flex flex-col gap-2">
            <div className="w-full flex items-center gap-2 font-bold">
                <img className="w-20" src={deliverImage} alt="3 ساعته" />
                <span>تحویل بگیر!</span>
            </div>
            <div className="flex flex-col lg:flex-row lg:justify-between gap-2 py-2 px-1 rounded-lg bg-orange-200">
                <div className="flex items-center gap-3 text-xs font-bold">
                    <span className="w-5"><svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1024 1024'><path d='M544 670c0 17-14 32-32 32s-32-15-32-32v-184c0-18 15-32 32-32s32 14 32 32v184zM480 354c0-18 14-32 32-32s32 14 32 32c0 17-14 33-32 33s-32-13-32-31v-2zM512 107c-223 0-405 181-405 405 0 223 182 405 405 405s405-182 405-405c0-224-182-405-405-405z' fill="#ff6600"/></svg></span>
                    <p>برای بررسی امکان ارسال، آدرس را انتخاب کنید.</p>
                </div>
                <div className="w-full flex justify-end lg:w-fit">
                    <button className="w-fit flex items-center gap-1 p-1 text-xs text-[#ff6600] cursor-pointer">
                    انتخاب آدرس
                    <ChevronLeft size={15}/>
                </button>
                </div>
            </div>
        </div>
        <div className="w-full bg-orange-100/70">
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
                        return <SwiperSlide key={elem.id} className="h-full! w-full bg-white border border-gray-300 rounded-lg overflow-hidden relative">
                            <ProductCard image={elem.productImage} title={elem.productTitle} oldprice={elem.oldPrice} discount={elem.discount} rating={elem.rating}/>
                            <div className="absolute w-full h-full top-0 left-0 bg-orange-100/70"></div>
                        </SwiperSlide>
                    })}
                </Swiper>
            </div>
    </section> );
}
 
export default DeliverNow;