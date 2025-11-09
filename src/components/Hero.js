import { motion, useReducedMotion } from 'framer-motion';
import perfume from '../assets/hero.jpg';


const Hero = () => {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section className="hero">
            <motion.img
                src={perfume}
                alt="The Ghost in the Shell Perfume"
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 50 }}
                animate={
                    prefersReducedMotion ? {}
                    : {
                        opacity: 1,
                        y: 0,
                        boxShadow: [
                        "0 0 20px rgba(169,255,217,0.3)",
                        "0 0 35px rgba(169,255,217,0.6)",
                        "0 0 20px rgba(169,255,217,0.3)"
                        ],
                    }
                }
                transition={
                    prefersReducedMotion ? {}
                    : {
                        opacity: { duration: 1.2, ease: "easeOut" },
                        y: { duration: 1.2, ease: "easeOut" },
                        boxShadow: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                    }
                }
            />
            <motion.h1
                initial={prefersReducedMotion ? {} : { opacity: 0 }}
                animate={prefersReducedMotion ? {} : { opacity: 1 }}
                transition={prefersReducedMotion ? {} : { delay: 0.5 }}
            >
                THE GHOST IN THE SHELL
            </motion.h1>
            <p>By Etat Libre d’Orange — a perfume merging human and technology in scent.</p>
        </section>
    );
};


export default Hero;