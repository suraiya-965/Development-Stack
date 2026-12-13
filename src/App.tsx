import Navbar from "./assets/components/shared/Navbar";
import HeroSection from "./assets/components/HeroSection";
import TechnologyData from "./assets/components/technologyData/TechnologyData";
import { Suspense } from "react";
import type { Technology } from "./types/technoTypes";

const technologyFetch = async (): Promise<Technology[]> => {
  const res = await fetch("/technology-data.json");

  if (!res.ok) {
    throw new Error("Failed to fetch technology data");
  }

  const data: Technology[] = await res.json();

  return data;
};

const technologyPromise = technologyFetch();

const App = () => {
  return (
    <div className="w-full min-h-screen">
      <Navbar />

      <main className="max-w-[1200px] mx-auto px-6">
        <HeroSection />

        <Suspense fallback={<h2>Loading....</h2>}>
          <TechnologyData
            technologyPromise={technologyPromise}
          />
        </Suspense>
      </main>
    </div>
  );
};

export default App;