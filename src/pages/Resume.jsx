import React from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, AlertCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Resume = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 h-[calc(100vh-4rem)] flex flex-col">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-between items-center mb-6"
            >
                <h1 className="text-3xl font-bold text-primary flex items-center gap-3">
                    <FileText className="text-secondary" /> Resume
                </h1>
                <Button href="/Resume 3-1.pdf" download="Kalyan_Reddy_Resume.pdf" variant="primary" className="gap-2">
                    <Download size={20} /> Download PDF
                </Button>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="flex-grow bg-card rounded-xl border border-border overflow-hidden shadow-2xl relative"
            >
                <iframe
                    src="/Resume 3-1.pdf"
                    className="w-full h-full"
                    title="Resume Preview"
                >
                    <div className="flex flex-col items-center justify-center h-full text-txt-muted p-8 text-center">
                        <AlertCircle size={48} className="mb-4 text-secondary" />
                        <p className="text-lg font-medium mb-2">PDF Preview Not Available</p>
                        <p className="mb-6">Your browser doesn't support PDF embedding.</p>
                        <Button href="/Resume 3-1.pdf" variant="outline">Download to View</Button>
                    </div>
                </iframe>
            </motion.div>
        </div>
    );
};

export default Resume;
