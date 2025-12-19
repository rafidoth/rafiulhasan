import { FaLinkedin } from "react-icons/fa";
import { FaGithubSquare } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import Link from "next/link";
const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/rafidoth",
    icon: <FaLinkedin size={40} className="text-blue-400" />,
  },
  {
    name: "Github",
    href: "https://www.github.com/rafidoth",
    icon: <FaGithubSquare size={40} className="text-gray-200" />,
  },
  {
    name: "Gmail",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=rafiulhasan803@gmail.com&su=Hello&body=I+wanted+to+reach+out.",
    icon: <SiGmail size={40} className="text-yellow-500" />,
  },
];

const Social = () => {
  return (
    // Changed w-fit to w-full and added h-full so it stretches to fill the grid cell
    <div className=" w-full h-full flex gap-x-4 items-center justify-center">
      {socialLinks.map((social) => (
        <Link
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:scale-105 transition-transform"
        >
          {social.icon}
        </Link>
      ))}
    </div>
  );
};
export default Social;
