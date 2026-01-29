import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from "react-icons/fa";
import { SOCIAL_LINKS } from "../constants/socialLinks";

const Footer = () => {
  return (
    <footer className="bg-[#05010d] py-12 border-t border-white/5">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-2xl font-bold text-white mb-6">Abhishek</h3>

        <div className="flex justify-center gap-6 mb-8">
          {[
            { Icon: FaGithub, link: "https://github.com/abhisheksathya21" },
            { Icon: FaLinkedin, link: "https://www.linkedin.com/in/abhishek-p-a7669b246/" },

            { Icon: FaTwitter, link: SOCIAL_LINKS.twitter }
          ].map(({ Icon, link }, idx) => (
            <a
              key={idx}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white hover:scale-110 transition-all duration-300"
            >
              <Icon size={24} />
            </a>
          ))}
        </div>

        {/* <p className="text-slate-500 text-sm flex items-center justify-center gap-2">
          © {new Date().getFullYear()}. Built with <FaHeart className="text-red-500" /> and React.
        </p> */}
      </div>
    </footer>
  );
};

export default Footer;