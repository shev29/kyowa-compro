import React from 'react';
import Layout from '@/Layouts/Layout';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Calendar, ChevronLeft, Share2 } from 'lucide-react';

export default function NewsShow({ newsItem, recentNews, companyProfile }) {
    return (
        <Layout companyProfile={companyProfile}>
            <Head title={newsItem.title} />

            <section className="bg-gray-900 text-white py-12">
                <div className="container mx-auto px-4 md:px-8">
                     <Link href="/news" className="inline-flex items-center text-gray-400 hover:text-white mb-6 transition">
                        <ChevronLeft size={16} className="mr-1" /> Back to News
                    </Link>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-4xl font-bold mb-4 max-w-4xl"
                    >
                        {newsItem.title}
                    </motion.h1>
                    <div className="flex items-center text-sm text-gray-400">
                        <Calendar size={16} className="mr-2" />
                        {newsItem.published_at ? new Date(newsItem.published_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : new Date(newsItem.created_at).toLocaleDateString()}
                    </div>
                </div>
            </section>

            <section className="py-16 bg-white">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2">
                             {newsItem.image_path && (
                                <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
                                    <img
                                        src={`/storage/${newsItem.image_path}`}
                                        alt={newsItem.title}
                                        className="w-full h-auto object-cover"
                                    />
                                </div>
                            )}

                             <div
                                className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: newsItem.content }}
                            />

                            <div className="mt-12 pt-8 border-t border-gray-200 flex items-center justify-between">
                                <div className="text-gray-500 font-medium">Share this article:</div>
                                <div className="flex space-x-4">
                                     {/* Social Share Buttons Placeholder */}
                                     <button className="text-gray-400 hover:text-blue-600 transition"><Share2 size={20} /></button>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-sm sticky top-24">
                                <h3 className="text-xl font-bold text-gray-900 mb-6">Recent News</h3>
                                <div className="space-y-6">
                                    {recentNews.map(item => (
                                        <Link key={item.id} href={`/news/${item.slug}`} className="block group">
                                            <div className="flex space-x-4">
                                                <div className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                                                     {item.image_path ? (
                                                        <img src={`/storage/${item.image_path}`} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                                                     ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No Img</div>
                                                     )}
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-gray-900 text-sm mb-1 group-hover:text-blue-900 transition line-clamp-2">{item.title}</h4>
                                                    <span className="text-xs text-gray-500">{new Date(item.created_at).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
