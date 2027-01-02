import { FC } from "react";

const jobs = [
  {
    role: "Senior Software Engineer",
    company: "Elisyan Wealth Ventures",
    place: "United Kingdom (Remote)",
    dates: "Jan 2023 – Present",
    points: [
      "Lead development of a React Native wealth management app with offline-first SQLite storage and multi-device sync",
      "Migrated the app from Ionic to React Native and delivered a white-label setup for several client brands",
      "Built client-side encryption with native iOS/Android modules, key rotation and account recovery",
      "Developed Swift and Kotlin modules for background geofencing and data sync",
      "Integrated bank account aggregation and subscriptions, and built live chat",
      "Built serverless APIs on AWS with DynamoDB and PostgreSQL",
    ],
  },
  {
    role: "Frontend Engineer",
    company: "ONE IT Solution",
    place: "Istanbul, Türkiye (Remote)",
    dates: "Jan 2022 – Jan 2023",
    points: [
      "Built shared components for a restaurant management web app, including a shopping cart and advanced table filtering",
      "Refactored legacy code and Redux state management, reducing bug reports by 15%",
      "Mentored 2 junior developers through code reviews and task assignments",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Qlevar",
    place: "Dresden, Germany (Remote)",
    dates: "May 2020 – Jan 2022",
    points: [
      "Developed restaurant management features with Flutter and Dart, including digital menus and order processing",
      "Wrote unit and widget tests, raising code coverage to 70%",
    ],
  },
];

const Experience: FC = () => {
  return (
    <section id="experience" className="bg-[#ecf0f3] py-8">
      <div className="p-4 mx-auto my-2 max-w-[85%]">
        <h2 className="mb-6 text-gradient">Experience</h2>
        <div className="flex flex-col gap-5">
          {jobs.map((job) => (
            <div key={job.company} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex flex-col md:flex-row md:justify-between">
                <h4>
                  {job.role}, {job.company}
                </h4>
                <p className="text-gray-500">{job.dates}</p>
              </div>
              <p className="text-sm text-gray-500 mb-3">{job.place}</p>
              <ul className="list-disc pl-5 text-gray-700">
                {job.points.map((point) => (
                  <li key={point} className="cursor-auto mb-1">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Experience;
