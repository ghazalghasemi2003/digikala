import { ArrowLeft, Ellipsis, X } from "lucide-react";
import useFetchData from "../../hooks/useFetchData";
import type { DigikalaServicesType } from "../../types/type";
import { useEffect, useState } from "react";
const DigikalaServices = () => {
    const {data:digikalaServices}=useFetchData<DigikalaServicesType>("digikalaServices")
    const [moreServices,setMoreServices]=useState(false)
    const handleServicesVisible=()=>{
        setMoreServices(true)
    }
    const handleServicesHidden=()=>{
        setMoreServices(false)
    }
    useEffect(() => {
    document.body.style.overflow = moreServices ? "hidden" : "auto";

    return () => {
        document.body.style.overflow = "auto";
    };
}, [moreServices]);
    return ( 
        <section className="w-full max-w-329 mx-auto max-md:px-3 mt-6">
            <div className="w-full flex items-center gap-2 *:shrink-0 overflow-auto scrollbar-hide md:justify-around *:h-23 *:w-16 lg:*:w-25 *:text-xs *:flex *:flex-col *:gap-1 *:items-center *:cursor-pointer">
                {digikalaServices.slice(0,9).map(elem=>{
                    return <div key={elem.id}>
                        <img className="w-13 h-13 rounded-full" src={elem.serviceImage} alt={elem.serviceTitle} />
                        <span className="text-center line-clamp-2 font-bold">{elem.serviceTitle}</span>
                    </div>
                })}
                <div onClick={handleServicesVisible}>
                    <span className="w-13 h-13 rounded-full flex items-center justify-center bg-gray-300"><Ellipsis className="text-gray-500"/></span>
                    <span className="text-center line-clamp-2 font-bold">بیشتر</span>
                </div>
            </div>
            <div className={`fixed left-0 max-lg:w-screen lg:w-lg xl:w-190 lg:h-130 xl:h-143 lg:left-1/2 lg:-translate-x-1/2 lg:top-1/2 lg:-translate-y-1/2 h-screen overflow-y-auto bg-white rounded-2xl z-55 flex flex-col gap-10 transition-all duration-300 ${moreServices?"max-lg:top-0":"max-lg:top-full lg:hidden"}`}>
                <div className="w-full flex items-center justify-between border-b border-gray-300 sticky top-0 bg-white py-2 px-5">
                    <div className="flex items-center gap-2 text-sm font-bold">
                    <span className="w-6 h-6"><svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1024 1024'><path d='M858 382l73 73c2 2 4 4 5 7 1 4 2 7 3 11 0 3 0 7-1 10-2 3-3 5-5 8-26 31-55 59-87 84-31 25-65 46-101 63-37 17-75 29-113 39-40 8-79 13-120 13s-80-4-120-13c-39-10-76-22-113-39-36-17-70-38-102-63-31-25-60-53-86-84-2-3-4-5-5-8s-1-7-1-11c1-3 2-6 3-10 1-2 3-5 5-7l73-73c1-1 1-1 2-2s3-1 4-2c1 0 2 0 3 0s3-1 4-1c1 0 2 0 3 1s3 0 4 1c1 1 1 1 2 2s2 2 3 3c17 23 38 44 61 63 23 19 49 35 76 48s57 24 88 31c31 7 63 11 96 11s65-4 96-11c31-7 61-18 88-31s53-29 76-48c23-19 44-41 62-64 1-1 1-1 2-2 1-1 2-1 3-2 1-1 2-1 3-1 1-1 3-1 4-1 1 0 2 0 3 1 1 0 2 0 3 0 1 1 1 1 2 1s1 0 2 1c0 0 0 0 1 1 1 0 1 0 1 1z' fill="#ed1944"/></svg></span>
                    <span>خدمات دیجی کالا</span>
                </div>
                <button onClick={handleServicesHidden} className="p-2 flex items-center justify-center cursor-pointer"><X/></button>
                </div>
                <div className="w-full grid grid-cols-3 lg:grid-cols-6 gap-3 gap-y-9 px-7">
                    {digikalaServices.filter(elem=>elem.digikalaSpecificServices==true).map(element=>{
                        return <div key={element.id} className="flex flex-col gap-2 items-center text-xs cursor-pointer">
                        <img className="w-13 h-13 rounded-full" src={element.serviceImage} alt={element.serviceTitle} />
                        <span className="text-center line-clamp-2 font-bold">{element.serviceTitle}</span>
                    </div>
                    })}
                </div>
                <div className="w-full flex flex-col gap-4 overflow-visible px-6">
                    <h4 className="text-xs font-bold text-gray-400 lg:text-base">سرویس‌های گروه دیجی‌کالا</h4>
                    <div className="w-full bg-white grid grid-cols-1 lg:grid-cols-2 lg:gap-4">
                        {digikalaServices.filter(elem=>elem.digikalaTeamService==true).map(element=>{
                            return <div key={element.id} className="flex items-center justify-between border-b border-gray-400 lg:border lg:p-2 lg:rounded-xl cursor-pointer">
                                <div className="flex items-center gap-2 w-full py-2">
                                    <img className="w-13 h-13 rounded-full" src={element.serviceImage} alt={element.serviceTitle} />
                                    <div className="flex flex-col gap-2">
                                        <span className="font-bold text-sm">{element.serviceTitle}</span>
                                        {element.description!==null
                                            ?<p className="text-xs text-gray-400">{element.description}</p>
                                            :null
                                        }
                                    </div>
                                </div>
                                <ArrowLeft className="text-gray-400"/>
                            </div>
                        })}
                    </div>
                </div>
            </div>
            <div onClick={handleServicesHidden} className={`w-screen h-screen bg-black/50 left-0 top-0 z-50 ${moreServices?"lg:fixed":"hidden"}`}></div>
        </section>
     ); 
}
 
export default DigikalaServices;