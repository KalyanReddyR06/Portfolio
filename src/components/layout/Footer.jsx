import React from 'react';
import { Github, Linkedin, ExternalLink } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-card py-8 border-t border-border mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-txt-muted text-sm">
                        © 2025 Rajula Kundan Sai Kalyan Reddy. All rights reserved.
                    </div>

                    <div className="flex items-center space-x-6">
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-txt-muted hover:text-primary transition-colors"
                        >
                            <Github size={20} />
                        </a>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-txt-muted hover:text-primary transition-colors"
                        >
                            <Linkedin size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
