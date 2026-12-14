
import { use, useState } from "react";
import type { Technology } from "../../../types/technoTypes";
import AvailableTech from "./AvailableTech";
import { toast } from "react-toastify";

interface TechnologyDataProps {
  technologyPromise: Promise<Technology[]>;
}

const TechnologyData = ({
  technologyPromise,
}: TechnologyDataProps) => {

  const technologyData = use(technologyPromise);

  const [selectedTech, setSelectedTech] = useState<Technology[]>([]);

  // Add Technology to Stack
  const handleAddToStack = (technology: Technology) => {

    const alreadyExists = selectedTech.some(
      (item) => item.id === technology.id
    );

    if (alreadyExists) {
      toast.warning("Already added to your stack!");
      return;
    }

    setSelectedTech((prev) => [...prev, technology]);

    toast.success(`${technology.name} added successfully!`);
  };

  // Remove Single Technology
  const handleRemove = (id: string) => {

    const technology = selectedTech.find(
      (item) => item.id === id
    );

    setSelectedTech((prev) =>
      prev.filter((item) => item.id !== id)
    );

    if (technology) {
      toast.info(`${technology.name} removed from your stack!`);
    }
  };

  // Remove All Technologies
  const handleRemoveAll = () => {

    if (selectedTech.length === 0) {
      return;
    }

    setSelectedTech([]);

    toast.success("All technologies removed!");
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

              {/* Remove All Button */}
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
