
import banner from "../banner-stack.png";

const HeroSection = () => {
  return (
    <section className="w-full py-12 md:py-16">

      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-8 md:gap-5">

        {/* Left Content */}
        <div className="w-full md:w-1/2">

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-gray-900">
            Build Your Ideal
            <span className="block bg-gradient-to-r from-orange-500 via-pink-600 to-purple-600 bg-clip-text text-transparent">
              Development Stack
            </span>
          </h1>

          <p className="text-sm md:text-base text-gray-500 leading-relaxed mt-4 max-w-[480px]">
            Explore frontend, backend, database, and tooling options,
            compare them side by side, and put together the stack
            that fits your next project.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-3 mt-7">

            <button className="btn btn-active btn-secondary">
              Explore Technologies
            </button>

            <button className="btn">
              Learn More
            </button>

          </div>

        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2 flex justify-center items-center">

          <img
            src={banner}
            alt="Development Stack"
            className="w-full max-w-[280px] md:max-w-[300px] lg:max-w-[380px] h-auto object-contain"
          />

        </div>

      </div>

    </section>
  );
};

export default HeroSection;
