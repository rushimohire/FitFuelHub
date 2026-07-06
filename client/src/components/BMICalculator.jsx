import { useState } from "react";
import { motion } from "framer-motion";

const BMICalculator = () => {

  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");

  const [bmi, setBmi] = useState(null);

  const [status, setStatus] = useState("");

  const [recommendation, setRecommendation] = useState("");

  const calculateBMI = () => {

    if (!height || !weight) return;

    const heightInMeter = height / 100;

    const bmiValue = (
      weight / (heightInMeter * heightInMeter)
    ).toFixed(1);

    setBmi(bmiValue);

    if (bmiValue < 18.5) {

      setStatus("Underweight");

      setRecommendation(
        "Mass Gainer + High Protein Diet Recommended 💪"
      );

    }

    else if (bmiValue >= 18.5 && bmiValue < 25) {

      setStatus("Healthy");

      setRecommendation(
        "Maintain Your Diet + Whey Protein Recommended ✅"
      );

    }

    else {

      setStatus("Overweight");

      setRecommendation(
        "Fat Burner + Cardio Workout Recommended 🔥"
      );

    }

  };

  return (

    <section
      id="bmi"
      className="bg-gradient-to-b from-black to-[#111827]
      py-24 px-6"
    >

      <div className="max-w-6xl mx-auto">

        {/* TITLE */}
        <motion.div

          initial={{ opacity: 0, y: 80 }}

          whileInView={{ opacity: 1, y: 0 }}

          transition={{ duration: 0.7 }}

          viewport={{ once: true }}

          className="text-center mb-16"
        >

          <h2 className="text-5xl font-extrabold">

            Smart
            <span className="text-cyan-400">
              {" "}BMI Calculator
            </span>

          </h2>

          <p className="text-gray-400 mt-5 text-lg">
            Calculate your BMI and get smart supplement recommendations.
          </p>

        </motion.div>

        {/* MAIN CARD */}
        <motion.div

          initial={{ opacity: 0, scale: 0.8 }}

          whileInView={{ opacity: 1, scale: 1 }}

          transition={{ duration: 0.7 }}

          viewport={{ once: true }}

          className="bg-gradient-to-b
          from-[#111827] to-[#1e293b]
          rounded-3xl p-10
          border border-gray-800
          shadow-2xl shadow-cyan-500/10"
        >

          <div className="grid md:grid-cols-2 gap-10">

            {/* LEFT */}
            <div>

              <label className="block text-lg mb-3">
                Height (cm)
              </label>

              <input
                type="number"
                placeholder="Enter height"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full p-4 rounded-xl
                bg-[#0f172a]
                border border-gray-700
                outline-none focus:border-cyan-400"
              />

              <label className="block text-lg mb-3 mt-8">
                Weight (kg)
              </label>

              <input
                type="number"
                placeholder="Enter weight"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full p-4 rounded-xl
                bg-[#0f172a]
                border border-gray-700
                outline-none focus:border-cyan-400"
              />

              <motion.button

                whileHover={{ scale: 1.05 }}

                whileTap={{ scale: 0.95 }}

                onClick={calculateBMI}

                className="mt-8 w-full
                bg-gradient-to-r
                from-cyan-500 to-green-500
                py-4 rounded-xl
                text-xl font-bold
                shadow-xl shadow-cyan-500/20"
              >

                Calculate BMI

              </motion.button>

            </div>

            {/* RIGHT RESULT */}
            <div
              className="bg-[#0f172a]
              rounded-2xl p-8
              border border-gray-700
              flex flex-col justify-center"
            >

              {bmi ? (

                <motion.div

                  initial={{ opacity: 0, y: 50 }}

                  animate={{ opacity: 1, y: 0 }}

                  transition={{ duration: 0.5 }}

                  className="text-center"
                >

                  <h3 className="text-5xl font-extrabold text-cyan-400">
                    {bmi}
                  </h3>

                  <p className="mt-5 text-2xl font-bold">
                    {status}
                  </p>

                  <p className="mt-6 text-gray-400 text-lg leading-relaxed">
                    {recommendation}
                  </p>

                </motion.div>

              ) : (

                <div className="text-center text-gray-500 text-xl">
                  Your BMI result will appear here 🚀
                </div>

              )}

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default BMICalculator;