import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, School, Award } from 'lucide-react';
import Card from '../components/ui/Card';

const About = () => {
    const education = [
        {
            year: '2023–2027',
            degree: 'B.Tech in Computer Science',
            institution: 'Koneru Lakshmaiah University, Vaddeswaram',
            score: 'CGPA: 9.54',
            icon: <GraduationCap size={24} className="text-secondary" />,
        },
        {
            year: '2021–2023',
            degree: 'Class 12th',
            institution: 'Andhra Pradesh Board of Intermediate Education',
            score: '89%',
            icon: <BookOpen size={24} className="text-primary" />,
        },
        {
            year: '2020–2021',
            degree: 'Class 10th',
            institution: 'CBSE Board',
            score: '86%',
            icon: <School size={24} className="text-pink-500" />,
        },
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, x: -20 },
        show: { opacity: 1, x: 0 }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12"
            >
                <h1 className="text-3xl font-bold mb-6 text-primary">About Me</h1>
                <Card className="p-8">
                    <p className="text-lg text-txt-muted leading-relaxed">
                        I am a 3rd-year B.Tech Computer Science student at Koneru Lakshmaiah University, Vaddeswaram,
                        with an excellent academic record and practical exposure to programming and web applications.
                        Passionate about continuous learning and eager to contribute to cutting-edge projects while
                        growing as a professional in the tech industry.
                    </p>
                </Card>
            </motion.div>

            <h2 className="text-2xl font-bold mb-8 text-secondary">Education Timeline</h2>
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="space-y-6"
            >
                {education.map((edu, index) => (
                    <motion.div key={index} variants={item}>
                        <Card className="flex flex-col md:flex-row gap-6 items-start md:items-center p-6 hover:shadow-xl transition-shadow border-l-4 border-l-secondary">
                            <div className="p-4 rounded-full bg-secondary/10 shrink-0">
                                {edu.icon}
                            </div>
                            <div className="flex-grow">
                                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                                    <h3 className="text-xl font-bold text-txt-primary">{edu.degree}</h3>
                                    <span className="text-sm font-medium px-3 py-1 rounded-full bg-primary/10 text-primary w-fit">
                                        {edu.year}
                                    </span>
                                </div>
                                <p className="text-txt-muted font-medium mb-1">{edu.institution}</p>
                                <p className="text-sm text-txt-muted font-bold text-secondary">{edu.score}</p>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-12"
            >
                <h2 className="text-2xl font-bold mb-8 text-secondary">Certifications</h2>
                <div className="grid md:grid-cols-2 gap-6">
                    {[
                        "Microsoft Certified: Azure Fundamentals (AZ-900)",
                        "Oracle Cloud Infrastructure Foundations Associate",
                        "Oracle Cloud Infrastructure DevOps Professional",
                        "Aviatrix Certified Engineer: Multi-Cloud Network Associate"
                    ].map((cert, index) => (
                        <Card key={index} className="p-6 flex items-center gap-4 hover:border-primary/50 transition-colors group">
                            <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-black transition-colors">
                                <Award size={24} />
                            </div>
                            <span className="font-medium text-txt-primary">{cert}</span>
                        </Card>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default About;
