import { useState } from "react";
import Link from "next/link";
import {
    ChevronDown,
    CheckCircle2,
    ShieldCheck,
    Cpu,
    Laptop,
    Wrench,
    ShoppingBag,
    Monitor,
    Award,
    Gamepad2,
    HardDrive,
    Wifi,
    BatteryCharging,
    Headphones,
    Truck,
    Sparkles,
    ArrowRight,
    Layers
} from "lucide-react";

const customPcSteps = [
    "Build your PC online with personalized configurations.",
    "Choose components that match your needs.",
    "Get expert guidance from experienced PC builders in Chennai.",
    "Configure systems for gaming, video editing, graphic design and software development.",
    "Create a PC suited to your workflow, creative projects or gaming setup.",
];

const refurbishedReasons = [
    "Quality-checked for dependable performance",
    "Warranty support for added peace of mind",
    "Tested and optimized for everyday tasks",
    "Budget-friendly options to match your needs",
];

const peripheralItems = [
    { label: "Keyboards, mice and headsets", Icon: Headphones },
    { label: "SSDs, RAM and graphics cards", Icon: HardDrive },
    { label: "Monitors, routers, cables and adapters", Icon: Wifi },
    { label: "Gaming accessories and RGB components", Icon: Sparkles },
    { label: "Laptop chargers and batteries", Icon: BatteryCharging },
];

const whyBmcItems = [
    { label: "Genuine products at competitive prices", Icon: ShieldCheck },
    { label: "Expert advice and technical support", Icon: Headphones },
    { label: "Quick service and delivery options", Icon: Truck },
    { label: "Custom PC build specialists", Icon: Wrench },
    { label: "Warranty and after-sales support", Icon: CheckCircle2 },
];

