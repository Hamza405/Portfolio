import React from "react";
import WorkWithCard from "./WorkWithCard";

const workData = [
  {
    title: "Mobile",
    technologies:
      "React Native • TypeScript • Swift • Kotlin • Flutter • Dart • Offline-first architecture • SQLite • Performance optimization • App Store and Google Play releases",
  },
  {
    title: "Frontend",
    technologies:
      "React.js • Redux • Angular • Next.js • Tailwind CSS • Material UI",
  },
  {
    title: "Backend & Cloud & Security",
    technologies:
      "Node.js • Express.js • REST APIs • WebSockets • PostgreSQL • Supabase • DynamoDB • AWS (Lambda, API Gateway, Cognito, Amplify) • Firebase • ECC • AES-256 • Key management",
  },
  {
    title: "DevOps",
    technologies:
      "Git • GitHub Actions • CI/CD • App Store Connect • Google Play Console",
  },
];

const Info: React.FC = () => {
  return (
    <div id="skills" className="bg-[#ecf0f3] ">
      <div className="flex w-full flex-wrap justify-between items-center p-4 mx-auto my-8 max-w-[85%]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="">
            <h2 className=" text-gradient inline-block  mb-4">
              Skills
            </h2>
            {workData.map((item, index) => (
              <WorkWithCard
                key={index}
                title={item.title}
                technologies={item.technologies}
              />
            ))}
          </div>

          <div className="flex flex-col md:items-center">
            <div className="flex flex-col gap-6">
              <div>
                <h2 className="text-gradient inline-block mb-4">Education</h2>
                <h4>Tishreen University</h4>
                <p>2017-2022</p>
                <p> Bachelor of Computer Engineering – Latakia, Syria.</p>
                {/* Add your education details here */}
              </div>
              <div>
                <h2 className="text-gradient inline-block mb-4">Languages</h2>
                <h4>Arabic</h4>
                <p>Native Proficiency</p>
                <h4 className="mt-2">English</h4>
                <p>Professional Working Proficiency</p>

                {/* Add your language details here */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Info;
