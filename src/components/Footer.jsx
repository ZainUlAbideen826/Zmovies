import React from 'react'

function Footer() {
  return (
    <footer className="bg-neutral-900 text-white font-Roboto">
      <div
        className="
          max-w-7xl mx-auto
          desktop:flex desktop:justify-around
          px-6 py-12
          grid grid-cols-1
          md:grid-cols-3
          gap-10
        "
      >
        {/* Logo + Newsletter */}
        <div className="flex flex-col gap-8">
          <div className="flex items-end gap-3">
            <img
              src="/assets/svgs/Logo2.svg"
              alt=""
              className="h-12"
            />
            <div className="text-2xl font-bold">
              ZMovies
            </div>
          </div>

          <div className="flex flex-col gap-3 max-w-sm">
            <div className="text-sm text-neutral-400 tracking-wide">
              SIGN UP FOR THE NEWSLETTER
            </div>

            <div
              className="
                flex items-center
                border border-neutral-700
                rounded-md
                overflow-hidden
              "
            >
              <input
                type="email"
                placeholder="Email address"
                className="
                  flex-1
                  bg-transparent
                  px-3 py-2
                  text-sm
                  outline-none
                "
              />
              <button className="p-2 hover:bg-neutral-800 transition">
                <img
                  src="/assets/svgs/rightArrow.svg"
                  alt=""
                  className="w-6"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Social + Contact */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <div className="text-sm text-neutral-400 tracking-wide">
              FOLLOW US
            </div>
            <ul className="flex gap-6">
              <li>
                <img
                  className="w-6 hover:opacity-70 cursor-pointer transition"
                  src="/assets/svgs/instagram.svg"
                  alt=""
                />
              </li>
              <li>
                <img
                  className="w-6 hover:opacity-70 cursor-pointer transition"
                  src="/assets/svgs/twitter.svg"
                  alt=""
                />
              </li>
              <li>
                <img
                  className="w-6 hover:opacity-70 cursor-pointer transition"
                  src="/assets/svgs/facebook.svg"
                  alt=""
                />
              </li>
            </ul>
          </div>

          <div className="text-neutral-400 text-sm">
            <div className="mb-1 tracking-wide">
              CONTACT US
            </div>
            <div className="break-all">
              zain3.ijaz1234@outlook.com
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="text-neutral-400">
          <div className="pb-3 tracking-wide text-sm">
            WHAT WE USED
          </div>
          <ul className="text-sm flex flex-col gap-2 list-disc pl-4">
            <li>HTML</li>
            <li>Tailwind CSS</li>
            <li>JavaScript</li>
            <li>React</li>
            <li>Figma</li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-neutral-800 text-center text-xs text-neutral-500 py-4">
        © {new Date().getFullYear()} ZMovies. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
