import BestSelling from "../BestSelling/BestSelling";
import Categories from "../Categories/Categories";
import DeliverNow from "../DeliverNow/DeliverNow";
import DigikalaServices from "../DigikalaServices/DigikalaServices";
import FavoriteBrands from "../FavoriteBrands/FavoriteBrands";
import FirstAdvertisment from "../FirstAdvertisment/FirstAdvertisment";
import Footer from "../Footer/Footer";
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
        <Categories/>
        <PhoneCase/>
        <FavoriteBrands/>
        <BestSelling/>
        <Footer/>
    </> );
}
 
export default App;