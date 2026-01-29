import { motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin, FiTwitter, FiSend } from "react-icons/fi";
import SectionWrapper, { SectionHeading, SectionText } from "./common/SectionWrapper";
import { SOCIAL_LINKS } from "../constants/socialLinks";

const Contact = () => {
    return (
        <SectionWrapper id="contact">
            <div className="text-center mb-16">
                <SectionHeading>Get in Touch</SectionHeading>
                <SectionText>
                    Have a project in mind or just want to say hi? I'm always open to discussing new opportunities.
                </SectionText>
            </div>

            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="space-y-8"
                >
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                        <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
                        <div className="space-y-4 text-slate-300">
                            <a href={SOCIAL_LINKS.email} className="flex items-center gap-4 hover:text-white transition-colors">
                                <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-400">
                                    <FiMail />
                                </div>
                                <span>abhisheksathya56@gmail.com</span>
                            </a>
                            <div className="flex gap-4 pt-4">
                                {[
                                    { Icon: FiGithub, link: "https://github.com/abhisheksathya21" },
                                    { Icon: FiLinkedin, link: "https://www.linkedin.com/in/abhishek-p-a7669b246/" },
                                    { Icon: FiTwitter, link: SOCIAL_LINKS.twitter }
                                ].map(({ Icon, link }, idx) => (
                                    <a
                                        key={idx}
                                        href={link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-full bg-white/5 hover:bg-violet-500 hover:text-white flex items-center justify-center transition-all duration-300"
                                    >
                                        <Icon />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Form */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <form className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="Name" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors" />
                            <input type="email" placeholder="Email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors" />
                        </div>
                        <input type="text" placeholder="Subject" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors" />
                        <textarea rows="4" placeholder="Message" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors resize-none"></textarea>

                        <button type="submit" className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-violet-600/30">
                            Send Message <FiSend />
                        </button>
                    </form>
                </motion.div>
            </div>
        </SectionWrapper>
    );
};

export default Contact;
