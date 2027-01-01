import { FC } from "react";
import Image from "next/image";

const About: FC = () => {
  return (
    <div
      id="about"
      className="flex w-full flex-wrap justify-between items-center p-4 mx-auto my-8 bg-white"
    >
      <div className="py-8 m-auto md:grid grid-cols-3 gap-8 max-w-[85%]">
        <div className="col-span-1 flex justify-center items-start pt-2 sm:pt-10 md:hidden mb-8">
          <div className="rounded-xl shadow-lg shadow-gray-400 p-2 bg-gray-500 max-w-[350px]">
            <Image
              className="rounded-xl m-auto"
              src="/assets/images/cv_photo.jpeg"
              alt="Hamza Al Sheikh"
              width={300}
              height={300}
            />
          </div>
        </div>
        <div className="col-span-2">
          <h2 className="text-gradient inline-block mb-2">About Me</h2>
          <p className="mb-4">
            I'm a Senior Full-Stack Mobile Engineer based in Dubai, with a
            degree in Computer Engineering. I've been coding since I was 16 and
            have spent 6+ years building mobile and web products for companies
            in the UK, Turkey and Germany.
          </p>
          <p className="mb-4">
            I specialize in React Native with native Swift and Kotlin. I've led
            work on offline-first architecture, AES-256 encryption, custom
            native modules and serverless backends.
          </p>
          <p>
            I enjoy mentoring developers and I'm always open to interesting
            projects and technical conversations.
          </p>
        </div>

        <div className="col-span-1 md:flex justify-center items-start pt-12 hidden ">
          <div className="rounded-xl shadow-lg shadow-gray-400 p-2 bg-gray-500 max-w-[350px]">
            <Image
              className="rounded-xl m-auto"
              src="/assets/images/cv_photo.jpeg"
              alt="Hamza Al Sheikh"
              width={300}
              height={300}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default About;
