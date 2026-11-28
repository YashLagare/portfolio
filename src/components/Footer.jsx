import { socialLinks } from "../constants/constants";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

const socialIcons = {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
};

const Footer = () => {
  return (
    <footer className="border-t border-white/10 px-6 py-8 sm:px-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-center text-sm text-secondary sm:text-left">
          &copy; {new Date().getFullYear()} Yash Lagare. All rights reserved.
        </p>

        <nav aria-label="Social media">
          <ul className="flex items-center gap-5">
            {socialLinks.map(({ name, url, icon }) => {
              const Icon = socialIcons[icon];

              return (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit my ${name} profile (opens in a new tab)`}
                    className="text-secondary transition-colors hover:text-white"
                  >
                    <Icon size={22} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
