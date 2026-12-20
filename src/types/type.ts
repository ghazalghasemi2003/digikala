export interface mobileMenuItem {
    id: string;
    title: string | null;
    image: string;
}
export interface desktopNavigation{
    id:string;
    title:string;
    icon:string|null;
}
export interface desktopMenu{
    id:string;
    title:string;
    icon:string;
    subMenu:{id:string;title:string;items:{id:string;title:string}[]}[]
}
export interface HomePageBannerType{
    id:string;
    bannerTitle:string;
    image:string;
}
export interface Products{
    id:string;
    productImage:string;
    productTitle:string;
    oldPrice:number;
    discount:number;
    rating:number|null;
}
export interface DigikalaServicesType{
    id:string;
    serviceImage:string;
    serviceTitle:string;
    description:string|null;
    digikalaTeamService:boolean;
    digikalaSpecificServices:boolean;
}
export interface DigikalaAdvertisments{
    id:string;
    advertisementImage:string;
    advertismentTitle:string;
}
export interface FavroriteBrands{
    id:string;
    image:string;
    title:string;
}
export interface BestSellingProducts{
    id:string;
    productImage:string;
    productDescription:string;
}
export interface FooterNavigation{
    id:string;
    title:string;
    links:{id:string;title:string}[]
}