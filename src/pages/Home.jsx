import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import Button from '../components/ui/Button';

const Home = () => {
    return (
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
            <div className="max-w-4xl mx-auto text-center space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                        Available for Opportunities
                    </span>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-txt-primary via-primary to-secondary pb-2">
                        Rajula Kundan Sai Kalyan Reddy
                    </h1>
                    <h2 className="text-xl md:text-2xl text-txt-muted mt-4 font-light">
                        B.Tech Computer Science Student | Aspiring Software Engineer
                    </h2>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="text-lg text-txt-muted max-w-2xl mx-auto leading-relaxed"
                >
                    Passionate Computer Science student with strong academic performance and hands-on experience in modern web and cloud technologies. Creating scalable solutions with elegant code.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Button to="/resume" variant="primary" className="w-full sm:w-auto gap-2">
                        <Download size={20} />
                        View Resume
                    </Button>
                    <Button to="/contact" variant="outline" className="w-full sm:w-auto gap-2">
                        <Mail size={20} />
                        Contact Me
                    </Button>
                </motion.div>
            </div>
        </div>
    );
};

export default Home;
