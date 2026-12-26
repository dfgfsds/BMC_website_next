'use client';
import { useState } from 'react';
import { HiPlusSm, HiMinusSm } from 'react-icons/hi';

interface FaqItem {
    question: string;
    schemaQuestion?: string;
    answer: string;
    bullets?: string[];
    closing?: string;
    schemaText?: string;
}

const faqs: FaqItem[] = [
    {
        question: 'Where is the Chennai computer shop(BMC) located?',
        schemaQuestion: 'Where is the Chennai computer shop (BMC) located?',
        answer: 'Brilliant Memory Computers (BMC) is located at Shop No 2, GF 1/L, Blackers Road, Gaiety Palace, Anna Salai, Chennai – 600002, Tamil Nadu, India. The store is near Casino Theatre and next to Ola Electric Store, making it a convenient location for customers looking for computers, laptops and accessories in Chennai.',
    },
    {
        question: 'Which is a reliable laptop & pc shop near me in Chennai?',
        schemaQuestion: 'Which is a reliable laptop and PC shop near me in Chennai?',
        answer: 'Brilliant Memory Computers is a computer and laptop store located at Gaiety Palace, Blackers Road, Anna Salai, near Casino Theatre. BMC offers brand-new laptops, refurbished computers, gaming PCs, custom-built desktops and computer accessories.',
    },
    {
        question: 'Where can I buy new & refurbished laptops in Chennai?',
        schemaQuestion: 'Where can I buy new and refurbished laptops in Chennai?',
        answer: 'Brilliant Memory Computers offers brand-new and quality-checked refurbished laptops for students, professionals, businesses and everyday users. Customers can explore different laptop options based on their requirements and budget at its Anna Salai store.',
    },
    {
        question: 'Can I get a custom gaming PC assembled at a nearby computer shop?',
        answer: 'Brilliant Memory Computers provides custom gaming PC builds in Chennai with configurations based on gaming preferences, performance requirements and budget. Customers can also get guidance on processors, graphics cards, RAM, storage and other PC components.',
    },
    {
        question: 'Where can I find wholesale computer & laptop dealers in Chennai?',
        schemaQuestion: 'Where can I find wholesale computer and laptop dealers in Chennai?',
        answer: 'Brilliant Memory Computers offers computer and laptop wholesale solutions for individual and business requirements. Its product range includes laptops, desktop computers, refurbished systems, PC components and computer accessories.',
    },
    {
        question: 'Where can I buy computer accessories and PC components in Chennai?',
        answer: 'You can explore computer accessories and PC components at Brilliant Memory Computers, including keyboards, mice, monitors, SSDs, RAM, graphics cards, laptop chargers, cables and gaming accessories. Visit its Anna Salai store near Casino Theatre to explore available products.',
    },
];

export default function FaqSection() {
    const [activeIndex, setActiveIndex] = useState<number | null>(0);

    const toggle = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const schemaData = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.schemaQuestion || faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    };

    return (
        <section className="py-12">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
            />
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                {/* Heading */}
                <div className="mb-16 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-gray-600 mt-3">
                        Everything you need to know about <b>Brilliant Memory Computers</b>
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => {
                        const isOpen = activeIndex === index;
                        return (
                            <div
                                key={index}
                                className={`border rounded-xl p-5 shadow-sm transition-colors duration-300 ${isOpen ? 'border-blue-700 bg-slate-50' : 'border-gray-200 bg-white hover:border-blue-200'
                                    }`}
                            >
                                <button
                                    onClick={() => toggle(index)}
                                    className="w-full flex justify-between items-center gap-4 text-left cursor-pointer"
                                    aria-expanded={isOpen}
                                >
                                    <h5
                                        className={`text-lg font-semibold transition-colors duration-300 ${isOpen ? 'text-blue-700' : 'text-gray-900'
                                            }`}
                                    >
                                        {faq.question}
                                    </h5>
                                    <span
                                        className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-blue-700' : 'rotate-0 text-gray-700'
                                            }`}
                                    >
                                        {isOpen ? (
                                            <HiMinusSm className="text-2xl" />
                                        ) : (
                                            <HiPlusSm className="text-2xl" />
                                        )}
                                    </span>
                                </button>
                                <div
                                    className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0 mt-0'
                                        }`}
                                >
                                    <div className="overflow-hidden">
                                        {faq.bullets ? (
                                            <div className="text-gray-700 space-y-2 leading-relaxed">
                                                <p>{faq.answer}</p>
                                                <ul className="list-disc pl-5 space-y-1">
                                                    {faq.bullets.map((item, bIdx) => (
                                                        <li key={bIdx}>{item}</li>
                                                    ))}
                                                </ul>
                                                {faq.closing && <p>{faq.closing}</p>}
                                            </div>
                                        ) : (
                                            <p className="text-gray-700 leading-relaxed">
                                                {faq.answer}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
