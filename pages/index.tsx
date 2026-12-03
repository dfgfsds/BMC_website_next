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
import { Sparkles } from "lucide-react";


export default function Home({ banners }: { banners: any[] }) {

  return (
    <>
      <Head>
        <title>Best Computer Shop in Chennai for Laptops &amp; PCs | BMC</title>
        <meta
          name="description"
          content="Best computer shop in Chennai for new & refurbished laptops, gaming computers and accessories. Shop quality products at affordable prices."
        />
        <meta
          name="keywords"
          content="best computer shop in Chennai, computer shop Chennai, Chennai computer shop, computer wholesale shop, computer wholesale shop in Chennai, computer store Chennai, laptop shop in Chennai, refurbished laptops in Chennai, refurbished laptops and computer store, gaming PC build in Chennai, custom PC builds Chennai, PC builders in Chennai, gaming computer shop Chennai, computer accessories shop in Chennai, laptop and desktop store Chennai"
        />

        {/* Canonical Tag */}
        <link rel="canonical" href="https://www.brilliantmemorycomputers.in/" />

        {/* Robots & AEO Tags */}
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="bingbot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="author" content="Brilliant Memory Computers" />
        <meta name="application-name" content="Brilliant Memory Computers" />

        {/* OG Tags */}
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="Brilliant Memory Computers" />
        <meta property="og:title" content="Best Computer Shop in Chennai for Laptops & PCs | BMC" />
        <meta
          property="og:description"
          content="Best computer shop in Chennai for new & refurbished laptops, gaming computers and accessories. Shop quality products at affordable prices."
        />
        <meta property="og:url" content="https://www.brilliantmemorycomputers.in/" />
        <meta property="og:image" content="https://www.brilliantmemorycomputers.in/img/bmc-banner-1.webp" />
        <meta property="og:image:alt" content="Brilliant Memory Computers - Laptop, Gaming PC and Computer Store in Chennai" />

        {/* TWITTER Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Best Computer Shop in Chennai for Laptops & PCs | BMC" />
        <meta
          name="twitter:description"
          content="Best computer shop in Chennai for new & refurbished laptops, gaming computers and accessories. Shop quality products at affordable prices."
        />
        <meta name="twitter:image" content="https://www.brilliantmemorycomputers.in/img/bmc-banner-1.webp" />
        <meta name="twitter:image:alt" content="Brilliant Memory Computers - Laptop, Gaming PC and Computer Store in Chennai" />

        {/* IMAGE_SRC Tags */}
        <link rel="image_src" href="https://www.brilliantmemorycomputers.in/img/bmc-banner-1.webp" />

        {/* GEO Tags */}
        <meta name="geo.region" content="IN-TN" />
        <meta name="geo.placename" content="Chennai" />
        <meta name="geo.position" content="13.0685569;80.2696705" />
        <meta name="ICBM" content="13.0685569, 80.2696705" />

        {/* SCHEMA: Website Schema */}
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
              "description": "Best computer shop in Chennai for new & refurbished laptops, gaming computers and accessories. Shop quality products at affordable prices.",
              "publisher": {
                "@id": "https://www.brilliantmemorycomputers.in/#business"
              },
              "inLanguage": "en-IN",
              "potentialAction": {
                "@type": "SearchAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "https://www.brilliantmemorycomputers.in/shop?search={search_term_string}"
                },
                "query-input": {
                  "@type": "PropertyValueSpecification",
                  "valueRequired": true,
                  "valueName": "search_term_string"
                }
              }
            })
          }}
        />

        {/* SCHEMA: 1. Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://www.brilliantmemorycomputers.in/#business",
              "name": "Brilliant Memory Computers",
              "alternateName": "BMC",
              "url": "https://www.brilliantmemorycomputers.in/",
              "logo": {
                "@type": "ImageObject",
                "@id": "https://www.brilliantmemorycomputers.in/#logo",
                "url": "https://www.brilliantmemorycomputers.in/logo.png"
              },
              "image": {
                "@type": "ImageObject",
                "url": "https://www.brilliantmemorycomputers.in/img/bmc-banner-1.webp"
              },
              "description": "Brilliant Memory Computers is a computer and laptop store in Chennai offering brand-new laptops, gaming PCs, custom PC builds, refurbished computers, components and computer accessories.",
              "telephone": "+91-7788996684",
              "email": "info@brilliantmemorycomputers.in",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Shop No 2, GF 1/L, Blackers Road Gaiety Palace, Anna Salai",
                "addressLocality": "Chennai",
                "addressRegion": "Tamil Nadu",
                "postalCode": "600002",
                "addressCountry": "IN"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-7788996684",
                "contactType": "customer service",
                "areaServed": "IN",
                "availableLanguage": [
                  "English",
                  "Tamil"
                ]
              },
              "sameAs": [
                "https://www.brilliantmemorycomputers.in",
                "https://www.instagram.com/brilliant_memory_computers",
                "https://www.youtube.com/@BrilliantMemoryComputers",
                "https://x.com/bmc_computer",
                "https://www.facebook.com/brilliantmemorycomputers/",
                "https://www.linkedin.com/company/bmc-brilliant-memory-computers/"
              ]
            })
          }}
        />

        {/* SCHEMA: 2. Service Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              "@id": "https://www.brilliantmemorycomputers.in/#computer-services",
              "name": "Computer Sales, Custom PC Builds & IT Hardware Services in Chennai",
              "url": "https://www.brilliantmemorycomputers.in/",
              "description": "Brilliant Memory Computers provides laptops, desktop computers, gaming PCs, custom PC builds, refurbished computers, computer components and accessories in Chennai.",
              "serviceType": [
                "Laptop Sales",
                "Desktop Computer Sales",
                "Gaming PC Builds",
                "Custom PC Builds",
                "Refurbished Laptop Sales",
                "Refurbished Computer Sales",
                "Computer Components",
                "Computer Accessories"
              ],
              "provider": {
                "@id": "https://www.brilliantmemorycomputers.in/#business"
              },
              "areaServed": {
                "@type": "City",
                "name": "Chennai"
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "BMC Computer Products and Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Brand-New Laptops and Desktop Computers"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Gaming PCs and Gaming Laptops"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Custom PC Builds in Chennai"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Refurbished Laptops and Computers"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Computer Accessories and Peripherals"
                    }
                  }
                ]
              }
            })
          }}
        />

        {/* SCHEMA: 3. Breadcrumb Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "@id": "https://www.brilliantmemorycomputers.in/#breadcrumb",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://www.brilliantmemorycomputers.in/"
                }
              ]
            })
          }}
        />

        {/* SCHEMA: 4. WebPage Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              "@id": "https://www.brilliantmemorycomputers.in/#webpage",
              "url": "https://www.brilliantmemorycomputers.in/",
              "name": "Best Computer Shop in Chennai for Laptops & PCs | BMC",
              "headline": "The Best Laptop & Computer Shop in Chennai",
              "description": "Best computer shop in Chennai for new & refurbished laptops, gaming computers and accessories. Shop quality products at affordable prices.",
              "inLanguage": "en-IN",
              "isPartOf": {
                "@id": "https://www.brilliantmemorycomputers.in/#website"
              },
              "about": {
                "@id": "https://www.brilliantmemorycomputers.in/#business"
              },
              "mainEntity": {
                "@id": "https://www.brilliantmemorycomputers.in/#business"
              },
              "breadcrumb": {
                "@id": "https://www.brilliantmemorycomputers.in/#breadcrumb"
              },
              "primaryImageOfPage": {
                "@type": "ImageObject",
                "@id": "https://www.brilliantmemorycomputers.in/#primaryimage",
                "url": "https://www.brilliantmemorycomputers.in/img/bmc-banner-1.webp"
              }
            })
          }}
        />

        {/* SCHEMA: 5. Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ComputerStore",
              "@id": "https://www.brilliantmemorycomputers.in/#business",
              "name": "Brilliant Memory Computers",
              "alternateName": "BMC",
              "url": "https://www.brilliantmemorycomputers.in/",
              "description": "Brilliant Memory Computers is a computer shop in Chennai offering laptops, desktop computers, gaming PCs, custom PC builds, refurbished laptops, computer components and accessories.",
              "image": "https://www.brilliantmemorycomputers.in/img/bmc-banner-1.webp",
              "logo": "https://www.brilliantmemorycomputers.in/logo.png",
              "telephone": "+91-7788996684",
              "email": "info@brilliantmemorycomputers.in",
              "openingHours": "Mo-Sa 09:00am-09:00pm",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Shop No 2, GF 1/L, Blackers Road Gaiety Palace, Anna Salai",
                "addressLocality": "Chennai",
                "addressRegion": "Tamil Nadu",
                "postalCode": "600002",
                "addressCountry": "IN"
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
              "knowsAbout": [
                "Laptops",
                "Desktop Computers",
                "Gaming PCs",
                "Custom PC Builds",
                "Refurbished Laptops",
                "Computer Components",
                "Computer Accessories",
                "Gaming Accessories",
                "PC Upgrades"
              ]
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
            The Best Laptop & Computer Shop in Chennai
          </h1>
          <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
            <span className="block mb-4">
              Searching for the best computer shop in Chennai? Brilliant Memory Computers is your trusted destination and a long-term computer wholesale shop in Chennai for brand-new laptops, custom-built PCs, refurbished systems and all types of computer accessories. Whether you’re a student, professional, gamer or business owner, we bring you powerful machines at unbeatable prices.
            </span>
            {/* At Brilliant Memory Computers, we’re proud to be the best computer shop in Chennai, offering refurbished laptops, gaming laptops, computer accessories and wholesale computer solutions at affordable prices. */}

          </p>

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
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow">

            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-snug">
              The Best Laptop & Computer Shop in Chennai

            </h2>
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
              Looking for a reliable computer shop in Chennai? Brilliant Memory Computers is an established computer wholesale shop in Chennai, offering brand-new laptops, custom-built PCs, refurbished systems and a wide range of computer accessories.
            </p>
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
              Whether you're a student, professional, gamer or business owner, find the right computer solutions at competitive prices, backed by product knowledge and customer support.
            </p>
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
