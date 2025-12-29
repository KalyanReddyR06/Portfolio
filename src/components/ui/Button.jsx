import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Button = ({
    children,
    variant = 'primary',
    to,
    href,
    className = '',
    onClick,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-300 transform active:scale-95";

    const variants = {
        primary: "bg-primary text-white hover:bg-primary/90 shadow-lg hover:shadow-primary/25",
        secondary: "bg-secondary text-white hover:bg-secondary/90 shadow-lg hover:shadow-secondary/25",
        outline: "border border-primary text-primary hover:bg-primary/10",
        ghost: "text-txt-muted hover:text-primary hover:bg-primary/5",
    };

    const Component = motion.create(to ? Link : href ? 'a' : 'button');

    const extraProps = to ? { to } : href ? { href, target: "_blank", rel: "noopener noreferrer" } : { onClick };

    return (
        <Component
            className={`${baseStyles} ${variants[variant]} ${className}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            {...extraProps}
            {...props}
        >
            {children}
        </Component>
    );
};

export default Button;
