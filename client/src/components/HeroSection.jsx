import { motion } from "framer-motion";

const HeroSection = () => {

  return (

    <section
      className="min-h-screen
      bg-gradient-to-b
      from-[#0f172a] via-[#111827] to-black
      px-4 sm:px-6
      pt-32 pb-16
      overflow-hidden"
    >

      <div
        className="max-w-7xl mx-auto
        grid lg:grid-cols-2
        gap-14 items-center"
      >

        {/* LEFT CONTENT */}
        <motion.div

          initial={{ opacity: 0, x: -80 }}

          animate={{ opacity: 1, x: 0 }}

          transition={{ duration: 0.8 }}

          className="text-center lg:text-left"
        >

          {/* MINI BADGE */}
          <motion.div

            initial={{ opacity: 0, y: -20 }}

            animate={{ opacity: 1, y: 0 }}

            transition={{ delay: 0.3 }}

            className="inline-block
            bg-[#111827]
            border border-green-500/30
            px-5 py-2 rounded-full
            mb-6"
          >

            <span
              className="bg-gradient-to-r
              from-green-400 to-cyan-400
              bg-clip-text text-transparent
              font-semibold text-sm md:text-base"
            >

              #1 Fitness Supplement Platform

            </span>

          </motion.div>

          {/* HEADING */}
          <h1
            className="text-4xl sm:text-5xl
            md:text-6xl lg:text-7xl
            font-extrabold leading-tight"
          >

            Build Your

            <br />

            <span
              className="bg-gradient-to-r
              from-green-400 via-cyan-400 to-blue-500
              bg-clip-text text-transparent"
            >

              Dream Physique

            </span>

          </h1>

          {/* DESCRIPTION */}
          <p
            className="text-gray-400
            mt-6 text-base sm:text-lg
            leading-relaxed
            max-w-2xl mx-auto lg:mx-0"
          >

            Premium supplements, smart BMI tools,
            and performance-focused nutrition
            designed to help you gain muscle,
            lose fat, and achieve your fitness goals faster.

          </p>

          {/* BUTTONS */}
          <div
            className="flex flex-col sm:flex-row
            gap-5 mt-10
            justify-center lg:justify-start"
          >

            {/* SHOP NOW */}
            <motion.button

              whileHover={{
                scale: 1.05,
              }}

              whileTap={{
                scale: 0.95,
              }}

              onClick={() => {

                const productsSection =
                  document.getElementById("products");

                productsSection?.scrollIntoView({
                  behavior: "smooth",
                });

              }}

              className="bg-gradient-to-r
              from-green-500 to-cyan-500
              px-8 py-4 rounded-full
              font-bold text-lg
              shadow-2xl shadow-green-500/30
              hover:shadow-cyan-500/30
              transition duration-500"
            >

              Shop Now

            </motion.button>

            {/* BMI BUTTON */}
            <motion.button

              whileHover={{
                scale: 1.05,
              }}

              whileTap={{
                scale: 0.95,
              }}

              onClick={() => {

                const bmiSection =
                  document.getElementById("bmi");

                bmiSection?.scrollIntoView({
                  behavior: "smooth",
                });

              }}

              className="border border-green-400/50
              bg-white/5 backdrop-blur-lg
              px-8 py-4 rounded-full
              font-bold text-lg
              hover:bg-green-500/10
              transition duration-500"
            >

              Calculate BMI

            </motion.button>

          </div>

          {/* STATS */}
          <div
            className="grid grid-cols-3
            gap-6 mt-14"
          >

            <div>

              <h2
                className="text-2xl md:text-4xl
                font-extrabold text-green-400"
              >

                10K+

              </h2>

              <p className="text-gray-400 mt-2 text-sm md:text-base">
                Happy Clients
              </p>

            </div>

            <div>

              <h2
                className="text-2xl md:text-4xl
                font-extrabold text-cyan-400"
              >

                500+

              </h2>

              <p className="text-gray-400 mt-2 text-sm md:text-base">
                Premium Products
              </p>

            </div>

            <div>

              <h2
                className="text-2xl md:text-4xl
                font-extrabold text-pink-400"
              >

                24/7

              </h2>

              <p className="text-gray-400 mt-2 text-sm md:text-base">
                Support
              </p>

            </div>

          </div>

        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div

          initial={{ opacity: 0, x: 80 }}

          animate={{ opacity: 1, x: 0 }}

          transition={{ duration: 0.8 }}

          className="relative flex justify-center"
        >

          {/* GLOW EFFECT */}
          <div
            className="absolute
            w-72 h-72 md:w-96 md:h-96
            bg-green-500/20
            blur-[120px]
            rounded-full"
          />

          <motion.img

            whileHover={{
              scale: 1.03,
            }}

            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438"

            alt="fitness"

            className="relative z-10
            rounded-[2rem]
            shadow-2xl
            shadow-green-500/20
            w-full max-w-sm sm:max-w-md lg:max-w-lg
            h-[400px] sm:h-[500px] lg:h-[650px]
            object-cover
            border border-white/10"
          />

        </motion.div>

      </div>

    </section>
  );
};

export default HeroSection;