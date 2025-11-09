import { motion, useReducedMotion } from 'framer-motion';
import image1 from '../assets/image1.jpg';
import image2 from '../assets/image2.jpg';
import image3 from '../assets/image3.jpg';

const Gallery = () => {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section className="gallery">
                <h1>Gallery</h1>
                <motion.div
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
                    whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                    viewport={prefersReducedMotion ? {} : { once: true, amount: 0.2 }}
                    whileHover={prefersReducedMotion ? {} : { scale: 1.05, rotate: 1 }}
                    transition={prefersReducedMotion ? {} : { type: 'spring', stiffness: 200 }}
                    className="gallery-item"
                >
                    <img src={image1} alt="The Ghost In The Shell 1" />
                </motion.div>
                <motion.div
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
                    whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                    viewport={prefersReducedMotion ? {} : { once: true, amount: 0.2 }}
                    whileHover={prefersReducedMotion ? {} : { scale: 1.05, rotate: 1 }}
                    transition={prefersReducedMotion ? {} : { type: 'spring', stiffness: 200 }}
                    className="gallery-item"
                >
                    <img src={image2} alt="The Ghost In The Shell 2" />
                </motion.div>
                <motion.div
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 30 }}
                    whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                    viewport={prefersReducedMotion ? {} : { once: true, amount: 0.2 }}
                    whileHover={prefersReducedMotion ? {} : { scale: 1.05, rotate: 1 }}
                    transition={prefersReducedMotion ? {} : { type: 'spring', stiffness: 200 }}
                    className="gallery-item"
                >
                    <img src={image3} alt="The Ghost In The Shell 3" />
                </motion.div>
        </section>
    );
};


export default Gallery;