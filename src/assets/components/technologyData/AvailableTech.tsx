
import type { Technology } from "../../../types/technoTypes";
import { FaRegStar } from "react-icons/fa";

interface AvailableTechProps {
  technologyData: Technology[];
  onAddToStack: (technology: Technology) => void;
}

const AvailableTech = ({
  technologyData,
  onAddToStack,
}: AvailableTechProps) => {

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

      {technologyData.map((technology) => (

        <div
          key={technology.id}
          className="card bg-base-100 w-full shadow-sm h-full"
        >

          <div className="flex justify-between px-4 mt-4">

            <figure className="justify-start px-4">
              <img
                src={technology.icon}
                alt={technology.name}
                className="w-12 h-12 object-contain mt-4"
              />
            </figure>

            <div className="badge badge-secondary">
              {technology.badge}
            </div>

          </div>

          <div className="card-body flex flex-col gap-3">

            <h2 className="card-title">
              {technology.name}
            </h2>

            <p className="text-sm min-h-[72px]">
              {technology.description}
            </p>

            <div className="grid grid-cols-[auto_1fr_auto] items-center gap-1">

              <div className="badge badge-ghost text-xs px-2">
                {technology.category}
              </div>

              <div className="badge badge-ghost text-xs px-2 justify-self-center">
                {technology.difficulty}
              </div>

              <div className="badge badge-ghost text-xs px-2 gap-1">
                <FaRegStar className="text-yellow-400 shrink-0" />
                {technology.rating}
              </div>

            </div>

            <div className="mt-auto pt-3">

              <button
                onClick={() => onAddToStack(technology)}
                className="btn btn-neutral w-full"
              >
                Add to Stack
              </button>

            </div>

          </div>

        </div>

      ))}

    </div>
  );
};

export default AvailableTech;
