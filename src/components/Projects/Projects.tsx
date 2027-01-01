import { FC } from "react";

const projects = [
  {
    title: "Gmatchy",
    role: "Co-founder",
    description:
      "A mobile app for finding people to play board and card games with at cafés in Dubai and across the UAE. Host a game or join one nearby.",
    links: [
      { label: "Website", href: "https://gmatchy.com" },
      { label: "App Store", href: "https://apps.apple.com/app/id6844759098" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.gmatchy",
      },
    ],
  },
  {
    title: "Native Encryption Module",
    role: "React Native • Swift • Kotlin",
    description:
      "Elliptic-curve cryptography implemented natively on iOS and Android, without relying on react-native-crypto.",
    links: [
      {
        label: "Read Article",
        href: "https://medium.com/@hamzash863/implementing-ecc-in-react-native-without-react-native-crypto-a-custom-approach-b91904251fe9",
      },
    ],
  },
  {
    title: "Reverse Geocoding Module",
    role: "React Native • Swift • Kotlin",
    description:
      "Native forward and reverse geocoding for iOS and Android with no third-party dependencies.",
    links: [
      {
        label: "Read Article",
        href: "https://medium.com/@hamzash863/building-a-custom-reverse-geocoding-module-in-react-native-swift-kotlin-035f72211191",
      },
    ],
  },
];

const Projects: FC = () => {
  return (
    <section id="projects" className="bg-[#ecf0f3] py-8">
      <div className="p-4 mx-auto my-2 max-w-[85%]">
        <h2 className="mb-6 text-gradient">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white rounded-lg shadow-lg p-6 flex flex-col"
            >
              <h4>{project.title}</h4>
              <p className="text-sm text-gray-500 mb-3">{project.role}</p>
              <p className="text-gray-700 flex-grow mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-4">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-gradient"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title}: ${link.label}`}
                  >
                    {link.label} -&gt;
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Projects;
