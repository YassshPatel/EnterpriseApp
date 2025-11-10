"use client";

import React, { useEffect } from "react";
import "aos/dist/aos.css";

export default function FranchisePage() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const AOS = require("aos");
      AOS.init({
        duration: 1000,
        once: true,
      });
    }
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
            Join Our <span className="text-green-500">Franchise</span>
          </h1>
          <p
            className="text-xl font-epilogue font-light text-light-secondary font-epilogue font-light max-w-3xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Become part of the Code Cafe family and bring our unique dining
            experience to your community.
          </p>
        </div>
      </section>

      {/* Why Franchise Section */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <h2 className="text-4xl font-syne font-bold text-light mb-6">
                Why Choose <span className="text-green-500">Code Cafe</span>?
              </h2>
              <p className="text-light-secondary font-epilogue font-light font-epilogue font-light text-lg mb-4 leading-relaxed">
                Code Cafe offers a unique franchise opportunity that combines
                innovative culinary experiences with a tech-forward approach to
                dining. We provide comprehensive support, proven business
                systems, and a strong brand presence.
              </p>
              <p className="text-light-secondary font-epilogue font-light font-epilogue font-light text-lg mb-4 leading-relaxed">
                Our franchise model is designed for success, with extensive
                training programs, marketing support, and ongoing operational
                assistance to help you build a thriving business.
              </p>
              <p className="text-light-secondary font-epilogue font-light font-epilogue font-light text-lg leading-relaxed">
                Join a growing network of successful franchise owners who are
                passionate about food, technology, and creating memorable
                experiences for their communities.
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
                      Proven Business Model
                    </h3>
                    <p className="text-light-secondary font-epilogue font-light">
                      Benefit from our tested and successful business systems
                      that have been refined over years of operation.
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
                        d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443a55.381 55.381 0 015.25 2.882V15"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-syne font-semibold text-light mb-2">
                      Comprehensive Training
                    </h3>
                    <p className="text-light-secondary font-epilogue font-light">
                      Receive extensive training on operations, management, and
                      customer service to ensure your success.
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
                        d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-syne font-semibold text-light mb-2">
                      Marketing Support
                    </h3>
                    <p className="text-light-secondary font-epilogue font-light">
                      Get access to professional marketing materials, campaigns,
                      and brand assets to help grow your business.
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
                      Ongoing Support
                    </h3>
                    <p className="text-light-secondary font-epilogue font-light">
                      Enjoy continuous support from our team with regular
                      check-ins, updates, and assistance whenever you need it.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Section */}
      <section className="py-20 bg-dark-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-4xl font-syne font-bold text-light mb-4">
              Investment <span className="text-green-500">Opportunities</span>
            </h2>
            <p className="text-light-secondary font-epilogue font-light font-epilogue font-light text-lg max-w-2xl mx-auto">
              We offer flexible franchise packages to suit different investment
              levels and market opportunities.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div
              className="bg-dark rounded-2xl p-8 text-center"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="bg-green-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-syne font-bold text-white">S</span>
              </div>
              <h3 className="text-2xl font-syne font-semibold text-light mb-4">
                Standard Package
              </h3>
              <p className="text-light-secondary font-epilogue font-light mb-6">
                Perfect for established markets with moderate competition.
                Includes full training and support.
              </p>
              <ul className="text-left text-light-secondary font-epilogue font-light space-y-2 mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Complete training program
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Marketing materials
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Ongoing support
                </li>
              </ul>
            </div>

            <div
              className="bg-dark rounded-2xl p-8 text-center border-2 border-green-500"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="bg-green-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-syne font-bold text-white">P</span>
              </div>
              <h3 className="text-2xl font-syne font-semibold text-light mb-4">
                Premium Package
              </h3>
              <p className="text-light-secondary font-epilogue font-light mb-6">
                Ideal for high-traffic locations and competitive markets. Enhanced
                support and exclusive benefits.
              </p>
              <ul className="text-left text-light-secondary font-epilogue font-light space-y-2 mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Everything in Standard
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Priority support
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Exclusive marketing campaigns
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Territory protection
                </li>
              </ul>
            </div>

            <div
              className="bg-dark rounded-2xl p-8 text-center"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="bg-green-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-syne font-bold text-white">M</span>
              </div>
              <h3 className="text-2xl font-syne font-semibold text-light mb-4">
                Master Franchise
              </h3>
              <p className="text-light-secondary font-epilogue font-light mb-6">
                For experienced operators looking to develop multiple locations
                in a specific region.
              </p>
              <ul className="text-left text-light-secondary font-epilogue font-light space-y-2 mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Multi-unit rights
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Regional exclusivity
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  Sub-franchising rights
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-4xl font-syne font-bold text-light mb-4">
              Franchise <span className="text-green-500">Requirements</span>
            </h2>
            <p className="text-light-secondary font-epilogue font-light font-epilogue font-light text-lg max-w-2xl mx-auto">
              We're looking for passionate individuals who share our vision and
              commitment to excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div
              className="bg-dark-secondary rounded-2xl p-6"
              data-aos="fade-right"
            >
              <h3 className="text-2xl font-syne font-semibold text-light mb-4">
                Financial Requirements
              </h3>
              <ul className="space-y-3 text-light-secondary font-epilogue font-light">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Minimum liquid capital: $100,000 - $300,000</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Total investment: $250,000 - $500,000</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Franchise fee: $35,000 - $50,000</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Ongoing royalty: 5-6% of gross sales</span>
                </li>
              </ul>
            </div>

            <div
              className="bg-dark-secondary rounded-2xl p-6"
              data-aos="fade-left"
            >
              <h3 className="text-2xl font-syne font-semibold text-light mb-4">
                Personal Qualities
              </h3>
              <ul className="space-y-3 text-light-secondary font-epilogue font-light">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Passion for food and hospitality</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Strong business acumen</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Excellent leadership skills</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Commitment to brand standards</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 mt-1">•</span>
                  <span>Community involvement mindset</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-secondary">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div data-aos="fade-up">
            <h2 className="text-4xl font-syne font-bold text-light mb-6">
              Ready to Get <span className="text-green-500">Started</span>?
            </h2>
            <p className="text-light-secondary font-epilogue font-light text-lg mb-8 max-w-2xl mx-auto">
              Take the first step towards owning your own Code Cafe franchise.
              Contact us today to learn more about this exciting opportunity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-green-600 text-white font-syne font-semibold px-8 py-4 rounded-lg hover:bg-green-700 transition text-lg">
                Request Information
              </button>
              <button className="bg-dark text-light font-syne font-semibold border-2 border-green-500 px-8 py-4 rounded-lg hover:bg-green-500 hover:text-white transition text-lg">
                Schedule a Call
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

