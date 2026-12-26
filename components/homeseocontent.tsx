import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const beforeBuyingChecks = [
    "Compare laptop prices in Chennai and desktop PC price options.",
    "Check whether the required brand and configuration are available.",
    "Understand the product condition and applicable warranty.",
    "Discuss installation, assembly and business purchase requirements.",
    "Request a quotation when comparing multiple systems.",
];

const refurbishedAudience = [
    "Students looking for computers for academic activities.",
    "Start-ups setting up employee workstations.",
    "Small businesses managing operational expenses.",
    "Home users requiring a secondary computer.",
    "Organisations planning budget-conscious computer purchases.",
];

const refurbishedChecks = [
    "Before purchasing, buyers should evaluate physical condition, hardware functionality, battery performance and warranty terms at a laptop store near me.",
    "Buyers comparing Refurbished Computer store Chennai can also consider refurbished desktop computers when portability is unnecessary.",
    "Organisations purchasing multiple systems can match configurations across departments. Refurbished Laptops in Chennai offer another option for managing computing requirements within planned budgets.",
];

const bulkEnquiryTypes = [
    "Bulk laptop suppliers and bulk desktop suppliers.",
    "Wholesale laptop dealers and wholesale desktop dealers.",
    "Corporate computer sales and office computer suppliers.",
    "Institutional computer supply and bulk PC procurement.",
    "Computer reseller and laptop reseller requirements.",
    "Desktop reseller and B2B computer sales enquiries.",
];

