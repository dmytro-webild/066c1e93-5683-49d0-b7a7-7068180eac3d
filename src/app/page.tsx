"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSmall"
        background="none"
        cardStyle="gradient-radial"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Products",
          id: "#products",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Cocoa Artisans"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "gradient-bars",
      }}
      title="Crafted for Perfection"
      description="Discover the art of artisanal chocolate. Hand-tempered, small-batch, and purely indulgent."
      tag="Since 1998"
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/chocolate-composition-with-copy-space_23-2148549318.jpg",
          imageAlt: "Luxury Chocolate Macro",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-cutting-chocolate-bar-with-knife-paper-wooden-table_23-2148087062.jpg",
          imageAlt: "Chocolatier at work",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-chocolate-dessert-ready-be-served_23-2148622315.jpg",
          imageAlt: "Top view chocolate dessert",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-chocolate-sweets-bowl_23-2148542504.jpg",
          imageAlt: "Close-up chocolate sweets",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-chocolate-sweets-assortment-plate_23-2148542529.jpg",
          imageAlt: "Chocolate assortment",
        },
      ]}
      mediaAnimation="blur-reveal"
      rating={5}
      ratingText="Rated 5 stars by chocolate connoisseurs"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="The Cocoa Story"
      description="We source the finest single-origin cocoa beans from ethical farms to create chocolates that tell a story in every bite. Our passion for quality is unmatched."
      imageSrc="http://img.b2bpic.net/free-photo/book-near-snacks-present_23-2147888623.jpg"
      imageAlt="Chocolatier kitchen"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          brand: "Signature",
          name: "Midnight Truffle",
          price: "$12",
          rating: 5,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-delicious-marzipan-dessert_23-2149715450.jpg",
        },
        {
          id: "2",
          brand: "Signature",
          name: "Salted Caramel Bar",
          price: "$9",
          rating: 5,
          reviewCount: "85",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-shot-sliced-delicious-nut-cakes-with-chocolate-glaze_181624-18071.jpg",
        },
        {
          id: "3",
          brand: "Artisan",
          name: "Velvet Milk Cube",
          price: "$8",
          rating: 4,
          reviewCount: "92",
          imageSrc: "http://img.b2bpic.net/free-photo/chocolate-candies-black_176420-7465.jpg",
        },
        {
          id: "4",
          brand: "Organic",
          name: "Raspberry Ganache",
          price: "$15",
          rating: 5,
          reviewCount: "45",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-coconut-candies-sweet-balls-pink-surface_140725-80889.jpg",
        },
        {
          id: "5",
          brand: "Artisan",
          name: "Hazelnut Crunch",
          price: "$10",
          rating: 5,
          reviewCount: "67",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-blueberries-dessert-coffee_23-2148243517.jpg",
        },
        {
          id: "6",
          brand: "Signature",
          name: "Sea Salt Bark",
          price: "$14",
          rating: 5,
          reviewCount: "112",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-delicious-food-concept_23-2148510917.jpg",
        },
      ]}
      title="Signature Collections"
      description="Explore our curated range of artisanal delights, from rich dark pralines to velvety milk ganaches."
    />
  </div>

  <div id="process" data-section="process">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Our Craft"
      tag="Quality Assured"
      metrics={[
        {
          id: "m1",
          value: "100%",
          description: "Ethically Sourced",
        },
        {
          id: "m2",
          value: "48h",
          description: "Conching Time",
        },
        {
          id: "m3",
          value: "12+",
          description: "Unique Flavors",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split-description"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          title: "Incredible Quality",
          quote: "The best chocolate I've ever tasted, truly artisanal.",
          name: "Elena R.",
          role: "Food Blogger",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-woman-holding-fresh-baked-cupcake-tray_23-2148027988.jpg",
        },
        {
          id: "2",
          title: "Perfect Gift",
          quote: "Every box I purchase is a piece of art.",
          name: "Mark S.",
          role: "Collector",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-underwear-eating-chocolate-isolated-white_1301-7694.jpg",
        },
        {
          id: "3",
          title: "Velvety Smooth",
          quote: "The ganache texture is simply divine.",
          name: "Chloe T.",
          role: "Pastry Chef",
          imageSrc: "http://img.b2bpic.net/free-photo/new-year-spend-with-friends-celebrating_23-2149196973.jpg",
        },
        {
          id: "4",
          title: "True Indulgence",
          quote: "I can't imagine my evenings without a piece of this.",
          name: "David L.",
          role: "Design Director",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-pretty-girl-model-standing-holding-cabbage_114579-74361.jpg",
        },
        {
          id: "5",
          title: "Highly Recommend",
          quote: "Beautiful flavors and great ethics.",
          name: "Sarah W.",
          role: "Architect",
          imageSrc: "http://img.b2bpic.net/free-photo/urban-portrait-young-man-with-long-hair_23-2149122919.jpg",
        },
      ]}
      title="Customer Favorites"
      description="What chocolate lovers are saying about us."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How long does shipping take?",
          content: "We ship within 24 hours of ordering to ensure freshness.",
        },
        {
          id: "f2",
          title: "Do you offer vegan options?",
          content: "Yes, our dark chocolate range is 100% vegan.",
        },
        {
          id: "f3",
          title: "Where do you source your beans?",
          content: "We source sustainably from Peru and Ecuador.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/product-branding-packaging_23-2150965861.jpg"
      title="Questions?"
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="split-description"
      useInvertedBackground={true}
      names={[
        "Gourmet News",
        "Food Daily",
        "Luxury Bites",
        "Artisanal Life",
        "Sweet Trends",
        "Chocolate Hub",
        "Bean to Bar",
      ]}
      title="Trusted by Leaders"
      description="Featured in leading food magazines and journals."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      text="Join our chocolate community to get exclusive access to seasonal flavors and limited-edition releases."
      buttons={[
        {
          text: "Join Club",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Cocoa Artisans"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Contact Us",
        href: "#contact",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
