import { FC } from "react";
import {
  AiFillLinkedin,
  AiFillGithub,
  AiFillMail,
  AiOutlineWhatsApp,
  AiOutlineMedium,
} from "react-icons/ai";
import PersonalIdentification from "./PersonalIdentification";
import SocialContainer from "./SocialContainer";

const Main: FC = () => {
  return (
    <main
      id="main"
      className="w-full py-8 md:py-14 lg:py-16 text-center bg-[#ecf0f3] "
    >
      <div className=" w-full h-full p-2 mx-auto flex sm:justify-center items-center flex-col max-w-[85%]">
        <PersonalIdentification />
        <p className="py-4 text-md w-[70%]">
          6+ years of experience building mobile and full-stack applications, specializing in React Native, TypeScript and native iOS/Android.
        </p>
        {/* Resume button hidden for now
        <a
          href="/assets/Hamza_AlSheikh_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block my-4 py-3 px-8 rounded-xl uppercase shadow-lg shadow-gray-400 text-white bg-primary-gradient hover:scale-105 ease-in duration-300"
        >
          My Resume
        </a>
        */}
        <div className="py-4 mt-4 w-full flex justify-around m-auto items-center max-w-[80%] sm:max-w-[60%]">
          <SocialContainer>
            <a
              href="https://www.linkedin.com/in/hamza-al-sheikh"
              aria-label="Hamza Al Sheikh linkedin account"
              target="_blank"
              rel="noopener noreferrer"
            >
              <AiFillLinkedin size={25} />
            </a>
          </SocialContainer>
          <SocialContainer>
            <a
              href="https://github.com/Hamza405"
              aria-label="Hamza Al Sheikh github account"
              target="_blank"
              rel="noopener noreferrer"
            >
              <AiFillGithub size={25} />
            </a>
          </SocialContainer>
          <SocialContainer>
            <a
              href="mailto:hamzash863@gmail.com"
              aria-label="Hamza Al Sheikh email"
              target="_blank"
              rel="noopener noreferrer"
            >
              <AiFillMail size={25} />
            </a>
          </SocialContainer>
          <SocialContainer>
            <a
              href="https://medium.com/@hamzash863"
              aria-label="Hamza Al Sheikh Medium"
              target="_blank"
              rel="noopener noreferrer"
            >
              <AiOutlineMedium size={25} />
            </a>
          </SocialContainer>
          <SocialContainer>
            <a
              href="https://wa.me/+971506733899"
              aria-label="Hamza Al Sheikh whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <AiOutlineWhatsApp size={25} />
            </a>
          </SocialContainer>
        </div>
      </div>
    </main>
  );
};
export default Main;
