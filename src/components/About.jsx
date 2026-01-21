import React from 'react';
import { motion } from 'framer-motion';
import { Github, Mail, Phone, User, GraduationCap } from 'lucide-react';

const About = () => {
    return (
        <section id="about" style={{ padding: '100px 0', background: 'var(--bg-secondary)' }}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ ease: "easeOut", duration: 0.8 }}
                    className="gradient-heading"
                    data-text="About Me"
                    style={{
                        fontSize: '2.5rem',
                        marginBottom: '3rem',
                        textAlign: 'center'
                    }}
                >
                    About Me
                </motion.h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem',
                    alignItems: 'center'
                }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ ease: "easeOut", duration: 0.8 }}
                    >
                        <div className="glass-card" style={{ padding: '2rem' }}>
                            <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Profile</h3>
                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <User color="var(--accent-primary)" />
                                    <div>
                                        <span style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Name</span>
                                        <span style={{ fontSize: '1.1rem' }}>유보애 / Boae Yu</span>
                                    </div>
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <GraduationCap color="var(--accent-primary)" />
                                    <div>
                                        <span style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Education</span>
                                        <span style={{ fontSize: '1.1rem' }}>Hansung University<br />Dept. of Convergence Security</span>
                                    </div>
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <Mail color="var(--accent-primary)" />
                                    <div>
                                        <span style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Email</span>
                                        <a href="mailto:boae517@naver.com" style={{ fontSize: '1.1rem', textDecoration: 'underline' }}>boae517@naver.com</a>
                                    </div>
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <Phone color="var(--accent-primary)" />
                                    <div>
                                        <span style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Phone</span>
                                        <span style={{ fontSize: '1.1rem' }}>010-7665-3523</span>
                                    </div>
                                </li>
                                <li style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <Github color="var(--accent-primary)" />
                                    <div>
                                        <span style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>GitHub</span>
                                        <a href="https://github.com/boohky" target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.1rem', textDecoration: 'underline' }}>github.com/boohky</a>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ ease: "easeOut", duration: 0.8, delay: 0.2 }}
                        style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: '1.8' }}
                    >
                        <p style={{ marginBottom: '1.5rem' }}>
                            I am a passionate Cyber Security student at Hansung University, dedicated to understanding and mitigating security threats in the digital landscape.
                        </p>
                        <p>
                            My focus is on convergence security, exploring the intersection of technology and safety. I am constantly learning and applying new skills to build secure and resilient systems.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
