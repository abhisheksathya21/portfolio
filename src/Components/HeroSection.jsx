import { motion, useScroll, useTransform } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";
import { SOCIAL_LINKS } from "../constants/socialLinks";
import { HiArrowRight, HiDownload } from "react-icons/hi";

const HeroSection = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0118]"
    >
      {/* Animated Background Gradients - Monochromatic Violet */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-violet-900/30 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-violet-900/20 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            x: [-50, 50, -50],
            y: [-50, 50, -50],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[40%] left-[30%] w-[300px] h-[300px] bg-violet-800/10 rounded-full blur-[80px]"
        />
      </div>

      {/* Floating Particles - Subtle White */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight
            }}
            animate={{
              y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{
              duration: 10 + Math.random() * 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Column: Text Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-left"
        >
          {/* Terminal Style Badge - Violet */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 backdrop-blur-md mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            <span className="text-sm text-violet-200 font-mono tracking-wide">
              System Online
            </span>
          </motion.div>

          {/* Main Heading - Single Gradient */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-white/80">
              Abhishek
            </span>
          </motion.h1>

          {/* Typing Effect Title - Accent Cursor */}
          <motion.div
            variants={itemVariants}
            className="h-12 md:h-16 mb-6 flex items-center"
          >
            <span className="text-2xl md:text-3xl lg:text-4xl font-mono text-slate-300">
              &gt; Full Stack Developer
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-3 h-8 md:h-10 ml-2 bg-violet-500 align-middle"
              />
            </span>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-400 max-w-xl mb-10 leading-relaxed"
          >
            Crafting scalable web applications with the MERN stack.
            Focused on building performant, accessible, and beautiful user experiences.
          </motion.p>

          {/* CTA Buttons - Premium Styles */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="group relative px-8 py-4 rounded-xl bg-violet-600 text-white font-semibold overflow-hidden transition-all hover:bg-violet-500 hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]"
            >
              <span className="relative flex items-center gap-2">
                View Work <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </span>
            </a>

            <a
              href="#contact"
              className="px-8 py-4 rounded-xl bg-transparent border border-violet-500/30 text-white font-semibold transition-all hover:bg-violet-500/10 hover:border-violet-500/60"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social Links - Hover Accent */}
          <motion.div
            variants={itemVariants}
            className="mt-12 flex items-center gap-6 text-slate-500"
          >
            {[
              { Icon: FaGithub, link: "https://github.com/abhisheksathya21" },
              { Icon: FaLinkedin, link: "https://www.linkedin.com/in/abhishek-p-a7669b246/" },
              { Icon: FaTwitter, link: SOCIAL_LINKS.twitter },
              { Icon: FaEnvelope, link: SOCIAL_LINKS.email }
            ].map(({ Icon, link }, idx) => (
              <a
                key={idx}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-violet-400 transition-colors transform hover:scale-110"
              >
                <Icon size={24} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column: Visual Element / Glass Card */}
        <motion.div
          style={{ y: y1 }}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative hidden lg:block"
        >
          {/* Abstract Decorative Elements - Monochrome */}
          <div className="relative w-full aspect-square max-w-[500px] mx-auto">
            <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/10 to-transparent rounded-full border border-white/5 backdrop-blur-sm animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-4 bg-gradient-to-bl from-violet-500/5 to-transparent rounded-full border border-white/5 backdrop-blur-sm animate-[spin_15s_linear_infinite_reverse]" />

            {/* Code Snippet Card - Minimal/Neutral */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="absolute inset-0 m-auto w-[90%] h-fit p-6 rounded-2xl bg-[#0f0520]/80 border border-white/10 backdrop-blur-xl shadow-2xl"
            >
              <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-4">
                <div className="w-3 h-3 rounded-full bg-violet-500/20" />
                <div className="w-3 h-3 rounded-full bg-violet-500/20" />
                <div className="w-3 h-3 rounded-full bg-violet-500/20" />
                <span className="ml-auto text-xs text-slate-600 font-mono">developer.js</span>
              </div>
              <div className="font-mono text-sm space-y-2">
                <div className="text-violet-400">const <span className="text-slate-200">developer</span> = <span className="text-slate-400">{"{"}</span></div>
                <div className="pl-4 text-slate-400">name: <span className="text-violet-300">'Abhishek'</span>,</div>
                <div className="pl-4 text-slate-400">role: <span className="text-violet-300">'MERN Stack'</span>,</div>
                <div className="pl-4 text-slate-400">skills: <span className="text-slate-400">[</span></div>
                <div className="pl-8 text-violet-300">'React','Next.js','Tailwind CSS','Node.js', 'MongoDB','Data structure','Algo-rhythm'</div>
                <div className="pl-4 text-slate-400">]</div>
                <div className="text-slate-400">{"}"}</div>
              </div>
            </motion.div>

            {/* Small Floating Cards - Accent Highlight */}
            <motion.div
              style={{ y: y2 }}
              className="absolute -right-4 top-20 p-4 rounded-xl bg-violet-500/10 border border-violet-500/20 backdrop-blur-md"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-violet-500 flex items-center justify-center text-white font-bold">2+</div>
                <div className="text-sm">
                  <div className="text-white font-semibold">Years Exp.</div>
                  <div className="text-slate-400 text-xs">Continuous Learning</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;