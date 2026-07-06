import {
  FaInstagram,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {

  return (

    <footer
      className="bg-black
      border-t border-gray-800
      mt-24"
    >

      <div
        className="max-w-7xl
        mx-auto px-6 py-16"
      >

        <div
          className="grid
          grid-cols-1
          md:grid-cols-3
          gap-12"
        >

          {/* BRAND */}
          <div>

            <h1
              className="text-4xl
              font-extrabold text-white"
            >

              FitFuel

              <span
                className="text-green-400"
              >
                Hub
              </span>

            </h1>

            <p
              className="text-gray-400
              mt-5 leading-8"
            >

              Modern MERN Stack
              Fitness Supplement
              E-Commerce Platform
              developed during
              Industry Internship
              Program.

            </p>

          </div>

          {/* QUICK LINKS */}
          <div>

            <h2
              className="text-2xl
              font-bold text-white"
            >

              Quick Links

            </h2>

            <div
              className="flex
              flex-col gap-4
              mt-6"
            >

              <a
                href="/"
                className="text-gray-400
                hover:text-green-400
                transition"
              >

                Home

              </a>

              <a
                href="/products"
                className="text-gray-400
                hover:text-green-400
                transition"
              >

                Products

              </a>

              <a
                href="/cart"
                className="text-gray-400
                hover:text-green-400
                transition"
              >

                Cart

              </a>

              <a
                href="/admin"
                className="text-gray-400
                hover:text-green-400
                transition"
              >

                Admin Dashboard

              </a>

            </div>

          </div>

          {/* CONTACT */}
          <div>

            <h2
              className="text-2xl
              font-bold text-white"
            >

              Contact

            </h2>

            <div
              className="mt-6
              space-y-5"
            >

              <div
                className="flex
                items-center gap-4"
              >

                <FaEnvelope
                  className="text-green-400
                  text-xl"
                />

                <p className="text-gray-400">

                  fitfuelhub@gmail.com

                </p>

              </div>

              <div
                className="flex
                gap-5 mt-8"
              >

                <a
                  href="#"
                  className="w-12 h-12
                  rounded-full
                  bg-[#111827]
                  flex items-center
                  justify-center
                  hover:bg-green-500
                  transition"
                >

                  <FaInstagram />

                </a>

                <a
                  href="#"
                  className="w-12 h-12
                  rounded-full
                  bg-[#111827]
                  flex items-center
                  justify-center
                  hover:bg-green-500
                  transition"
                >

                  <FaGithub />

                </a>

                <a
                  href="#"
                  className="w-12 h-12
                  rounded-full
                  bg-[#111827]
                  flex items-center
                  justify-center
                  hover:bg-green-500
                  transition"
                >

                  <FaLinkedin />

                </a>

              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div
          className="border-t
          border-gray-800
          mt-14 pt-8
          text-center"
        >

          <p className="text-gray-500">

            © 2026 FitFuelHub.
            All Rights Reserved.

          </p>

          <p
            className="text-gray-600
            mt-2"
          >

            Developed By
            Rushikesh Mohire

          </p>

        </div>

      </div>

    </footer>

  );
};

export default Footer;