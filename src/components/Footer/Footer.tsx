import { ChevronUp, Headset } from "lucide-react";
import digikalaLogo from "../../assets/pwa-icon-180.png"
import digikala from "../../assets/digikalaLogo.svg"
import icon1 from "../../assets/images/footerIcons/icon1.svg"
import icon2 from "../../assets/images/footerIcons/icon2.svg"
import icon3 from "../../assets/images/footerIcons/icon3.svg"
import icon4 from "../../assets/images/footerIcons/icon4.svg"
import icon5 from "../../assets/images/footerIcons/icon5.svg"
import useFetchData from "../../hooks/useFetchData";
import type { FooterNavigation } from "../../types/type";
const Footer = () => {
    const footerIcons=[
        {
            id:"1",
            image:icon1,
            title:"اﻣﮑﺎن ﺗﺤﻮﯾﻞ اﮐﺴﭙﺮس"
        },
        {
            id:"2",
            image:icon2,
            title:"امکان پرداخت در محل"
        },
        {
            id:"3",
            image:icon3,
            title:"۷ روز ﻫﻔﺘﻪ، ۲۴ ﺳﺎﻋﺘﻪ"
        },
        {
            id:"4",
            image:icon4,
            title:"۷ هفت روز ضمانت بازگشت کالا"
        },
        {
            id:"5",
            image:icon5,
            title:"ﺿﻤﺎﻧﺖ اﺻﻞ ﺑﻮدن ﮐﺎﻟﺎ"
        }
    ]
    const {data:footerNavigation}=useFetchData<FooterNavigation>("footerNavigation")
    const scrollToTop=(()=>{
        window.scrollTo({
            top:0,
            behavior:"smooth"
        })
    })
    return ( 
        <footer className="mt-4">
            {/* mobile footer start */}
            <div className="flex flex-col gap-2 pt-4 lg:hidden">
                <div className="flex flex-col *:border-b-gray-500 *:flex *:items-center *:justify-between *:px-4 *:py-2 text-xs">
                    <div>
                        <div className="flex items-center gap-1">
                            <span className="bg-gray-300 p-2 rounded-full"><Headset size={18}/></span>
                            <div className="flex flex-col gap-2 text-xs">
                                <span className="font-bold">تماس با پشتیبانی</span>
                                <span>۷ روز هفته، ۲۴ ساعت</span>
                            </div>
                        </div>
                        <button className="bg-gray-300 font-bold px-3 py-2 rounded-full">تماس</button>
                    </div>
                    <div>
                        <div className="flex items-center gap-1">
                            <img className="w-9 rounded-full" src={digikalaLogo} alt="لوگو دیجی کالا" />
                            <div className="flex flex-col gap-2 text-xs">
                                <span className="font-bold">اپلیکیشن دیجی کالا</span>
                                <span>تجربه خرید بهتر</span>
                            </div>
                        </div>
                        <button className="bg-gray-300 font-bold px-3 py-2 rounded-full">دانلود</button>
                    </div>
                </div>
                <div className="w-full">
                    <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                        <input type="radio" name="my-accordion-2" defaultChecked />
                        <div className="collapse-title font-semibold">با دیجی کالا</div>
                        <div className="collapse-content flex flex-col gap-3 *:text-xs text-gray-600">
                            <span>اتاق خبر دیجی کالا</span>
                            <span>فروش در دیجی کالا</span>
                            <span>فرصت های شغلی</span>
                            <span>گزارش تخلف در دیجی کالا</span>
                        </div>
                    </div>
                    <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                        <input type="radio" name="my-accordion-2" />
                        <div className="collapse-title font-semibold">خدمات مشتریان</div>
                        <div className="collapse-content flex flex-col gap-3 *:text-xs text-gray-600">
                            <span>پاسخ به پرسش های متداول</span>
                            <span>رویه های بازگرداندن کالا</span>
                            <span>شرایط استفاده</span>
                        </div>
                    </div>
                </div>
                <h1 className="text-sm text-center font-bold">دیجی کالا؛ بزرگترین فروشگاه اینترنتی ایران</h1>
            </div>
            {/* mobile footer end */}
            {/* desktop footer start */}
            <div className="hidden lg:flex flex-col gap-4 pt-4 px-4 text-xs">
                <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-2">
                        <img className="w-40" src={digikala} alt="لوکو دیجی کالا" />
                        <div className="flex items-center *:px-4">
                            <span className="border-l">تلفن پشتیبانی ۶۱۹۳۰۰۰۰ - ۰۲۱</span>
                            <span className="border-l">۰۲۱-۹۱۰۰۰۱۰۰</span>
                            <span>۷ روز هفته، ۲۴ ساعته پاسخگوی شما هستیم</span>
                        </div>
                    </div>
                    <button onClick={scrollToTop} className="flex items-center gap-3 border rounded-md text-gray-600 px-4 py-2 cursor-pointer outline-none">
                        بازگشت به بالا
                        <ChevronUp size={18}/>
                    </button>
                </div>
                <div className="w-full flex items-center justify-between">
                    {footerIcons.map(elem=>{
                        return <div key={elem.id} className="flex flex-col items-center gap-2">
                            <img className="w-15" src={elem.image} alt={elem.title} />
                            <span>{elem.title}</span>
                        </div>
                    })}
                </div>
                <div className="flex items-center *:grow">
                    <div className="flex items-center *:grow gap-4">
                        {footerNavigation.map(elem=>{
                            return <div key={elem.id} className="flex flex-col gap-4 h-69">
                                <p className="text-base font-bold">{elem.title}</p>
                                {elem.links.map(link=>{
                                    return <p key={link.id} className="text-gray-500 font-bold text-sm">{link.title}</p>
                                })}
                            </div>
                        })}
                    </div>
                    <div className="flex flex-col gap-4 h-69">
                        <p className="text-base font-bold">همراه ما باشید!</p>
                        <div className="flex items-center justify-between">
                            <span className="w-10"><svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1024 1024'><path d='M684 149c29 0 57 6 82 17 26 11 49 27 68 46s34 41 45 67c11 25 17 53 17 82v344c0 29-6 57-17 83-11 25-26 48-45 67-19 19-42 35-68 46-25 11-53 16-82 16h-344c-29 0-57-5-82-16-26-11-49-27-68-46-19-19-34-42-45-67-11-26-17-54-17-83v-344c0-29 6-57 17-82 11-26 26-48 45-67s42-35 68-46c25-11 53-17 82-17h344zM512 335c-27 0-53 5-77 16s-45 25-63 43c-18 17-32 38-42 62-11 24-16 50-16 77s5 53 16 77c10 24 24 45 42 63 18 18 39 32 63 43 24 10 50 15 77 15s53-5 77-15c24-11 45-25 63-43 18-18 32-39 42-63 11-24 16-50 16-77s-5-53-16-77c-10-24-24-45-42-62-18-18-39-32-63-43s-50-16-77-16zM512 404c36 0 67 13 92 38 25 25 38 56 38 91 0 36-13 67-38 92-25 25-56 38-92 38s-67-13-92-38c-25-25-38-56-38-92 0-35 13-66 38-91 25-25 56-38 92-38zM718 278c-7 0-13 1-19 4s-11 5-16 10c-5 5-8 10-11 17s-4 12-4 19c0 6 1 12 4 19s6 11 11 16c5 5 10 8 16 11s12 4 19 4c7 0 13-1 20-4 6-3 11-6 16-11 5-5 8-10 11-16s3-13 3-19c0-7-1-13-3-19s-6-12-11-17c-5-5-10-8-16-10-7-3-13-4-20-4z'/></svg></span>
                            <span className="w-10"><svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1024 1024'><path d='M585 453l286-325h-68l-248 282-198-282h-229l300 427-300 341h68l262-298 209 298h229zM220 178h104l479 670h-104z'/></svg></span>
                            <span className="w-10"><svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1024 1024'><path d='M768 149c71 0 128 57 128 128v512c0 71-57 128-128 128h-512c-71 0-128-57-128-128v-512c0-71 57-128 128-128h512zM243 802h115v-345h-115v345zM646 449c-17 0-35 5-54 15s-32 24-42 39v-46h-115v345h115v-203c0-15 6-29 18-41 11-11 25-17 40-17s29 6 40 17c12 12 18 26 18 41v203h115v-219c0-36-13-67-40-94s-58-40-95-40zM301 253c-19 0-36 7-49 20s-20 30-20 49c0 19 7 36 20 49s30 20 49 20c19 0 36-7 49-20s20-30 20-49c0-19-7-36-20-49s-30-20-49-20z'/></svg></span>
                            <span className="w-10"><svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1024 1024'><path d='M801 754c1 1-3 15-9 41-8 25-12 41-15 47-4 13-11 25-22 36-11 11-22 20-35 26-17 9-33 13-48 14s-37-4-65-12c-21-5-34-8-37-10-4 0-6-1-5-2 0 0 2 0 6-1 4-1 9-3 14-4 34-7 67-19 99-36 32-17 60-39 85-64 5-5 9-10 14-15 5-5 8-9 10-12 2-3 4-5 5-6 2-2 3-3 3-2zM700 257c37 25 68 56 92 93s40 78 49 124c3 12 4 32 4 59s-1 47-4 59c-9 46-25 87-49 124-24 37-55 68-92 93-25 17-52 30-79 39-27 10-55 16-84 18-29 2-57 0-86-5-29-5-56-14-83-27-25-12-49-27-70-45-21-17-39-37-55-59s-29-45-40-70c-11-25-18-51-22-79-2-12-3-28-3-48 0-20 1-36 3-48 4-28 11-54 22-79 11-25 24-49 40-71s34-41 55-58c21-17 45-32 70-45 18-8 36-15 55-20 19-5 37-9 56-11 39-4 77-1 115 8 38 10 73 26 106 48zM147 592c0-2 1-1 2 2s2 9 4 17c5 26 14 52 27 79s27 49 44 70c5 7 15 16 28 29s21 22 26 26c2 1 3 3 4 4 1 1 1 1 1 1s-4-1-12-3c-8-2-17-4-28-7-24-7-41-12-51-17-11-5-21-12-30-22-12-11-21-24-26-38s-9-30-9-46c0-7 1-14 2-21 1-7 3-18 8-34 3-11 5-20 7-28s3-12 3-12zM540 615c-18 19-27 41-27 67s9 48 28 67c14 14 31 23 51 26s40 0 59-9c11-5 21-14 31-27 9-13 15-25 18-38 5-25 1-48-12-69s-32-35-57-41c-16-5-32-5-49 0-16 5-30 13-42 24zM386 543c-19-3-37-1-54 6s-31 18-42 33c-16 23-20 49-13 77 7 27 22 47 47 60 19 10 39 14 59 11s37-13 52-28c7-8 13-16 17-23 4-7 7-16 9-26 4-20 1-40-8-58-9-19-23-34-42-43-4-2-8-4-13-5-5-2-9-3-12-4zM473 552c2 6 4 10 7 13s7 4 12 7c14 7 28 6 41-2s19-20 19-36c0-7-2-14-6-20-5-7-10-12-17-15-17-9-33-7-47 7s-17 29-9 46zM655 336c-13 0-25 2-36 7s-20 12-30 21c-7 8-13 16-17 23-4 7-7 16-9 26-4 20-1 40 8 59 9 19 23 33 42 42 11 5 22 9 32 10 11 1 22 1 33-2 9-2 17-5 24-10 8-4 15-9 21-16 9-9 16-19 20-30 5-11 7-23 7-37 0-21-7-40-20-57s-30-28-51-33c-3-1-6-2-11-3-5 0-9 0-13 0zM734 245c0-1 1-1 4 0 2 1 5 1 8 2 3 1 9 2 17 5s17 4 25 6c19 5 34 11 44 16s21 12 30 21c11 11 20 24 26 39s9 29 9 45c0 7-1 15-2 22-1 7-5 20-10 40-3 13-6 24-8 33-3 9-4 13-4 13-1 0-1-1-1-3-1-3-1-6-2-10-4-24-11-48-21-73-10-25-22-48-35-68-9-15-21-30-35-45s-26-28-37-36c-3-1-5-3-6-4s-2-3-2-3zM350 318c-19 19-28 41-28 66s9 47 27 66c26 26 57 34 93 25 35-10 57-33 66-68 7-25 3-49-12-72-14-23-34-38-60-43-16-3-31-3-46 2s-28 12-40 24zM361 150c10 0 18 1 25 2s18 4 35 8c10 3 19 6 27 8s11 3 11 4c0 0-1 0-2 1-2 0-4 0-7 1-9 1-21 4-38 9s-30 9-41 13c-23 9-44 21-63 34s-38 28-57 47c-10 10-17 17-20 20s-6 4-5 2c4-17 9-34 14-51s8-29 11-34c5-11 13-21 22-30s19-17 30-22c5-2 10-4 15-6s8-3 11-4c3-1 8-2 13-2s11-1 19 0z'/></svg></span>
                            <span className="w-10"><svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1024 1024'><path d='M512 149c1 0 3 0 4 0 1 0 3 0 4 1 1 0 3 0 4 0 1 0 3 0 4 0 3 0 5 0 7 0 2 0 4 0 6 1 1 0 3 0 4 0 1 0 1 0 2 0 3 0 6 0 8 0s6 1 9 2c1 0 1 0 1 0 47 7 90 21 131 43 40 22 75 50 104 84s54 73 71 116c17 43 25 89 25 137 0 1 0 1 0 1 0 3 0 6 0 9s0 7-1 10c0 1 0 2 0 3 0 1 0 3 0 4 0 2 0 4-1 6 0 2 0 4 0 7 0 1 0 3-1 4 0 1 0 3 0 4 0 1 0 3 0 5-1 2-1 4-1 6-1 1-1 3-2 4 0 1 0 3 0 4 0 2 0 4 0 5-1 2-1 4-2 6 0 1 0 3 0 4-1 1-1 3-2 4 0 2 0 4-1 5 0 2 0 4-1 6-1 1-1 3-2 4 0 1 0 3-1 4 0 1 0 3-1 4-1 2-1 4-1 6-1 1-1 3-2 4 0 1 0 3-1 4-1 1-1 3-2 4-1 2-1 4-1 6-1 1-1 3-2 4-1 1-1 3-2 4-1 1-1 3-2 4 0 2 0 4-1 5-1 1-1 3-2 4-1 1-1 3-2 4-1 1-1 3-2 4-1 2-1 4-2 5-1 1-1 3-2 4s-1 3-2 4c-1 1-1 3-2 4-1 2-2 4-3 5-1 1-1 3-2 4-1 1-1 3-2 4-1 1-2 3-3 4 0 1-1 3-2 4-1 1-1 3-2 4-1 1-2 2-3 3-1 1-1 3-3 4 0 1-1 3-2 4-1 1-1 3-3 4 0 1-1 3-2 4-1 1-1 3-3 4 0 1-2 3-3 4-1 1-1 2-2 3-1 1-2 3-3 4-1 1-2 2-3 3-1 1-2 3-3 4-1 1-2 2-3 3-1 2-2 3-3 4-1 1-2 2-3 4-1 0-2 2-3 3-1 1-2 2-3 4-1 1-2 1-3 2-1 1-2 3-3 4-1 1-3 2-4 3-1 1-2 3-3 3-1 2-2 3-3 4-1 1-3 2-4 3-1 1-2 2-3 3-1 1-2 2-4 3 0 1-2 2-3 3-1 1-3 2-4 4-1 1-2 1-3 2-1 1-3 2-4 3-1 1-2 2-3 3-1 1-3 2-4 3-1 1-3 2-4 3l-7 5c-1 1-3 2-4 3-1 0-3 1-4 2-1 1-3 2-4 3-1 1-3 1-4 2-1 1-3 2-4 3-1 1-3 1-4 2-1 1-3 2-4 3-1 1-3 1-4 2-1 1-3 1-4 2-1 1-3 1-4 2l-8 5c-1 1-3 1-4 2-1 1-3 1-4 2-2 1-4 1-5 2-1 1-3 1-4 2-1 1-3 1-4 2-1 1-3 1-5 2-1 0-3 0-4 1-1 1-3 1-4 2-1 1-3 1-4 2-2 1-4 1-5 1-1 1-3 1-4 2-2 1-4 1-5 1-1 1-3 1-4 2s-4 1-5 1c-1 1-3 1-4 2-2 0-4 0-5 1-1 1-3 1-4 2-2 0-4 0-5 1-1 0-3 0-4 0-2 1-4 1-5 2-2 0-4 0-5 0-1 1-3 1-5 2-1 0-3 0-4 1-2 0-4 0-5 0-2 1-4 1-5 2-1 0-3 0-5 0-1 0-3 0-4 1-2 0-4 0-5 0-2 1-4 1-5 1s-4 0-5 0c-2 1-4 1-5 1-1 0-3 0-5 0-1 0-3 0-4 0-2 1-4 1-6 1h-9c-2 0-4 0-5 0-1 0-3 0-4 0 0 0 0 0 0 0s-1 0-2 0h-1c-1 0-2 0-3 0-1 0-3 0-4 0-2 0-4 0-6 0s-4 0-6 0c-1 0-1 0-1-1-1 0-1 0-2 0-50-3-97-15-141-36-43-21-81-49-113-84s-58-74-77-119c-19-45-28-93-28-144v-342c0-15 7-27 20-36s27-8 41-1c5 3 12 6 19 11s15 11 23 16l12 8c12 9 22 16 31 23s13 10 13 10c0 0 2-1 5-4s6-4 8-5l4-2c1-1 2-2 3-3s3-1 4-2c1-1 2-1 3-2s1 0 2-1c1-1 3-1 4-2s3-1 4-2c1-1 2-1 3-2s1-1 2-1c1-1 3-1 4-2s3-1 4-2c1-1 2-1 3-2s1 0 2-1c1-1 3-1 4-2s3-1 4-2c1 0 2 0 3-1s2-1 3-1l7-4c1 0 3 0 4-1s1-1 2-1l8-3 6-2c1-1 3-1 4-2s3 0 4-1c1-1 2-1 3-2s2 0 3 0c1-1 3-1 4-2s3 0 4 0c1-1 2-1 3-2s2 0 3 0c1-1 3-1 4-2s3 0 4 0c1-1 3-1 4-1s2 0 3-1c1 0 3 0 4-1 1 0 3 0 4-1 1 0 2 0 3-1 1 0 3 0 4 0 1 0 2 0 3-1 1 0 3 0 4 0 1-1 3-1 4-1 1 0 2 0 3 0 1-1 3-1 4-1 1 0 3 0 4-1 1 0 3 0 4 0 1 0 2 0 3 0 1-1 3-1 4-1 1 0 3 0 4 0 1 0 3 0 4-1 1 0 3 0 4 0 1 0 3 0 4 0 1 0 3 0 4 0 1 0 3 0 4 0 1 0 2 0 3 0l5-1h3c0 0 0 0 1 0 1 0 1 0 2 0zM736 378c-15-15-32-22-53-22s-38 7-53 22l-170 170-66-66c-15-15-32-22-53-22s-38 7-53 22c-15 15-22 32-22 53 0 21 7 38 22 53l119 119c7 7 16 13 25 16 9 4 19 6 28 6 10 0 20-2 28-6 10-3 18-9 25-16l223-223c15-15 22-32 22-53 0-21-7-38-22-53z'/></svg></span>
                        </div>
                        <p className="text-base font-bold">با ثبت ایمیل، از جدید‌ترین تخفیف‌ها با‌خبر شوید</p>
                        <form className="flex items-center justify-between gap-4">
                            <input className="bg-gray-300 text-gary-500 pr-2 py-3 font-bold outline-none rounded w-full" type="text" placeholder="ایمیل شما"/>
                            <button className="p-3 rounded bg-gray-300 text-white">ثبت</button>
                        </form>
                    </div>
                </div>
            </div>
            {/* desktop footer end */}
        </footer>
     );
}
 
export default Footer;