import { Bell, ChevronLeft, LogIn, MapPin, Search, ShoppingCart } from "lucide-react";
import useFetchData from "../../hooks/useFetchData";
import "swiper/css";
import digikalaSvg from "../../assets/typography.svg";
import digikalaLogo from "../../assets/digikalaLogo.svg";
import type {
  desktopMenu,
  desktopNavigation,
  mobileMenuItem,
} from "../../types/type";
import { useEffect, useState } from "react";
const Header = () => {
  const { data: mobileMenu } = useFetchData<mobileMenuItem>("mobileMenu");
  const { data: desktopNavigation } =
    useFetchData<desktopNavigation>("desktopNavigation");
  const { data: desktopMenu } = useFetchData<desktopMenu>("desktopMenu");
  const [menu, setMenu] = useState(false);
  const handleMenuVisible = () => {
    setMenu(true);
  };
  const handleMenuHidden = () => {
    setMenu(false);
  };
  const [subMenuId, setSubMenuId] = useState<number>(0);
  const handleSubMenuVisible = (id: number) => {
    setSubMenuId(id);
  };

  const [navigation,setNavigation]=useState(true)
  let lastScrollY=window.scrollY
  console.log("lastScrollY",lastScrollY);
  
  const handleNavigation=()=>{
    let currentScrollY=window.scrollY
    if(currentScrollY>150){
      if(currentScrollY>lastScrollY){
        setNavigation(false)
      }else{
        setNavigation(true)
      }
    }else{
      setNavigation(true)
    }
    lastScrollY=currentScrollY
  }
  useEffect(()=>{
    window.addEventListener("scroll",handleNavigation)
    return ()=>{
      window.removeEventListener("scroll",handleNavigation)
    }
  },[])
  const subMenu = desktopMenu[subMenuId]?.subMenu ?? [];

  const columns = [
    subMenu.slice(0, 4),
    subMenu.slice(4, 8),
    subMenu.slice(8, 12),
    subMenu.slice(12, 16),
  ];
  return (
    <>
      <header className="max-lg:bg-gray-300 lg:bg-white shadow z-50 sticky top-0">
      <img
        className="h-15 w-full object-cover "
        src="https://dkstatics-public.digikala.com/digikala-adservice-banners/ffccf05876ff33dbf0680981fb2562670d2d3e02_1796897200.jpg?x-oss-process=image/quality,q_95/format,webp"
        alt=""
      />
      <div className="max-w-410 mx-auto px-4 mt-4">
        {/* mobile menu start */}
        <div className="flex flex-col gap-4 py-2 lg:hidden">
          <div className="w-full relative">
            <div className="w-full h-full flex items-center gap-1.5 *:shrink-0 overflow-auto">
              {mobileMenu.map((elem) => {
                return (
                  <div
                    key={elem.id}
                    className="bg-white rounded py-1 px-3 h-full justify-center text-[10px] font-bold"
                  >
                    <div className="flex flex-col items-center h-full">
                      <img className="w-10 h-full" src={elem.image} alt="" />
                      {elem.title !== null ? <span>{elem.title}</span> : null}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="bg-white rounded h-full absolute top-0 -right-px z-2 w-16.25 p-3">
              <img className="h-full " src={mobileMenu[0]?.image} alt="" />
            </div>
          </div>
          <div className="flex items-center justify-between gap-4">
            <div className="bg-white p-2 rounded-full flex items-center justify-between shadow w-full">
              <div className="flex items-center gap-4">
                <span>
                  <Search className="text-gray-400" />
                </span>
                <span className="flex items-center gap-1 text-gray-400">
                  جستجو در
                  <img className="w-15" src={digikalaSvg} alt="" />
                </span>
              </div>
              <div className="w-6 h-6">
                <svg viewBox="0 0 1024 1024">
                  <path
                    d="M596 145c47 0 90 25 112 67 5 10 11 19 16 27 5 9 8 13 10 15 8 9 20 14 32 15 90 0 162 73 162 162v241c0 115-93 207-207 207h-418c-114 0-207-92-207-207v-240c0-90 72-163 162-163 12-1 24-6 32-15 2-2 6-7 11-15 5-9 11-19 17-29 22-40 65-66 111-66h167zM596 209h-167c-23 0-44 12-55 32-6 11-13 22-18 31-6 9-12 19-18 26l-1 0c-20 21-48 34-77 35l-1 0c-55 0-99 44-99 99v240c0 79 64 143 143 143h418c79 0 143-64 143-143v-241c0-54-44-98-99-98 0 0 0 0-1 0-29-1-57-14-77-35l-1-1c-6-6-12-16-17-25-6-9-12-20-17-30-11-21-33-33-56-33zM512 347c92 0 167 74 167 166 0 37-12 72-33 99l61 71c11 14 10 34-4 45-13 12-33 10-45-3l-59-69c-25 15-55 24-87 24-92 0-166-75-166-167 0-92 74-166 166-166zM512 411c-57 0-102 46-102 102 0 57 46 103 102 103 27 0 51-10 69-27l2-1c20-19 32-45 32-75 0-56-46-102-103-102z"
                    fill="#99a1af"
                  />
                </svg>
              </div>
            </div>
            <div className="bg-white p-2 rounded-full w-10 h-full shadow">
              <svg viewBox="0 0 1024 1024">
                <path
                  d="M512 117c75 0 134 19 179 50 45 31 74 73 93 116 37 86 36 179 33 217 0 8 0 16 2 23l36 128c20 72-34 144-110 144h-52c-13 34-34 64-62 87-35 30-80 46-125 46-46 0-91-16-126-46-28-23-49-53-61-87h-41c-75 0-129-72-109-144l36-128c2-7 2-15 2-23-3-38-4-131 33-217 19-43 48-85 93-116 45-31 104-50 179-50zM389 795c8 15 19 27 32 38 24 20 54 31 85 31 30 0 60-11 84-31 13-11 24-23 32-38h-233zM512 181c-64 0-110 16-142 39-33 23-56 54-71 89-31 71-31 152-28 186 1 15 0 30-5 45l-35 128c-9 32 15 63 47 63h467c33 0 57-31 48-63l-35-128c-5-15-6-30-5-45 3-34 3-115-28-186-15-35-38-66-71-89-33-23-78-39-142-39z"
                  fill="#000"
                />
              </svg>
            </div>
          </div>
        </div>
        {/* mobile menu end */}
        {/* desktop menu start */}
        <div className="hidden lg:flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5">
              <a className="cursor-pointer">
                <img className="w-47" src={digikalaLogo} alt="لوگو دیجی کالا" />
              </a>
              <label htmlFor="" className="flex items-center gap-4 bg-gray-200 rounded-full px-5 py-2 text-sm w-125">
                <svg
                  className="h-[1em] opacity-50"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    fill="none"
                    stroke="currentColor"
                  >
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.3-4.3"></path>
                  </g>
                </svg>
                <input type="search" className="w-full outline-0" name="" id="" placeholder="جستجو"/>
              </label>
            </div>
            <div className="flex items-center gap-4">
              <a href="bg-red-400"><Bell size={18}/></a>
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 rounded-lg border border-gray-400 px-4 py-2 text-xs font-bold cursor-pointer">
                  <LogIn size={18}/>
                  <span>ورود|ثبت نام</span>
                </button>
                <a className="pr-4 border-r h-full cursor-pointer">
                  <ShoppingCart size={18}/>
                </a>
              </div>
            </div>
          </div>
          <div className={`flex items-center justify-between transition-all duration-300 ${navigation?"h-9":"h-0 opacity-0 overflow-hidden"}`}>
            <nav className="flex items-center">
              <div
                onMouseEnter={handleMenuVisible}
                onMouseLeave={handleMenuHidden}
                className="text-sm py-2 relative after:content-[''] after:h-0.5 after:left-0 after:absolute after:bottom-0 after:bg-red-500 after:w-0 hover:after:w-full after:transition-all after:duration-300 font-bold"
              >
                <div className="flex items-center gap-1 cursor-pointer pl-4 border-l">
                  <span className="w-5">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 1024 1024"
                    >
                      <path d="M128 181c0-17 14-32 32-32h683c17 0 32 15 32 32s-15 32-32 32h-683c-18 0-32-14-32-32z" />
                      <path d="M128 779c0-18 14-32 32-32h683c17 0 32 14 32 32s-15 32-32 32h-683c-18 0-32-15-32-32z" />
                      <path d="M160 448c-18 0-32 14-32 32s14 32 32 32h683c17 0 32-14 32-32s-15-32-32-32h-683z" />
                    </svg>
                  </span>
                  <span>دسته بندی کالاها</span>
                </div>
                <div
                  className={`absolute top-full right-0 h-120 lg:w-250 xl:w-282 bg-gray-300 flex items-center ${menu ? "" : "hidden"}`}
                >
                  <div className="flex flex-col h-full w-80 overflow-auto">
                    {desktopMenu.map((elem) => {
                      return (
                        <div
                          onMouseEnter={() =>
                            handleSubMenuVisible(Number(elem.id) - 1)
                          }
                          key={elem.id}
                          className={`w-full bg-gray-200 px-2 py-4 flex items-center gap-2 cursor-pointer ${subMenuId==Number(elem.id) - 1?"bg-white text-red-500":""}`}
                        >
                          <img className="w-4" src={elem.icon} alt="" />
                          <span>{elem.title}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="h-full w-full bg-white py-4 px-2 flex flex-col gap-4 overflow-auto">
                    <a className="w-fit h-10 text-blue-500 flex items-center gap-2 cursor-pointer">
                      <span>همه محصولات {desktopMenu[subMenuId]?.title}</span>
                      <ChevronLeft size={15} />
                    </a>
                    <div className="grid grid-cols-4 gap-2 w-full">
                      {columns.map((column, index) => (
                        <div key={index} className="flex flex-col gap-4">
                          {column.map((elem) => (
                            <div
                              key={elem.id}
                              className="bg-white flex flex-col gap-2"
                            >
                              <a href="" className="flex items-center px-2 border-r border-red-500 hover:text-red-500">
                                {elem.title}
                                <ChevronLeft size={15}/>
                              </a>

                              <div className="flex flex-col gap-4 text-xs text-gray-400">
                                {elem.items.map((item) => (
                                  <a className="hover:text-red-500 cursor-pointer" key={item.id}>{item.title}</a>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center">
                {desktopNavigation.map((elem) => {
                return (
                  <div
                    key={elem.id}
                    className="flex items-center gap-1 cursor-pointer px-3 text-xs py-2 hover:text-red-500 relative after:content-[''] after:w-full after:h-0.5 after:absolute after:bottom-0 after:bg-red-500 after:-left-full hover:after:left-0 after:transition-all after:duration-300 overflow-hidden "
                  >
                    {elem.icon !== null ? (
                        <img className="w-4" src={elem.icon} alt="" />
                      ) : null}
                      <span>{elem.title}</span>
                  </div>
                );
              })}
              </div>
              <div className="overflow-hidden text-xs py-2 relative after:content-[''] after:w-full after:h-0.5 after:absolute after:bottom-0 after:bg-red-500 after:-left-full hover:after:left-0 after:transition-all after:duration-300">
                <span className="pr-4 border-r">در دیجی کالا بفروشید!</span>
              </div>
            </nav>
            <div className="flex items-center gap-1 bg-orange-100 px-3 py-1 rounded-full text-orange-400 text-xs font-bold">
              <MapPin size={18}/>
              <span>انتخاب ادرس</span>
            </div>
          </div>
        </div>
        {/* desktop menu end */}
      </div>
    </header>
    <div className={`fixed w-screen h-screen top-0 left-0 z-9 bg-black/50 ${menu?"":"hidden"}`}></div>
    </>
  );
};

export default Header;
