import { motion, useReducedMotion } from 'framer-motion';


const CallToAction = () => {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section>
            <h2>Embrace the Future of Fragrance</h2>
            <motion.button
                whileHover={prefersReducedMotion ? {} : { scale: 1.1 }}
                whileTap={prefersReducedMotion ? {} : { scale: 0.95 }}
                transition={prefersReducedMotion ? {} : { type: 'spring', stiffness: 200 }}
            >
                Buy Now
            </motion.button>
        </section>
    );
};


export default CallToAction;