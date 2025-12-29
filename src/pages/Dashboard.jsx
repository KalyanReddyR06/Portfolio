import React from 'react';
import { motion } from 'framer-motion';
import { Code, Award, FolderOpen, TrendingUp, Download, FileText, AlertCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Dashboard = () => {
    const [activeCert, setActiveCert] = React.useState(0);

    const stats = [
        { label: "Total Projects", value: "1", icon: <FolderOpen className="text-secondary" size={32} /> },
        { label: "Technical Skills", value: "15+", icon: <Code className="text-primary" size={32} /> },
        { label: "Certifications", value: "4", icon: <Award className="text-yellow-500" size={32} /> },
    ];

    const certifications = [
        {
            name: "Azure AZ-900",
            fullName: "Microsoft Certified: Azure Fundamentals",
            file: "/Azure Fundamentals AZ-900.pdf"
        },
        {
            name: "Oracle OCI",
            fullName: "Oracle Clound Infrastructure Foundations",
            file: "/Oracle OCI Foundation Associate.pdf"
        },
        {
            name: "Oracle DevOps",
            fullName: "Oracle Cloud Infrastructure DevOps Professional",
            file: "/Oracle DevOps Professional.pdf"
        },
        {
            name: "Aviatrix MCNA",
            fullName: "Aviatrix Certified Engineer: Multi-Cloud Network Associate",
            file: "/Aviatrix MultiCloud Network Associate.pdf"
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-3xl font-bold mb-2 text-primary flex items-center gap-3">
                    <TrendingUp /> Dashboard
                </h1>
                <p className="text-txt-muted">Personal Analytics & Overview</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card className="flex items-center gap-6 p-8 hover:shadow-2xl hover:border-primary/50 transition-all duration-300 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm group">
                            <div className="p-4 rounded-full bg-background/50 shadow-inner border border-primary/20 group-hover:scale-110 transition-transform duration-300">
                                {stat.icon}
                            </div>
                            <div>
                                <h3 className="text-4xl font-bold text-txt-primary group-hover:text-primary transition-colors">{stat.value}</h3>
                                <p className="text-txt-muted font-medium mt-1 group-hover:text-txt-primary transition-colors">{stat.label}</p>
                                {stat.label === 'Certifications' && (
                                    <div className="flex flex-col gap-1 mt-2">
                                        {certifications.map((cert, i) => (
                                            <span key={i} className="text-xs text-secondary font-mono bg-secondary/10 px-2 py-0.5 rounded w-fit">
                                                {cert.name}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col gap-6"
            >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <h2 className="text-2xl font-bold text-primary flex items-center gap-3">
                        <Award className="text-secondary" /> Certifications
                    </h2>
                    <Button
                        href={certifications[activeCert].file}
                        download={`${certifications[activeCert].name.replace(/\s+/g, '_')}.pdf`}
                        variant="outline"
                        className="gap-2"
                    >
                        <Download size={18} /> Download {certifications[activeCert].name}
                    </Button>
                </div>

                <div className="bg-card rounded-xl border border-border p-2">
                    <div className="flex flex-wrap gap-2 mb-4 p-2">
                        {certifications.map((cert, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveCert(index)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${activeCert === index
                                    ? 'bg-primary text-black shadow-lg scale-105'
                                    : 'bg-card hover:bg-white/5 text-txt-muted hover:text-white border border-transparent hover:border-white/10'
                                    }`}
                            >
                                {cert.name}
                            </button>
                        ))}
                    </div>

                    <div className="w-full h-[600px] bg-black/20 rounded-lg overflow-hidden relative border border-border/50">
                        <key key={activeCert}>
                            <motion.iframe
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5 }}
                                src={certifications[activeCert].file}
                                className="w-full h-full"
                                title={`${certifications[activeCert].name} Preview`}
                            >
                                <div className="flex flex-col items-center justify-center h-full text-txt-muted p-8 text-center">
                                    <AlertCircle size={48} className="mb-4 text-secondary" />
                                    <p className="text-lg font-medium mb-2">PDF Preview Not Available</p>
                                    <p className="mb-6">Your browser doesn't support PDF embedding.</p>
                                    <Button href={certifications[activeCert].file} variant="outline">Download to View</Button>
                                </div>
                            </motion.iframe>
                        </key>
                    </div>
                    <div className="p-4 text-center">
                        <p className="text-lg font-semibold text-txt-primary">{certifications[activeCert].fullName}</p>
                    </div>
                </div>
            </motion.div>

            <div className="mt-12 bg-card/30 border border-border/50 rounded-xl p-8 text-center text-txt-muted backdrop-blur-sm">
                <p>More analytics coming soon...</p>
            </div>
        </div>
    );
};

export default Dashboard;
