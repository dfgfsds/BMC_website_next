import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
    Cpu, CircuitBoard, MemoryStick, HardDrive,
    MonitorPlay, Zap, Server, Wind,
    ShieldCheck, Gamepad2, Wrench,
    BadgeCheck, Check, Star, ChevronDown, ChevronUp
} from "lucide-react";

const componentsList = [
    {
        num: "01",
        t: "Processor",
        d: "Choose an Intel or AMD CPU suitable for your applications.",
        Icon: Cpu,
        ic: "bg-blue-50 text-blue-600",
        line: "from-sky-400 to-blue-600"
    },
    {
        num: "02",
        t: "Motherboard",
        d: "Select a compatible board with the required connectivity and expansion options.",
        Icon: CircuitBoard,
        ic: "bg-violet-50 text-violet-600",
        line: "from-violet-400 to-violet-700"
    },
    {
        num: "03",
        t: "RAM",
        d: "Choose DDR4 or DDR5 memory according to your system requirements.",
        Icon: MemoryStick,
        ic: "bg-green-50 text-green-600",
        line: "from-green-400 to-green-600"
    },
    {
        num: "04",
        t: "Storage",
        d: "Compare NVMe SSD, SATA SSD and HDD options for speed and capacity.",
        Icon: HardDrive,
        ic: "bg-orange-50 text-orange-500",
        line: "from-orange-400 to-orange-600"
    },
    {
        num: "05",
        t: "Graphics Card",
        d: "Select NVIDIA or AMD graphics for gaming, editing and rendering.",
        Icon: MonitorPlay,
        ic: "bg-rose-50 text-rose-600",
        line: "from-rose-400 to-rose-600"
    },
    {
        num: "06",
        t: "Power Supply",
        d: "Choose an SMPS with sufficient wattage for your components.",
        Icon: Zap,
        ic: "bg-yellow-50 text-yellow-500",
        line: "from-yellow-400 to-yellow-500"
    },
    {
        num: "07",
        t: "Cabinet",
        d: "Explore designs with suitable dimensions, airflow and appearance.",
        Icon: Server,
        ic: "bg-indigo-50 text-indigo-600",
        line: "from-indigo-400 to-indigo-600"
    },
    {
        num: "08",
        t: "Cooling",
        d: "Select air or liquid cooling according to your processor and workload.",
        Icon: Wind,
        ic: "bg-cyan-50 text-cyan-600",
        line: "from-cyan-400 to-cyan-600"
    },
];

const comparisonData = [
    {
        custom: "Components selected according to budget",
        branded: "Predefined configurations"
    },
    {
        custom: "Individual component upgrades",
        branded: "Upgrade options vary by model"
    },
    {
        custom: "Choice of Intel / AMD CPUs and NVIDIA / AMD GPUs",
        branded: "Options depend on the model"
    },
    {
        custom: "Choose your preferred software",
        branded: "May include pre-installed applications"
    },
    {
        custom: "Cooling selected for the configuration",
        branded: "Standard cooling design"
    },
    {
        custom: "Individual component warranty options",
        branded: "Manufacturer warranty terms"
    }
];

const priceRanges = [
    {
        title: "Budget Office PC",
        price: "₹25,000"
    },
    {
        title: "Budget Gaming PC",
        price: "₹40,000"
    },
    {
        title: "Mid-Range Gaming PC",
        price: "₹60,000–₹90,000"
    },
    {
        title: "High-End Gaming PC",
        price: "₹1,00,000+"
    },
    {
        title: "Workstation PC",
        price: "Based on configuration"
    }
];

const customerReviews = [
    {
        text: "“Excellent Custom Gaming PC Build in Chennai! Clean cable management and great performance. Highly recommended for gamers.”",
        author: "– Customer, Chennai"
    },
    {
        text: "“Brilliant Memory Computers helped me choose a high-performance workstation PC in Chennai for video editing. Genuine components and smooth performance.”",
        author: "– Business Client, Chennai"
    },
    {
        text: "“A great place for Custom PC Build in Chennai, with transparent pricing, helpful guidance and reliable warranty support.”",
        author: "– Happy Customer"
    },
    {
        text: "“Good customer care and prompt responses. Happy with my customized PC purchase from Brilliant Memory Computers.”",
        author: "– Happy Customer"
    },
    {
        text: "“A satisfying PC purchase that stayed within my budget. Thank you, BMC!”",
        author: "– Happy Customer"
    }
];

