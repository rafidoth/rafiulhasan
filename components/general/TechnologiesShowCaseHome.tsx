import { FaReact, FaNodeJs, FaPython, FaGitAlt, FaLinux } from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiSupabase,
  SiFirebase,
  SiExpress,
  SiHtmx,
  SiNeovim,
  SiVercel,
  SiLangchain,
  SiClerk,
} from "react-icons/si";
import { FaGolang } from "react-icons/fa6";
import { TbBrandReactNative, TbSql } from "react-icons/tb";
import { VscTerminalBash } from "react-icons/vsc";
import { Tooltip } from "../ui/tooltip";
import { TooltipContent, TooltipTrigger } from "@radix-ui/react-tooltip";

function TechnologiesShowCaseHome() {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-6 gap-1">
      <div className="md:col-span-6 ">
        <FilteredTechnologies type="Language" />
      </div>

      <div className="md:col-span-6">
        <FilteredTechnologies type="Framework" />
      </div>
      <div className="md:col-span-3 ">
        <FilteredTechnologies type="Database" />
      </div>
      <div className="md:col-span-3">
        <FilteredTechnologies type="Third Party Solutions" />
      </div>
      <div className="md:col-span-6 ">
        <FilteredTechnologies type="Tool" />
      </div>
    </div>
  );
}
export default TechnologiesShowCaseHome;

function FilteredTechnologies({
  style = "",
  type,
}: {
  style?: string;
  type: string;
}) {
  return (
    <div className="flex flex-col gap-y-2 bg-primary/10 p-2 rounded-md">
      <span className="text-sm font-semibold">{type}</span>
      <div className="flex justify-around gap-x-2">
        {technologies
          .filter((tech) => tech.type === type)
          .map((tech, index) => (
            <Tooltip key={index}>
              <TooltipTrigger>
                <div
                  key={index}
                  className={`flex items-center rounded ${style}`}
                >
                  {tech.icon}
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <span className="bg-black rounded-md p-2 font-semibold text-white text-sm">
                  {tech.name} | {tech.type}
                </span>
              </TooltipContent>
            </Tooltip>
          ))}
      </div>
    </div>
  );
}

const technologies = [
  {
    name: "Javascript",
    icon: <SiJavascript size={40} color="#F7DF1E" />,
    style: "text-yellow-400",
    type: "Language",
  },
  {
    name: "Typescript",
    icon: <SiTypescript size={40} color="#3178C6" />,
    style: "text-blue-600",
    type: "Language",
  },
  {
    name: "Golang",
    icon: <FaGolang size={40} color="#00ADD8" />,
    style: "text-sky-400",
    type: "Language",
  },
  {
    name: "Python",
    icon: <FaPython size={40} color="#3776AB" />,
    style: "text-blue-500",
    type: "Language",
  },
  {
    name: "SQL",
    icon: <TbSql size={40} color="#4479A1" />,
    style: "text-blue-400",
    type: "Language",
  },
  {
    name: "Bash",
    icon: <VscTerminalBash size={40} color="#4EAA25" />,
    style: "text-green-600",
    type: "Language",
  },
  {
    name: "React",
    icon: <FaReact size={40} color="#61DAFB" />,
    style: "text-cyan-400",
    type: "Framework",
  },
  {
    name: "ReactNative",
    icon: <TbBrandReactNative size={40} color="#61DAFB" />,
    style: "text-cyan-500",
    type: "Framework",
  },
  {
    name: "Next.js",
    icon: <SiNextdotjs size={40} color="#000000" />,
    style: "text-black dark:text-white",
    type: "Framework",
  },
  {
    name: "Express js",
    icon: <SiExpress size={40} color="#000000" />,
    style: "text-gray-600",
    type: "Framework",
  },
  {
    name: "Node.js",
    icon: <FaNodeJs size={40} color="#339933" />,
    style: "text-green-500",
    type: "Framework",
  },
  {
    name: "htmx",
    icon: <SiHtmx size={40} color="#3366CC" />,
    style: "text-blue-500",
    type: "Framework",
  },

  // --- Databases ---
  {
    name: "Postgresql",
    icon: <SiPostgresql size={40} color="#4169E1" />,
    style: "text-blue-700",
    type: "Database",
  },
  {
    name: "MongoDB",
    icon: <SiMongodb size={40} color="#47A248" />,
    style: "text-green-600",
    type: "Database",
  },
  {
    name: "Redis",
    icon: <SiRedis size={40} color="#DC382D" />,
    style: "text-red-600",
    type: "Database",
  },

  // --- Backend As a Service ---
  {
    name: "Supabase",
    icon: <SiSupabase size={40} color="#3ECF8E" />,
    style: "text-emerald-500",
    type: "Third Party Solutions",
  },

  {
    name: "Clerk",
    icon: <SiClerk size={40} color="#3ECF8E" />,
    style: "text-emerald-500",
    type: "Third Party Solutions",
  },
  {
    name: "Neon",
    icon: (
      <img
        alt="Neon"
        width={40}
        height={40}
        src="https://neon.com/brand/neon-logomark-dark-color.svg"
      />
    ),
    style: "text-emerald-500",
    type: "Third Party Solutions",
  },

  // --- AI LLM ---
  {
    name: "Langchain",
    icon: <SiLangchain size={40} color="#1C3C3C" />,
    style: "text-green-900",
    type: "AI LLM",
  },
  { name: "RAG", icon: "", style: "text-purple-500", type: "AI LLM" }, // Conceptual, no standard icon
  {
    name: "Vercel AI SDK",
    icon: <SiVercel size={40} color="#000000" />,
    style: "text-black dark:text-white",
    type: "AI LLM",
  },

  // --- Tools ---
  {
    name: "Git",
    icon: <FaGitAlt size={40} color="#F05032" />,
    style: "text-orange-600",
    type: "Tool",
  },
  {
    name: "Linux",
    icon: <FaLinux size={40} color="#FCC624" />,
    style: "text-yellow-500",
    type: "Tool",
  },
  {
    name: "Neovim",
    icon: <SiNeovim size={40} color="#57A143" />,
    style: "text-green-500",
    type: "Tool",
  },
  // aws
  {
    name: "AWS",
    icon: (
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg"
        alt="AWS"
        style={{ width: 40, height: 40 }}
      />
    ),
    style: "text-orange-500",
    type: "Tool",
  },
  {
    name: "Docker",
    icon: (
      <img
        src="https://www.docker.com/wp-content/uploads/2022/03/Moby-logo.png"
        alt="Docker"
        style={{ width: 40, height: 40 }}
      />
    ),
    style: "text-blue-500",
    type: "Tool",
  },
  {
    name: "Kubernetes",
    icon: (
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/3/39/Kubernetes_logo_without_workmark.svg"
        alt="Kubernetes"
        style={{ width: 40, height: 40 }}
      />
    ),
    style: "text-blue-600",
    type: "Tool",
  },
  {
    name: "Jenkins",
    icon: (
      <img
        src="https://www.jenkins.io/images/logos/jenkins/jenkins.svg"
        alt="Jenkins"
        style={{ width: 40, height: 40 }}
      />
    ),
    style: "text-red-600",
    type: "Tool",
  },
];
