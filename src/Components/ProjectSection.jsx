import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import SectionWrapper, { SectionHeading, SectionText } from "./common/SectionWrapper";

const projects = [
    {
        id: 1,
        title: "Netflix Clone",
        imageSrc: "images/project1.png",
        description: "A full-featured Netflix clone with user authentication, movie browsing, and responsive playback interface.",
        stack: ["React", "Firebase"],
        links: { github: "https://github.com/abhisheksathya21/Netflix-React-clone", live: "#" }
    },
    {
        id: 2,
        title: "Beats4U E-Commerce",
        imageSrc: "/images/project2.png",
        description: "Comprehensive e-commerce platform featuring admin dashboard, user cart management, and payment gateway integration.",
        stack: ["MongoDB", "Express", "EJS", "Bootstrap", "Node JS"],
        links: { github: "https://github.com/abhisheksathya21/soundix", live: "https://beats-2ub8.onrender.com/login" }
    },
    {
        id: 3,
        title: "OLX Clone",
        imageSrc: "/images/project3.png",
        description: "Marketplace application allowing users to list, browse, and search for local items with image uploading.",
        stack: ["React", "Firebase", "Cloudinary", "Express", "Node JS"],
        links: { github: "https://github.com/abhisheksathya21/olx-react-clone", live: "#" }
    }
    ,
    {
        id: 4,
        title: "Lions Club",
        imageSrc: "/images/1765691711424.jpeg",
        description: "A real-world full stack web application for Lions Arts & Sports Club,",
        stack: ["Next JS", "Tailwind CSS", "Firebase", "MongoDB", "Express", "Node JS"],
        links: { github: "https://github.com/abhisheksathya21/lions-frontend", live: "" }
    },
    {
        id: 5,
        title: "Portfolio",
        imageSrc: "/images/Screenshot 2026-01-29 at 9.48.42 PM.png",
        description: "A website for showing my skills and projects",
        stack: ["React", "Tailwind CSS"],
        links: { github: "#", live: "" }
    }
];

const ProjectCard = ({ project, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-violet-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-violet-900/20"
    >
        {/* Image Container */}
        <div className="relative h-48 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0118] via-transparent to-transparent z-10 opacity-60" />
            <img
                src={project.imageSrc}
                alt={project.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
            />
        </div>

        {/* Content */}
        <div className="p-6 relative z-20">
            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-violet-400 transition-colors">
                {project.title}
            </h3>
            <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                {project.description}
            </p>

            {/* Stack */}
            <div className="flex flex-wrap gap-2 mb-6">
                {project.stack.map((tech, i) => (
                    <span key={i} className="text-xs px-2 py-1 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/20">
                        {tech}
                    </span>
                ))}
            </div>

            {/* Links */}
            <div className="flex items-center gap-4">
                <a href={project.links.github} className="flex items-center gap-2 text-sm font-medium text-white hover:text-violet-400 transition-colors">
                    <FaGithub /> Source
                </a>
                <a href={project.links.live} className="flex items-center gap-2 text-sm font-medium text-white hover:text-violet-400 transition-colors">
                    <FaExternalLinkAlt size={12} /> Live Demo
                </a>
            </div>
        </div>
    </motion.div>
);

const ProjectSection = () => {
    return (
        <SectionWrapper id="projects">
            <div className="text-center mb-16">
                <SectionHeading>Featured Work</SectionHeading>
                <SectionText>
                    A selection of projects that showcase my technical depth and product design capabilities.
                </SectionText>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </div>
        </SectionWrapper>
    );
};

export default ProjectSection;