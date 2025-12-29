import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = true }) => {
    return (
        <motion.div
            whileHover={hover ? { y: -5 } : {}}
            className={`bg-card text-card-foreground rounded-xl border border-border shadow-lg p-6 ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default Card;
