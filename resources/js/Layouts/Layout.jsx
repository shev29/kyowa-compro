import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Menu, X, Facebook, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

export default function Layout({ children, companyProfile }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const links = [
        { name: 'Home', href: '/' },
        { name: 'About Us', href: '/about' },
        { name: 'Services', href: '/services' },
        { name: 'Facilities', href: '/facilities' },
        { name: 'Sustainability', href: '/sustainability' },
        { name: 'Career', href: '/career' },
        { name: 'News', href: '/news' },
        { name: 'Contact', href: '/contact' },
    ];

    const metaDescription = companyProfile?.about_us ? companyProfile.about_us.substring(0, 160) : 'Leading manufacturing company in Indonesia.';

    return (
        <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-white">
            <Head>
                <meta name="description" content={metaDescription} />
                <meta property="og:title" content="Kyowa Indonesia" />
                <meta property="og:description" content={metaDescription} />
                <meta property="og:image" content={companyProfile?.logo_path ? `/storage/${companyProfile.logo_path}` : '/images/default-og.jpg'} />
                <meta property="og:type" content="website" />
                <meta name="twitter:card" content="summary_large_image" />
            </Head>

            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <Link href="/" className="flex items-center space-x-2">
                            {companyProfile?.logo_path ? (
                                <img src={`/storage/${companyProfile.logo_path}`} alt="Company Logo" className="h-10 w-auto" />
                            ) : (
                                <div className="text-2xl font-bold text-blue-900 tracking-tighter">
                                    KYOWA<span className="text-red-600">.</span>
                                </div>
                            )}
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex space-x-8">
                            {links.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-sm font-medium text-gray-600 hover:text-blue-900 transition-colors duration-200 uppercase tracking-wide"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden p-2 text-gray-600 hover:text-blue-900"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg"
                    >
                        <nav className="flex flex-col py-4 px-4 space-y-4">
                            {links.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-base font-medium text-gray-600 hover:text-blue-900"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </header>

            {/* Main Content */}
            <main className="flex-grow">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-gray-900 text-white pt-16 pb-8">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        {/* Company Info */}
                        <div>
                            <div className="text-2xl font-bold mb-6 tracking-tighter">
                                KYOWA<span className="text-red-500">.</span>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                Delivering excellence in manufacturing with precision and sustainability at our core.
                            </p>
                            <div className="flex space-x-4">
                                {companyProfile?.linkedin_url && (
                                    <a href={companyProfile.linkedin_url} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition">
                                        <Linkedin size={20} />
                                    </a>
                                )}
                                {companyProfile?.instagram_url && (
                                    <a href={companyProfile.instagram_url} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition">
                                        <Instagram size={20} />
                                    </a>
                                )}
                                {companyProfile?.facebook_url && (
                                    <a href={companyProfile.facebook_url} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition">
                                        <Facebook size={20} />
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
                            <ul className="space-y-3 text-sm text-gray-400">
                                <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
                                <li><Link href="/services" className="hover:text-white transition">Services</Link></li>
                                <li><Link href="/career" className="hover:text-white transition">Careers</Link></li>
                                <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
                            </ul>
                        </div>

                        {/* Services */}
                        <div>
                            <h4 className="text-lg font-semibold mb-6">Services</h4>
                            <ul className="space-y-3 text-sm text-gray-400">
                                <li><Link href="/services" className="hover:text-white transition">Manufacturing</Link></li>
                                <li><Link href="/services" className="hover:text-white transition">Design & Development</Link></li>
                                <li><Link href="/services" className="hover:text-white transition">Quality Assurance</Link></li>
                            </ul>
                        </div>

                        {/* Contact */}
                        <div>
                            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
                            <ul className="space-y-4 text-sm text-gray-400">
                                <li className="flex items-start space-x-3">
                                    <MapPin size={18} className="mt-0.5 flex-shrink-0" />
                                    <span>{companyProfile?.address || '123 Industrial Estate, Jakarta, Indonesia'}</span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    <Phone size={18} className="flex-shrink-0" />
                                    <span>{companyProfile?.phone || '+62 21 1234 5678'}</span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    <Mail size={18} className="flex-shrink-0" />
                                    <span>{companyProfile?.email || 'info@kyowa.co.id'}</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                        <p>&copy; {new Date().getFullYear()} Kyowa Indonesia. All rights reserved.</p>
                        <p>Privacy Policy | Terms of Service</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
