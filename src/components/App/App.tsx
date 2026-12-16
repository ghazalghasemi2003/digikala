import DigikalaServices from "../DigikalaServices/DigikalaServices";
import FirstAdvertisment from "../FirstAdvertisment/FirstAdvertisment";
import Header from "../Header/Header";
import HomePageBanner from "../HomePageBanner/HomePageBanner";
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
        <SecondAdvertisment/>
        <VitaminsProducts/>
    </> );
}
 
export default App;