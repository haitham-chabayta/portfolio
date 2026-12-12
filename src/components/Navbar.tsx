import React from "react";
import { NavLink, useLocation } from "react-router-dom";

export type NavbarProps = {
  itemsArray: {
    id: number;
    title: string;
    path: string;
    // extra route prefixes that should also mark this item as active
    activePrefixes?: string[];
  }[];
};

const Navbar = ({ itemsArray }: NavbarProps) => {
  const { pathname } = useLocation();
  const lowerPath = pathname.toLowerCase();

  const matchesPrefix = (prefixes?: string[]) =>
    !!prefixes?.some((prefix) => lowerPath.startsWith(prefix.toLowerCase()));

  return (
    <nav>
      <ul className="flex justify-between sm:justify-around items-end pb-1 bg-[rgba(0,0,0,0.6)] pt-5 sm:pt-7 lg:pt-10 px-3 sm:ps-4 lg:pe-[7.5rem]">
        {itemsArray.map((item) => (
          <li key={item.id} className="px-1 sm:px-2">
            <NavLink
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                "text-shadow-[0px_1px_5px_rgb(0,0,0)] font-bold whitespace-nowrap uppercase text-[13px] min-[400px]:text-sm sm:text-lg lg:text-2xl hover:text-primary lg:hover:text-[28px] transition-all duration-300 " +
                (isActive || matchesPrefix(item.activePrefixes)
                  ? "text-primary"
                  : "text-white")
              }
            >
              {item.title}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="rounded-[2px] bg-[linear-gradient(to_right,rgba(var(--primary-rgb),0)_0%,rgba(var(--primary-rgb),1)_20%,rgba(var(--primary-rgb),1)_80%,rgba(var(--primary-rgb),0)_100%)] h-1 mx-4"></div>
    </nav>
  );
};
export default Navbar;
