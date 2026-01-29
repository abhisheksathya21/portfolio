import { motion } from "framer-motion";
import SectionWrapper, { SectionHeading, SectionText } from "./common/SectionWrapper";

const About = () => {
  return (
    <SectionWrapper id="about" className="flex items-center">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Visual / Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative aspect-square max-w-md mx-auto">
            {/* Decorative blob backdrops */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/20 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/20 rounded-full blur-[80px]" />

            {/* Main Image Container */}
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black/50 backdrop-blur-sm">
              <img
                src="images/bio.jpeg"
                alt="Abhishek - MERN Stack Developer"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </motion.div>

        {/* Text Content */}
        <div>
          <SectionHeading align="left">About Me</SectionHeading>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 text-slate-300 text-lg leading-relaxed"
          >
            <p>
              Hi, I'm <span className="text-violet-400 font-semibold">Abhishek</span>.
              I am a passionate <span className="text-white">Full Stack Developer</span> specializing
              in the MERN stack. My journey is fueled by a curiosity for how complex systems work
              and a drive to build intuitive, performance-focused web applications.
            </p>
            <p>
              I believe in <span className="italic text-slate-400">learning by doing</span>.
              Currently, I'm focused on mastering advanced React patterns, scalable backend architectures,
              and crafting smooth user interfaces that feel premium and responsive.
            </p>

            <div className="pt-6 grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-2xl font-bold text-white mb-1">10+</h4>
                <span className="text-sm text-slate-500">Projects Completed</span>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-white mb-1">2yr</h4>
                <span className="text-sm text-slate-500">Learning Journey</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};
export default About;