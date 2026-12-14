import DigikalaServices from "../DigikalaServices/DigikalaServices";
import FirstAdvertisment from "../FirstAdvertisment/FirstAdvertisment";
import Header from "../Header/Header";
import HomePageBanner from "../HomePageBanner/HomePageBanner";
import SecondAdvertisment from "../SecondAdvertisment/SecondAdvertisment";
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
    </> );
}
 
export default App;