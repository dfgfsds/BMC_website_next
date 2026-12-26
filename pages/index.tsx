import Head from "next/head";
import Script from "next/script";
import BestSellers from "@/components/BestSellers";
import Categories from "@/components/CategoriesSlider";
import HeroSection from "@/components/HeroSection";
import ReviewCarousel from "@/components/ReviewCarousel";
import SpecialSection from "@/components/SpecialSection";
import HomeSeoSection from "@/components/homeseocontent";
import FaqSection from "@/components/FaqSection";
import { GetServerSideProps } from "next";
import Banner1 from "../public/img/bmc-banner-1.webp";
import Banner2 from "../public/img/bmc-banner-2.webp";
import Banner3 from "../public/img/bmc-banner-3.webp";
import Banner4 from "../public/img/bmc-banner-4.webp";
import mobileBanner1 from "../public/img/bmc-moblie-banner-1.webp";
import mobileBanner2 from "../public/img/bmc-moblie-banner-2.webp";
import mobileBanner3 from "../public/img/bmc-moblie-banner-3.webp";
import mobileBanner4 from "../public/img/bmc-moblie-banner-4.jpeg";


export default function Home({ banners }: { banners: any[] }) {

  return (
    <>
      <Head>
        <title>Computer Shop in Chennai | Wholesale &amp; Retail – BMC</title>
        <meta
          name="description"
          content="Explore laptops, desktops, refurbished computers and custom PCs at BMC, a computer shop in Chennai for retail buyers, businesses and bulk orders."
        />
        <meta
          name="keywords"
          content="computer shop in Chennai, computer store Chennai, laptop shop Chennai, laptop showroom Chennai, PC shop Chennai, desktop computer dealers in Chennai, wholesale computer dealers in Chennai, computer wholesale supplier Chennai, laptop wholesale dealers Chennai, refurbished laptops Chennai, custom PC build Chennai, gaming PC Chennai, computer accessories Chennai, bulk laptop suppliers Chennai, retail computer sales Chennai"
        />

        {/* Canonical Tag */}
        <link rel="canonical" href="https://www.brilliantmemorycomputers.in/" />

        {/* Robots Tag */}
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />

        {/* OG Tags */}
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="Brilliant Memory Computers" />
        <meta property="og:title" content="Computer Shop in Chennai | Wholesale & Retail – BMC" />
        <meta
          property="og:description"
          content="Explore laptops, desktops, refurbished computers and custom PCs at BMC, a computer shop in Chennai for retail buyers, businesses and bulk orders."
        />
        <meta property="og:url" content="https://www.brilliantmemorycomputers.in/" />
        <meta property="og:image" content="https://www.brilliantmemorycomputers.in/office_pc_bundle_ai.png" />
        <meta property="og:image:alt" content="Computer Shop in Chennai | Wholesale & Retail" />

        {/* TWITTER Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Computer Shop in Chennai | Wholesale & Retail – BMC" />
        <meta
          name="twitter:description"
          content="Explore laptops, desktops, refurbished computers and custom PCs at BMC, a computer shop in Chennai for retail buyers, businesses and bulk orders."
        />
        <meta name="twitter:image" content="https://www.brilliantmemorycomputers.in/office_pc_bundle_ai.png" />
        <meta name="twitter:image:alt" content="Computer Shop in Chennai | Wholesale & Retail" />

        {/* IMAGE_SRC Tags */}
        <link rel="image_src" href="https://www.brilliantmemorycomputers.in/office_pc_bundle_ai.png" />

        {/* GEO Tags */}
        <meta name="geo.region" content="IN-TN" />
        <meta name="geo.placename" content="Chennai" />
        <meta name="geo.position" content="13.0685569;80.2696705" />
        <meta name="ICBM" content="13.0685569, 80.2696705" />

        {/* SCHEMA: 1. website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://www.brilliantmemorycomputers.in/#website",
              "url": "https://www.brilliantmemorycomputers.in/",
              "name": "Brilliant Memory Computers",
              "alternateName": "BMC",
              "description": "Brilliant Memory Computers offers laptops, refurbished computers, desktop systems, gaming PCs, custom PC builds and computer accessories in Chennai.",
              "inLanguage": "en-IN",
              "publisher": {
                "@id": "https://www.brilliantmemorycomputers.in/#localbusiness"
              }
            })
          }}
        />

        {/* SCHEMA: 2. localbusiness Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ComputerStore",
              "@id": "https://www.brilliantmemorycomputers.in/#localbusiness",
              "name": "Brilliant Memory Computers",
              "alternateName": "BMC",
              "url": "https://www.brilliantmemorycomputers.in/",
              "description": "Brilliant Memory Computers is a computer store in Chennai offering new laptops, refurbished computers, desktop systems, gaming PCs, custom PC builds, computer accessories and wholesale computer solutions.",
              "telephone": "+91-7788996684",
              "email": "info@brilliantmemorycomputers.in",
              "image": "https://www.brilliantmemorycomputers.in/office_pc_bundle_ai.png",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Shop No 2, GF 1/L, Blackers Road, Gaiety Palace, Anna Salai",
                "addressLocality": "Chennai",
                "addressRegion": "Tamil Nadu",
                "postalCode": "600002",
                "addressCountry": "IN"
              },
              "hasMap": "https://maps.app.goo.gl/4gCptTmaozEGZfHx7",
              "areaServed": {
                "@type": "City",
                "name": "Chennai"
              },
              "sameAs": [
                "https://www.brilliantmemorycomputers.in/",
                "https://www.instagram.com/brilliant_memory_computers/",
                "https://www.youtube.com/@BrilliantMemoryComputers",
                "https://x.com/bmc_computer",
                "https://www.facebook.com/brilliantmemorycomputers/",
                "https://www.linkedin.com/company/bmc-brilliant-memory-computers/"
              ],
              "knowsAbout": [
                "Computer Retail Sales",
                "Wholesale Computer Supply",
                "Laptop Sales",
                "Refurbished Laptops",
                "Desktop Computers",
                "Gaming PCs",
                "Custom PC Builds",
                "Computer Hardware",
                "Computer Accessories",
                "Bulk Computer Procurement"
              ]
            })
          }}
        />

        {/* SCHEMA: 3. WebPage Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CollectionPage",
              "@id": "https://www.brilliantmemorycomputers.in/#webpage",
              "url": "https://www.brilliantmemorycomputers.in/",
              "name": "Computer Shop in Chennai | Wholesale & Retail – BMC",
              "description": "Explore retail and wholesale computer solutions at Brilliant Memory Computers in Chennai, including new laptops, refurbished computers, desktop PCs, gaming systems and custom PC builds.",
              "isPartOf": {
                "@id": "https://www.brilliantmemorycomputers.in/#website"
              },
              "about": {
                "@id": "https://www.brilliantmemorycomputers.in/#localbusiness"
              },
              "publisher": {
                "@id": "https://www.brilliantmemorycomputers.in/#localbusiness"
              },
              "inLanguage": "en-IN"
            })
          }}
        />
      </Head>

      {/* PAGE CONTENT SECTION */}
      <HeroSection banners={banners} />
      <Categories />
      <BestSellers />
      <div className="py-16 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6">
            Wholesale &amp; Retail Best Computer Shop in Chennai for Laptops, PCs -BMC
          </h1>
          <div className="text-lg sm:text-xl text-gray-700 leading-relaxed space-y-4">
            <p>
              Choosing a computer requires understanding its intended usage, hardware configuration and budget. Brilliant Memory Computers (BMC) provides retail computer sales, wholesale supply and custom PC assembly for individuals and businesses searching for a computer shop in Chennai. Individuals, students, professionals and businesses can compare available computing solutions according to their requirements.
            </p>
            <p>
              Customers can compare new laptops, office desktops, refurbished systems and custom-built PCs for individual purchases or bulk computer orders, with configurations suited to their requirements and budgets.
            </p>
          </div>

          <div className="mt-10 flex justify-center">
            <div className="w-32 h-1 bg-blue-600 rounded"></div>
          </div>
        </div>
      </div>
      <ReviewCarousel />



      <div className="w-full max-w-3xl mx-auto my-8 px-4">
        <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-lg shadow-lg">
          <iframe
            src="https://www.youtube.com/embed/azYMOjWgMCs?si=hW3TK9AdmXBlT0TW"
            title="BMC Introduction Video"
            frameBorder="0"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full"
          ></iframe>
        </div>
      </div>

      <div className="py-16 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          {/* <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6">
            <span className="text-2xl font-bold text-blue-500 mb-10 mt-4 text-center">Brilliant Memory Computers </span> <br /> The Best Laptop & Computer Shop in Chennai
          </h1>
          <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
            Searching for the best computer shop in Chennai? Brilliant Memory Computers is your trusted destination and a long-term computer wholesale shop in Chennai for brand-new laptops, custom-built PCs, refurbished systems and all types of computer accessories. Whether you’re a student, professional, gamer or business owner, we bring you powerful machines at unbeatable prices.
          </p> */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-sm text-left">
            <div className="max-w-3xl mx-auto text-center mb-8">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/70 mb-3">
                Buyer&apos;s Guide
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 leading-snug">
                What to Consider When Choosing the Best Computer Shop in Chennai
              </h2>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                Choosing a computer shop Chennai becomes easier when buyers can evaluate new laptops, desktops, refurbished systems and custom configurations based on their workloads and budgets.
              </p>
            </div>

            <div className="border-t border-gray-100 pt-6 mb-4">
              <p className="text-gray-900 font-semibold text-sm sm:text-base">
                Our computer shop Chennai sales range covers different requirements:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-gray-700 text-sm sm:text-base">
              <div className="p-5 rounded-2xl bg-slate-50/70 border border-gray-200/70 hover:bg-white hover:border-blue-200 hover:shadow-sm transition-all">
                <p className="leading-relaxed">
                  <strong className="text-gray-900 block mb-1">Personal computing:</strong>
                  Laptops and personal computers for students, home users and everyday activities.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50/70 border border-gray-200/70 hover:bg-white hover:border-blue-200 hover:shadow-sm transition-all">
                <p className="leading-relaxed">
                  <strong className="text-gray-900 block mb-1">Professional requirements:</strong>
                  Business laptops, office desktops and computer systems for workplace productivity.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50/70 border border-gray-200/70 hover:bg-white hover:border-blue-200 hover:shadow-sm transition-all">
                <p className="leading-relaxed">
                  <strong className="text-gray-900 block mb-1">Custom configurations:</strong>
                  Desktop PC systems assembled according to processing, graphics and application requirements.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50/70 border border-gray-200/70 hover:bg-white hover:border-blue-200 hover:shadow-sm transition-all">
                <p className="leading-relaxed">
                  <strong className="text-gray-900 block mb-1">Budget-based purchases:</strong>
                  New and refurbished computers across different price ranges.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50/70 border border-gray-200/70 hover:bg-white hover:border-blue-200 hover:shadow-sm transition-all md:col-span-2">
                <p className="leading-relaxed">
                  <strong className="text-gray-900 block mb-1">Bulk procurement:</strong>
                  Computers and laptops for offices, institutions, educational centres and business teams.
                </p>
              </div>
            </div>
          </div>
          <HomeSeoSection />
        </div>

      </div>

      <SpecialSection />
      < FaqSection />

      <Script
        src="https://www.googletagmanager.com/gtag/js?id=AW-17447812618"
        strategy="lazyOnload"
      />

      <Script id="google-ads-tag" strategy="lazyOnload">
        {`
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'AW-17447812618');
    `}
      </Script>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const STATIC_BANNERS = [
    // {
    //   id: 1,
    //   title: 'Banner 1',
    //   // image_url: Banner1.src,
    //   image_url: Banner4.src,
    //   type: 'Web View',
    //   target_url: '/',
    // },
    {
      id: 2,
      title: 'Banner 2',
      image_url: Banner2.src,
      type: 'Web View',
      target_url: '/shop',
    },
    {
      id: 3,
      title: 'Banner 3',
      image_url: Banner3.src,
      type: 'Web View',
      target_url: '/categories',
    },
    // {
    //   id: 4,
    //   title: 'Mobile Banner 4',
    //   // image_url: mobileBanner1.src,
    //   image_url: mobileBanner4.src,
    //   type: 'Mobile View',
    //   target_url: '/',
    // },
    {
      id: 5,
      title: 'Mobile Banner 2',
      image_url: mobileBanner2.src,
      type: 'Mobile View',
      target_url: '/shop',
    },
    {
      id: 6,
      title: 'Mobile Banner 3',
      image_url: mobileBanner3.src,
      type: 'Mobile View',
      target_url: '/categories',
    },
    {
      id: 7,
      title: 'Mobile Banner 1',
      image_url: mobileBanner1.src,
      type: 'Mobile View',
      target_url: '/categories',
    },
    {
      id: 8,
      title: 'Banner 7',
      // image_url: Banner4.src,
      image_url: Banner1.src,
      type: 'Web View',
      target_url: '/aadi-sale-2026',
    },
  ];

  return {
    props: {
      banners: STATIC_BANNERS,
    },
  };
};
