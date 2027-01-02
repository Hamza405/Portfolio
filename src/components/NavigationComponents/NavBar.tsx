import { FC, useEffect, useState } from "react";
import Link from "next/link";
import { AiOutlineMenu } from "react-icons/ai";
import SideBar from "./SideBar";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "Experience", href: "/#experience" },
  { name: "Skills", href: "/#skills" },
  { name: "Writing", href: "/#writing" },
];

const NavBar: FC = () => {
  const [sideBar, setSideBar] = useState(false);
  const [shadow, setShadow] = useState(false);

  useEffect(() => {
    const handleShadow = () => setShadow(window.scrollY > 90);
    window.addEventListener("scroll", handleShadow);
    return () => window.removeEventListener("scroll", handleShadow);
  }, []);

  const openSideBarHandler = () => {
    setSideBar(true);
  };
  const closeSideBarHandler = () => {
    setSideBar(false);
  };
  return (
    <div
      className={
        shadow
          ? "sticky top-0 left-0 bg-white shadow-xl w-full h-20 z-[100]"
          : "sticky top-0 left-0 bg-[#ecf0f3] w-full h-20 z-[100]"
      }
    >
      <div className="flex justify-between items-center w-full h-full px-8 sm:px-12 2xl:px-16">
        <a href="#">
          <img
            className="h-40 w-44 sm:h-50 sm:w-52 md:h-52 md:w-56"
            src="/assets/logo.svg"
            alt="Hamza Al Sheikh"
          />
        </a>
        <ul className="hidden md:flex">
          {links.map((link) => (
            <li key={link.name} className="ml-10">
              <Link
                href={link.href}
                className="text-md lg:text-xl uppercase hover:text-gradient"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="md:hidden" onClick={openSideBarHandler}>
          <AiOutlineMenu size={25} />
        </div>
      </div>
      <SideBar isOpen={sideBar} onClose={closeSideBarHandler} />
    </div>
  );
};

export default NavBar;
