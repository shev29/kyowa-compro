import React from 'react';
import Layout from '@/Layouts/Layout';
import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar, Clock } from 'lucide-react';

export default function Career({ careers, companyProfile }) {
    return (
        <Layout companyProfile={companyProfile}>
            <Head title="Careers" />

            <section className="bg-gray-900 text-white py-20">
                <div className="container mx-auto px-4 md:px-8">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-4"
                    >
                        Join Our Team
                    </motion.h1>
                    <div className="w-20 h-1 bg-red-600 mb-6"></div>
                    <p className="text-xl text-gray-300 max-w-2xl">
                        Build your career with us. Explore opportunities to grow and innovate in a dynamic manufacturing environment.
                    </p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                         {/* Filter / Sidebar (Optional, static for now) */}
                         <div className="lg:col-span-1">
                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-sm sticky top-24">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Why Join Us?</h3>
                                <ul className="space-y-4">
                                    <li className="flex items-start">
                                        <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 mt-0.5 text-xs font-bold">1</div>
                                        <p className="text-sm text-gray-700">Competitive salary and benefits package.</p>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 mt-0.5 text-xs font-bold">2</div>
                                        <p className="text-sm text-gray-700">Professional development and training opportunities.</p>
                                    </li>
                                    <li className="flex items-start">
                                        <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 mt-0.5 text-xs font-bold">3</div>
                                        <p className="text-sm text-gray-700">Collaborative and inclusive work culture.</p>
                                    </li>
                                </ul>
                                <div className="mt-8 pt-8 border-t border-gray-200">
                                    <p className="text-sm text-gray-600">
                                        Don't see a fitting role? Send your CV to <span className="font-bold text-blue-900">{companyProfile?.email || 'hr@kyowa.co.id'}</span>
                                    </p>
                                </div>
                            </div>
                         </div>

                         {/* Job List */}
                         <div className="lg:col-span-2 space-y-6">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Open Positions</h2>

                            {careers.length > 0 ? (
                                careers.map((career) => (
                                    <motion.div
                                        key={career.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        className="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-500 shadow-sm hover:shadow-md transition-all group"
                                    >
                                        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-900 transition">{career.job_title}</h3>
                                                <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500">
                                                    <span className="flex items-center"><MapPin size={14} className="mr-1" /> {career.location}</span>
                                                    <span className="flex items-center"><Briefcase size={14} className="mr-1" /> {career.type}</span>
                                                    {career.closing_date && (
                                                        <span className="flex items-center text-red-500"><Calendar size={14} className="mr-1" /> Closing: {career.closing_date}</span>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="mt-4 md:mt-0">
                                                <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">Active</span>
                                            </div>
                                        </div>

                                        <div className="prose prose-sm text-gray-600 mb-6 line-clamp-3">
                                            {career.description}
                                        </div>

                                        <button className="text-sm font-bold text-blue-900 hover:text-red-600 flex items-center transition">
                                            View Details & Apply <ChevronRightIcon className="ml-1 w-4 h-4" />
                                        </button>

                                        {/* Simple Expansion Logic could go here, or link to a separate page if description is long */}
                                    </motion.div>
                                ))
                            ) : (
                                <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                                    <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                    <p className="text-gray-500 font-medium">No open positions at the moment.</p>
                                </div>
                            )}
                         </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}

function ChevronRightIcon({ className }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
    );
}
