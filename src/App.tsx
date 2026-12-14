
import Navbar from "./assets/components/shared/Navbar";
import HeroSection from "./assets/components/HeroSection";
import TechnologyData from "./assets/components/technologyData/TechnologyData";
import { Suspense } from "react";
import type { Technology } from "./types/technoTypes";
import logo from "./assets/logo-text.png";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Fetch Technology Data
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

        {/* Loading State */}
        <Suspense
          fallback={
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <span className="loading loading-spinner loading-lg text-primary"></span>

              <p className="text-gray-500 text-sm">
                Loading technologies...
              </p>
            </div>
          }
        >
          <TechnologyData
            technologyPromise={technologyPromise}
          />
        </Suspense>
      </main>

      {/* Footer */}
      <footer className="w-full bg-white border-t border-gray-200 mt-16">
        <div className="max-w-[1200px] mx-auto px-6 py-12">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

            {/* Logo and Description */}
            <div className="lg:col-span-2 flex flex-col items-center text-center lg:items-start lg:text-left">

              <img
                src={logo}
                alt="Dev Stack"
                className="w-36 mb-4"
              />

              <p className="text-sm text-gray-500 leading-6 max-w-sm">
                Curated tools, technologies, and resources for developers
                building modern software.
              </p>

              <div className="flex justify-center lg:justify-start gap-5 mt-5 text-sm text-gray-600">
                <a href="#" className="hover:text-pink-600">GitHub</a>
                <span>•</span>
                <a href="#" className="hover:text-pink-600">Twitter</a>
                <span>•</span>
                <a href="#" className="hover:text-pink-600">LinkedIn</a>
              </div>

            </div>

            {/* Product */}
            <div className="hidden sm:block">
              <h3 className="font-semibold text-sm mb-4">PRODUCT</h3>

              <ul className="space-y-3 text-sm text-gray-500">
                <li><a href="#" className="hover:text-pink-600">Home</a></li>
                <li><a href="#" className="hover:text-pink-600">Technologies</a></li>
                <li><a href="#" className="hover:text-pink-600">Projects</a></li>
              </ul>
            </div>

            {/* Company */}
            <div className="hidden sm:block">
              <h3 className="font-semibold text-sm mb-4">COMPANY</h3>

              <ul className="space-y-3 text-sm text-gray-500">
                <li><a href="#" className="hover:text-pink-600">About</a></li>
                <li><a href="#" className="hover:text-pink-600">Contact</a></li>
                <li><a href="#" className="hover:text-pink-600">Careers</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div className="hidden sm:block">
              <h3 className="font-semibold text-sm mb-4">LEGAL</h3>

              <ul className="space-y-3 text-sm text-gray-500">
                <li><a href="#" className="hover:text-pink-600">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-pink-600">Terms of Service</a></li>
              </ul>
            </div>

          </div>

          {/* Copyright */}
          <div className="border-t border-gray-200 mt-10 pt-5 flex flex-row justify-between items-center gap-3 text-xs text-gray-400">

            <p>© 2026 Dev Stack. All rights reserved.</p>

            <div className="flex gap-3 sm:gap-5 shrink-0">
              <a href="#" className="hover:text-pink-600">Privacy</a>
              <a href="#" className="hover:text-pink-600">Terms</a>
            </div>

          </div>

        </div>
      </footer>

      {/* React Toastify Container */}
      <ToastContainer
        position="top-right"
        autoClose={2500}
        theme="light"
      />

    </div>
  );
};

export default App;
