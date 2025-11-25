import React from 'react';
import Layout from '@/Layouts/Layout';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ArrowRight, Settings } from 'lucide-react';

export default function ServicesIndex({ services, companyProfile }) {
    return (
        <Layout companyProfile={companyProfile}>
            <Head title="Our Services" />

            <section className="bg-gray-900 text-white py-20">
                <div className="container mx-auto px-4 md:px-8">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-4"
                    >
                        Our Services
                    </motion.h1>
                    <div className="w-20 h-1 bg-red-600 mb-6"></div>
                    <p className="text-xl text-gray-300 max-w-2xl">
                        Comprehensive manufacturing solutions designed to meet the highest standards of quality and efficiency.
                    </p>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
                            >
                                <div className="h-48 bg-gray-200 relative overflow-hidden">
                                    {service.image_path ? (
                                        <img
                                            src={`/storage/${service.image_path}`}
                                            alt={service.title}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gray-100">
                                            <Settings className="text-gray-300 w-16 h-16" />
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>
                                </div>
                                <div className="p-8">
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-600 mb-6 line-clamp-3">
                                        {service.short_description}
                                    </p>
                                    <Link
                                        href={`/services/${service.slug}`}
                                        className="inline-flex items-center text-blue-900 font-semibold hover:text-red-600 transition"
                                    >
                                        View Details <ArrowRight size={16} className="ml-2" />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
}
