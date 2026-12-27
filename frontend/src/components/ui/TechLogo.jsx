/**
 * TechLogo — logotipo de una tecnología por su clave.
 * No renderiza texto visible: el nombre solo se expone por accesibilidad
 * desde el contenedor que lo envuelve.
 */
import { FaAws, FaCss3Alt, FaJava } from "react-icons/fa6";
import {
  SiDjango, SiDocker, SiExpress, SiFastapi, SiGit, SiGraphql, SiHtml5,
  SiJavascript, SiMongodb, SiNextdotjs, SiNodedotjs, SiNumpy, SiOpencv,
  SiPandas, SiPostgresql, SiPytorch, SiPython, SiReact, SiRedis,
  SiScikitlearn, SiTailwindcss, SiTensorflow, SiTypescript,
} from "react-icons/si";
import { TbSql } from "react-icons/tb";

const ICONS = {
  aws: FaAws,
  css: FaCss3Alt,
  django: SiDjango,
  docker: SiDocker,
  express: SiExpress,
  fastapi: SiFastapi,
  git: SiGit,
  graphql: SiGraphql,
  html: SiHtml5,
  java: FaJava,
  javascript: SiJavascript,
  mongodb: SiMongodb,
  nextjs: SiNextdotjs,
  nodejs: SiNodedotjs,
  numpy: SiNumpy,
  opencv: SiOpencv,
  pandas: SiPandas,
  postgresql: SiPostgresql,
  pytorch: SiPytorch,
  python: SiPython,
  react: SiReact,
  redis: SiRedis,
  scikitlearn: SiScikitlearn,
  sql: TbSql,
  tailwind: SiTailwindcss,
  tensorflow: SiTensorflow,
  typescript: SiTypescript,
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
