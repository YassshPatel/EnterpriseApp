"use client";

import React, { useEffect, useState } from "react";
import "aos/dist/aos.css";

interface Founder {
  id: number;
  name: string;
  role: string;
  image: string;
  description: string;
}

const founders: Founder[] = [
  {
    id: 1,
    name: "Founder 1",
    role: "Co-Founder & CEO",
    image: "/images/founder1.jpg", // Update this path
    description: "Passionate about creating amazing food experiences",
  },
  {
    id: 2,
    name: "Founder 2",
    role: "Co-Founder & Head Chef",
    image: "/images/founder2.jpg", // Update this path
    description: "Culinary expert with years of experience",
  },
  {
    id: 3,
    name: "Founder 3",
    role: "Co-Founder & Operations",
    image: "/images/founder3.jpg", // Update this path
    description: "Ensuring smooth operations and customer satisfaction",
  },
];

export default function AboutPage() {
  const [counters, setCounters] = useState({
    customers: 0,
    orders: 0,
    years: 0,
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const AOS = require("aos");
      AOS.init({
        duration: 1000,
        once: true,
      });
    }

    // Animate counters
    const animateCounters = () => {
      const targets = {
        customers: 10000,
        orders: 50000,
        years: 5,
      };

      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;

      let currentStep = 0;

      const interval = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setCounters({
          customers: Math.floor(targets.customers * progress),
          orders: Math.floor(targets.orders * progress),
          years: Math.floor(targets.years * progress),
        });

        if (currentStep >= steps) {
          clearInterval(interval);
          setCounters(targets);
        }
      }, stepDuration);
    };

    // Start animation after a short delay
    const timer = setTimeout(animateCounters, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-dark min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-dark-secondary to-dark py-20 pt-32">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1
            className="text-5xl md:text-6xl font-syne font-bold text-light mb-6"
            data-aos="fade-up"
          >
            About <span className="text-green-500">Code Cafe</span>
          </h1>
          <p
            className="text-xl font-epilogue font-light text-light-secondary max-w-3xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Where great food meets great code. We're passionate about serving
            delicious meals and creating memorable experiences.
          </p>
        </div>
      </section>

      {/* About Code Cafe Section */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <h2 className="text-4xl font-syne font-bold text-light mb-6">
                Welcome to <span className="text-green-500">Code Cafe</span>
              </h2>
              <p className="text-light-secondary font-epilogue font-light text-lg mb-4 leading-relaxed">
                Code Cafe is more than just a restaurant - it's a place where
                technology enthusiasts and food lovers come together. We combine
                the best of both worlds: innovative culinary creations and a
                tech-forward dining experience.
              </p>
              <p className="text-light-secondary font-epilogue font-light text-lg mb-4 leading-relaxed">
                Our mission is to provide exceptional food quality, outstanding
                customer service, and a welcoming atmosphere where everyone can
                enjoy great meals while connecting with like-minded individuals.
              </p>
              <p className="text-light-secondary text-lg leading-relaxed">
                Whether you're a developer looking for a coding-friendly space,
                a foodie seeking unique flavors, or someone who simply loves good
                food, Code Cafe is the perfect place for you.
              </p>
            </div>
            <div
              className="bg-dark-secondary rounded-2xl p-8"
              data-aos="fade-left"
            >
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-green-500 rounded-lg p-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-6 h-6 text-white"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-syne font-semibold text-light mb-2">
                      Quality First
                    </h3>
                    <p className="text-light-secondary font-epilogue font-light">
                      We source the finest ingredients and prepare every dish
                      with care and attention to detail.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-green-500 rounded-lg p-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-6 h-6 text-white"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-syne font-semibold text-light mb-2">
                      Innovation
                    </h3>
                    <p className="text-light-secondary font-epilogue font-light">
                      We constantly innovate our menu and services to provide
                      the best experience for our customers.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-green-500 rounded-lg p-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-6 h-6 text-white"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-syne font-semibold text-light mb-2">
                      Community
                    </h3>
                    <p className="text-light-secondary font-epilogue font-light">
                      We foster a welcoming community where everyone feels at
                      home and can connect with others.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Started Section */}
      <section className="py-20 bg-dark-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-4xl font-syne font-bold text-light mb-4">
              How It <span className="text-green-500">Started</span>
            </h2>
            <p className="text-light-secondary font-epilogue font-light text-lg max-w-2xl mx-auto">
              The journey of Code Cafe began with a simple idea and a passion for
              great food.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div
              className="bg-dark rounded-2xl p-8 text-center"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="bg-green-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-syne font-bold text-white">1</span>
              </div>
              <h3 className="text-2xl font-syne font-semibold text-light mb-4">
                The Idea
              </h3>
              <p className="text-light-secondary font-epilogue font-light">
                Three friends, all passionate about food and technology, came
                together with a vision to create a unique cafe experience that
                combines the best of both worlds.
              </p>
            </div>

            <div
              className="bg-dark rounded-2xl p-8 text-center"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="bg-green-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-syne font-bold text-white">2</span>
              </div>
              <h3 className="text-2xl font-syne font-semibold text-light mb-4">
                The Journey
              </h3>
              <p className="text-light-secondary font-epilogue font-light">
                Through countless hours of planning, recipe testing, and
                building relationships with local suppliers, we turned our
                dream into reality.
              </p>
            </div>

            <div
              className="bg-dark rounded-2xl p-8 text-center"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="bg-green-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-syne font-bold text-white">3</span>
              </div>
              <h3 className="text-2xl font-syne font-semibold text-light mb-4">
                Today
              </h3>
              <p className="text-light-secondary font-epilogue font-light">
                Code Cafe has grown into a beloved community hub, serving
                thousands of satisfied customers and continuing to innovate
                every day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Counter Section */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-4xl font-syne font-bold text-light mb-4">
              Our <span className="text-green-500">Achievements</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div
              className="bg-dark-secondary rounded-2xl p-8 text-center"
              data-aos="zoom-in"
            >
              <div className="text-5xl font-syne font-bold text-green-500 mb-4">
                {counters.customers.toLocaleString()}+
              </div>
              <h3 className="text-xl font-syne font-semibold text-light">
                Happy Customers
              </h3>
            </div>

            <div
              className="bg-dark-secondary rounded-2xl p-8 text-center"
              data-aos="zoom-in"
              data-aos-delay="200"
            >
              <div className="text-5xl font-syne font-bold text-green-500 mb-4">
                {counters.orders.toLocaleString()}+
              </div>
              <h3 className="text-xl font-syne font-semibold text-light">
                Orders Delivered
              </h3>
            </div>

            <div
              className="bg-dark-secondary rounded-2xl p-8 text-center"
              data-aos="zoom-in"
              data-aos-delay="400"
            >
              <div className="text-5xl font-syne font-bold text-green-500 mb-4">
                {counters.years}+
              </div>
              <h3 className="text-xl font-syne font-semibold text-light">
                Years of Excellence
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-20 bg-dark-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-4xl font-syne font-bold text-light mb-4">
              Meet Our <span className="text-green-500">Founders</span>
            </h2>
            <p className="text-light-secondary font-epilogue font-light text-lg max-w-2xl mx-auto">
              The three passionate individuals who started Code Cafe and continue
              to drive our success.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {founders.map((founder, index) => (
              <div
                key={founder.id}
                className="bg-dark rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="relative h-64 bg-dark-secondary">
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback if image doesn't exist
                      e.currentTarget.style.display = "none";
                      e.currentTarget.parentElement!.innerHTML = `
                        <div class="w-full h-full flex items-center justify-center">
                          <div class="text-6xl text-green-500">👤</div>
                        </div>
                      `;
                    }}
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-2xl font-syne font-semibold text-light mb-2">
                    {founder.name}
                  </h3>
                  <p className="text-green-500 font-epilogue font-medium mb-4">
                    {founder.role}
                  </p>
                  <p className="text-light-secondary font-epilogue font-light">{founder.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

