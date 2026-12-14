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
   
  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

    {/* Left Side: Technologies */}
    <div className="lg:col-span-3">

      <div className="mb-4">
        <h2 className="font-bold text-3xl">
          Available Technologies
        </h2>
      </div>

      <AvailableTech technologyData={technologyData} />

    </div>

    {/* Right Side: Your Stack */}
    <div className="lg:col-span-1 mt-13">

      <div className="card card-border bg-base-100 shadow-sm">
        <div className="card-body">
          <h2 className="card-title">Your Stack</h2>
          <p>Selected technologies will appear here.</p>
        </div>
      </div>

    </div>

  </div>
);
};

export default TechnologyData;