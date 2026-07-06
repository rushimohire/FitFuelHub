import { motion } from "framer-motion";
import { FaInstagram } from "react-icons/fa";

const posts = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
  },

  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
  },

  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a",
  },

  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712",
  },
];

const InstagramSection = () => {
  return (

    <section
      className="bg-black py-24 px-6"
    >

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <motion.div

          initial={{ opacity: 0, y: 80 }}

          whileInView={{ opacity: 1, y: 0 }}

          transition={{ duration: 0.7 }}

          viewport={{ once: true }}

          className="text-center mb-16"
        >

          <h2 className="text-5xl font-extrabold">

            Fitness
            <span className="text-pink-500">
              {" "}Creator Hub
            </span>

          </h2>

          <p className="text-gray-400 mt-5 text-lg">
            Follow our fitness content for workouts, motivation, and supplement tips.
          </p>

        </motion.div>

        {/* POSTS */}
        <div className="grid md:grid-cols-4 gap-8">

          {posts.map((post, index) => (

            <motion.div

              key={post.id}

              initial={{ opacity: 0, y: 80 }}

              whileInView={{ opacity: 1, y: 0 }}

              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}

              viewport={{ once: true }}

              whileHover={{
                scale: 1.05,
              }}

              className="relative rounded-3xl overflow-hidden
              border border-gray-800
              shadow-xl hover:shadow-pink-500/20
              transition duration-500"
            >

              <img
                src={post.image}
                alt="fitness"
                className="w-full h-96 object-cover
                hover:scale-110 transition duration-700"
              />

              {/* OVERLAY */}
              <div
                className="absolute inset-0
                bg-gradient-to-t from-black/90 to-transparent"
              />

              {/* CONTENT */}
              <div className="absolute bottom-6 left-6">

                <div className="flex items-center gap-3">

                  <FaInstagram className="text-pink-500 text-3xl" />

                  <span className="text-xl font-bold">
                    @fitfuelhub
                  </span>

                </div>

                <p className="text-gray-300 mt-3">
                  Fitness Motivation 🚀
                </p>

              </div>

            </motion.div>

          ))}

        </div>

        {/* BUTTON */}
        <motion.div

          initial={{ opacity: 0, y: 60 }}

          whileInView={{ opacity: 1, y: 0 }}

          transition={{ duration: 0.7 }}

          viewport={{ once: true }}

          className="flex justify-center mt-16"
        >

          <motion.a

            whileHover={{ scale: 1.08 }}

            whileTap={{ scale: 0.95 }}

            href="https://instagram.com"
            target="_blank"

            className="bg-gradient-to-r
            from-pink-500 to-purple-500
            px-10 py-4 rounded-full
            text-xl font-bold
            flex items-center gap-3
            shadow-xl shadow-pink-500/20"
          >

            <FaInstagram />

            Follow On Instagram

          </motion.a>

        </motion.div>

      </div>

    </section>
  );
};

export default InstagramSection;