import useFetchData from "../../hooks/useFetchData";
import type { DigikalaAdvertisments } from "../../types/type";

const SecondAdvertisment = () => {
    const {data}=useFetchData<DigikalaAdvertisments>("advertisement")
    return ( 
        <section className="max-w-329 mx-auto mt-4 grid grid-cols-2 lg:grid-cols-4 gap-2 px-4 py-1 lg:px-1">
            {data.slice(4,9).map(elem=>{
                return <div key={elem.id} className="rounded-lg overflow-hidden cursor-pointer"><img className="max-lg:h-40 w-full object-cover" src={elem.advertisementImage} alt={elem.advertismentTitle} /></div>
            })}
        </section>
     );
}
 
export default SecondAdvertisment;