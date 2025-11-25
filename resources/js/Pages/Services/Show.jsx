import React from 'react';
import Layout from '@/Layouts/Layout';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';

export default function ServiceShow({ service, otherServices, companyProfile }) {
    return (
        <Layout companyProfile={companyProfile}>
            <Head title={service.title} />

            <section className="bg-gray-900 text-white py-20 relative overflow-hidden">
                {service.image_path && (
                    <div className="absolute inset-0 z-0">
                         <img
                            src={`/storage/${service.image_path}`}
                            alt={service.title}
                            className="w-full h-full object-cover opacity-20"
                        />
                    </div>
                )}
                <div className="container mx-auto px-4 md:px-8 relative z-10">
                    <Link href="/services" className="inline-flex items-center text-gray-400 hover:text-white mb-6 transition">
                        <ChevronLeft size={16} className="mr-1" /> Back to Services
                    </Link>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-4"
                    >
                        {service.title}
                    </motion.h1>
                    <div className="w-20 h-1 bg-red-600 mb-6"></div>
                    <p className="text-xl text-gray-300 max-w-2xl">
                        {service.short_description}
                    </p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2">
                             <div
                                className="prose prose-lg max-w-none text-gray-700"
                                dangerouslySetInnerHTML={{ __html: service.content }}
                            />
                        </div>
                        <div>
                            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 shadow-sm sticky top-24">
                                <h3 className="text-xl font-bold text-gray-900 mb-6">Other Services</h3>
                                <ul className="space-y-4">
                                    {otherServices.map(other => (
                                        <li key={other.id}>
                                            <Link
                                                href={`/services/${other.slug}`}
                                                className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-500 hover:shadow-md transition group"
                                            >
                                                <span className="font-medium text-gray-700 group-hover:text-blue-900">{other.title}</span>
                                                <ChevronLeft size={16} className="transform rotate-180 text-gray-400 group-hover:text-blue-500" />
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-8 pt-8 border-t border-gray-200">
                                    <h4 className="font-bold text-gray-900 mb-2">Need a custom solution?</h4>
                                    <p className="text-sm text-gray-600 mb-4">Contact our team to discuss your specific requirements.</p>
                                    <Link href="/contact" className="block text-center w-full py-3 bg-blue-900 text-white font-bold rounded-lg hover:bg-blue-800 transition">
                                        Contact Us
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
