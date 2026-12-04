import Head from "next/head";
import Navbar          from "@/components/Navbar";
import Hero            from "@/components/Hero";
import PopularCoffee   from "@/components/PopularCoffee";
import BestSelling     from "@/components/BestSelling";
import AboutCafe       from "@/components/AboutCafe";
import CustomerReviews from "@/components/CustomerReviews";
import Contact         from "@/components/Contact";
import Footer          from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Head>
        <title>Bite Cafe — Fresh Coffee, Happy Moments</title>
        <meta
          name="description"
          content="Bite Cafe serves handcrafted coffee, warm pastries, and a cosy atmosphere in the heart of the city. Visit us or order online."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title"       content="Bite Cafe — Fresh Coffee, Happy Moments" />
        <meta property="og:description" content="Handcrafted coffee and warm pastries in a cosy cafe." />
        <meta property="og:type"        content="website" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      {/* ── Sticky navigation ── */}
      <Navbar />

      <main>
        {/* 1. Hero */}
        <Hero />

        {/* 2. Popular Coffee */}
        <PopularCoffee />

        {/* 3. Best Selling Products */}
        <BestSelling />

        {/* 4. About Our Cafe */}
        <AboutCafe />

        {/* 5. Customer Reviews */}
        <CustomerReviews />

        {/* 6. Contact */}
        <Contact />
      </main>

      {/* ── Footer ── */}
      <Footer />
    </>
  );
}
