import React from 'react';
import Layout from '@/Layouts/Layout';
import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Leaf, Award, Recycle } from 'lucide-react';

export default function Sustainability({ sustainabilities, companyProfile }) {
    return (
        <Layout companyProfile={companyProfile}>
            <Head title="Sustainability" />

            <section className="bg-green-900 text-white py-20">
                <div className="container mx-auto px-4 md:px-8">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-4"
                    >
                        Sustainability
                    </motion.h1>
                    <div className="w-20 h-1 bg-white mb-6"></div>
                    <p className="text-xl text-green-100 max-w-2xl">
                        Committed to environmental responsibility and sustainable manufacturing practices for a greener future.
                    </p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="max-w-4xl mx-auto space-y-16">
                        {sustainabilities.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 items-center`}
                            >
                                <div className="w-full md:w-1/2">
                                    {item.image_path ? (
                                        <img
                                            src={`/storage/${item.image_path}`}
                                            alt={item.title}
                                            className="rounded-xl shadow-lg w-full h-auto object-cover"
                                        />
                                    ) : (
                                        <div className="bg-gray-100 rounded-xl w-full h-64 flex items-center justify-center">
                                            <Leaf className="text-green-300 w-16 h-16" />
                                        </div>
                                    )}
                                </div>
                                <div className="w-full md:w-1/2">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                                    <div className="prose text-gray-600">
                                        {item.description}
                                    </div>
                                </div>
                            </motion.div>
                        ))}

                        {sustainabilities.length === 0 && (
                            <div className="text-center py-12">
                                <Leaf className="w-16 h-16 text-green-200 mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-gray-500">Content coming soon...</h3>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Stats / Highlights */}
            <section className="py-16 bg-green-50">
                 <div className="container mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="p-6">
                            <Leaf className="w-12 h-12 text-green-600 mx-auto mb-4" />
                            <h4 className="text-xl font-bold text-gray-900 mb-2">Eco-Friendly Materials</h4>
                            <p className="text-gray-600 text-sm">We prioritize the use of recyclable and biodegradable materials in our production.</p>
                        </div>
                         <div className="p-6">
                            <Recycle className="w-12 h-12 text-green-600 mx-auto mb-4" />
                            <h4 className="text-xl font-bold text-gray-900 mb-2">Waste Reduction</h4>
                            <p className="text-gray-600 text-sm">Advanced recycling programs to minimize industrial waste.</p>
                        </div>
                         <div className="p-6">
                            <Award className="w-12 h-12 text-green-600 mx-auto mb-4" />
                            <h4 className="text-xl font-bold text-gray-900 mb-2">ISO 14001 Certified</h4>
                            <p className="text-gray-600 text-sm">Recognized for our effective environmental management systems.</p>
                        </div>
                    </div>
                 </div>
            </section>
        </Layout>
    );
}
