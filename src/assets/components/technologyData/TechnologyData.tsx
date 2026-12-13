import React, { use } from "react";
import type { Technology } from "../../../types/technoTypes";
import AvailableTech from "./AvailableTech";

interface TechnologyDataProps {
  technologyPromise: Promise<Technology[]>;
}

const TechnologyData = ({ technologyPromise }: TechnologyDataProps) => {
  const technologyData = use(technologyPromise);

  console.log(technologyData);

  return (
    <div className="container mx-auto">
  <div className="flex justify-between items-center gap-4 mb-4">
    <h2 className="font-bold text-3xl">
      Available Technologies
    </h2>

    <div className="flex gap-3">
      <button className="btn">Medium</button>
      <button className="btn">Medium</button>
    </div>
  </div>

  <AvailableTech technologyData={technologyData} />
</div>
  );
};

export default TechnologyData;