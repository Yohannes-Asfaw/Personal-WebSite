import { GitHubIcon, LinkedInIcon, UpworkIcon, LeetCodeIcon } from './SocialIcons';
import { personal } from '../data/resume';

const socials = [
  { icon: GitHubIcon, href: personal.links.github, label: 'GitHub' },
  { icon: LinkedInIcon, href: personal.links.linkedin, label: 'LinkedIn' },
  { icon: UpworkIcon, href: personal.links.upwork, label: 'Upwork' },
  { icon: LeetCodeIcon, href: personal.links.leetcode, label: 'LeetCode' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#" className="footer__logo">Yohannes<span>.</span></a>
          <p className="footer__tagline">{personal.title} based in Addis Ababa.</p>
        </div>

        <div className="footer__links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer__socials">
          {socials.map(({ icon: Icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
      <div className="container">
        <p className="footer__copy">&copy; {year} {personal.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
