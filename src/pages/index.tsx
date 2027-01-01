import { FC } from "react";
import Main from "@/components/Main/Main";
import About from "@/components/About/About";
import Projects from "@/components/Projects/Projects";
import Info from "@/components/Info/Info";
import Highlight from "@/components/Highlights/Highlights";
import Blog from "@/components/Blog/Blog";

const Home: FC = () => {
  return (
    <>
      <Main />
      <About />
      <Projects />
      <Info />
      <Highlight />
      <Blog />
    </>
  );
};

export default Home;
