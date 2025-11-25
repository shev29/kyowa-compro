import React from 'react';
import Layout from '@/Layouts/Layout';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Calendar, ChevronRight } from 'lucide-react';

export default function NewsIndex({ news, companyProfile }) {
    return (
        <Layout companyProfile={companyProfile}>
            <Head title="News & Events" />

            <section className="bg-gray-900 text-white py-20">
                <div className="container mx-auto px-4 md:px-8">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-4"
                    >
                        News & Updates
                    </motion.h1>
                    <div className="w-20 h-1 bg-red-600 mb-6"></div>
                    <p className="text-xl text-gray-300 max-w-2xl">
                        Stay updated with the latest company news, industry insights, and events.
                    </p>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 md:px-8">
                    {news.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {news.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full group"
                                >
                                    <Link href={`/news/${item.slug}`} className="block overflow-hidden h-48 relative">
                                        {item.image_path ? (
                                            <img
                                                src={`/storage/${item.image_path}`}
                                                alt={item.title}
                                                className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                                                No Image
                                            </div>
                                        )}
                                        <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                                            News
                                        </div>
                                    </Link>
                                    <div className="p-6 flex flex-col flex-grow">
                                        <div className="flex items-center text-xs text-gray-500 mb-3">
                                            <Calendar size={14} className="mr-1" />
                                            {item.published_at ? new Date(item.published_at).toLocaleDateString() : new Date(item.created_at).toLocaleDateString()}
                                        </div>
                                        <Link href={`/news/${item.slug}`} className="block">
                                            <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-red-600 transition line-clamp-2">
                                                {item.title}
                                            </h3>
                                        </Link>
                                        <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-grow">
                                            {item.excerpt || 'Read more about this update...'}
                                        </p>
                                        <Link
                                            href={`/news/${item.slug}`}
                                            className="inline-flex items-center text-sm font-bold text-blue-900 hover:text-red-600 transition mt-auto"
                                        >
                                            Read Full Story <ChevronRight size={16} className="ml-1" />
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <p className="text-gray-500 text-lg">No news updates available at the moment.</p>
                        </div>
                    )}
                </div>
            </section>
        </Layout>
    );
}
