
import { use, useState } from "react";
import type { Technology } from "../../../types/technoTypes";
import AvailableTech from "./AvailableTech";

interface TechnologyDataProps {
  technologyPromise: Promise<Technology[]>;
}

const TechnologyData = ({ technologyPromise }: TechnologyDataProps) => {
  const technologyData = use(technologyPromise);

  const [selectedTech, setSelectedTech] = useState<Technology[]>([]);

  const handleAddToStack = (technology: Technology) => {
    setSelectedTech((prev) => {
      const alreadyExists = prev.some(
        (item) => item.id === technology.id
      );

      if (alreadyExists) return prev;

      return [...prev, technology];
    });
  };

  const handleRemove = (id: string) => {
    setSelectedTech((prev) =>
      prev.filter((technology) => technology.id !== id)
    );
  };

  const handleRemoveAll = () => {
    setSelectedTech([]);
  };

  return (
    <section className="py-12">

      {/* Section Heading */}
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold">
          Explore the <span className="text-pink-500">Technologies</span>
        </h2>

        <p className="text-sm text-gray-500 mt-2">
          Pick one technology per category to build your ideal stack.
        </p>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* Available Technologies */}
        <div className="lg:col-span-3">
          <AvailableTech
            technologyData={technologyData}
            onAddToStack={handleAddToStack}
          />
        </div>

        {/* Your Stack */}
        <div className="lg:col-span-1">
          <div className="card bg-base-100 border border-base-200 shadow-sm lg:sticky lg:top-24">

            <div className="card-body">

              <h2 className="card-title">Your Stack</h2>

              <p className="text-sm text-gray-400">
                {selectedTech.length} Technology Selected
              </p>

              {selectedTech.length === 0 ? (
                <div className="border border-dashed border-gray-300 rounded-xl p-6 text-center mt-2">
                  <p className="text-sm text-gray-400">
                    Your stack is empty.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-2 mt-2">

                  {selectedTech.map((technology) => (
                    <div
                      key={technology.id}
                      className="flex items-center justify-between gap-2 border border-base-200 rounded-xl p-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">

                        <img
                          src={technology.icon}
                          alt={technology.name}
                          className="w-8 h-8 object-contain"
                        />

                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold truncate">
                            {technology.name}
                          </h3>

                          <p className="text-xs text-gray-400">
                            {technology.category}
                          </p>
                        </div>

                      </div>

                      <button
                        onClick={() => handleRemove(technology.id)}
                        className="btn btn-ghost btn-sm text-gray-400 hover:text-red-500"
                        aria-label={`Remove ${technology.name}`}
                      >
                        ✕
                      </button>

                    </div>
                  ))}

                </div>
              )}

              {selectedTech.length > 0 && (
                <button
                  onClick={handleRemoveAll}
                  className="btn btn-outline btn-error btn-sm w-full mt-6"
                >
                  Remove All
                </button>
              )}

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TechnologyData;
