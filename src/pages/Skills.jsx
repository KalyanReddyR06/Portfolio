import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/ui/Card';

const Skills = () => {
    const skills = [
        "C", "Java", "JavaScript", "SQL",
        "React", "Vite", "Spring Boot",
        "Firebase", "MySQL", "MongoDB",
        "Jenkins", "Docker", "Kubernetes",
        "Git", "VS Code", "Azure AZ-900",
        "Oracle OCI", "Oracle DevOps", "Aviatrix MCNA"
    ];

    const softSkills = [
        "Problem Solving", "Analytical Thinking",
        "Team Collaboration", "Communication",
        "Time Management", "Self-motivation"
    ];

    const tools = [
        { name: "MySQL", desc: "Database Management" },
        { name: "React + Vite", desc: "Frontend Development" },
        { name: "Spring Boot", desc: "Backend Framework" },
        { name: "Jenkins", desc: "CI/CD Pipeline" },
        { name: "Tomcat", desc: "Web Server" },
        { name: "Docker", desc: "Containerization" },
        { name: "Kubernetes", desc: "Orchestration" },
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.05 }
        }
    };

    const item = {
        hidden: { opacity: 0, scale: 0.8 },
        show: { opacity: 1, scale: 1 }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid md:grid-cols-2 gap-12 mb-16">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <h2 className="text-2xl font-bold mb-6 text-primary border-b border-border pb-2">Technical Skills</h2>
                    <div className="flex flex-wrap gap-3">
                        {skills.map((skill, index) => (
                            <span
                                key={index}
                                className="px-4 py-2 rounded-lg bg-card border border-border text-txt-muted hover:text-primary hover:border-primary transition-colors cursor-default"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <h2 className="text-2xl font-bold mb-6 text-secondary border-b border-border pb-2">Soft Skills</h2>
                    <div className="space-y-4">
                        {softSkills.map((skill, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-secondary"></div>
                                <span className="text-txt-muted">{skill}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
            >
                <h2 className="text-2xl font-bold mb-8 text-txt-primary">Tools & Technologies</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {tools.map((tool, index) => (
                        <motion.div key={index} variants={item}>
                            <Card className="h-full hover:border-primary/50 transition-colors">
                                <h3 className="text-lg font-bold text-primary mb-2">{tool.name}</h3>
                                <p className="text-sm text-txt-muted">{tool.desc}</p>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default Skills;