export default function HomeSeoSection() {
    const [open, setOpen] = useState(false);

    return (
        <div className="w-full max-w-6xl mx-auto mt-8 text-left">
            {/* COLLAPSIBLE CONTAINER */}
            <div
                className={`transition-all duration-700 ease-in-out overflow-hidden ${open ? "max-h-[14000px] opacity-100 mt-6" : "max-h-0 opacity-0"
                    }`}
            >
                <div className="space-y-8 pb-4">
                    {/* SECTION 1: Welcome to BMC */}
                    <section className="relative overflow-hidden rounded-3xl bg-white p-7 sm:p-10 md:p-12 border border-gray-200/90 shadow-sm">
                        <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-blue-100/60 blur-3xl" />
                        <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-indigo-100/50 blur-3xl" />
                        <div
                            className="pointer-events-none absolute inset-0 opacity-40"
                            style={{
                                backgroundImage:
                                    "radial-gradient(#e2e8f0 1px, transparent 1px)",
                                backgroundSize: "20px 20px",
                            }}
                        />

                        <div className="relative z-10 max-w-4xl">


                            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-900 mb-5 leading-tight">
                                Welcome to BMC – Your Trusted Computer &amp; Laptop Store in{" "}
                                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 bg-clip-text text-transparent">
                                    Chennai
                                </span>
                            </h2>

                            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                                Looking for brand-new laptops and computers in Chennai, a high-performance gaming computer or a dependable computer wholesale shop for your business? Brilliant Memory Computers (BMC) offers refurbished laptops, gaming laptops, computer accessories and wholesale computer solutions at affordable prices, supported by product knowledge and customer-focused service. This makes BMC a reliable choice when searching for the best computer shop in Chennai.
                            </p>
                        </div>
                    </section>

                    {/* SECTION 2: Gaming Laptops & High-Performance Gaming Computers store in Chennai */}
                    <section className="relative overflow-hidden rounded-3xl bg-white p-6 sm:p-9 border border-gray-200/90 shadow-sm hover:shadow-md transition-shadow">
                        <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 bg-purple-100/50 rounded-full blur-3xl" />

                        <div className="relative z-10">


                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-snug">
                                Gaming Laptops &amp; High-Performance Gaming Computers store in Chennai
                            </h2>

                            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                                Explore gaming laptops and desktops designed for smooth gameplay and demanding titles. Choose from high-refresh-rate gaming laptops, RGB gaming desktops, liquid-cooled systems and high-end graphics card builds. For a gaming PC build in Chennai, Brilliant Memory Computers offers custom-built systems based on your gaming preferences, performance requirements and budget.
                            </p>
                        </div>
                    </section>

                    {/* SECTION 3: Custom Build PCs – Build Your Dream PC Online */}
                    <section className="relative overflow-hidden rounded-3xl bg-white p-6 sm:p-9 border border-gray-200/90 shadow-sm hover:shadow-md transition-shadow">
                        <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 bg-emerald-100/40 rounded-full blur-3xl" />

                        <div className="relative z-10">


                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-snug">
                                Custom Build PCs – Build Your Dream PC Online
                            </h2>

                            <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
                                Need a PC that suits your work or gaming needs? As a computer wholesale shop in Chennai, Brilliant Memory Computers offers custom-built PCs with flexible configurations for different budgets and performance requirements.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                                {customPcSteps.map((point, idx) => (
                                    <div
                                        key={idx}
                                        className={`group flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50/90 border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/40 transition-colors ${idx === customPcSteps.length - 1 ? "md:col-span-2" : ""
                                            }`}
                                    >
                                        <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm">
                                            0{idx + 1}
                                        </span>
                                        <span className="text-gray-800 text-sm sm:text-base leading-snug font-medium pt-0.5">
                                            {point}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* SECTION 4: Reliable Refurbished Laptops & Computer Shop in Chennai */}
                    <section className="relative overflow-hidden rounded-3xl bg-white p-6 sm:p-9 border border-gray-200/90 shadow-sm hover:shadow-md transition-shadow">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
                            <div className="lg:col-span-6">

                                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-snug">
                                    Reliable Refurbished Laptops &amp; Computer Shop in Chennai
                                </h2>
                                <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                                    Brilliant Memory Computers (BMC) offers quality-checked refurbished laptops and refurbished computers at affordable prices, suitable for students, office professionals and work-from-home users looking for dependable computing options.
                                </p>
                            </div>

                            <div className="lg:col-span-6 bg-slate-50/80 rounded-2xl p-5 sm:p-6 border border-gray-200/80">
                                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                                        <ShieldCheck className="w-4 h-4" />
                                    </div>
                                    Why Choose Our Refurbished Systems?
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {refurbishedReasons.map((item, idx) => (
                                        <div
                                            key={idx}
                                            className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-gray-200/70 text-gray-800 text-sm sm:text-base font-medium shadow-sm"
                                        >
                                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* SECTION 5: IT Accessories & Computer Peripherals at Our Chennai Computer Store */}
                    <section className="relative overflow-hidden rounded-3xl bg-white p-6 sm:p-9 border border-gray-200/90 shadow-sm hover:shadow-md transition-shadow">
                        <div>

                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-snug">
                                IT Accessories &amp; Computer Peripherals at Our Chennai Computer Store
                            </h2>

                            <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
                                Brilliant Memory Computers stocks a range of IT accessories and computer peripherals for home, office and gaming setups. At our computer shop in Chennai, you can find essential products for PC upgrades, replacements and new installations.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mb-6">
                                {peripheralItems.map(({ label, Icon }, idx) => (
                                    <div
                                        key={idx}
                                        className="group flex flex-col justify-between gap-3 p-4 rounded-2xl bg-slate-50/70 border border-gray-200/80 hover:bg-white hover:border-cyan-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                                    >
                                        <div className="w-10 h-10 rounded-xl bg-white border border-cyan-100 text-cyan-700 flex items-center justify-center shadow-sm group-hover:bg-cyan-600 group-hover:text-white group-hover:border-cyan-600 transition-colors">
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <span className="text-gray-800 text-sm sm:text-[15px] font-semibold leading-snug">
                                            {label}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex items-start gap-3 p-4 sm:p-5 rounded-2xl bg-cyan-50/50 border border-cyan-200/60">
                                <Layers className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                                <p className="text-gray-700 text-sm sm:text-base font-medium leading-relaxed">
                                    Visit our store to explore practical options at a computer accessories shop in Chennai, with products to suit different requirements and budgets.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* SECTION 6: Certified Refurbished Laptops and Computer Store in Chennai */}
                    <section className="relative overflow-hidden rounded-3xl bg-white p-6 sm:p-9 border border-gray-200/90 shadow-sm hover:shadow-md transition-shadow">
                        <div>


                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-snug">
                                Certified Refurbished Laptops and Computer Store in Chennai
                            </h2>

                            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                                At Brilliant Memory Computers, every refurbished laptop and computer store in Chennai goes through an inspection process before reaching customers. Our team checks hardware condition, tests essential components and verifies system functionality to help customers make an informed purchase. BMC also provides warranty support and suitable options for students, professionals and businesses.
                            </p>
                        </div>
                    </section>

                    {/* SECTION 7: Why Brilliant Memory Computers Is Chennai’s Most Trusted IT Store */}
                    <section className="relative overflow-hidden rounded-3xl bg-white p-6 sm:p-10 border border-gray-200/90 shadow-sm">
                        <div className="pointer-events-none absolute -top-24 right-0 w-72 h-72 bg-blue-50/80 blur-3xl rounded-full" />

                        <div className="relative z-10">

                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 leading-snug">
                                Why Brilliant Memory Computers Is Chennai’s Most Trusted IT Store
                            </h2>
                            <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-7 max-w-4xl">
                                Brilliant Memory Computers is a trusted computer shop in Chennai, offering genuine products, competitive pricing, knowledgeable guidance and reliable IT support.
                            </p>


                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mb-7">
                                {whyBmcItems.map(({ label, Icon }, idx) => (
                                    <div
                                        key={idx}
                                        className="group flex items-center gap-3.5 p-4 rounded-2xl bg-slate-50/80 border border-gray-200/80 hover:bg-white hover:border-blue-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                                    >
                                        <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/70 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors">
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <span className="text-gray-900 text-sm sm:text-base font-semibold">
                                            {label}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <p className="text-gray-700 text-sm sm:text-base pt-5 border-t border-gray-200/80 leading-relaxed">
                                Whether you want to buy a laptop, build a PC online or upgrade your existing system, BMC helps you find suitable solutions based on your requirements and budget.
                            </p>
                        </div>
                    </section>

                    {/* SECTIONS 8 & 9: Bento Grid - PC Shop & Computer Accessories */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        {/* SECTION 8: PC Shop Chennai for Performance Builds & Powerful Gaming Experience */}
                        <section className="lg:col-span-6 rounded-3xl bg-white p-6 sm:p-8 border border-gray-200/90 shadow-sm hover:shadow-md transition-shadow">

                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-snug">
                                PC Shop Chennai for Performance Builds &amp; Powerful Gaming Experience
                            </h2>
                            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                                From daily tasks to demanding games, Brilliant Memory Computers creates PCs suited to different performance needs. As a reliable PC build shop in Chennai, we help customers configure systems for gaming, content creation and professional workloads, with guidance on choosing the right components for their requirements and budget.
                            </p>
                        </section>

                        {/* SECTION 9: Computer Accessories in Chennai for Home, Office & Gaming */}
                        <section className="lg:col-span-6 rounded-3xl bg-white p-6 sm:p-8 border border-gray-200/90 shadow-sm hover:shadow-md transition-shadow">

                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-snug">
                                Computer Accessories in Chennai for Home, Office &amp; Gaming
                            </h2>
                            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                                Looking for reliable computer accessories in Chennai? Brilliant Memory Computers offers essential peripherals and components, including keyboards, mice, monitors, laptop chargers, SSDs, RAM, cables and gaming accessories. Whether you&apos;re upgrading your existing setup or assembling a new PC, our team helps you find compatible products that suit your requirements and budget.
                            </p>
                        </section>
                    </div>

                    {/* SECTION 10: How to Find a Computer, Laptop & PC Wholesale Dealer in Chennai */}
                    <section className="rounded-3xl bg-white p-6 sm:p-10 border border-gray-200/90 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-center gap-6">
                        <div className="max-w-3xl">

                            <h2 className="text-2xl sm:text-3xl md:text-center font-extrabold mb-3 leading-snug text-gray-900">
                                How to Find a Computer, Laptop &amp; PC Wholesale Dealer in Chennai
                            </h2>
                            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                                Looking for a reliable computer, laptop and PC wholesale dealer in Chennai? Brilliant Memory Computers (BMC) offers a range of brand-new laptops, desktop computers, refurbished systems, PC components and computer accessories for individual and business requirements. Whether you&apos;re sourcing computers for your office, planning bulk purchases or looking for hardware supplies, our team can help you explore suitable products, configurations and pricing based on your needs.
                            </p>
                        </div>


                    </section>
                </div>
            </div>

            {/* READ MORE / READ LESS BUTTON */}
            <div className="mt-8 text-center">
                <button
                    onClick={() => setOpen(!open)}
                    className="group relative inline-flex items-center gap-2.5 px-8 py-3.5 bg-white hover:bg-blue-50 text-blue-700 border border-blue-200 hover:border-blue-400 font-semibold rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.03] cursor-pointer"
                    aria-expanded={open}
                >
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    <span>{open ? "Read Less" : "Read More"}</span>
                    <ChevronDown
                        className={`w-5 h-5 transition-transform duration-300 ${open ? "rotate-180" : "rotate-0 group-hover:translate-y-0.5"
                            }`}
                    />
                </button>
            </div>
        </div>
    );
}
