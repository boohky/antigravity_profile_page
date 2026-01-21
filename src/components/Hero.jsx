import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
    };

    return (
        <section id="home" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Decoration */}
            <div style={{
                position: 'absolute',
                top: '20%',
                left: '10%',
                width: '300px',
                height: '300px',
                background: 'var(--accent-primary)',
                filter: 'blur(150px)',
                opacity: 0.2,
                borderRadius: '50%',
                zIndex: -1
            }} />
            <div style={{
                position: 'absolute',
                bottom: '20%',
                right: '10%',
                width: '400px',
                height: '400px',
                background: 'var(--accent-secondary)',
                filter: 'blur(150px)',
                opacity: 0.15,
                borderRadius: '50%',
                zIndex: -1
            }} />

            <motion.div
                className="container"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                style={{ textAlign: 'center', zIndex: 1 }}
            >
                <motion.h2
                    variants={itemVariants}
                    style={{
                        fontSize: '1.5rem',
                        color: 'var(--accent-primary)',
                        marginBottom: '1rem',
                        letterSpacing: '2px',
                        textTransform: 'uppercase'
                    }}
                >
                    Cyber Security Specialist
                </motion.h2>

                <motion.h1
                    variants={itemVariants}
                    className="gradient-heading"
                    data-text="Boae Yu"
                    style={{
                        fontSize: 'clamp(3rem, 8vw, 6rem)',
                        fontWeight: 800,
                        marginBottom: '3rem',
                        lineHeight: 1.1
                    }}
                >
                    Boae Yu
                </motion.h1>

                {/* Removed University Info as requested */}

                <motion.div variants={itemVariants}>
                    <a
                        href="#projects"
                        style={{
                            display: 'inline-block',
                            padding: '1rem 2rem',
                            background: 'transparent',
                            border: '2px solid var(--accent-primary)',
                            color: 'var(--accent-primary)',
                            borderRadius: '50px',
                            fontWeight: 'bold',
                            fontSize: '1.1rem',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = 'var(--accent-primary)';
                            e.target.style.color = 'var(--bg-primary)';
                            e.target.style.boxShadow = '0 0 20px var(--accent-primary)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                            e.target.style.color = 'var(--accent-primary)';
                            e.target.style.boxShadow = 'none';
                        }}
                    >
                        View Projects
                    </a>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
