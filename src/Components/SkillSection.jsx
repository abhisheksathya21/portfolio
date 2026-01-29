import { motion } from 'framer-motion'
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaBrain, FaLaptopCode, FaCube } from 'react-icons/fa'
import { SiMongodb, SiExpress, SiTailwindcss, SiPostman, SiFigma, SiNextdotjs } from 'react-icons/si'
import SectionWrapper, { SectionHeading, SectionText } from './common/SectionWrapper'

const SkillCategory = ({ title, skills, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
    className="h-full bg-gradient-to-b from-white/[0.08] to-transparent border border-white/[0.08] rounded-2xl p-8 hover:border-violet-500/30 transition-all duration-500 group"
  >
    <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-3">
      <span className="w-8 h-[1px] bg-violet-500 inline-block"></span>
      {title}
    </h3>

    <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
      {skills.map((skill, idx) => (
        <div key={idx} className="flex flex-col items-center gap-3 group/item">
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] text-3xl text-slate-400 group-hover/item:text-violet-400 group-hover/item:scale-110 group-hover/item:bg-violet-500/10 group-hover/item:border-violet-500/20 transition-all duration-300 shadow-sm">
            {skill.icon}
          </div>
          <span className="text-xs font-medium text-slate-500 group-hover/item:text-violet-200 transition-colors uppercase tracking-wider">
            {skill.name}
          </span>
        </div>
      ))}
    </div>
  </motion.div>
);

const SkillSection = () => {
  const categories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React", icon: <FaReact /> },
        { name: "Next.js", icon: <SiNextdotjs /> },
        { name: "JavaScript", icon: <FaJs /> },
        { name: "Tailwind", icon: <SiTailwindcss /> },
        { name: "HTML5", icon: <FaHtml5 /> },
        { name: "CSS3", icon: <FaCss3Alt /> },
      ]
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", icon: <FaNodeJs /> },
        { name: "Express", icon: <SiExpress /> },
        { name: "MongoDB", icon: <SiMongodb /> },
      ]
    },
    {
      title: "Core Concepts",
      skills: [
        { name: "Data Structures", icon: <FaLaptopCode /> },
        { name: "Problem Solving", icon: <FaBrain /> },
        { name: "OOP Basics", icon: <FaCube /> },
      ]
    },
    {
      title: "Tools & Workflow",
      skills: [
        { name: "Git", icon: <FaGitAlt /> },
        { name: "Postman", icon: <SiPostman /> },
        { name: "Figma", icon: <SiFigma /> },
      ]
    }
  ];

  return (
    <SectionWrapper id="skills">
      <div className="text-center mb-16">
        <SectionHeading>Technical Arsenal</SectionHeading>
        <SectionText>
          A refined stack of technologies that I leverage to build robust, scalable applications.
        </SectionText>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {categories.map((cat, idx) => (
          <SkillCategory key={idx} title={cat.title} skills={cat.skills} delay={idx * 0.1} />
        ))}
      </div>
    </SectionWrapper>
  )
}

export default SkillSection