import { FiCpu as Brain, FiCode as Code2, FiLayers as Layers } from "react-icons/fi";
import { FiArrowRight as ArrowRight } from "react-icons/fi";
import Reveal from "./Reveal";

const interests = [
    { Icon: Brain, title: "Intelligence with purpose", text: "Exploring AI and machine learning to solve practical, everyday problems." },
    { Icon: Code2, title: "Thoughtful engineering", text: "Writing clear, maintainable code with a focus on the people who use it." },
    { Icon: Layers, title: "The complete picture", text: "Connecting interfaces, APIs, and data to build cohesive experiences." },
];

export default function About({ id = "about" }) {
    return (
        <section id={id || undefined} className="design-section about-section about-editorial" aria-labelledby="about-heading">
            <span className="about-watermark" aria-hidden="true">ABOUT</span>
            <div className="design-container about-layout">
                <div className="about-introduction">
                    <Reveal className="about-heading-group">
                        <h2 id="about-heading">About <span>me</span></h2>
                        <p className="about-tagline">A curious mind, a builder at heart</p>
                    </Reveal>
                    <Reveal className="about-copy" delay={0.08}>
                        <p>I'm Ashan, a third-year <strong>Artificial Intelligence undergraduate at the Sri Lanka Institute of Information Technology (SLIIT)</strong>, with a strong interest in software engineering and intelligent technologies. I enjoy designing and developing software solutions, solving complex problems, and turning ideas into practical applications.</p>
                        <p>My interests span full-stack development, software design, and artificial intelligence. I'm particularly interested in combining these areas to build efficient, scalable applications and explore new ways AI can solve real-world problems. I’m always looking to expand my knowledge, experiment with new technologies, and grow as a developer.</p>
                    </Reveal>
                    <a className="design-text-link about-contact-link" href="#contact">Let's build something together <ArrowRight size={22} aria-hidden="true" /></a>
                </div>
                <div className="about-highlights">{interests.map(({ Icon, title, text }, index) => (
                    <Reveal as="article" key={title} className="about-highlight" delay={index * 0.08}>
                        <span className="about-highlight-icon"><Icon size={32} aria-hidden="true" /></span>
                        <span className="about-highlight-number" aria-hidden="true">0{index + 1}</span>
                        <h3>{title}</h3>
                        <p>{text}</p>
                    </Reveal>
                ))}</div>
            </div>
        </section>
    );
}
