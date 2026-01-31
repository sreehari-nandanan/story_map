import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useInView } from 'framer-motion';

const NarrativeSection = ({ section, onInView }) => {
    const ref = useRef(null);
    const [showStoryVideo, setShowStoryVideo] = useState(false);
    const isInView = useInView(ref, {
        amount: 0.2,
        margin: "-10% 0px -10% 0px"
    });

    useEffect(() => {
        if (isInView) {
            onInView(section);
        }
    }, [isInView, section, onInView]);

    // Map section IDs to video files
    const videoMap = {
        'intro': { src: '/1.mp4', type: 'video/mp4' },
        'acquisition': { src: '/2.webm', type: 'video/webm' },
        'processing': { src: '/3.mp4', type: 'video/mp4' },
        'integration': { src: '/4.webm', type: 'video/webm' },
        'visualization': { src: '/5.webm', type: 'video/webm' },
        'disparities': { src: '/6.mp4', type: 'video/mp4' },
        'human-impact': { src: '/7.mp4', type: 'video/mp4' },
        'targeted-intervention': { src: '/8.mp4', type: 'video/mp4' },
        'transparency': { src: '/9.mp4', type: 'video/mp4' },
        'decision-support': { src: '/10.mp4', type: 'video/mp4' },
        'cause-effect': { src: '/11.mp4', type: 'video/mp4' },
        'equity': { src: '/12.mp4', type: 'video/mp4' },
        'scalability': { src: '/13.webm', type: 'video/webm' },
        'conclusion': { src: '/15.webm', type: 'video/webm' }
    };

    const hasVideo = videoMap[section.id];

    return (
        <div className={`section ${section.alignment}`} ref={ref}>
            {/* Video Overlay for Story */}
            {/* Video Overlay for Story */}
            {showStoryVideo && createPortal(
                <div
                    onClick={() => setShowStoryVideo(false)}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100vw',
                        height: '100vh',
                        backgroundColor: 'rgba(0, 0, 0, 0.95)',
                        zIndex: 2147483647,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center'
                    }}
                >
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowStoryVideo(false);
                        }}
                        style={{
                            position: 'absolute',
                            top: '20px',
                            right: '20px',
                            color: 'white',
                            background: 'rgba(0,0,0,0.5)',
                            borderRadius: '50%',
                            width: '50px',
                            height: '50px',
                            border: '2px solid rgba(255,255,255,0.2)',
                            fontSize: '2rem',
                            cursor: 'pointer',
                            zIndex: 2147483648,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            paddingBottom: '4px'
                        }}
                    >
                        ×
                    </button>
                    <div onClick={e => e.stopPropagation()} style={{ width: '90%', height: '90%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <video
                            src="/story_map_vid.mp4"
                            controls
                            autoPlay
                            style={{ maxWidth: '100%', maxHeight: '100%', borderRadius: '12px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}
                        />
                    </div>
                </div>,
                document.body
            )}

            {/* Video background for sections with videos */}
            {hasVideo && (
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100vh',
                        objectFit: 'cover',
                        zIndex: -1,
                        opacity: isInView ? 1 : 0,
                        transition: 'opacity 1s ease-in-out'
                    }}
                >
                    <source src={hasVideo.src} type={hasVideo.type} />
                </video>
            )}

            <motion.div
                className="card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.2 }}
            >
                {section.subtitle && <p className="accent-text">{section.subtitle}</p>}
                <h2>{section.title}</h2>
                <p>{section.content}</p>

                {/* Buttons for intro section */}
                {section.id === 'intro' && (
                    <div style={{
                        display: 'flex',
                        gap: '1rem',
                        marginTop: '2rem',
                        flexWrap: 'wrap'
                    }}>
                        <button
                            onClick={() => setShowStoryVideo(true)}
                            style={{
                                padding: '1rem 2rem',
                                fontSize: '1rem',
                                fontWeight: 600,
                                backgroundColor: 'var(--accent-color)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '12px',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                boxShadow: '0 4px 15px rgba(37, 99, 235, 0.3)'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.transform = 'translateY(-2px)';
                                e.target.style.boxShadow = '0 6px 20px rgba(37, 99, 235, 0.4)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = '0 4px 15px rgba(37, 99, 235, 0.3)';
                            }}
                        >
                            Hear Story
                        </button>
                        <button
                            onClick={() => {
                                window.scrollTo({
                                    top: window.innerHeight * 1.5,
                                    behavior: 'smooth'
                                });
                            }}
                            style={{
                                padding: '1rem 2rem',
                                fontSize: '1rem',
                                fontWeight: 600,
                                backgroundColor: 'transparent',
                                color: 'var(--accent-color)',
                                border: '2px solid var(--accent-color)',
                                borderRadius: '12px',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.backgroundColor = 'var(--accent-color)';
                                e.target.style.color = 'white';
                                e.target.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.backgroundColor = 'transparent';
                                e.target.style.color = 'var(--accent-color)';
                                e.target.style.transform = 'translateY(0)';
                            }}
                        >
                            Know More
                        </button>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default NarrativeSection;
