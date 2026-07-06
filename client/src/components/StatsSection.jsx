import { motion } from "framer-motion";

const stats = [
  {
    number: "10K+",
    title: "Fitness Users",
  },

  {
    number: "500+",
    title: "Premium Products",
  },

  {
    number: "98%",
    title: "Happy Customers",
  },

  {
    number: "24/7",
    title: "Fitness Support",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Rahul Patil",
    text: "Amazing supplement quality and premium UI experience 🔥",
  },

  {
    id: 2,
    name: "Sneha More",
    text: "BMI recommendation feature is super useful and unique 😄",
  },

  {
    id: 3,
    name: "Aman Sharma",
    text: "Best fitness e-commerce project design I’ve seen 🚀",
  },
];

const StatsSection = () => {
  return (

    <section
      className="bg-[#0f172a]
      py-24 px-6"
    >

      <div className="max-w-7xl mx-auto">

        {/* STATS */}
        <div
          className="grid md:grid-cols-4 gap-8"
        >

          {stats.map((stat, index) => (

            <motion.div

              key={index}

              initial={{ opacity: 0, y: 80 }}

              whileInView={{ opacity: 1, y: 0 }}

              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}

              viewport={{ once: true }}

              whileHover={{
                scale: 1.05,
              }}

              className="bg-gradient-to-b
              from-[#111827] to-[#1e293b]
              p-8 rounded-3xl
              text-center
              border border-gray-800
              shadow-xl hover:shadow-cyan-500/20
              transition duration-500"
            >

              <h2 className="text-5xl font-extrabold text-cyan-400">
                {stat.number}
              </h2>

              <p className="text-gray-400 mt-4 text-lg">
                {stat.title}
              </p>

            </motion.div>

          ))}

        </div>

        {/* TESTIMONIALS */}
        <div className="mt-28">

          <motion.div

            initial={{ opacity: 0, y: 80 }}

            whileInView={{ opacity: 1, y: 0 }}

            transition={{ duration: 0.7 }}

            viewport={{ once: true }}

            className="text-center mb-16"
          >

            <h2 className="text-5xl font-extrabold">

              What Our
              <span className="text-green-400">
                {" "}Users Say
              </span>

            </h2>

            <p className="text-gray-400 mt-5 text-lg">
              Trusted by fitness enthusiasts across India.
            </p>

          </motion.div>

          <div className="grid md:grid-cols-3 gap-10">

            {testimonials.map((item, index) => (

              <motion.div

                key={item.id}

                initial={{ opacity: 0, y: 80 }}

                whileInView={{ opacity: 1, y: 0 }}

                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                }}

                viewport={{ once: true }}

                whileHover={{
                  scale: 1.05,
                }}

                className="bg-gradient-to-b
                from-[#111827] to-[#1e293b]
                p-8 rounded-3xl
                border border-gray-800
                shadow-xl hover:shadow-green-500/20
                transition duration-500"
              >

                <div className="flex items-center gap-4">

                  <div
                    className="w-14 h-14 rounded-full
                    bg-gradient-to-r
                    from-green-500 to-cyan-500
                    flex items-center justify-center
                    text-2xl font-bold"
                  >

                    {item.name.charAt(0)}

                  </div>

                  <div>

                    <h3 className="text-2xl font-bold">
                      {item.name}
                    </h3>

                    <p className="text-gray-400">
                      Fitness Customer
                    </p>

                  </div>

                </div>

                <p className="mt-6 text-gray-300 leading-relaxed text-lg">
                  "{item.text}"
                </p>

              </motion.div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default StatsSection;