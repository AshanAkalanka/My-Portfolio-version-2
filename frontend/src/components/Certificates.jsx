import { useEffect, useRef, useState } from "react";
import { FiAward, FiLinkedin, FiArrowRight, FiMaximize2, FiX } from "react-icons/fi";
import { useInView, useReducedMotion } from "framer-motion";
import usePageVisibility from "../hooks/usePageVisibility";
import "./Certificates.css";

const images = require.context("../assets", false, /\.webp$/);
const certificates = [
    ["Introduction to Amazon Q Developer (Technical)", "AWS Training & Certification"],
    ["AI Capabilities and Limitations", "Claude Academy"],
    ["Hour of Code", "Certificate of Completion"],
    ["Start Writing Prompts like a Pro", "Google · Coursera"],
    ["Agentic AI and AI Agents: A Primer for Leaders", "Vanderbilt University · Coursera"],
    ["Introduction to Modern AI", "Cisco Networking Academy"],
    ["JavaScript Essentials 1", "Cisco Networking Academy"],
    ["Using MongoDB with Node.js", "MongoDB University"],
    ["Python Essentials 1", "Cisco Networking Academy"],
    ["Introduction to Generative AI", "AWS Educate"],
    ["Claude 101", "Claude Academy"],
].map(([title, issuer], index) => ({
    title, issuer, image: images("./" + (index + 1) + ".webp"),
}));

export default function Certificates() {
    const viewport = useRef(null);
    const track = useRef(null);
    const dialog = useRef(null);
    const position = useRef(0);
    const speed = useRef(1);
    const hovering = useRef(false);
    const touching = useRef(false);
    const touchX = useRef(null);
    const inputMode = useRef("keyboard");
    const [interaction, setInteraction] = useState("keyboard");
    const [selected, setSelected] = useState(null);
    const reducedMotion = useReducedMotion();
    const visible = usePageVisibility();
    const inView = useInView(viewport, { amount: 0.1 });

    useEffect(() => {
        const element = track.current;
        if (!element || reducedMotion || !visible || !inView) return;
        let frame;
        let last;
        const tick = (time) => {
            const dt = last == null ? 0 : Math.min((time - last) / 1000, 0.05);
            last = time;
            const width = element.firstElementChild?.getBoundingClientRect().width;
            const target = selected || touching.current ? 0 : hovering.current ? 0.16 : 1;
            speed.current += (target - speed.current) * (1 - Math.exp(-dt * 5));
            if (width) {
                if (!touching.current) position.current += dt * 42 * speed.current;
                position.current = ((position.current % width) + width) % width;
                element.style.transform = `translate3d(${-position.current}px,0,0)`;
            }
            frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [selected, reducedMotion, visible, inView]);

    useEffect(() => {
        const element = dialog.current;
        if (selected && !element.open) element.showModal();
        if (!selected && element.open) element.close();
    }, [selected]);

    const swipe = (event) => {
        if (touchX.current === null || reducedMotion) return;
        const x = event.touches[0].clientX;
        position.current += touchX.current - x;
        touchX.current = x;
    };
    const endTouch = () => {
        touching.current = false;
        touchX.current = null;
    };

    const focusCard = (index) => {
        if (reducedMotion || !track.current) return;
        const group = track.current.firstElementChild;
        const card = group.children[index];
        if (card) {
            position.current = card.offsetLeft - group.offsetLeft;
            track.current.style.transform = `translate3d(${-position.current}px,0,0)`;
            hovering.current = true;
        }
    };

    return (
        <section id="certificates" className="certificates-section" aria-labelledby="certificates-title"
            data-input={interaction}
            onPointerDownCapture={() => { inputMode.current = "pointer"; setInteraction("pointer"); }}
            onKeyDownCapture={() => { inputMode.current = "keyboard"; setInteraction("keyboard"); }}>
            <div className="design-container">
              <div className="design-section-header certificates-heading">
                <div>
                    <p className="design-eyebrow certificates-eyebrow"><FiAward aria-hidden="true" /> Learning portfolio</p>
                    <h2 id="certificates-title">Certificates</h2>
                    <p className="design-section-description">A collection of courses and credentials from my learning journey.</p>
                </div>
                <a className="certificates-linkedin" href="https://www.linkedin.com/in/ashanakalanka"
                    target="_blank" rel="noopener noreferrer" aria-label="Visit LinkedIn profile (opens in a new tab)">
                    <FiLinkedin aria-hidden="true" /> <span>Visit LinkedIn</span> <FiArrowRight className="certificates-link-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div ref={viewport} className={`certificates-viewport ${reducedMotion ? "is-static" : ""}`}
                onPointerEnter={(event) => { if (event.pointerType === "mouse") hovering.current = true; }}
                onPointerLeave={(event) => { if (event.pointerType === "mouse") hovering.current = false; }}
                onFocus={() => { if (inputMode.current === "keyboard") hovering.current = true; }}
                onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) hovering.current = false; }}
                onTouchStart={(event) => { touching.current = true; touchX.current = event.touches[0].clientX; }}
                onTouchMove={swipe} onTouchEnd={endTouch} onTouchCancel={endTouch}>
                <div ref={track} className="certificates-track">
                    {(reducedMotion ? [0] : [0, 1]).map(copy => (
                        <div className="certificates-group" key={copy} aria-hidden={copy ? true : undefined}>
                            {certificates.map((item, index) => (
                                <button type="button" className="certificate-card" key={item.title}
                                    tabIndex={copy ? -1 : 0} onFocus={() => { if (!copy && inputMode.current === "keyboard") focusCard(index); }}
                                    onClick={() => setSelected(item)} aria-label={`View ${item.title} certificate`}>
                                    <span className="certificate-image">
                                        <img src={item.image} alt="" loading="lazy" draggable="false" />
                                        <span className="certificate-expand" aria-hidden="true"><FiMaximize2 /></span>
                                    </span>
                                    <span className="certificate-title">{item.title}</span>
                                    <span className="certificate-issuer">{item.issuer}</span>
                                </button>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
            <dialog ref={dialog} className="certificate-dialog" onClose={() => setSelected(null)}
                onClick={(event) => { if (event.target === event.currentTarget) dialog.current.close(); }}
                aria-label="Certificate preview">
                {selected && <div className="certificate-dialog-content">
                    <button type="button" className="certificate-close" onClick={() => dialog.current.close()} aria-label="Close certificate preview"><FiX /></button>
                    <img src={selected.image} alt={selected.title} />
                    <h3>{selected.title}</h3><p>{selected.issuer}</p>
                </div>}
            </dialog>
        </section>
    );
}
