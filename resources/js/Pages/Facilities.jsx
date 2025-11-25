import React from 'react';
import Layout from '@/Layouts/Layout';
import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';

export default function Facilities({ facilities, companyProfile }) {
    return (
        <Layout companyProfile={companyProfile}>
            <Head title="Facilities" />

            <section className="bg-gray-900 text-white py-20">
                <div className="container mx-auto px-4 md:px-8">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-4"
                    >
                        Our Facilities
                    </motion.h1>
                    <div className="w-20 h-1 bg-red-600 mb-6"></div>
                    <p className="text-xl text-gray-300 max-w-2xl">
                         State-of-the-art machinery and infrastructure powering our production capabilities.
                    </p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {facilities.map((facility, index) => (
                            <motion.div
                                key={facility.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer"
                            >
                                <div className="aspect-w-4 aspect-h-3 h-64">
                                     {facility.image_path ? (
                                        <img
                                            src={`/storage/${facility.image_path}`}
                                            alt={facility.name}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                                            No Image
                                        </div>
                                    )}
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 flex flex-col justify-end">
                                    <h3 className="text-2xl font-bold text-white mb-2 transform translate-y-2 group-hover:translate-y-0 transition duration-300">
                                        {facility.name}
                                    </h3>
                                    <p className="text-gray-200 text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition duration-300 delay-100">
                                        {facility.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
}
