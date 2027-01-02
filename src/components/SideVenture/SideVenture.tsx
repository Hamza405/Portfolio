import { FC } from "react";

const links = [
  { label: "Website", href: "https://gmatchy.com" },
  { label: "App Store", href: "https://apps.apple.com/app/id6844759098" },
  {
    label: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.gmatchy",
  },
];

const SideVenture: FC = () => {
  return (
    <section className="bg-white py-8">
      <div className="p-4 mx-auto my-2 max-w-[85%]">
        <h2 className="mb-6 text-gradient">Side Venture</h2>
        <h4>Gmatchy</h4>
        <p className="text-sm text-gray-500 mb-3">
          Co-Founder & Software Engineer
        </p>
        <p className="text-gray-700 mb-4 max-w-2xl">
          A mobile app that helps people find others to play board and card
          games with in person. Users host their own game or join one nearby.
        </p>
        <div className="flex flex-wrap gap-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-gradient"
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label} -&gt;
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
export default SideVenture;
