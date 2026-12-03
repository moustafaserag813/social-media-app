import { useContext, useState } from "react";
import { NavLink , Link} from "react-router-dom";
import {
  HiOutlineHome,
  HiOutlineBell,

  HiOutlineBars3,
  HiOutlineXMark,
} from "react-icons/hi2";

import { userDataCreatedContext } from "../context/userDataCreated.context";

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [layerOpen , setLayerOpen] = useState(false);

  const navLinks = [
    { name: "Home", icon: HiOutlineHome, path: "/" },
    { name: "Notifications", icon: HiOutlineBell, path: "/notifications" },
  ];

const {userData} = useContext(userDataCreatedContext)

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-500 text-white shadow-lg shadow-violet-200">
            <span className="text-2xl font-black">S</span>
          </div>
          <span className="text-2xl font-black tracking-tight text-slate-900">
            SERAG<span className="text-violet-600">.</span>
          </span>
        </div>

        

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={` flex flex-wrap items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-all duration-300`}
              >
                <Icon className="text-2xl" />
                <span className="text-[14px]">{item.name}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          

          <div className="relative" onClick={()=> setLayerOpen(!layerOpen)}>
            <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-2 py-1.5 transition hover:bg-slate-100">
              <img
                alt={userData?.user?.photo}
                className="h-8 w-8 rounded-full object-cover"
                src={userData?.user?.photo}
              />
              <span className="hidden max-w-[140px] truncate text-sm font-semibold text-slate-800 md:block">
              {userData?.user?.name}
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={15}
                height={15}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-menu text-slate-500"
                aria-hidden="true"
              >
                <path d="M4 5h16" />
                <path d="M4 12h16" />
                <path d="M4 19h16" />
              </svg>
            </button>

           { layerOpen &&
            <div className="absolute right-0 z-50 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
              <Link to={'/profile'} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={16}
                  height={16}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-user"
                  aria-hidden="true"
                >
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx={12} cy={7} r={4} />
                </svg>
                Profile
              </Link>
              <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={16}
                  height={16}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-settings"
                  aria-hidden="true"
                >
                  <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
                  <circle cx={12} cy={12} r={3} />
                </svg>
                Settings
              </button>
              <div className="my-1 border-t border-slate-200" />
              <Link  to={'/signin'} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50">
                Logout
              </Link>
            </div>}
          </div>

          {/* Mobile Menu */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl bg-slate-100 p-2 text-slate-700 lg:hidden"
          >
            {menuOpen ? (
              <HiOutlineXMark className="text-2xl" />
            ) : (
              <HiOutlineBars3 className="text-2xl" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="border-t border-slate-100 bg-white p-4 shadow-xl lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActive(item.name);
                    setMenuOpen(false);
                  }}
                  className={`flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    active === item.name
                      ? "bg-violet-50 text-violet-600"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="text-xl" />
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
