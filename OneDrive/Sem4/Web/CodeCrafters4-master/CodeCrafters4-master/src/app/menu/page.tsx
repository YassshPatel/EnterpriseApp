"use client";

import React, { useEffect, useState } from "react";
import "aos/dist/aos.css";
import MenuCard from "@/common/MenuCard";
import Link from "next/link";

interface MenuItem {
  _id?: string;
  image: string;
  title: string;
  description: string;
  price: string;
}

export default function MenuPage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const AOS = require("aos");
      AOS.init({
        duration: 1000,
        once: true,
      });
    }
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      const res = await fetch("/api/menu");
      const data = await res.json();
      setMenuItems(data);
    } catch (error) {
      console.error("Failed to fetch menu:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-dark min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-dark-secondary to-dark py-20 pt-32">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1
            className="text-5xl md:text-6xl font-syne font-bold text-light mb-6"
            data-aos="fade-up"
          >
            Our Complete <span className="text-green-500">Menu</span>
          </h1>
          <p
            className="text-xl font-epilogue font-light text-light-secondary max-w-3xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Discover our full selection of delicious dishes, carefully crafted
            to satisfy every craving.
          </p>
        </div>
      </section>

      {/* Menu Items Section */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-light-secondary font-epilogue font-light text-lg">
                Loading menu...
              </p>
            </div>
          ) : menuItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-light-secondary font-epilogue font-light text-lg mb-4">
                No menu items available yet.
              </p>
              <p className="text-light-secondary font-epilogue font-light text-sm">
                Visit{" "}
                <Link
                  href="/admin/menu"
                  className="text-green-500 hover:underline"
                >
                  /admin/menu
                </Link>{" "}
                to add items.
              </p>
            </div>
          ) : (
            <>
              <div className="text-center mb-12" data-aos="fade-up">
                <h2 className="text-4xl font-syne font-bold text-light mb-4">
                  All Menu Items
                </h2>
                <p className="text-light-secondary font-epilogue font-light text-lg">
                  {menuItems.length} delicious dishes to choose from
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {menuItems.map((item, index) => (
                  <div
                    key={item._id}
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                  >
                    <MenuCard
                      image={item.image}
                      title={item.title}
                      description={item.description}
                      price={item.price}
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

