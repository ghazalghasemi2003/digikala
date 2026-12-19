import BestSelling from "../BestSelling/BestSelling";
import DeliverNow from "../DeliverNow/DeliverNow";
import DigikalaServices from "../DigikalaServices/DigikalaServices";
import FavoriteBrands from "../FavoriteBrands/FavoriteBrands";
import FirstAdvertisment from "../FirstAdvertisment/FirstAdvertisment";
import Header from "../Header/Header";
import HomePageBanner from "../HomePageBanner/HomePageBanner";
import PhoneCase from "../PhoneCase/PhoneCase";
import SecondAdvertisment from "../SecondAdvertisment/SecondAdvertisment";
import VitaminsProducts from "../VitaminsProducts/VitaminsProducts";
import WonderFulProductsSwiper from "../WonderFulProductsSwiper/WonderFulProductsSwiper";

const App = () => {
    return ( 
    <>
        <Header/>
        <HomePageBanner/>
        <DigikalaServices/>
        <WonderFulProductsSwiper/>
        <FirstAdvertisment/>
        <DeliverNow/>
        <SecondAdvertisment/>
        <VitaminsProducts/>
        <PhoneCase/>
        <FavoriteBrands/>
        <BestSelling/>
    </> );
}
 
export default App;