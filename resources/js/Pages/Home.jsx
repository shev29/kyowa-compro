import React from 'react';
import Layout from '@/Layouts/Layout';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, ChevronRight } from 'lucide-react';

export default function Home({ banners, services, news, companyProfile }) {
    return (
        <Layout companyProfile={companyProfile}>
            <Head title="Home" />

            {/* Hero Section */}
            <section className="relative h-[80vh] w-full overflow-hidden bg-gray-900">
                {banners && banners.length > 0 ? (
                    <div className="absolute inset-0">
                         {/* Simple Slider Implementation for Demo - In prod use Swiper or Slick */}
                         <div className="relative h-full w-full">
                            <img
                                src={`/storage/${banners[0].image_path}`}
                                alt={banners[0].title}
                                className="h-full w-full object-cover opacity-60"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                            <div className="absolute inset-0 flex items-center justify-center text-center">
                                <div className="max-w-4xl px-4">
                                    <motion.h1
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.8 }}
                                        className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight"
                                    >
                                        {banners[0].title}
                                    </motion.h1>
                                    {banners[0].subtitle && (
                                        <motion.p
                                            initial={{ opacity: 0, y: 30 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.8, delay: 0.2 }}
                                            className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto"
                                        >
                                            {banners[0].subtitle}
                                        </motion.p>
                                    )}
                                    <motion.div
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.8, delay: 0.4 }}
                                    >
                                        <Link
                                            href={banners[0].link || '/contact'}
                                            className="inline-flex items-center px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
                                        >
                                            {banners[0].button_text || 'Explore More'} <ArrowRight className="ml-2" size={18} />
                                        </Link>
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-white">
                        <h1 className="text-4xl">Welcome to Kyowa Indonesia</h1>
                    </div>
                )}
            </section>

            {/* About Teaser */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-sm font-bold text-red-600 uppercase tracking-widest mb-3">About Us</h2>
                            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                                Precision Manufacturing for a Better Future
                            </h3>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                {companyProfile?.about_us ? companyProfile.about_us.substring(0, 300) + '...' : 'We are a leading manufacturing company committed to excellence and innovation.'}
                            </p>
                            <ul className="space-y-3 mb-8">
                                <li className="flex items-center text-gray-700 font-medium">
                                    <CheckCircle className="text-green-500 mr-3" size={20} /> Advanced Technology
                                </li>
                                <li className="flex items-center text-gray-700 font-medium">
                                    <CheckCircle className="text-green-500 mr-3" size={20} /> Sustainable Practices
                                </li>
                                <li className="flex items-center text-gray-700 font-medium">
                                    <CheckCircle className="text-green-500 mr-3" size={20} /> Global Quality Standards
                                </li>
                            </ul>
                            <Link href="/about" className="text-blue-900 font-semibold hover:text-red-600 inline-flex items-center transition">
                                Read More About Us <ChevronRight size={18} />
                            </Link>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            <div className="absolute -inset-4 bg-gray-100 rounded-2xl transform rotate-3 z-0"></div>
                            <img
                                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Factory Floor"
                                className="relative z-10 rounded-lg shadow-xl w-full h-auto object-cover"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-sm font-bold text-red-600 uppercase tracking-widest mb-3">Our Services</h2>
                        <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What We Offer</h3>
                        <p className="text-gray-600">Comprehensive manufacturing solutions tailored to your industry needs.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {services && services.length > 0 ? services.map((service, index) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-8 border border-gray-100 group"
                            >
                                <div className="h-14 w-14 bg-blue-50 text-blue-900 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-900 group-hover:text-white transition-colors duration-300">
                                    {/* Placeholder icon if none */}
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <h4 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h4>
                                <p className="text-gray-600 mb-6 leading-relaxed">
                                    {service.short_description || 'High quality service delivery with attention to detail.'}
                                </p>
                                <Link href={`/services/${service.slug}`} className="text-sm font-semibold text-blue-900 hover:text-red-600 inline-flex items-center transition">
                                    Learn More <ArrowRight size={16} className="ml-2" />
                                </Link>
                            </motion.div>
                        )) : (
                            // Placeholder services if DB is empty
                             [1, 2, 3].map((i) => (
                                <div key={i} className="bg-white rounded-xl shadow-sm p-8 border border-gray-100">
                                    <div className="h-14 w-14 bg-gray-100 rounded-lg mb-6"></div>
                                    <h4 className="text-xl font-bold text-gray-900 mb-3">Service {i}</h4>
                                    <p className="text-gray-600 mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor.</p>
                                </div>
                             ))
                        )}
                    </div>
                </div>
            </section>

             {/* CTA Section */}
             <section className="py-20 bg-blue-900 text-white">
                <div className="container mx-auto px-4 md:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
                    <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                        Contact us today to discuss your manufacturing needs and how we can help you succeed.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-flex items-center px-8 py-4 bg-white text-blue-900 font-bold rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
                    >
                        Get a Quote
                    </Link>
                </div>
            </section>
        </Layout>
    );
}
