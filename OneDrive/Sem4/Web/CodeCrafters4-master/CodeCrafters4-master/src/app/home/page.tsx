'use client'

import {
	MainButton,
} from "@/common/Button";
import {
	HomeTitle,
	TnCPara
} from "@/common/Title";
import React, { useState, useEffect } from "react";
import "aos/dist/aos.css";
import MenuCard from "@/common/MenuCard";

interface MenuItem {
	_id?: string;
	image: string;
	title: string;
	description: string;
	price: string;
}

export default function Home() {
	const [isHoveredDiv1, setIsHoveredDiv1] = useState(false);
	const [isHoveredDiv2, setIsHoveredDiv2] = useState(false);
	const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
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

	const scrollToSection = (sectionId: string) => {
		const section = document.querySelector(sectionId);
		if (section) {
			section.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<>
			<div className="bg-dark-secondary pt-0 md:pt-[72px] lg:pt-[96px]" id="0"></div>

			<div className="bg-dark z-0">
				<div className="flex justify-center py-0 lg:py-16">
					<div className="mx-auto max-w-2xl md:max-w-2xl px-6 py-16 sm:px-6 sm:py-24 lg:max-w-8xl lg:px-8">
						<div className="items-center w-full sm:w-4/5 md:w-2/3 mx-auto">
							<div className="text-center lg:text-left">
								<div className="flex gap-4 text-14px bg-[#FFFFFF16] text-light w-fit py-2 px-5 rounded-full items-center justify-center mx-auto mb-6">
									<p>👋</p>
									<p>
										<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
											<path fill-rule="evenodd" d="M16.72 7.72a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 0 1 0 1.06l-3.75 3.75a.75.75 0 1 1-1.06-1.06l2.47-2.47H3a.75.75 0 0 1 0-1.5h16.19l-2.47-2.47a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" />
										</svg>
									</p>
									<p>Order</p>
									<p>
										<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
											<path fill-rule="evenodd" d="M16.72 7.72a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 0 1 0 1.06l-3.75 3.75a.75.75 0 1 1-1.06-1.06l2.47-2.47H3a.75.75 0 0 1 0-1.5h16.19l-2.47-2.47a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" />
										</svg>
									</p>
									<p>Enjoy</p>
									<p>
										<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
											<path fill-rule="evenodd" d="M16.72 7.72a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 0 1 0 1.06l-3.75 3.75a.75.75 0 1 1-1.06-1.06l2.47-2.47H3a.75.75 0 0 1 0-1.5h16.19l-2.47-2.47a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" />
										</svg>
									</p>
									<p>🚀</p>
								</div>
								<HomeTitle title={"Your favorite food, delivered"} blueTitle={"fast and fresh."} />
								<div className="mt-6 text-light-secondary font-light mx-auto text-center" data-aos="fade-up">
									<TnCPara title={"One design subscription, everything you need to scale your business."} size={"lg"} weight={"light"} lineheight={"8"} style={""} />
								</div>
								<div className="mt-10 text-center">
									<a href="/menu">
										<MainButton
											title={"Explore Menu"}
											disable={false}
											loading={false}
											onClick={function (): void {}}
										/>
									</a>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<section id="menu" className="bg-dark-secondary py-20">
				<div className="max-w-7xl mx-auto px-6 text-center">
					<h2 className="text-3xl md:text-4xl font-syne font-bold text-light mb-12">
						Our Popular <span className="text-green-500">Menu</span>
					</h2>
					{loading ? (
						<div className="text-light-secondary font-epilogue font-light py-12">Loading menu...</div>
					) : menuItems.length === 0 ? (
						<div className="text-light-secondary font-epilogue font-light py-12">
							<p>No menu items available yet.</p>
							<p className="text-sm mt-2">Visit <a href="/admin/menu" className="text-green-500 hover:underline">/admin/menu</a> to add items.</p>
						</div>
					) : (
						<>
							<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
								{menuItems.slice(0, 3).map((item) => (
									<MenuCard
										key={item._id}
										image={item.image}
										title={item.title}
										description={item.description}
										price={item.price}
									/>
								))}
							</div>
							{menuItems.length > 3 && (
								<div className="text-center mt-12">
									<a
										href="/menu"
										className="inline-block bg-green-600 text-white font-epilogue font-light px-8 py-3 rounded-lg hover:bg-green-700 transition"
									>
										View Full Menu ({menuItems.length} items)
									</a>
								</div>
							)}
						</>
					)}
				</div>
			</section>
		</>
	);
}


