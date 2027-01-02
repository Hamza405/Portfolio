import { FC } from "react";
import Main from "@/components/Main/Main";
import About from "@/components/About/About";
import Experience from "@/components/Experience/Experience";
import SideVenture from "@/components/SideVenture/SideVenture";
import Info from "@/components/Info/Info";
import Blog from "@/components/Blog/Blog";

const Home: FC = () => {
  return (
    <>
      <Main />
      <About />
      <Experience />
      <SideVenture />
      <Info />
      <Blog />
    </>
  );
};

export default Home;
