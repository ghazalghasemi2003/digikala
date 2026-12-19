import { Swiper, SwiperSlide } from "swiper/react";
import fire from "../../assets/images/fireSvg.svg";
import useFetchData from "../../hooks/useFetchData";
import type { BestSellingProducts } from "../../types/type";
const BestSelling = () => {
  const { data } = useFetchData<BestSellingProducts>("bestselling");
  const groupedProducts = Array.from(
    { length: Math.ceil(data.length / 3) },
    (_, index) => data.slice(index * 3, index * 3 + 3),
  );
  return (
    <section className="max-w-329 mx-auto mt-4 flex flex-col gap-2 lg:gap-4 lg:border lg:border-gray-300 lg:rounded-xl lg:px-4 lg:py-6">
      <div className="w-full flex items-center gap-2 font-bold">
        <img src={fire} alt="" />
        <h2>پرفروش‌ترین‌ها</h2>
      </div>
      <div className="w-full">
        <Swiper
          slidesPerView={1.4}
          spaceBetween={5}
          breakpoints={
            {
              768: {
                slidesPerView: 1.5,
              },
              1024:{
                slidesPerView:4
              }
            }
          }
          className="mySwiper w-full"
        >
          {groupedProducts.map((group, index) => {
            return (
              <SwiperSlide
                key={index}
                className="w-full flex! flex-col! gap-2 lg:gap-6"
              >
                {group.map((elem) => {
                  return (
                    <div
                      key={elem.id}
                      className="flex items-center gap-1 rounded max-lg:border border-gray-300 w-full cursor-pointer overflow-hidden"
                    >
                      <img
                        className="w-18"
                        src={elem.productImage}
                        alt={elem.productDescription}
                      />

                      <div className="w-full h-full flex gap-2 pl-2">
                        <span className="bg-(--color-red) rounded-full w-6! h-6! flex items-center justify-center text-white">
                          {elem.id}
                        </span>

                        <h4 className="text-xs w-full leading-5 line-clamp-2">
                          {elem.productDescription}
                        </h4>
                      </div>
                    </div>
                  );
                })}
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
};

export default BestSelling;
