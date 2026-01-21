import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" style={{ padding: '100px 0', background: 'var(--bg-secondary)' }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ ease: "easeOut", duration: 0.8 }}
                    className="gradient-heading"
                    data-text="Get In Touch"
                    style={{
                        marginBottom: '2rem',
                        textAlign: 'center',
                        fontSize: '3rem',
                    }}
                >
                    Get In Touch
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ ease: "easeOut", duration: 0.8, delay: 0.2 }}
                    style={{
                        fontSize: '1.2rem',
                        color: 'var(--text-secondary)',
                        maxWidth: '600px',
                        margin: '0 auto 3rem'
                    }}
                >
                    I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </motion.p>

                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ ease: "easeOut", duration: 0.8, delay: 0.4 }}
                >
                    <a
                        href="mailto:boae517@naver.com"
                        className="glass-card"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '1rem 2rem',
                            fontSize: '1.2rem',
                            color: 'var(--accent-primary)',
                            fontWeight: 'bold',
                            transition: 'transform 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        <Mail /> Say Hello
                    </a>
                </motion.div>

                <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
                    <a href="https://github.com/boohky" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-primary)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>
                        <Github size={32} />
                    </a>
                    {/* Placeholder for LinkedIn or other social */}
                    {/* <a href="#" style={{ color: 'var(--text-secondary)' }}><Linkedin size={32} /></a> */}
                </div>
            </div>
        </section>
    );
};

export default Contact;
