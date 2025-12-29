import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Layers } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const Projects = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="text-3xl font-bold mb-12 text-primary">Projects</h1>

                <div className="grid md:grid-cols-2 gap-8">
                    <Card className="flex flex-col h-full hover:shadow-2xl transition-all duration-300">
                        <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 rounded-t-lg flex items-center justify-center border-b border-border mb-4 overflow-hidden relative group">
                            <Layers size={64} className="text-txt-muted opacity-50 group-hover:scale-110 transition-transform duration-500" />
                        </div>

                        <div className="flex-grow space-y-4">
                            <div className="flex justify-between items-start">
                                <h3 className="text-2xl font-bold text-txt-primary">Task Master</h3>
                                <div className="flex gap-2">
                                    <span className="px-2 py-1 text-xs rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20">React</span>
                                    <span className="px-2 py-1 text-xs rounded-full bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">Firebase</span>
                                </div>
                            </div>

                            <p className="text-txt-muted leading-relaxed">
                                Developed a full-stack task management web application using React with Vite for the frontend and Firebase for backend services and real-time database storage. Implemented secure user authentication, task CRUD operations, and real-time updates. Designed an intuitive UI with efficient state management and scalable cloud integration.
                            </p>
                        </div>

                        <div className="mt-8 pt-4 border-t border-border flex gap-4">
                            <Button href="#" variant="primary" className="flex-1 gap-2">
                                <ExternalLink size={18} /> View Demo
                            </Button>
                            <Button href="#" variant="outline" className="flex-1 gap-2">
                                <Github size={18} /> Code
                            </Button>
                        </div>
                    </Card>
                </div>
            </motion.div>
        </div>
    );
};

export default Projects;
