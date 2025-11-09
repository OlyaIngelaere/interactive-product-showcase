import { motion, useReducedMotion } from 'framer-motion';

const Features = () => {
    const prefersReducedMotion = useReducedMotion();

     return ( 
        <section>
            <h1>Features</h1>
            <div className="features-list">
                <motion.div
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
                    whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                    viewport={prefersReducedMotion ? {} : { once: true, amount: 0.4 }}
                    whileHover={prefersReducedMotion ? {} : { scale: 1.05, boxShadow: "0 0 30px #a9ffd9" }}
                    transition={prefersReducedMotion ? {} : { duration: 0.6, delay: 0.2 }}
                >
                    <h2>Cyborg Freshness</h2>
                    <p>A unique blend of metallic and floral notes.</p>
                </motion.div>
                <motion.div
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
                    whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                    viewport={prefersReducedMotion ? {} : { once: true, amount: 0.4 }}
                    whileHover={prefersReducedMotion ? {} : { scale: 1.05, boxShadow: "0 0 30px #a9ffd9" }}
                    transition={prefersReducedMotion ? {} : { duration: 0.6, delay: 0.2 }}
                >
                    <h2>Synthetic Harmony</h2>
                    <p>A fusion of human and machine aesthetics.</p>
                </motion.div>
                <motion.div
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
                    whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                    viewport={prefersReducedMotion ? {} : { once: true, amount: 0.4 }}
                    whileHover={prefersReducedMotion ? {} : { scale: 1.05, boxShadow: "0 0 30px #a9ffd9" }}
                    transition={prefersReducedMotion ? {} : { duration: 0.6, delay: 0.2 }}
                >
                    <h2>Ethereal Longevity</h2>
                    <p>Designed to last and evolve on the skin.</p>
                </motion.div>
            </div>          
        </section>
    );
};


export default Features;