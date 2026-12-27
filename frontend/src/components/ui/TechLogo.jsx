/**
 * TechLogo — logotipo de una tecnología por su clave.
 * No renderiza texto visible: el nombre solo se expone por accesibilidad
 * desde el contenedor que lo envuelve.
 */
import { FaAws, FaCss3Alt, FaJava } from "react-icons/fa6";
import {
  SiApachenetbeanside, SiCisco, SiClaude, SiClaudecode, SiDeepseek,
  SiDjango, SiDocker, SiExpress, SiFastapi, SiGit, SiGithub,
  SiGithubcopilot, SiGraphql, SiHtml5, SiIntellijidea, SiJavascript,
  SiKalilinux, SiMongodb, SiNextdotjs, SiNodedotjs, SiNumpy, SiOpencode,
  SiOpencv, SiPandas, SiPostgresql, SiPytorch, SiPython, SiReact, SiRedis,
  SiScikitlearn, SiSqlite, SiTailwindcss, SiTensorflow, SiTypescript,
} from "react-icons/si";
import { TbBrandVscode, TbSql } from "react-icons/tb";

/** Antigravity usa el símbolo oficial de la marca. */
const AntigravityIcon = ({ size = 24, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 207 207"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    <path d="M175.277 181.636C185.19 189.071 200.06 184.115 186.429 170.484C145.536 130.83 154.211 21.7824 103.404 21.7824C52.598 21.7824 61.2722 130.83 20.3793 170.484C5.50921 185.354 21.6185 189.071 31.532 181.636C69.9465 155.614 67.4681 109.764 103.404 109.764C139.34 109.764 136.862 155.614 175.277 181.636Z" />
  </svg>
);

const ICONS = {
  antigravity: AntigravityIcon,
  aws: FaAws,
  cisco: SiCisco,
  claude: SiClaude,
  claudecode: SiClaudecode,
  copilot: SiGithubcopilot,
  css: FaCss3Alt,
  deepseek: SiDeepseek,
  django: SiDjango,
  docker: SiDocker,
  express: SiExpress,
  fastapi: SiFastapi,
  git: SiGit,
  github: SiGithub,
  graphql: SiGraphql,
  html: SiHtml5,
  intellij: SiIntellijidea,
  java: FaJava,
  javascript: SiJavascript,
  kali: SiKalilinux,
  mongodb: SiMongodb,
  netbeans: SiApachenetbeanside,
  nextjs: SiNextdotjs,
  nodejs: SiNodedotjs,
  numpy: SiNumpy,
  opencode: SiOpencode,
  opencv: SiOpencv,
  pandas: SiPandas,
  postgresql: SiPostgresql,
  pytorch: SiPytorch,
  python: SiPython,
  react: SiReact,
  redis: SiRedis,
  scikitlearn: SiScikitlearn,
  sql: TbSql,
  sqlite: SiSqlite,
  tailwind: SiTailwindcss,
  tensorflow: SiTensorflow,
  typescript: SiTypescript,
  vscode: TbBrandVscode,
};

export default function TechLogo({ name, size = 24, className = "", ...rest }) {
  const Icon = ICONS[name];
  if (!Icon) return null;

  return (
    <Icon
      size={size}
      className={className}
      aria-hidden="true"
      focusable="false"
      {...rest}
    />
  );
}
