import { motion } from "framer-motion";
import SectionWrapper, { SectionHeading, SectionText } from "./common/SectionWrapper";

const educationData = [
  {
    institution: "Brocamp - Brototype, Kochi",
    period: "Aug 2024 - Present",
    degree: "MERN Stack Development",
    description: "Intensive 1+ year bootcamp focused on advanced data structures, algorithms, and full-stack web development. Built scalable applications using React, Node.js, and MongoDB."
  },
  {
    institution: "Govt. Polytechnic College, Shoranur",
    period: "2021 - 2024",
    degree: "Diploma in Computer Engineering",
    description: "Graduated with a strong foundation in computer science principles, database management, and software engineering practices."
  }
];

const TimelineItem = ({ edu, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.2 }}
    className="relative pl-8 pb-12 border-l border-white/10 last:pb-0"
  >
    {/* Dot */}
    <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.5)]" />

    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
      <h3 className="text-xl font-bold text-white">{edu.institution}</h3>
      <span className="text-sm font-mono text-violet-400 bg-violet-500/10 px-2 py-1 rounded border border-violet-500/20 w-fit mt-2 sm:mt-0">
        {edu.period}
      </span>
    </div>

    <div className="text-lg text-slate-300 font-medium mb-2">{edu.degree}</div>
    <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
      {edu.description}
    </p>
  </motion.div>
);

const Education = () => {
  return (
    <SectionWrapper id="education">
      <div className="text-center mb-16">
        <SectionHeading>Education</SectionHeading>
        <SectionText>
          My academic journey and professional training in computer science.
        </SectionText>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="space-y-0">
          {educationData.map((edu, index) => (
            <TimelineItem key={index} edu={edu} index={index} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Education;