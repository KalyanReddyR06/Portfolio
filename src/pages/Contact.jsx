import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, Github, Linkedin, MapPin } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const Contact = () => {
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        const subject = `Portfolio Contact from ${formState.name}`;
        const body = `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`;
        const mailtoLink = `mailto:rksthor@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        window.location.href = mailtoLink;

        setLoading(false);
        setFormState({ name: '', email: '', message: '' });
    };

    const handleChange = (e) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid md:grid-cols-2 gap-12"
            >
                {/* Contact Info */}
                <div className="space-y-8">
                    <div>
                        <h1 className="text-3xl font-bold mb-4 text-primary">Get In Touch</h1>
                        <p className="text-txt-muted text-lg">
                            I'm currently looking for internships and full-time opportunities.
                            Feel free to reach out to me!
                        </p>
                    </div>

                    <div className="space-y-6">
                        <Card className="flex items-center gap-4 p-4">
                            <div className="p-3 bg-primary/10 rounded-lg text-primary">
                                <Mail size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-txt-muted">Email</p>
                                <p className="font-medium">contact.mail@example.com</p>
                            </div>
                        </Card>

                        <Card className="flex items-center gap-4 p-4">
                            <div className="p-3 bg-secondary/10 rounded-lg text-secondary">
                                <Phone size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-txt-muted">Phone</p>
                                <p className="font-medium">+91 9390355435</p>
                            </div>
                        </Card>

                        <Card className="flex items-center gap-4 p-4">
                            <div className="p-3 bg-purple-500/10 rounded-lg text-purple-500">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-txt-muted">Location</p>
                                <p className="font-medium">Guntur, Andhra Pradesh</p>
                            </div>
                        </Card>
                    </div>

                    <div className="flex gap-4">
                        <Button href="https://github.com" variant="outline" className="flex-1 justify-center">
                            <Github className="mr-2" /> GitHub
                        </Button>
                        <Button href="https://linkedin.com" variant="outline" className="flex-1 justify-center">
                            <Linkedin className="mr-2" /> LinkedIn
                        </Button>
                    </div>
                </div>

                {/* Contact Form */}
                <Card className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-txt-muted mb-2">
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formState.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                placeholder="John Doe"
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-txt-muted mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formState.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                placeholder="john@example.com"
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-txt-muted mb-2">
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formState.message}
                                onChange={handleChange}
                                required
                                rows={4}
                                className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                                placeholder="Your message here..."
                            />
                        </div>
                        <Button type="submit" variant="primary" className="w-full" disabled={loading}>
                            {loading ? (
                                <span className="flex items-center">
                                    Sending...
                                </span>
                            ) : (
                                <span className="flex items-center">
                                    <Send size={18} className="mr-2" /> Send Message
                                </span>
                            )}
                        </Button>
                    </form>
                </Card>
            </motion.div>
        </div>
    );
};

export default Contact;
