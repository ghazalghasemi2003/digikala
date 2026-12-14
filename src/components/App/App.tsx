import DigikalaServices from "../DigikalaServices/DigikalaServices";
import Header from "../Header/Header";
import HomePageBanner from "../HomePageBanner/HomePageBanner";
import WonderFulProductsSwiper from "../WonderFulProductsSwiper/WonderFulProductsSwiper";

const App = () => {
    return ( 
    <>
        <Header/>
        <HomePageBanner/>
        <DigikalaServices/>
        <WonderFulProductsSwiper/>
    </> );
}
 
export default App;