import "./Skills.css";
import { motion } from "framer-motion";

import {
FaJava,
FaReact,
FaNodeJs,
FaHtml5,
FaCss3Alt,
FaGitAlt,
FaGithub,
} from "react-icons/fa";

import {
SiSpringboot,
SiJavascript,
SiMysql,
SiFlutter,
SiExpress
} from "react-icons/si";

const skills = [
{ name: "Java", icon: <FaJava /> },
{ name: "Spring Boot", icon: <SiSpringboot /> },
{ name: "React", icon: <FaReact /> },
{ name: "Node.js", icon: <FaNodeJs /> },
{ name: "Express", icon: <SiExpress /> },
{ name: "MySQL", icon: <SiMysql /> },
{ name: "JavaScript", icon: <SiJavascript /> },
{ name: "HTML", icon: <FaHtml5 /> },
{ name: "CSS", icon: <FaCss3Alt /> },
{ name: "GitHub", icon: <FaGithub /> },
{ name: "Flutter", icon: <SiFlutter /> }
];

function Skills() {
return (

<section className="skills" id="skills">

<h2>Tech Stack</h2>

<p>
Technologies I use to build modern applications.
</p>

<motion.div
className="terminal"

initial={{opacity:0,y:80}}

whileInView={{opacity:1,y:0}}

transition={{duration:0.8}}

viewport={{once:true}}
>

<div className="terminal-header">

<div className="dot red"></div>

<div className="dot yellow"></div>

<div className="dot green"></div>

<span>Developer Console</span>

</div>

<div className="terminal-body">



<div className="skills-grid">

{
skills.map((skill,index)=>(
<motion.div

key={index}

className="skill-card"

initial={{opacity:0,scale:.7}}

whileInView={{opacity:1,scale:1}}

transition={{delay:index*.08}}

viewport={{once:true}}

whileHover={{
scale:1.08,
rotate:-2
}}

>

<div className="icon">

{skill.icon}

</div>

<h3>{skill.name}</h3>

</motion.div>
))
}

</div>

</div>

</motion.div>

</section>

);
}

export default Skills;