"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import AboutMetric from '@/components/sections/about/AboutMetric';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Coffee, Users, MapPin, Star } from 'lucide-react';

export default function LandingPage() {
  const navItems = [
    { name: "Menu", id: "menu" },
    { name: "About", id: "about" },
    { name: "Reviews", id: "reviews" },
    { name: "Contact", id: "contact" }
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="compact"
      sizing="largeSmallSizeLargeTitles"
      background="circleGradient"
      cardStyle="inset"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="layered"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple brandName="NBC" navItems={navItems} />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitTestimonial
          title="Nothing Before Coffee"
          description="Because life starts after coffee. Premium specialty coffee, cold brews, and signature drinks crafted for coffee lovers in Bangalore."
          tag="NBC Café Since 2017"
          tagIcon={Coffee}
          tagAnimation="slide-up"
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/coffee-preparation-concept-still-life_23-2150354593.jpg"
          imageAlt="Coffee being poured with latte art"
          imagePosition="right"
          mediaAnimation="slide-up"
          buttons={[
            { text: "View Menu", href: "#menu" },
            { text: "Get Directions", href: "https://maps.google.com/?q=Nothing+Before+Coffee,+Basavanagudi,+Bangalore" }
          ]}
          buttonAnimation="slide-up"
          testimonials={[
            {
              name: "Priya Kumar",              handle: "Student",              testimonial: "Best coffee spot in Basavanagudi! Affordable and absolutely delicious.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-gorgeous-woman-home_329181-1186.jpg?_wi=1",              imageAlt: "Priya Kumar"
            },
            {
              name: "Arjun Singh",              handle: "Working Professional",              testimonial: "Cold coffee here is perfect for hot Bangalore days. My daily favorite!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-young-man-looking-camera_23-2148130371.jpg?_wi=1",              imageAlt: "Arjun Singh"
            },
            {
              name: "Ananya Desai",              handle: "Freelancer",              testimonial: "Great place to work, amazing coffee, and super friendly staff.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-middle-aged-businesswoman_23-2148204386.jpg?_wi=1",              imageAlt: "Ananya Desai"
            }
          ]}
          testimonialRotationInterval={5000}
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="Since 2017, Nothing Before Coffee has been the go-to café for specialty coffee, cold brews, and unforgettable moments with friends and colleagues."
          useInvertedBackground={false}
          metrics={[
            { icon: Coffee, label: "Years Brewing Excellence", value: "7+" },
            { icon: Users, label: "Happy Coffee Lovers", value: "1000+" },
            { icon: MapPin, label: "Premium Location", value: "DVG Road" },
            { icon: Star, label: "Customer Rating", value: "4.1★" }
          ]}
          metricsAnimation="slide-up"
        />
      </div>

      <div id="menu" data-section="menu">
        <ProductCardOne
          title="Popular Drinks"
          description="Discover our signature coffee creations and specialty beverages, crafted with premium ingredients for the perfect coffee experience."
          tag="Menu Favorites"
          tagAnimation="slide-up"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          products={[
            {
              id: "1",              name: "Cold Coffee",              price: "₹80",              imageSrc: "http://img.b2bpic.net/free-photo/bartender-mixing-tasty-drink_23-2148209392.jpg?_wi=1",              imageAlt: "Cold Coffee"
            },
            {
              id: "2",              name: "Caramel Latte",              price: "₹120",              imageSrc: "http://img.b2bpic.net/free-photo/hot-caramel-macchiato_1339-6105.jpg",              imageAlt: "Caramel Latte"
            },
            {
              id: "3",              name: "Chocolate Frappe",              price: "₹110",              imageSrc: "http://img.b2bpic.net/free-photo/delicious-milkshake-recipe-with-donut_23-2148601269.jpg",              imageAlt: "Chocolate Frappe"
            },
            {
              id: "4",              name: "Hazelnut Cold Brew",              price: "₹100",              imageSrc: "http://img.b2bpic.net/free-photo/closeup-glass-cold-coffee-with-bottle-background_181624-59418.jpg",              imageAlt: "Hazelnut Cold Brew"
            },
            {
              id: "5",              name: "Iced Americano",              price: "₹70",              imageSrc: "http://img.b2bpic.net/free-photo/ice-tea-drink-refreshing-hot-summer-weather_185193-111768.jpg",              imageAlt: "Iced Americano"
            },
            {
              id: "6",              name: "Espresso",              price: "₹50",              imageSrc: "http://img.b2bpic.net/free-photo/bartender-mixing-tasty-drink_23-2148209392.jpg?_wi=2",              imageAlt: "Espresso"
            }
          ]}
          carouselMode="buttons"
          buttons={[
            { text: "View Full Menu", href: "#" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="reviews" data-section="reviews">
        <TestimonialCardSixteen
          title="What Our Customers Say"
          description="Join thousands of coffee enthusiasts who have made Nothing Before Coffee their daily destination in Bangalore."
          tag="Customer Reviews"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "1",              name: "Priya Kumar",              role: "Student",              company: "Bangalore",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-gorgeous-woman-home_329181-1186.jpg?_wi=2",              imageAlt: "Priya Kumar"
            },
            {
              id: "2",              name: "Arjun Singh",              role: "Software Developer",              company: "Tech Company",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-young-man-looking-camera_23-2148130371.jpg?_wi=2",              imageAlt: "Arjun Singh"
            },
            {
              id: "3",              name: "Ananya Desai",              role: "Freelancer",              company: "Creative Studio",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-middle-aged-businesswoman_23-2148204386.jpg?_wi=2",              imageAlt: "Ananya Desai"
            },
            {
              id: "4",              name: "Vikram Menon",              role: "Marketing Manager",              company: "Digital Agency",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/serious-business-young-man_1262-764.jpg",              imageAlt: "Vikram Menon"
            }
          ]}
          kpiItems={[
            { value: "1000+", label: "Happy Customers" },
            { value: "4.1/5", label: "Average Rating" },
            { value: "7+", label: "Years Serving" }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Get in Touch"
          title="Visit Nothing Before Coffee"
          description="Stop by our café on DVG Road in Basavanagudi. We're open daily from 7:30 AM to 11:30 PM. Call us at +91 63601 90874 for any queries."
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          inputPlaceholder="Enter your email"
          buttonText="Subscribe"
          termsText="We respect your privacy. Unsubscribe at any time."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "NBC Café",              items: [
                { label: "About Us", href: "#about" },
                { label: "Menu", href: "#menu" },
                { label: "Reviews", href: "#reviews" }
              ]
            },
            {
              title: "Contact",              items: [
                { label: "Phone: +91 63601 90874", href: "tel:+916360190874" },
                { label: "Location: Basavanagudi, Bangalore", href: "https://maps.google.com/?q=Nothing+Before+Coffee,+Basavanagudi,+Bangalore" },
                { label: "Hours: 7:30 AM - 11:30 PM", href: "#" }
              ]
            },
            {
              title: "Follow Us",              items: [
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Facebook", href: "https://facebook.com" },
                { label: "Twitter", href: "https://twitter.com" }
              ]
            }
          ]}
          copyrightText="© 2025 Nothing Before Coffee | All rights reserved"
        />
      </div>
    </ThemeProvider>
  );
}