"use client";

import { FaqButton } from "@/common/Button";
import {
  H2Title,
  HomeSecondaryTitle,
  ParaAns,
  ParaFaq,
  ParaFoot,
} from "@/common/Title";
import Link from "next/link";
import { useEffect, useState } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';

import FB from "../../public/imgs/Social Media/Facebook.png";
import Insta from "../../public/imgs/Social Media/Instagram.png";
import Linkdin from "../../public/imgs/Social Media/Linkedin.png";
import Diamond from "../../public/imgs/diamond.gif";

import Image from "next/image";



export default function Footer() {

  const faqData = [
    [
      "Why wouldn't I just hire a full-time mobile app developer?",
      "That's a valid consideration! Hiring a full-time senior mobile app developer can be a significant investment, often exceeding $100,000 annually, plus benefits. Moreover, the demand for top-tier developers is high, and they may not be readily available. Additionally, app development typically involves cycles of intense activity followed by periods of maintenance, which may not necessitate full-time employment,leading to underutilization of in-house resources. With our subscription model, you gain the flexibility to scale your development capacity to match your project's needs. You can activate, pause, or adjust your subscription to align with your workload, ensuring optimal financial efficiency. This approach offers you access to a diverse pool of specialized talents, ready to tackle a variety of development challenges without the commitment and overhead of a full-time hire. It's about having the right expertise at the right time, without the long-term financial commitment."
    ],

    [
      "How soon will I see progress on my mobile app development?",
      "For most projects, you'll start to see your app come to life within a couple of weeks. The timeframe can vary based on the complexity of your app and the specific features you need. We are committed to maintaining a balance between speed and attention to detail, ensuring timely progress without sacrificing the high-quality outcome you expect."
    ],
  ];

  const [show, setShow] = useState(Array(faqData.length).fill(false));
  const [logo, setLogo] = useState(Array(faqData.length).fill("/imgs/plus.svg"));

  const handleClick = (index: number) => {
    console.log("index", index);

    const newShow = Array(faqData.length).fill(false);
    let newLogo = Array(faqData.length).fill("/imgs/Plus.svg");

    if (!show[index]) {
      newShow[index] = !newShow[index];
      newLogo[index] = "/imgs/Minus.svg";
    }

    setShow(newShow);
    setLogo(newLogo);
  };

  return (
    <>
      <div className="flex justify-center items-center" id="faqs">
        
      </div>


      <div className="flex justify-center items-center bg-black text-white py-28 max-xl:px-8">
        <div className="container max-w-[1440px]">
          

          <div className="mx-auto max-w-2xl md:max-w-2xl px-6 sm:px-6 lg:max-w-7xl lg:px-8 mt-20 grid grid-cols-1 sm:grid-cols-2 gap-10">
            <div>
              <div className="gap-x-8">
                <h2 className="text-[32px] font-syne font-bold">
                  Code Cafe
                </h2>
                <p className="text-sm font-light w-[240px]">
                  Team is headquartered in Gujarat, India.
                </p>
              </div>
            </div>

            <div>
              <div className="flex gap-x-20 min-[890px]:gap-x-16">
                <div>
                  <ul className="space-y-4">
                    <li>
                      <Link href={"#work"}>Popular Dishes</Link>
                    </li>
                    <li>
                      <Link href={"#pricing"}>Menu</Link>
                    </li>
                    <li>
                      <Link href={"#"}>Contact</Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <ul className="space-y-4">
                    {/* <li><Link href={"#"}>Client login</Link></li> */}
                    <li>
                      <Link href={"/"}>Get Started</Link>
                    </li>
                    <li>
                      <Link href={"/terms"}>Terms & Conditions</Link>
                    </li>
                    <li>
                      <Link href={"/policy"}>Privacy Policy</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#268B6B] to-[#68C87B] w-full h-5"></div>

    </>
  );
}
