import { Swiper, SwiperSlide } from "swiper/react";
import useFetchData from "../../hooks/useFetchData";
import type { HomePageBannerType } from "../../types/type";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
const HomePageBanner = () => {
    const {data:desktopBannerData}=useFetchData<HomePageBannerType>("homePageDesktopBanner")
    const {data:mobileBannerData}=useFetchData<HomePageBannerType>("homePageMobileBanner")
    return ( 
    <section className="max-w-410 mx-auto">
        <div className="w-full h-45 lg:hidden">
            <Swiper
            centeredSlides={true}
            autoplay={{
                delay:2500,
                disableOnInteraction:false
            }}
            modules={[Autoplay]}
            className="mySwiper w-full h-full"
        >
            {mobileBannerData.map(banner=>{
                return <SwiperSlide key={banner.id} className="w-full h-full"><img className="w-full h-full object-cover" src={banner.image} alt={banner.bannerTitle} /></SwiperSlide>
            })}
        </Swiper>
        </div>
        <div className="w-full h-100 hidden lg:block">
            <Swiper
            centeredSlides={true}
            autoplay={{
                delay:2500,
                disableOnInteraction:false
            }}
            pagination={{
                clickable:true
            }}
            navigation={true}
            modules={[Autoplay,Pagination,Navigation]}
            className="mySwiper banner-swiper w-full h-full"
        >
            {desktopBannerData.map(banner=>{
                return <SwiperSlide key={banner.id} className="w-full h-full"><img className="w-full h-full object-cover" src={banner.image} alt={banner.bannerTitle} /></SwiperSlide>
            })}
        </Swiper>
        </div>
    </section> );
}
 
export default HomePageBanner;