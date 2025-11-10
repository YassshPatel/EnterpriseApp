"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { Disclosure, Menu, Transition } from "@headlessui/react";
import { Bars3Icon, BellIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { LightButton, MainButton, NavButton } from "@/common/Button";
import Link from "next/link";


const serviceTab = [
  {
    id: 0,
    tabName: "",
    icon:<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
    <path fill-rule="evenodd" d="M9 4.5a.75.75 0 0 1 .721.544l.813 2.846a3.75 3.75 0 0 0 2.576 2.576l2.846.813a.75.75 0 0 1 0 1.442l-2.846.813a3.75 3.75 0 0 0-2.576 2.576l-.813 2.846a.75.75 0 0 1-1.442 0l-.813-2.846a3.75 3.75 0 0 0-2.576-2.576l-2.846-.813a.75.75 0 0 1 0-1.442l2.846-.813A3.75 3.75 0 0 0 7.466 7.89l.813-2.846A.75.75 0 0 1 9 4.5ZM18 1.5a.75.75 0 0 1 .728.568l.258 1.036c.236.94.97 1.674 1.91 1.91l1.036.258a.75.75 0 0 1 0 1.456l-1.036.258c-.94.236-1.674.97-1.91 1.91l-.258 1.036a.75.75 0 0 1-1.456 0l-.258-1.036a2.625 2.625 0 0 0-1.91-1.91l-1.036-.258a.75.75 0 0 1 0-1.456l1.036-.258a2.625 2.625 0 0 0 1.91-1.91l.258-1.036A.75.75 0 0 1 18 1.5ZM16.5 15a.75.75 0 0 1 .712.513l.394 1.183c.15.447.5.799.948.948l1.183.395a.75.75 0 0 1 0 1.422l-1.183.395c-.447.15-.799.5-.948.948l-.395 1.183a.75.75 0 0 1-1.422 0l-.395-1.183a1.5 1.5 0 0 0-.948-.948l-1.183-.395a.75.75 0 0 1 0-1.422l1.183-.395c.447-.15.799-.5.948-.948l.395-1.183A.75.75 0 0 1 16.5 15Z" clip-rule="evenodd" />
  </svg>,

  },
  {
    id: 2,
    tabName: "Franchise",
    icon:<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-4 h-4">
    <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
  </svg>

  },
  {
    id: 3,
    tabName: "Menu",
    icon:<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-4 h-4">
    <path stroke-linecap="round" stroke-linejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
  </svg>,

  },
  {
    id: 5,
    tabName: "About us",
    icon:<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-4 h-4">
    <path stroke-linecap="round" stroke-linejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
  </svg>

  },
]

export default function NavBar() {


  function openService(tabsName: any) {
    setActiveService(tabsName);
  }

  const [activeSection, setActiveSection] = useState(1);


  const serviceTabRef = useRef([]);

  const [activeService, setActiveService] = useState<number>(1);

  return (
    <>
      <Disclosure as="nav" className="max-lg:absolute max-lg:w-full z-50 fixed">
        {({ open }) => (
          <>
            <div className="px-4 py-4 md:px-6 lg:px-16 fixed z-10 left-0 right-0 bottom-auto bg-dark">
              <div className="flex justify-between">
                {/* <div className="flex items-center sm:gap-x-8 lg:gap-x-12">
                  <div className=" flex items-center">
                    <Image
                      src="/imgs/eye2.gif"
                      alt="Your Company"
                      width="60"
                      height="60"
                    />
                  </div>
                </div> */}

                <div className="hidden xl:flex justify-center text-light rounded-full p-2 items-center">

                  {serviceTab.map((name, index) => {
                    let href = `#${name.id}`;
                    if (name.tabName === "About us") {
                      href = "/about";
                    } else if (name.tabName === "Franchise") {
                      href = "/franchise";
                    } else if (name.tabName === "") {
                      href = "/";
                    }
                    return (
                      <Link
                        href={href}
                        onClick={() => openService(name.id)}
                        className={`font-nunito text-14px inline-flex items-center leading-6 hover:bg-dark px-4 py-2 rounded-full hover:text-primary leading-24px ${
                          activeService == name.id
                            ? "text-primary"
                            : "text-light"
                        }
                    ${activeSection === name.id ? "active" : ""}
                    `}
                      >
                        <div className="flex items-center gap-2">
                          <div className="">{name.icon}</div>
                          <div>{name.tabName}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                <div className="hidden xl:flex items-center sm:gap-x-8 lg:gap-x-12 font-nunito">
                  <div className="flex items-center gap-4">
                    <Link
                      href="#faqs"
                      className="text-14px inline-flex items-center leading-6 p-2 rounded-lg text-white leading-24px hover:cursor-pointer bg-dark-secondary hover:bg-[#444444]"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        className="w-5 h-5"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                        />
                      </svg>
                    </Link>
                    <LightButton
                      title={
                        <>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            className="w-5 h-5"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                            />
                          </svg>{" "}
                          Coming Soon
                        </>
                      }
                    />
                    <LightButton title={<>Let's Talk</>} />
                  </div>
                </div>

                <div className="-mr-2 flex items-center xl:hidden">
                  {/* Mobile menu button */}
                  <Disclosure.Button className="relative inline-flex items-center justify-center rounded-md p-2 text-light focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary">
                    <span className="absolute -inset-0.5" />
                    <span className="sr-only">Open main menu</span>
                    {open ? (
                      <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                    ) : (
                      <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                    )}
                  </Disclosure.Button>
                </div>
              </div>
            </div>

            <Disclosure.Panel className="w-full xl:hidden">
              <div className="fixed space-y-1 pb-3 w-screen h-screen bg-dark-secondary-bg text-light-secondary">
                {/* Current: "bg-indigo-50 border-indigo-500 text-indigo-700", Default: "border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700" */}

                <div className="flex flex-col mt-[100px] justify-center text-light rounded-full ml-10">
                  {/* Current: "border-indigo-500 text-gray-900", Default: "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700" */}

                  {serviceTab.map((name, index) => {
                    // console.log("id--->>>",name.id);
                    let href = `#${name.id}`;
                    if (name.tabName === "About us") {
                      href = "/about";
                    } else if (name.tabName === "Franchise") {
                      href = "/franchise";
                    } else if (name.tabName === "Menu") {
                      href = "/menu";
                    } else if (name.tabName === "Menu") {
                      href = "/menu";
                    }
                    return (
                      <Link
                        href={href}
                        onClick={() => openService(name.id)}
                        className={`font-nunito text-14px inline-flex items-center leading-6 hover:bg-dark px-4 py-2 rounded-full hover:text-primary leading-24px ${
                          activeService == name.id
                            ? "text-primary"
                            : "text-light"
                        }
                    ${activeSection === name.id ? "active" : ""}
                    `}
                      >
                        <div className="flex items-center gap-2">
                          <div className="">{name.icon}</div>
                          <div>{name.tabName}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
                {/* <Disclosure.Button
                  as="a"
                  href="#"
                  className="block py-2 px-4 text-base "
                >
                  Log In
                </Disclosure.Button> */}

                <div className="border-t border-[#11111132] pb-3 pt-4">
                  <div className="flex items-center gap-4 ml-10 mb-6">
                    <p className="text-14px inline-flex items-center leading-6 p-2 rounded-lg text-white leading-24px hover:cursor-pointer bg-dark-secondary hover:bg-[#444444]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        className="w-5 h-5"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                        />
                      </svg>
                    </p>
                    <LightButton
                      title={
                        <>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            className="w-5 h-5"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                            />
                          </svg>{" "}
                          Coming Soon
                        </>
                      }
                    />
                    <LightButton title={<>Let's Talk</>} />
                  </div>
                  <div className="flex my-2 mx-10 pl-0.5 gap-x-4">
                    <MainButton title="Let's Talk" />
                  </div>
                </div>
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
    </>
  );
}

