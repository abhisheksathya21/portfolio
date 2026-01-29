import { motion } from "framer-motion";

const SectionWrapper = ({ children, id, className = "" }) => {
    return (
        <section
            id={id}
            className={`relative min-h-screen flex flex-col justify-center py-20 px-6 sm:px-10 lg:px-24 overflow-hidden bg-[#0a0118] ${className}`}
        >
            {/* Animated Background Gradients */}
            <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-900/40 rounded-full blur-[100px]"
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        rotate: [0, -90, 0],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-indigo-900/40 rounded-full blur-[100px]"
                />
                <motion.div
                    animate={{
                        x: [-50, 50, -50],
                        y: [-50, 50, -50],
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[40%] left-[30%] w-[300px] h-[300px] bg-blue-900/20 rounded-full blur-[80px]"
                />
            </div>

            {/* Floating Particles */}
            <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{
                            x: Math.random() * 1000, // Using static range to avoid window access issues during SSR/hydration mismatch if possible, but random is fine for now
                            y: Math.random() * 1000
                        }}
                        animate={{
                            y: [Math.random() * 1000, Math.random() * 1000],
                            opacity: [0.2, 0.5, 0.2]
                        }}
                        transition={{
                            duration: 10 + Math.random() * 20,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        className="absolute w-1 h-1 bg-white/30 rounded-full"
                    />
                ))}
            </div>

            <div className="container mx-auto max-w-7xl relative z-10">
                {children}
            </div>
        </section>
    );

};

export const SectionHeading = ({ children, align = "center" }) => {
    return (
        <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`text-4xl md:text-5xl font-bold mb-8 drop-shadow-2xl text-${align}`}
        >
            {children}
        </motion.h2>
    );
};

export const SectionText = ({ children, align = "center" }) => {
    return (
        <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={`text-muted text-lg max-w-2xl mx-auto drop-shadow-lg mb-16 text-${align}`}
        >
            {children}
        </motion.p>
    );
};

export default SectionWrapper;
