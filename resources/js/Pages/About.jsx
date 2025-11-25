import React from 'react';
import Layout from '@/Layouts/Layout';
import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';

export default function About({ companyProfile }) {
    return (
        <Layout companyProfile={companyProfile}>
            <Head title="About Us" />

            {/* Page Header */}
            <section className="bg-gray-900 text-white py-20">
                <div className="container mx-auto px-4 md:px-8">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-4"
                    >
                        About Us
                    </motion.h1>
                    <div className="w-20 h-1 bg-red-600 mb-6"></div>
                    <p className="text-xl text-gray-300 max-w-2xl">
                        Discover who we are, our mission, and our vision for the future.
                    </p>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Company</h2>
                            <div className="prose prose-lg text-gray-600 leading-relaxed">
                                {companyProfile?.about_us ? (
                                    <div dangerouslySetInnerHTML={{ __html: companyProfile.about_us }} />
                                ) : (
                                    <p>Kyowa Indonesia is a premier manufacturing facility dedicated to...</p>
                                )}
                            </div>
                        </div>
                        <div className="space-y-8">
                            {/* Vision */}
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="bg-gray-50 p-8 rounded-xl border border-gray-100 shadow-sm"
                            >
                                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                                    <span className="w-2 h-8 bg-red-600 mr-4 rounded-full"></span>
                                    Our Vision
                                </h3>
                                <p className="text-gray-700">
                                    {companyProfile?.vision || 'To be the global leader in precision manufacturing.'}
                                </p>
                            </motion.div>

                            {/* Mission */}
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="bg-gray-50 p-8 rounded-xl border border-gray-100 shadow-sm"
                            >
                                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                                    <span className="w-2 h-8 bg-blue-900 mr-4 rounded-full"></span>
                                    Our Mission
                                </h3>
                                <p className="text-gray-700">
                                    {companyProfile?.mission || 'To deliver high-quality products through innovation and sustainability.'}
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
