import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaDocker,
  FaGithub,
  FaNodeJs,
  FaPython,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiRecoil,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiReacthookform,
  SiReactquery,
  SiGraphql,
  SiTailwindcss,
  SiSelenium,
  SiFastapi,
  SiPydantic,
  SiLinux,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiPytorch,
  SiJupyter,
  SiStreamlit,
  SiN8N,
} from "react-icons/si";
import { Braces, BrainCircuit, ChartLine, Network, Repeat, Webhook, Layers } from "lucide-react";
import { skillsIconColors } from "@data/Data.json";

const color = (key, fallback) => skillsIconColors[key] ?? fallback;

export const skillGroups = [
  {
    title: "Frontend",
    description: "Responsive, accessible interfaces and solid client state.",
    skills: [
      { Icon: FaReact, name: "React", color: color("react") },
      { Icon: FaJs, name: "JavaScript", color: color("js") },
      { Icon: FaHtml5, name: "HTML5", color: color("html") },
      { Icon: FaCss3Alt, name: "CSS3", color: color("css") },
      { Icon: SiTailwindcss, name: "Tailwind CSS", color: color("tailwindcss") },
      { Icon: SiRecoil, name: "Recoil", color: color("recoil") },
      { Icon: SiReactquery, name: "React Query", color: color("reactQuery") },
      { Icon: SiReacthookform, name: "React Hook Form", color: color("reactHookForm") },
    ],
  },
  {
    title: "Backend & Data",
    description: "APIs, databases and pipelines that handle real-world data.",
    skills: [
      { Icon: FaNodeJs, name: "Node.js", color: color("nodejs") },
      { Icon: SiExpress, name: "Express", color: "#e4e4e7" },
      { Icon: SiGraphql, name: "GraphQL", color: color("graphql") },
      { Icon: SiMongodb, name: "MongoDB", color: color("mongodb") },
      { Icon: SiMysql, name: "SQL", color: color("sql") },
      { Icon: FaPython, name: "Python", color: color("python") },
    ],
  },
  {
    title: "Tools & Automation",
    description: "Shipping, containerising and automating workflows.",
    skills: [
      { Icon: FaDocker, name: "Docker", color: color("docker") },
      { Icon: FaGitAlt, name: "Git", color: color("git") },
      { Icon: FaGithub, name: "GitHub", color: "#e4e4e7" },
      { Icon: SiSelenium, name: "Selenium", color: "#43B02A" },
    ],
  },
  {
    title: "Python Engineering",
    description: "Clean, typed Python services and scripts.",
    skills: [
      { Icon: Braces, name: "Object-Oriented Programming", color: "#3776AB" },
      { Icon: Repeat, name: "Async Programming", color: "#3776AB" },
      { Icon: Webhook, name: "REST APIs", color: "#a5b4fc" },
      { Icon: SiFastapi, name: "FastAPI", color: "#009688" },
      { Icon: SiPydantic, name: "Pydantic", color: "#E92063" },
      { Icon: SiLinux, name: "Linux", color: color("linux") },
    ],
  },
  {
    title: "Data Science & ML",
    description: "From data analysis to neural networks.",
    skills: [
      { Icon: SiNumpy, name: "NumPy", color: "#4DABCF" },
      { Icon: SiPandas, name: "Pandas", color: "#a78bfa" },
      { Icon: ChartLine, name: "Matplotlib", color: "#11557C" },
      { Icon: SiScikitlearn, name: "Scikit-learn", color: "#F7931E" },
      { Icon: SiPytorch, name: "PyTorch", color: "#EE4C2C" },
      { Icon: SiJupyter, name: "Jupyter", color: "#F37626" },
      { Icon: Layers, name: "ML Fundamentals", color: "#22d3ee" },
      { Icon: BrainCircuit, name: "Deep Learning", color: "#22d3ee" },
      { Icon: Network, name: "Neural Networks", color: "#22d3ee" },
    ],
  },
  {
    title: "AI App Development",
    description: "Interfaces and workflows around AI backends.",
    skills: [
      { Icon: SiStreamlit, name: "Streamlit", color: "#FF4B4B" },
      { Icon: SiN8N, name: "n8n", color: "#EA4B71" },
    ],
  },
];