export default function HomeSeoSection() {
    const [open, setOpen] = useState(false);

    return (
        <div className="w-full max-w-6xl mx-auto mt-8 text-left">
            {/* COLLAPSIBLE CONTAINER */}
            <div
                className={`grid transition-all duration-500 ease-in-out ${open ? "grid-rows-[1fr] opacity-100 mt-6" : "grid-rows-[0fr] opacity-0 mt-0"
                    }`}
            >
                <div className="overflow-hidden">
                    <div className="space-y-8 pb-4">
                        {/* SECTION 1: Explore New Laptops & Desktops */}
                        <section className="rounded-3xl bg-white p-6 sm:p-9 border border-gray-200/90 shadow-sm">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
                                <div className="lg:col-span-7 flex flex-col justify-center">

                                    <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold text-gray-900 mb-4 leading-snug">
                                        Explore New Laptops &amp; Desktops at a Laptop &amp; Computer Shop in Chennai
                                    </h2>

                                    <div className="space-y-4 text-gray-700 text-base leading-relaxed">
                                        <p>
                                            At a laptop shop Chennai, buyers can compare new laptops and desktops by processor performance, memory, storage, graphics and connectivity. These specifications help determine whether a system suits everyday tasks, professional applications or demanding workloads.
                                        </p>
                                        <p>
                                            Our product range includes business laptops, student laptops, professional laptops, office desktops, home computers, personal desktop computers, all-in-one computers, workstation computers and compact desktop PCs. Customers searching for a high-performance computer shop near me can compare laptops and desktop PC configurations according to their performance requirements and budgets.
                                        </p>
                                    </div>
                                </div>

                                <div className="lg:col-span-5 relative overflow-hidden rounded-2xl bg-slate-50/90 p-6 sm:p-7 border border-gray-200/80 flex flex-col justify-between">
                                    <div
                                        className="pointer-events-none absolute inset-0 opacity-45"
                                        style={{
                                            backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
                                            backgroundSize: "18px 18px",
                                        }}
                                    />
                                    <div className="relative z-10">
                                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white text-blue-700 border border-blue-200/70 shadow-sm mb-4">
                                            Compare Options
                                        </span>
                                        <h3 className="text-xl font-bold text-gray-900 mb-3 leading-snug">
                                            Compare Laptop and PC Options at Our Laptop &amp; Computer Store Chennai
                                        </h3>
                                        <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-5">
                                            Looking for a computer store Chennai? Brilliant Memory Computers offers a range of brand-new laptops, refurbished computers, gaming PCs, custom-built desktops and computer accessories. Whether you need a laptop for work, a PC for gaming or hardware for your business, our team can help you choose the right option based on your needs and budget.
                                        </p>
                                    </div>


                                </div>
                            </div>
                        </section>

                        {/* SECTION 2: Compare Business and Home Options */}
                        <section className="rounded-3xl bg-white p-6 sm:p-9 border border-gray-200/90 shadow-sm">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                                <div className="lg:col-span-5">

                                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug">
                                        Compare Business and Home Options at a Laptop &amp; Computer Shop Chennai
                                    </h2>
                                </div>

                                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="p-5 rounded-2xl bg-slate-50/80 border border-gray-200/70">
                                        <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                                            Students may prioritise portability, while office administrators often need desktops for daily business applications. Buyers can also compare processing and graphics capabilities for gaming and professional workloads when evaluating business applications for a computer shop in Chennai.
                                        </p>
                                    </div>
                                    <div className="p-5 rounded-2xl bg-slate-50/80 border border-gray-200/70 flex items-center">
                                        <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                                            At a PC shop near me, buyers can compare branded desktops, laptop computers and personal computers according to their actual workloads.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* SECTION 3: What to Expect from Computer Store in Chennai */}
                        <section className="rounded-3xl bg-white p-6 sm:p-9 border border-gray-200/90 shadow-sm">
                            <div className="max-w-4xl mb-6">

                                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 leading-snug">
                                    What to Expect from Computer Store in Chennai When Comparing Products
                                </h2>
                                <div className="space-y-2.5 text-gray-700 text-base sm:text-lg leading-relaxed">
                                    <p>
                                        Brilliant Memory Computers, a computer store in Chennai, offers laptop computers, desktops and complete systems for buyers searching for a PC shop near me.
                                    </p>
                                    <p>
                                        Our B2C computer sales and B2B computer sales support individual, professional and institutional purchasing requirements.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="p-6 rounded-2xl bg-slate-50/80 border border-gray-200/80 hover:bg-white hover:border-emerald-200 hover:shadow-sm transition-all">

                                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 leading-snug">
                                        Compare Product Categories at a Laptop &amp; Computer Store in Chennai
                                    </h3>
                                    <div className="space-y-3 text-gray-700 text-sm sm:text-base leading-relaxed">
                                        <p>
                                            At our Chennai computer shop, buyers can compare branded laptops, desktops and complete computer systems based on their applications and preferred specifications.
                                        </p>
                                        <p>
                                            Buyers searching for a laptop, PCs and desktop computers store in Chennai can evaluate available configurations against their actual requirements, helping them avoid unnecessary specifications.
                                        </p>
                                    </div>
                                </div>

                                <div className="p-6 rounded-2xl bg-slate-50/80 border border-gray-200/80 hover:bg-white hover:border-blue-200 hover:shadow-sm transition-all">

                                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 leading-snug">
                                        Retail Purchasing Support at Laptop &amp; Computer Stores in Chennai
                                    </h3>
                                    <div className="space-y-3 text-gray-700 text-sm sm:text-base leading-relaxed">
                                        <p>
                                            Individual customers can explore computer retail options for personal, educational and professional use. A computer store near me makes it easier for buyers to compare available products, configurations and prices before making a purchase.
                                        </p>
                                        <p>
                                            At a laptop showroom chennai, first-time buyers and existing computer users can discuss their requirements before choosing a laptop or upgrading a desktop.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* SECTION 4: What to Check When Visiting a Computer Shop Near Me */}
                        <section className="rounded-3xl bg-white p-6 sm:p-9 border border-gray-200/90 shadow-sm">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-7">
                                <div className="lg:col-span-7">

                                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 leading-snug">
                                        What to Check When Visiting a Computer Shop Near Me
                                    </h2>
                                    <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                                        Customers searching for a computer shop near me often want to compare local products and computer prices in Chennai. Visiting a{" "}
                                        <Link
                                            href="/categories"
                                            className="text-blue-600 hover:text-blue-700 underline underline-offset-4 font-semibold"
                                        >
                                            laptop showroom Chennai
                                        </Link>{" "}
                                        gives buyers an opportunity to discuss configurations, confirm product availability and understand applicable warranty and support terms.
                                    </p>
                                </div>

                                <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-slate-50/90 border border-gray-200/80 flex flex-col justify-center">
                                    <h3 className="text-lg font-bold text-gray-900 mb-2.5 leading-snug">
                                        What to Look for in the Best Computer Shop Near Me
                                    </h3>
                                    <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                                        Buyers searching for a laptop store near me or desktop dealers near me can visit a{" "}
                                        <Link
                                            href="/custom-pc-build"
                                            className="text-blue-600 hover:text-blue-700 underline underline-offset-4 font-semibold"
                                        >
                                            nearby computer shop
                                        </Link>{" "}
                                        or computer showroom Chennai to compare systems for home, business and professional use.
                                    </p>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-gray-100">
                                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 leading-snug">
                                    Important Details to Check Before Buying from a PC Shop Near Me
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 mb-5">
                                    {beforeBuyingChecks.map((item, idx) => (
                                        <div
                                            key={idx}
                                            className={`flex items-start gap-3 p-4 rounded-2xl bg-slate-50/80 border border-gray-200/70 hover:bg-white hover:border-blue-200 transition-colors ${idx === beforeBuyingChecks.length - 1 ? "md:col-span-2 lg:col-span-2" : ""
                                                }`}
                                        >
                                            <span className="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                                                0{idx + 1}
                                            </span>
                                            <span className="text-gray-800 text-sm sm:text-base font-medium leading-snug pt-0.5">
                                                {item}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <p className="text-gray-700 text-sm sm:text-base bg-blue-50/50 border border-blue-100 rounded-xl px-4 py-3 leading-relaxed">
                                    These checks help buyers make informed decisions at a PC shop near me and when comparing Computer store in Chennai.
                                </p>
                            </div>
                        </section>

                        {/* SECTION 5: How Refurbished Laptops in Chennai Support Budget-Based Purchases */}
                        <section className="rounded-3xl bg-white p-6 sm:p-9 border border-gray-200/90 shadow-sm">
                            <div className="max-w-4xl mb-6">

                                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 leading-snug">
                                    How Refurbished Laptops in Chennai Support Budget-Based Purchases
                                </h2>
                                <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                                    Buyers considering Refurbished Laptops in Chennai can compare available refurbished laptops and desktops in Chennai with new systems. Suitability depends on the model, hardware configuration, physical condition and intended usage.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                                <div className="lg:col-span-6 p-6 rounded-2xl bg-slate-50/80 border border-gray-200/80 flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 leading-snug">
                                            Who Can Consider Refurbished Computers in Chennai for Everyday Work?
                                        </h3>
                                        <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-4">
                                            Refurbished computers in Chennai may suit browsing, documentation, online learning, office applications and routine business activities.
                                        </p>
                                        <p className="text-gray-900 font-semibold text-sm mb-3">
                                            These systems may also suit:
                                        </p>
                                    </div>
                                    <ul className="space-y-2.5">
                                        {refurbishedAudience.map((item, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-3 p-3 rounded-xl bg-white border border-gray-200/70 text-gray-800 text-sm sm:text-base"
                                            >
                                                <span className="text-xs font-mono font-bold text-amber-700 pt-0.5 shrink-0">
                                                    0{idx + 1}
                                                </span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="lg:col-span-6 p-6 rounded-2xl bg-slate-50/80 border border-gray-200/80">
                                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 leading-snug">
                                        What to Check Before Buying from a Refurbished Computer Store Chennai?
                                    </h3>
                                    <div className="space-y-3.5">
                                        {refurbishedChecks.map((paragraph, idx) => (
                                            <div
                                                key={idx}
                                                className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-gray-200/70"
                                            >
                                                <span className="w-6 h-6 rounded-md bg-amber-50 text-amber-700 border border-amber-200/70 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                                    {idx + 1}
                                                </span>
                                                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                                                    {paragraph}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* SECTION 6: Bulk Business Orders, Wholesale & Custom PC Builds */}
                        <section className="rounded-3xl bg-white p-6 sm:p-9 border border-gray-200/90 shadow-sm">
                            <div className="max-w-4xl mb-6">

                                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 leading-snug">
                                    Bulk Business Orders from Laptop, Desktop Computer Dealers in Chennai
                                </h3>
                                <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                                    Businesses and institutions can approach Desktop Computer Dealers in Chennai for department-wise procurement. Our wholesale supply supports enquiries from organisations, wholesale computer suppliers, computer distributors and IT hardware suppliers.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="p-6 rounded-2xl bg-slate-50/80 border border-gray-200/80">
                                    <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2.5 leading-snug">
                                        Custom PC Builds, Configurations and Computer Peripherals Near Me
                                    </h4>
                                    <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-4">
                                        Organisations approaching laptop dealers in Chennai should consider order quantities, application requirements, hardware configurations and delivery expectations alongside pricing.
                                    </p>
                                    <p className="text-gray-900 font-semibold text-sm mb-3">
                                        We support enquiries relating to:
                                    </p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                        {bulkEnquiryTypes.map((item, idx) => (
                                            <div
                                                key={idx}
                                                className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white border border-gray-200/70 text-gray-800 text-sm font-medium shadow-sm"
                                            >
                                                <span className="text-xs font-mono font-bold text-blue-600 pt-0.5 shrink-0">
                                                    0{idx + 1}
                                                </span>
                                                <span>{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="p-6 rounded-2xl bg-slate-50/80 border border-gray-200/80">
                                        <h4 className="text-lg font-bold text-gray-900 mb-3 leading-snug">
                                            How Laptops &amp; Desktop Computer Dealers in Chennai Support Businesses?
                                        </h4>
                                        <div className="space-y-3 text-gray-700 text-sm sm:text-base leading-relaxed">
                                            <p>
                                                Businesses can discuss computer wholesale, computer trading and computer distribution according to their purchasing volumes.
                                            </p>
                                            <p>
                                                Buyers comparing wholesale computer prices or contacting bulk computer dealers in chennai can request quotations based on product selection and order quantities. We support both retail and bulk purchasing requirements.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="p-6 rounded-2xl bg-slate-50/80 border border-gray-200/80">
                                        <h4 className="text-lg font-bold text-gray-900 mb-3 leading-snug">
                                            Custom PC Builds &amp; PC Configurations for computer peripherals near me
                                        </h4>
                                        <div className="space-y-3 text-gray-700 text-sm sm:text-base leading-relaxed">
                                            <p>
                                                Customers can explore custom PC builds when preconfigured desktops do not meet their requirements. Our custom PC Build process considers gaming, content creation and professional workloads. Processor, graphics, memory and storage requirements guide component selection and hardware compatibility.
                                            </p>
                                            <p>
                                                Customers searching for computer peripherals near me can discuss their accessory and hardware requirements. PC hardware selection and PC hardware compatibility guide configuration planning at PC shops near me, with quotations based on specifications and budget.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6 sm:p-7 rounded-2xl bg-blue-50/50 border border-blue-100 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
                                    <div className="max-w-3xl">
                                        <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 leading-snug">
                                            Explore Chennai Computer shop for Wholesale and Retail Options at BMC
                                        </h4>
                                        <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                                            Brilliant Memory Computers supports retail purchases, business procurement and reseller enquiries for new and refurbished laptops, desktops and custom-built PCs. Contact our Chennai computer shop for configuration details, bulk orders and pricing.
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
                                        <Link
                                            href="/shop"
                                            className="inline-flex items-center px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors"
                                        >
                                            Shop Now
                                        </Link>

                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>

            {/* READ MORE / READ LESS BUTTON */}
            <div className="mt-8 text-center">
                <button
                    onClick={() => setOpen(!open)}
                    className="group relative inline-flex items-center gap-2.5 px-8 py-3.5 bg-white hover:bg-blue-50 text-blue-700 border border-blue-200 hover:border-blue-400 font-semibold rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.03] cursor-pointer"
                    aria-expanded={open}
                >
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