const faqItems = [
    {
        question: "Why choose Brilliant Memory Computers for a Custom PC Build in Chennai?",
        answer: "Brilliant Memory Computers offers personalised PC configurations, genuine branded hardware, professional assembly and pre-delivery stress testing. Our team also assists customers with product warranty and after-sales support."
    },
    {
        question: "Can I choose specific components for my custom PC?",
        answer: "Yes. You can select individual components, including the processor, motherboard, RAM, storage, GPU, cooling system, cabinet and power supply, based on your preferred configuration."
    },
    {
        question: "How long does it take to build a custom PC Chennai?",
        answer: "Most custom PC builds take around 1–3 business days. The actual turnaround time may vary depending on component availability, configuration complexity and testing requirements."
    },
    {
        question: "Can I upgrade my custom-built PC in the future?",
        answer: "Yes. Custom-built PCs support future upgrades, provided the new hardware is compatible with your existing motherboard, power supply, cabinet and other components."
    },
    {
        question: "Do custom-built PCs come with a warranty?",
        answer: "Yes. The components used in your PC come with applicable manufacturer warranties. Warranty duration and coverage depend on the individual product and manufacturer's terms."
    },
    {
        question: "Can I build a gaming PC within my budget?",
        answer: "Yes. Brilliant Memory Computers offers budget gaming PC configurations based on your spending limit and gaming requirements. Our team can recommend suitable hardware to help you get the best possible performance within your budget."
    }
];

