import { Link, useNavigate, useLocation } from "react-router-dom";
import { links } from "../utils/navLinks";
import { GiTrophy } from "react-icons/gi";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className="
        sticky top-0 z-40
        hidden md:flex
        h-24
        items-end justify-between
        px-8 lg:px-12
        bg-white/90 backdrop-blur py-4
        border-b border-gray-200
        whitespace-nowrap
      "
    >
      {/* LOGO */}

      <div
        onClick={() => navigate("/")}
        className="
    cursor-pointer flex items-center gap-3
    select-none group
  "
      >
        {/* Premium Trophy Shield */}

        {/* Brand Typography */}

        <div
          onClick={() => navigate("/")}
          className="
    cursor-pointer flex items-center gap-3
    select-none group
  "
        >
          {/* Premium Trophy Shield */}
          <div
            className="
    relative w-14 h-14 shrink-0
    flex items-center justify-center
    bg-gradient-to-br from-[#29251b] via-[#171717] to-black
    border-2 border-[#C9A44C]
    rounded-t-xl rounded-b-[45%]
    shadow-[0_3px_12px_rgba(201,164,76,0.25)]
    group-hover:shadow-[0_0_22px_rgba(201,164,76,0.5)]
    group-hover:scale-105
    transition-all duration-300
  "
          >
            <div
              className="
      absolute inset-[4px]
      border border-yellow-600/50
      rounded-t-lg rounded-b-[45%]
    "
            />

            <GiTrophy
              className="
      relative z-10 w-8 h-8
      text-[#E8C56B]
      drop-shadow-[0_0_5px_rgba(232,197,107,0.5)]
      group-hover:scale-110
      transition-transform duration-300
    "
            />

            <span
              className="
      absolute bottom-1
      w-2 h-[2px] bg-yellow-500
      rounded-full
    "
            />
          </div>

          {/* Centered Brand Typography */}
          <div className="flex flex-col justify-center items-center">
            <h1
              className="
      text-[26px] font-serif font-bold
      tracking-[0.16em]
      text-gray-900 leading-none
    "
            >
              JK <span className="text-[#B68A32]">&</span> CO
            </h1>

            <div className="flex items-center justify-center gap-2 mt-2">
              <span className="h-px w-5 bg-[#B68A32]" />
              <span
                className="
        text-[9px] tracking-[0.3em]
        text-gray-500 uppercase whitespace-nowrap
      "
              >
                Awards & Recognition
              </span>
              <span className="h-px w-5 bg-[#B68A32]" />
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT LINKS */}
      <div
        className="
          flex-1 flex justify-end items-end
          gap-[clamp(16px,2vw,40px)]
          text-gray-700
          text-[clamp(14px,1.05vw,18px)]
          pb-2
        "
      >
        {links.map((link, index) => {
          const active = isActive(link.path);

          return (
            <Link
              key={index + 7}
              to={link.path}
              className={`
                relative font-medium tracking-wide
                transition-colors duration-300
                ${active ? "text-gray-900" : "hover:text-gray-900"}
              `}
            >
              {link.name}
              <span
                className={`
                  absolute left-1/2 -bottom-1 h-[2px] w-full
                  bg-yellow-600
                  transition-all duration-300
                  ${
                    active
                      ? "scale-x-100 -translate-x-1/2"
                      : "scale-x-0 group-hover:scale-x-100 -translate-x-1/2"
                  }
                `}
              />
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
