import useFetchData from "../../hooks/useFetchData";
import type { FavroriteBrands } from "../../types/type";

const Categories = () => {
    const {data:categories}=useFetchData<FavroriteBrands>("categories")
    const groupedCategories= Array.from(
        { length: Math.ceil(categories.length / 9) },
        (_, index) => categories.slice(index * 9, index * 9 + 9)
    )
    return ( 
        <section className="max-w-329 mx-auto mt-6 overflow-auto scrollbar-hide pb-2 lg:px-4">
            {groupedCategories.map((group,index)=>{
                return <div key={index} className="flex items-center max-md:gap-4 md:justify-between md:gap-6 mt-2 *:shrink-0">
                    {group.map(elem=>{
                        return <div key={elem.id} className="flex flex-col gap-1 cursor-pointer max-md:w-18 w-fit h-full">
                    <img className="w-18 lg:w-25 rounded-full" src={elem.image} alt={elem.title} />
                    <span className="text-center text-[10px] lg:text-sm">{elem.title}</span>
                </div>
                    })}
                </div>
            })}
        </section>
     );
}
 
export default Categories;