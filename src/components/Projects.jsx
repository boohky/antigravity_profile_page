import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        title: 'Network Intrusion Detection',
        description: 'A machine learning based system to detect anomalies in network traffic.',
        tags: ['Python', 'Scikit-learn', 'Wireshark'],
        link: '#',
        github: '#'
    },
    {
        title: 'Secure Chat Application',
        description: 'End-to-end encrypted chat application using AES-256 and RSA.',
        tags: ['React', 'Node.js', 'Socket.io', 'Crypto API'],
        link: '#',
        github: '#'
    },
    {
        title: 'Vulnerability Scanner',
        description: 'Automated tool to scan web applications for common vulnerabilities like SQLi and XSS.',
        tags: ['Python', 'Requests', 'BeautifulSoup'],
        link: '#',
        github: '#'
    }
];

const Projects = () => {
    return (
        <section id="projects" style={{ padding: '100px 0' }}>
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ ease: "easeOut", duration: 0.8 }}
                    className="gradient-heading"
                    data-text="Projects"
                    style={{
                        fontSize: '2.5rem',
                        marginBottom: '3rem',
                        textAlign: 'center'
                    }}
                >
                    Projects
                </motion.h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="glass-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.2 }}
                            transition={{ ease: "easeOut", duration: 0.8, delay: index * 0.1 }}
                            whileHover={{ y: -10, boxShadow: '0 10px 40px rgba(0, 243, 255, 0.2)' }}
                            style={{ padding: '2rem', display: 'flex', flexDirection: 'column', height: '100%' }}
                        >
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{project.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flexGrow: 1 }}>{project.description}</p>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                                {project.tags.map(tag => (
                                    <span key={tag} style={{
                                        fontSize: '0.8rem',
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '20px',
                                        background: 'rgba(255, 255, 255, 0.1)',
                                        color: 'var(--accent-primary)',
                                        border: '1px solid rgba(0, 243, 255, 0.3)'
                                    }}>
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                                <a href={project.github} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                                    <Github size={18} /> Code
                                </a>
                                <a href={project.link} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-primary)', fontSize: '0.9rem' }}>
                                    <ExternalLink size={18} /> Demo
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
