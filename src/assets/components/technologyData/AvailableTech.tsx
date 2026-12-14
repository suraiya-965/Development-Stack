import type { Technology } from "../../../types/technoTypes";
import { FaRegStar } from "react-icons/fa";

interface AvailableTechProps {
  technologyData: Technology[];
}

const AvailableTech = ({ technologyData }: AvailableTechProps) => {
  console.log(technologyData);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {technologyData.map((technology) => (
        <div className="card bg-base-100 w-full shadow-sm ">
         <div className="flex justify-between px-4 mt-4">
          <figure className="justify-start px-4">
            <img
              src={technology.icon}
              alt={technology.name}
              className="w-12 h-12 object-contain  mt-4"
            />
          </figure>
          <div className="badge badge-secondary">{technology.badge}</div>
         </div>
  <div className="card-body">
    <h2 className="card-title ">
     {technology.name}
      
    </h2>
    <p>{technology.description}</p>
    <div className="flex justify-between">
      <div className="badge ">{technology.category}</div>
      <div className="badge ">Products</div>
       <div className="badge  "><FaRegStar className="text-yellow-400" /> {technology.rating}</div>
      
      
    </div>
    <div>
      <button className="btn btn-neutral w-full">Add to Stack</button>
    </div>
  </div>
</div>
      ))}
    </div>
  );
};

export default AvailableTech;