export default function BuildPC() {
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

    const toggleFaq = (index: number) => {
        setOpenFaqIndex(openFaqIndex === index ? null : index);
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Why choose Brilliant Memory Computers for a Custom PC Build in Chennai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Brilliant Memory Computers offers personalised PC configurations, genuine branded hardware, professional assembly and pre-delivery stress testing. Our team also assists customers with product warranty and after-sales support."
                }
            },
            {
                "@type": "Question",
                "name": "Can I choose specific components for my custom PC?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. You can select individual components, including the processor, motherboard, RAM, storage, GPU, cooling system, cabinet and power supply, based on your preferred configuration."
                }
            },
            {
                "@type": "Question",
                "name": "How long does it take to build a custom PC?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Most custom PC builds take around 1–3 business days. The actual turnaround time may vary depending on component availability, configuration complexity and testing requirements."
                }
            },
            {
                "@type": "Question",
                "name": "Can I upgrade my custom-built PC in the future?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Custom-built PCs support future upgrades, provided the new hardware is compatible with your existing motherboard, power supply, cabinet and other components."
                }
            },
            {
                "@type": "Question",
                "name": "Do custom-built PCs come with a warranty?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. The components used in your PC come with applicable manufacturer warranties. Warranty duration and coverage depend on the individual product and manufacturer's terms."
                }
            },
            {
                "@type": "Question",
                "name": "Can I build a gaming PC within my budget?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Brilliant Memory Computers offers budget gaming PC configurations based on your spending limit and gaming requirements. Our team can recommend suitable hardware to help you get the best possible performance within your budget."
                }
            }
        ]
    };

    const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": "ComputerStore",
        "@id": "https://www.brilliantmemorycomputers.in/#localbusiness",
        "name": "Brilliant Memory Computers",
        "url": "https://www.brilliantmemorycomputers.in/",
        "telephone": "+91-7788996684",
        "email": "info@brilliantmemorycomputers.in",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Shop No 2, GF 1/L, Blackers Road, Gaiety Palace, Anna Salai",
            "addressLocality": "Chennai",
            "addressRegion": "Tamil Nadu",
            "postalCode": "600002",
            "addressCountry": "IN"
        },
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday"
            ],
            "opens": "09:00",
            "closes": "21:00"
        },
        "areaServed": [
            {
                "@type": "City",
                "name": "Chennai"
            },
            {
                "@type": "State",
                "name": "Tamil Nadu"
            }
        ],
        "sameAs": [
            "https://www.facebook.com/brilliantmemorycomputers/",
            "https://www.instagram.com/brilliant_memory_computers",
            "https://www.youtube.com/@BrilliantMemoryComputers",
            "https://x.com/bmc_computer"
        ]
    };

    const webPageSchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": "https://www.brilliantmemorycomputers.in/custom-pc-build#webpage",
        "url": "https://www.brilliantmemorycomputers.in/custom-pc-build",
        "name": "Custom PC Builder in Chennai – Brilliant Memory Computers",
        "description": "Explore custom PC builds in Chennai for gaming, professional work and business use. Choose compatible components and get expert guidance, professional assembly and warranty support from Brilliant Memory Computers.",
        "inLanguage": "en-IN",
        "isPartOf": {
            "@type": "WebSite",
            "@id": "https://www.brilliantmemorycomputers.in/#website",
            "name": "Brilliant Memory Computers",
            "url": "https://www.brilliantmemorycomputers.in/"
        },
        "about": {
            "@id": "https://www.brilliantmemorycomputers.in/#localbusiness"
        },
        "publisher": {
            "@id": "https://www.brilliantmemorycomputers.in/#organization"
        },
        "primaryImageOfPage": {
            "@type": "ImageObject",
            "url": "https://www.brilliantmemorycomputers.in/img/pc-1.png"
        },
        "breadcrumb": {
            "@id": "https://www.brilliantmemorycomputers.in/custom-pc-build#breadcrumb"
        },
        "mainEntity": {
            "@id": "https://www.brilliantmemorycomputers.in/custom-pc-build#service"
        }
    };

    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": "https://www.brilliantmemorycomputers.in/custom-pc-build#service",
        "name": "Custom PC Building and Assembly in Chennai",
        "serviceType": [
            "Custom PC Building",
            "Gaming PC Assembly",
            "Workstation PC Building",
            "Custom Desktop Computer Assembly",
            "PC Component Configuration"
        ],
        "url": "https://www.brilliantmemorycomputers.in/custom-pc-build",
        "description": "Brilliant Memory Computers provides custom PC building services in Chennai, including gaming PC configurations, professional workstation systems, component selection, PC assembly and pre-delivery testing.",
        "provider": {
            "@id": "https://www.brilliantmemorycomputers.in/#localbusiness"
        },
        "areaServed": [
            {
                "@type": "City",
                "name": "Chennai"
            },
            {
                "@type": "State",
                "name": "Tamil Nadu"
            }
        ],
        "availableChannel": {
            "@type": "ServiceChannel",
            "serviceUrl": "https://www.brilliantmemorycomputers.in/custom-pc-build",
            "serviceLocation": {
                "@id": "https://www.brilliantmemorycomputers.in/#localbusiness"
            }
        }
    };

    const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": "https://www.brilliantmemorycomputers.in/#organization",
        "name": "Brilliant Memory Computers",
        "alternateName": "BMC",
        "url": "https://www.brilliantmemorycomputers.in/",
        "email": "info@brilliantmemorycomputers.in",
        "telephone": "+91-7788996684",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Shop No 2, GF 1/L, Blackers Road, Gaiety Palace, Anna Salai",
            "addressLocality": "Chennai",
            "addressRegion": "Tamil Nadu",
            "postalCode": "600002",
            "addressCountry": "IN"
        },
        "sameAs": [
            "https://www.facebook.com/brilliantmemorycomputers/",
            "https://www.instagram.com/brilliant_memory_computers",
            "https://www.youtube.com/@BrilliantMemoryComputers",
            "https://x.com/bmc_computer"
        ]
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": "https://www.brilliantmemorycomputers.in/custom-pc-build#breadcrumb",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.brilliantmemorycomputers.in/"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Custom PC Build",
                "item": "https://www.brilliantmemorycomputers.in/custom-pc-build"
            }
        ]
    };

    return (
        <>
            <Head>
                <title>Custom PC Builds &amp; Gaming Desktops in Chennai | BMC</title>
                <meta name="description" content="Build a custom PC in Chennai with expert guidance, genuine components and warranty support. Explore gaming PCs and workstation configurations at BMC." />
                <meta name="keywords" content="custom PC build Chennai, custom PC builder Chennai, gaming PC build Chennai, workstation PC Chennai, custom desktop computer Chennai, PC assembly Chennai, PC build shop Chennai, PC build near me, build your own PC Chennai, gaming desktop Chennai, professional workstation PC, custom computer builder, PC components Chennai" />
                <link rel="canonical" href="https://www.brilliantmemorycomputers.in/custom-pc-build" />
                <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />

                <meta property="og:type" content="website" />
                <meta property="og:locale" content="en_IN" />
                <meta property="og:site_name" content="Brilliant Memory Computers" />
                <meta property="og:title" content="Custom PC Builds & Gaming Desktops in Chennai | BMC" />
                <meta property="og:description" content="Build a custom PC in Chennai with expert guidance, genuine components and warranty support. Explore gaming PCs and workstation configurations at BMC." />
                <meta property="og:url" content="https://www.brilliantmemorycomputers.in/custom-pc-build" />
                <meta property="og:image" content="https://www.brilliantmemorycomputers.in/img/pc-1.png" />
                <meta property="og:image:alt" content="Custom Gaming PC Build in Chennai by Brilliant Memory Computers" />

                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Custom PC Builds & Gaming Desktops in Chennai | BMC" />
                <meta name="twitter:description" content="Build your custom gaming PC or workstation in Chennai with expert component selection, professional assembly and warranty support." />
                <meta name="twitter:image" content="https://www.brilliantmemorycomputers.in/img/pc-1.png" />
                <meta name="twitter:image:alt" content="Custom PC Build in Chennai – Brilliant Memory Computers" />

                <link rel="image_src" href="https://www.brilliantmemorycomputers.in/REPLACE-WITH-ACTUAL-PC-BUILD-IMAGE.jpg" />

                {/* GEO */}
                <meta name="geo.region" content="IN-TN" />
                <meta name="geo.placename" content="Chennai" />
                <meta name="ICBM" content="13.063, 80.270" />

                {/* AEO */}
                <meta name="description" content="Build custom PCs in Chennai with Brilliant Memory Computers. Explore gaming PC builds, workstation configurations, component selection and professional PC assembly." />
                <meta name="subject" content="Custom PC Building and Gaming PC Assembly in Chennai" />
                <meta name="topic" content="Custom PC Build in Chennai" />
                <meta name="classification" content="Custom PC Building Services" />
                <meta name="coverage" content="Chennai, Tamil Nadu, India" />

                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
                />
            </Head>

            <main className="bg-[#f0f5ff] text-gray-800 overflow-hidden">

                {/* 1. Hero Section: H1 & H2 */}
                <section className="relative py-16 md:py-24 px-4 max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
                    <div className="md:w-1/2 space-y-6 z-10">
                        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
                            Custom PC Build in Chennai – <span className="text-blue-600">Brilliant Memory Computers</span>
                        </h1>

                        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
                            Build Your Dream Custom-Built PC in Chennai
                        </h2>

                        <p className="text-base sm:text-lg leading-relaxed text-gray-700">
                            Looking for a Custom PC Build in Chennai? Brilliant Memory Computers helps you select and assemble desktops for gaming, professional work, home and office use. Our team recommends configurations according to your applications and budget.
                        </p>

                        <p className="text-base sm:text-lg leading-relaxed text-gray-700">
                            We use genuine computer components with applicable manufacturer warranties, selecting hardware that meets your performance needs without unnecessary spending.
                        </p>

                        <div className="pt-2">
                            <Link href="/categories">
                                <button className="bg-blue-600 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-blue-700 hover:scale-105 transition shadow-lg inline-flex items-center gap-2">
                                    START BUILD
                                </button>
                            </Link>
                        </div>
                    </div>

                    <div className="md:w-1/2 z-10 flex justify-center">
                        <Image
                            src="/img/pc-1.png"
                            alt="Custom PC Build in Chennai – Brilliant Memory Computers"
                            width={600}
                            height={500}
                            priority
                            className="w-full h-auto max-w-md md:max-w-full rounded-2xl shadow-2xl hover:scale-105 transition duration-300"
                        />
                    </div>
                </section>

                {/* 2. Why Choose Brilliant Memory Computers Section */}
                <section className="py-12 sm:py-16 md:py-24 bg-white border-y border-gray-100">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
                            <div className="relative rounded-2xl overflow-hidden shadow-lg h-[260px] sm:h-[340px] md:h-[440px]">
                                <Image
                                    src="/img/pc-2.png"
                                    alt="Why Choose Brilliant Memory Computers for Custom PC Build in Chennai"
                                    width={600}
                                    height={440}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                                <div className="absolute bottom-5 left-5 sm:bottom-6 sm:left-6 text-white">
                                    <h3 className="text-lg sm:text-2xl font-bold">
                                        Custom PC Experts
                                    </h3>
                                    <p className="text-xs sm:text-sm opacity-90">
                                        Trusted PC Builders in Chennai
                                    </p>
                                </div>
                            </div>

                            <div>
                                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
                                    Why Choose Brilliant Memory Computers for a Custom PC Build in Chennai?
                                </h2>

                                <p className="text-base text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                                    At Brilliant Memory Computers, we simplify your Custom PC Build in Chennai with component recommendations and professional assembly based on your intended usage and budget.
                                </p>

                                <div className="space-y-3.5 sm:space-y-4">
                                    {[
                                        { icon: <Cpu />, title: "Configuration Guidance", description: "Get component recommendations based on your intended applications and budget." },
                                        { icon: <ShieldCheck />, title: "Genuine Branded Components", description: "Choose hardware with applicable manufacturer warranties." },
                                        { icon: <Gamepad2 />, title: "Gaming and Professional Builds", description: "Explore configurations for gaming, editing, business and office use." },
                                        { icon: <Wrench />, title: "Professional Assembly", description: "Benefit from organised cable management and suitable airflow." },
                                        { icon: <BadgeCheck />, title: "Testing and Local Support", description: "Systems undergo pre-delivery checks, with assistance available for post-purchase requirements in Chennai." }
                                    ].map((feature, idx) => (
                                        <div key={idx} className="flex items-start gap-3 p-2 rounded-xl transition hover:bg-gray-50">
                                            <div className="text-blue-600 w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 mt-0.5">
                                                {feature.icon}
                                            </div>
                                            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                                                <span className="font-semibold text-gray-900">{feature.title}:</span> {feature.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* 3. Customize Every Component */}
                <section className="relative py-16 md:py-20 overflow-hidden bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 relative z-10">
                        <div className="text-center mb-12">
                            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-blue-600 bg-blue-50 border border-blue-200 px-4 py-1.5 rounded-full mb-3">
                                Build Your Machine
                            </span>
                            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
                                Customize Every Component for PC Build Shop in Chennai
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
                                Choose compatible components according to your workload, preferred performance and future upgrade plans.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                            {componentsList.map((item, i) => (
                                <div
                                    key={i}
                                    className="group relative bg-white border border-gray-100 rounded-2xl p-6 overflow-hidden hover:shadow-xl hover:border-blue-200 hover:-translate-y-1 transition-all duration-300"
                                >
                                    <p className="text-xs font-bold tracking-widest text-gray-300 mb-3">
                                        {item.num}
                                    </p>

                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${item.ic} group-hover:scale-110 transition-transform duration-200`}>
                                        <item.Icon size={26} strokeWidth={1.8} />
                                    </div>

                                    <h3 className="font-bold text-gray-900 text-lg mb-1">{item.t}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed">{item.d}</p>

                                    <div className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 bg-gradient-to-r ${item.line}`} />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 4 & 5. Gaming PC Build in Chennai & Workstation PC Build in Chennai */}
                <section className="py-16 md:py-20 bg-[#f0f5ff]">
                    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Gaming PC Card */}
                        <div className="bg-white p-8 rounded-2xl shadow-md border border-blue-100 flex flex-col justify-between hover:shadow-xl transition duration-300">
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-blue-600">
                                    Gaming PC Build in Chennai for Build Your Own PC
                                </h2>
                                <p className="mb-6 text-gray-700 leading-relaxed">
                                    Planning a Gaming PC Build in Chennai? Brilliant Memory Computers helps you choose a gaming configuration based on your favourite titles, resolution and expected frame rates.
                                </p>
                            </div>
                            <p className="text-gray-600 italic bg-blue-50 p-4 rounded-xl border-l-4 border-blue-600">
                                Our Custom Gaming PC in Chennai options cover high-FPS gaming, streaming, eSports and 1080p, 1440p or 4K setups, from budget systems to high-end rigs.
                            </p>
                        </div>

                        {/* Workstation PC Card */}
                        <div className="bg-white p-8 rounded-2xl shadow-md border border-violet-100 flex flex-col justify-between hover:shadow-xl transition duration-300">
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-blue-600">
                                    Workstation PC Builder in Chennai
                                </h2>
                                <p className="mb-4 text-gray-700 leading-relaxed">
                                    Need a Workstation PC Build in Chennai? We configure desktops for:
                                </p>
                                <ul className="space-y-2.5 mb-6 text-gray-700">
                                    {[
                                        "Video editing and content creation",
                                        "3D rendering and visualisation",
                                        "Architecture and design",
                                        "Software development and programming",
                                        "Business applications and multitasking"
                                    ].map((pt, idx) => (
                                        <li key={idx} className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                                            <span>{pt}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <p className="text-gray-600 italic bg-blue-50 p-4 rounded-xl border-l-4 border-blue-600">
                                Processor, RAM and graphics options are selected according to the software and workload you use.
                            </p>
                        </div>
                    </div>
                </section>

                {/* 6. Why Choose a Custom PC Instead of a Branded Desktop? */}
                <section className="bg-white py-16 md:py-20 border-y border-gray-100">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                            <div>
                                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                                    Why Choose a Custom PC Instead of a Branded Desktop?
                                </h2>

                                <p className="text-base text-gray-600 mb-6 leading-relaxed">
                                    A custom-built system offers flexibility in hardware selection, budget allocation and future upgrades.
                                </p>

                                <ul className="space-y-3.5 sm:space-y-4 mb-6">
                                    {[
                                        { title: "Budget Control", description: "Prioritise components according to your computing needs." },
                                        { title: "Upgrade Flexibility", description: "Replace individual parts when your requirements change." },
                                        { title: "Software Choice", description: "Install the operating system and applications you need." },
                                        { title: "Component Warranty", description: "Warranty coverage follows individual manufacturer terms." },
                                        { title: "Cooling Options", description: "Choose suitable cabinets and cooling solutions." }
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                <Check size={14} strokeWidth={3} />
                                            </div>
                                            <span className="text-gray-700 text-base leading-relaxed">
                                                <span className="font-semibold text-gray-900">{item.title}:</span> {item.description}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                                    A custom desktop computer in Chennai gives you greater control over your system configuration and future expansion for personal or professional use.
                                </p>
                            </div>

                            <div className="flex justify-center">
                                <Image
                                    src="/img/pc-3.png"
                                    alt="Why Choose a Custom PC Instead of a Branded Desktop?"
                                    width={600}
                                    height={500}
                                    className="rounded-2xl shadow-xl hover:scale-105 transition duration-300 w-full max-w-md lg:max-w-full"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* 7. Our Custom PC Build Process */}
                <section className="bg-gray-50 py-16 md:py-20">
                    <div className="max-w-5xl mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                                Our Custom PC Build Process in PC Shop Chennai
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
                                Our PC building process covers five stages, from consultation to final handover.
                            </p>
                        </div>

                        <div className="space-y-5">
                            {[
                                {
                                    title: "01 – Understand Your Requirements & Budget",
                                    description: "Discuss your applications, performance needs and budget with our team."
                                },
                                {
                                    title: "02 – Component Selection & Transparent Quotation",
                                    description: "Review compatible hardware options and receive a component-wise quotation."
                                },
                                {
                                    title: "03 – Professional Assembly & Cable Management",
                                    description: "Our team assembles the selected components and organises the internal wiring."
                                },
                                {
                                    title: "04 – Performance Checks & Stress Testing",
                                    description: "The completed system undergoes stability and performance checks."
                                },
                                {
                                    title: "05 – Final Delivery or In-Store Pickup",
                                    description: "Collect your PC from our showroom or arrange delivery after testing."
                                }
                            ].map((step, i) => (
                                <div
                                    key={i}
                                    className="bg-white p-5 sm:p-6 rounded-2xl border border-blue-100 shadow-sm flex items-start gap-4 hover:shadow-md hover:border-blue-300 transition duration-200"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                                        0{i + 1}
                                    </div>
                                    <div>
                                        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">
                                            {step.title}
                                        </h3>
                                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 8. Best Place for Custom PC Build in Chennai */}
                <section className="bg-white py-16 md:py-20 border-t border-gray-100">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6">
                        {/* Best Place */}
                        <div className="mb-14">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                                Best Place for Custom PC Build in Chennai
                            </h2>
                            <div className="w-16 h-1 bg-blue-600 mb-6"></div>
                            <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-4">
                                As an experienced Custom PC Builder in Chennai, Brilliant Memory Computers helps customers select desktop configurations for gaming, content creation, professional work and business use.
                            </p>
                            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                                Our team supports your Custom PC Build in Chennai from component selection through assembly.
                            </p>
                        </div>

                        {/* Looking for a PC Build Near Me? */}
                        <div className="mb-14">
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                                Looking for a PC Build Near Me?
                            </h2>
                            <div className="w-16 h-1 bg-blue-600 mb-6"></div>
                            <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                                Searching for a PC Build Near Me? Visit Brilliant Memory Computers in Chennai for expert hardware guidance, compatible component selection and professional PC assembly tailored to your requirements and budget.
                            </p>
                        </div>
                    </div>
                </section>

                {/* 9. Custom PC vs Branded Desktop – Which Is Better? */}
                <section className="py-16 md:py-24 bg-gradient-to-b from-blue-50 to-white">
                    <div className="max-w-6xl mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                                Custom PC vs Branded Desktop – Which Is Better?
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
                                Choosing between a Custom PC Builder in Chennai and a branded desktop depends on your preferred hardware flexibility, upgrade options and budget. Compare their main differences below.
                            </p>
                        </div>

                        {/* Comparison Cards / Grid */}
                        <div className="grid md:grid-cols-2 gap-8 mb-8">
                            {/* Custom PC */}
                            <div className="p-8 rounded-3xl bg-white border-2 border-blue-500 shadow-xl">
                                <h3 className="text-2xl font-bold text-blue-600 mb-6 pb-3 border-b border-blue-100">
                                    Custom PC Build in Chennai
                                </h3>
                                <ul className="space-y-4">
                                    {comparisonData.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                <Check size={14} strokeWidth={3} />
                                            </span>
                                            <span className="text-gray-800 font-medium text-base">{item.custom}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Branded Desktop */}
                            <div className="p-8 rounded-3xl bg-white border border-gray-200 shadow-lg">
                                <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b border-gray-100">
                                    Branded Desktop
                                </h3>
                                <ul className="space-y-4">
                                    {comparisonData.map((item, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <span className="w-2.5 h-2.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                                            <span className="text-gray-600 text-base">{item.branded}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Follow-up paragraph */}
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
                            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                                A Custom Desktop Computer in Chennai offers flexibility in hardware and future upgrades. It can suit customers planning a Gaming PC Build in Chennai or a workstation for professional applications.
                            </p>
                        </div>
                    </div>
                </section>

                {/* 10. Custom PC Build in Chennai Price */}
                <section className="py-16 md:py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
                                Custom PC Build in Chennai Price
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
                                The Custom PC Build in Chennai Price depends on the selected hardware and intended usage. Our indicative starting prices are:
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                            {priceRanges.map((item, i) => (
                                <div
                                    key={i}
                                    className="group relative bg-white border border-gray-200 rounded-2xl p-6 text-center transition duration-300 hover:shadow-xl hover:border-blue-400 hover:-translate-y-1 flex flex-col justify-between"
                                >
                                    <div className="absolute top-0 left-0 w-full h-[3px] bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>

                                    <h3 className="text-gray-700 font-semibold text-base mb-3 group-hover:text-blue-600 transition">
                                        {item.title}
                                    </h3>

                                    <p className="text-xl sm:text-2xl font-extrabold text-gray-900">
                                        {item.price}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <p className="text-center mt-10 text-gray-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
                            You will receive a component-wise quotation before confirming your purchase. Final prices depend on hardware availability and market rates.
                        </p>
                    </div>
                </section>

                {/* 11. Trusted Custom PC Builder in Chennai */}
                <section className="bg-gray-50 py-16 md:py-20 border-t border-gray-100">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                            Trusted Custom PC Builder in Chennai
                        </h2>
                        <div className="w-16 h-1 bg-blue-600 mb-6"></div>
                        <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
                            Brilliant Memory Computers assembles custom PCs using compatible hardware and performs BIOS configuration and system stability checks before delivery.
                        </p>

                        <p className="font-semibold text-gray-900 text-lg mb-4">
                            Our purchasing support includes:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                {
                                    title: "Genuine Components with Manufacturer Warranty",
                                    description: "Applicable manufacturer warranty coverage."
                                },
                                {
                                    title: "Safe Packaging & Delivery",
                                    description: "Protective packaging for transportation."
                                },
                                {
                                    title: "Transparent Pricing",
                                    description: "Configuration details and costs before confirmation."
                                },
                                {
                                    title: "Long-Term Upgrade Support",
                                    description: "Assistance when you need to update your hardware."
                                }
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                                    <div className="w-2.5 h-2.5 bg-blue-600 rounded-full flex-shrink-0 mt-2"></div>
                                    <p className="text-gray-700 text-base leading-relaxed">
                                        <span className="font-semibold text-gray-900">{item.title}:</span> {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 12. Get Your Custom PC Builder in Chennai Today */}
                <section className="relative py-16 md:py-24 bg-gradient-to-r from-blue-50 via-white to-blue-50 overflow-hidden border-t border-gray-100">
                    <div className="max-w-7xl mx-auto px-4 relative z-10">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                                Get Your Custom PC Builder in Chennai Today
                            </h2>
                            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                                Ready to plan your next PC? Brilliant Memory Computers offers free consultation and configuration recommendations to help you get started.
                            </p>
                        </div>

                        {/* Feature Cards */}
                        <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto mb-10">
                            {[
                                {
                                    title: "Free Consultation",
                                    description: "Discuss your PC requirements."
                                },
                                {
                                    title: "Performance-Based Recommendations",
                                    description: "Choose components suited to your applications."
                                },
                                {
                                    title: "Transparent Pricing",
                                    description: "Review costs before confirming."
                                },
                                {
                                    title: "Genuine Branded Components",
                                    description: "Hardware with applicable warranty coverage."
                                },
                                {
                                    title: "Warranty Support",
                                    description: "Assistance with eligible warranty queries."
                                },
                                {
                                    title: "All Over Tamil Nadu Free Shipping",
                                    description: "Free shipping across Tamil Nadu."
                                },
                                {
                                    title: "EMI Option Available",
                                    description: "EMI facilities for eligible purchases."
                                }
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)] bg-white border border-blue-200 text-gray-700 p-4 rounded-2xl text-sm sm:text-base shadow-sm hover:shadow-md hover:border-blue-400 transition"
                                >
                                    <p className="leading-relaxed">
                                        <span className="font-semibold text-gray-900">✓ {item.title}:</span> {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Bottom Paragraph */}
                        <div className="max-w-3xl mx-auto text-center bg-white p-6 sm:p-8 rounded-2xl border border-blue-100 shadow-md">
                            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                                Contact Brilliant Memory Computers to discuss your Custom PC Build in Chennai. Whether you need a Gaming PC or a professional Workstation PC, our team can assist with configuration, assembly and delivery arrangements.
                            </p>
                            <div className="mt-6 flex flex-wrap justify-center gap-4">
                                <Link href="/categories">
                                    <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow">
                                        Explore Components
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 13. What Our Customers Say About Our Custom PC Build in Chennai */}
                <section className="py-16 md:py-20 bg-white border-t border-gray-100">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="text-center mb-12">
                            <span className="text-xs font-semibold tracking-widest uppercase text-blue-600 bg-blue-50 border border-blue-200 px-4 py-1.5 rounded-full inline-block mb-3">
                                Testimonials
                            </span>
                            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                                What Our Customers Say About Our Custom PC Build in Chennai
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {customerReviews.map((rev, idx) => (
                                <div
                                    key={idx}
                                    className="bg-gray-50 border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="flex text-amber-400 mb-3">
                                            {[...Array(5)].map((_, s) => (
                                                <Star key={s} size={18} fill="currentColor" />
                                            ))}
                                        </div>
                                        <p className="text-gray-700 italic text-base leading-relaxed mb-4">
                                            {rev.text}
                                        </p>
                                    </div>
                                    <p className="text-sm font-semibold text-gray-900 border-t border-gray-200 pt-3">
                                        {rev.author}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 14. Frequently Asked Questions – Custom PC Build in Chennai */}
                <section className="py-16 md:py-24 bg-[#f0f5ff]">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                                Frequently Asked Questions – Custom PC Build in Chennai
                            </h2>
                        </div>

                        <div className="space-y-4">
                            {faqItems.map((faq, index) => {
                                const isOpen = openFaqIndex === index;
                                return (
                                    <div
                                        key={index}
                                        className={`border rounded-2xl transition-all duration-200 bg-white overflow-hidden shadow-sm ${isOpen ? "border-blue-500 shadow-md" : "border-gray-200"
                                            }`}
                                    >
                                        <button
                                            type="button"
                                            onClick={() => toggleFaq(index)}
                                            className="w-full flex items-center justify-between p-5 text-left text-gray-900 font-bold text-base sm:text-lg hover:text-blue-600 transition"
                                        >
                                            <span>{faq.question}</span>
                                            <span className="ml-4 text-blue-600 flex-shrink-0">
                                                {isOpen ? <ChevronUp size={22} /> : <ChevronDown size={22} />}
                                            </span>
                                        </button>

                                        {isOpen && (
                                            <div className="px-5 pb-5 text-gray-700 text-base leading-relaxed border-t border-gray-100 pt-3">
                                                <p>{faq.answer}</p>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

            </main>
        </>
    );
}
