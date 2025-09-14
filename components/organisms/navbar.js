"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState, useRef } from "react";
import { CiMenuFries } from "react-icons/ci";
import { useLanguage } from "@/contexts/LanguageContext";
import { NavbarData } from "@/constant/en-id";

export default function Navbar() {
    const { lang, setLang } = useLanguage();
    const currentLang = lang === "id" || lang === "en" ? lang : "en";
    // language options
    const LANGUAGES = [
        { code: "en", label: "ENGLISH", img: "/assets/en.png" },
        { code: "id", label: "INDONESIAN", img: "/assets/id.png" },
    ];
    

    const {
        links = [],
        services = [],
        findUs,
        contactUs,
        credential,
        address,
    } = NavbarData?.[currentLang] ?? NavbarData.en;

    const [showLeftMenu, setShowLeftMenu] = useState(false);
    const leftMenuRef = useRef(null);

    const [show, setShow] = useState(true);
    const lastScrollY = useRef(0);

    const [open, setOpen] = useState(false);

    const handleLanguageSelect = (value) => {
        setLang(value);
        setOpen(false);
        setShowLeftMenu(false);
    };

    // Close mobile menu when viewport is md+ (>= 768px)
    useEffect(() => {
        const mq = window.matchMedia("(min-width: 768px)");
    
        const handleChange = (e) => {
        if (e.matches) setOpen(false); // hit md or above
        };
    
        // run once on mount (in case we load on md+)
        if (mq.matches) setOpen(false);
    
        // add/remove listener (support old Safari)
        if (mq.addEventListener) mq.addEventListener("change", handleChange);
        else mq.addListener(handleChange);
    
        return () => {
        if (mq.removeEventListener) mq.removeEventListener("change", handleChange);
        else mq.removeListener(handleChange);
        };
    }, []);

    useEffect(() => {
        if (open) {
            const prev = document.body.style.overflow;
            document.body.style.overflow = "hidden";
            return () => {
                document.body.style.overflow = prev;
            };
        }
    }, [open]);

    // Close on Esc
    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open]);

    // hide navbar when scrolling down
    useEffect(() => {
        const controlNavbar = () => {
            if (window.scrollY > lastScrollY.current) {
                setShow(false);
            } else {
                setShow(true);
            }
            lastScrollY.current = window.scrollY;
            setShowLeftMenu(false); // Close left menu when scrolling
        };

        window.addEventListener("scroll", controlNavbar);
        return () => {
            window.removeEventListener("scroll", controlNavbar);
        };
    }, []);

    // Handle clicking outside the left menu to close it
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                showLeftMenu &&
                leftMenuRef.current &&
                !leftMenuRef.current.contains(event.target)
            ) {
                setShowLeftMenu(false);
            }
        };

        if (showLeftMenu) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [showLeftMenu]);

    const LanguageSelector = () => (
        <div className="flex items-center gap-[2rem] md:gap-[0.3rem]">
            {LANGUAGES.map(({ code, label, img }) => (
                <button
                key={code}
                type="button"
                onClick={() => handleLanguageSelect(code)}
                className="group cursor-pointer select-none"
                aria-pressed={currentLang === code}
                >
                <div className="pb-[0.3rem] md:pb-[0.05rem] flex items-center gap-[0.5rem] md:gap-[0.05rem] animation-effect">
                    <Image
                    src={img}
                    alt={code}
                    width={15}
                    height={10}
                    className="w-[1.3rem] h-[0.8rem] md:w-[0.15rem] md:h-[0.1rem] shadow-xs shadow-gray-500"
                    />
                    <span className="text-[0.9rem] md:text-[0.12rem] text-[#646464] group-hover:text-[#000000] animation-effect">
                    {label}aa
                    </span>
                </div>
                <div
                    className={`${
                    currentLang === code ? "w-full" : "w-0"
                    } h-[0.11rem] md:h-[0.015rem] bg-[#646464] group-hover:bg-[#000000] animation-effect`}
                />
                </button>
            ))}
        </div>
    );

    const StripeDecorator = () => (
        <div className="flex mt-[2.5rem] md:mt-[0.3rem]">
            {Array(10)
                .fill(null)
                .map((_, index) => (
                    <Image
                        key={index}
                        width={10}
                        height={10}
                        src="./assets/border.svg"
                        alt="logo"
                        className="w-[0.9rem] h-[0.75rem] md:w-[0.12rem] md:h-[0.08rem]"
                    />
                ))}
        </div>
    )
  

    return (
        <>
            {/* menu phone */}
            <div className="md:hidden fixed inset-0">
                <div className={`absolute top-[4.5rem] left-0 right-0 w-full bg-[#FFFFFF] h-screen shadow-md animation-effect p-[1.4rem] md:p-[0.2rem] ${open ? "translate-x-0 " : "-translate-x-full"}`}>
                    <LanguageSelector/>
                    <StripeDecorator/>
                    <div className="w-full flex flex-col gap-[0.2rem] mt-[2.5rem]">
                        <ul className="flex flex-col gap-[1.25rem]">
                            {links.map((link, index) => {
                                return (
                                    <li
                                        key={index}
                                        className={`text-[1.25rem] text-[#646464]`}
                                    >
                                        <Link href={link.href} onClick={() => setOpen(false)}>
                                            {link.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                        <Link href="/" className="flex" onClick={() => setOpen(false)}>
                            <button className="mt-[1.25rem] text-[1.25rem] border-[0.1rem] border-[#646464] hover:border-[#000000] px-[3.25rem] py-[1rem] cursor-pointer bg-transparent hover:bg-[#000000] text-[#646464] hover:text-white animation-effect">
                                {contactUs}
                            </button>
                        </Link>
                        <span className="text-[0.8rem] text-[#646464] hover:text-[#000000] font-medium animation-effect mt-[2rem]">
                            {findUs}
                        </span>
                        <div className="flex flex-row gap-[2.5rem] mt-[1rem]">
                            {credential.map((c) => (
                                <span
                                    key={c}
                                    className="text-[0.8rem] text-[#646464] hover:text-[#000000] font-medium animation-effect"
                                >
                                    {c}
                                </span>
                            ))}
                        </div>
                        
                        <div className="flex flex-col mt-[1rem]">
                            {address.map((a) => (
                                <span
                                    key={a}
                                    className="text-[0.8rem] text-[#646464] hover:text-[#000000] font-medium animation-effect whitespace-pre-line"
                                >
                                    {a}
                                </span>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
            {/* left menu */}
            <div
                ref={leftMenuRef}
                className={`
                    z-[1000] hidden md:flex fixed top-0 left-0 w-1/3 h-screen bg-[#FFFFFF] shadow-md animation-effect ${showLeftMenu ? "translate-x-0" : "-translate-x-full"}
                `}
            >
                <div className="flex flex-col px-[0.7rem] py-[1.5rem]">
                    <LanguageSelector className=""/>
                    <StripeDecorator/>
                    <div className="flex flex-col gap-[0.15rem] mt-[0.3rem]">
                        {services.map((s) => (
                            <span
                                key={s}
                                className="whitespace-nowrap text-[0.3rem] text-[#646464] hover:text-[#000000] font-medium animation-effect"
                            >
                                {s}
                            </span>
                        ))}
                    </div>
                    <div className="flex flex-col mt-[0.3rem]">
                        {credential.map((c) => (
                            <span
                                key={c}
                                className="text-[0.1rem] text-[#646464] hover:text-[#000000] font-medium animation-effect"
                            >
                                {c}
                            </span>
                        ))}
                    </div>
                    <span className="text-[0.1rem] text-[#646464] hover:text-[#000000] font-medium animation-effect mt-[0.3rem]">
                        {findUs}
                    </span>
                    <div className="flex flex-col mt-[0.3rem]">
                        {address.map((a) => (
                            <span
                                key={a}
                                className="text-[0.1rem] text-[#646464] hover:text-[#000000] font-medium animation-effect whitespace-pre-line"
                            >
                                {a}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
            <nav
                className={`
                    fixed top-0 z-50 w-full bg-transparent backdrop-blur-xs py-[1.05rem] md:py-[0.15rem] 
                    animation-effect
                    ${show ? "translate-y-0" : "-translate-y-full"}
                `}
            >
                <div className="dante-container flex items-center my-[0.1rem] md:my-0 px-[1rem] md:px-[0.35rem] relative">
                    <div
                        className="border-[0.01rem] border-gray-300 hover:border-[#000000] rounded-full p-[0.15rem] cursor-pointer bg-transparent hover:bg-[#000000] text-[0.25rem] hover:text-white animation-effect hidden md:flex"
                        onClick={() => setShowLeftMenu(!showLeftMenu)}
                    >
                        <CiMenuFries />
                    </div>
                    <Image
                        src="/assets/logo-full-black.png"
                        width={150}
                        height={100}
                        alt="logo"
                        className="w-[1.3rem] ml-[0.3rem] md:block hidden"
                    />
                    {/* menu right */}
                    <div className="hidden md:flex flex-col ml-auto">
                        <div className="w-full flex items-center gap-[0.3rem]">
                            <ul className="flex items-center">
                                {links.map((link, index) => {
                                    return (
                                        <li
                                            key={index}
                                            className={`text-[0.15rem] text-[#646464] hover:text-[#000000]`}
                                        >
                                            <Link href={link.href}>
                                                {link.label}
                                            </Link>
                                            {index < links.length - 1 && (
                                                <span className="px-[0.3rem]">
                                                    /
                                                </span>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                            <Link href="/" className="flex">
                                <button className="text-[0.15rem] border-[0.01rem] border-[#646464] hover:border-[#000000] px-[0.4rem] py-[0.1rem] cursor-pointer bg-transparent hover:bg-[#000000] text-[#646464] hover:text-white animation-effect">
                                    {contactUs}
                                </button>
                            </Link>
                        </div>
                    </div>
                    <Link href="/" className="cursor-pointer md:hidden flex">
                        <Image
                            src="/assets/logo-simple-black.png"
                            width={60}
                            height={100}
                            alt="logo"
                            className="w-[1.8rem]"
                        />
                    </Link>

                    {/* hamburger */}
                    <div
                        className="flex ml-auto md:hidden group z-50 w-[2rem] h-[1.5rem] cursor-pointer flex-col justify-between items-center"
                        onClick={() => {setOpen(!open)}}
                    >
                        <span className={`h-[0.25rem] w-full cursor-pointer animation-effect bg-[#000] ${open ? "rotate-45 translate-y-[0.95rem]" : ""}`}/>
                        <span className={`h-[0.25rem] cursor-pointer animation-effect bg-[#000] ${open ? "w-0" : "w-full"}`}/>
                        <span className={`h-[0.25rem] w-full cursor-pointer animation-effect bg-[#000] ${open ? "-rotate-45 -translate-y-[0.3rem]" : ""}`}/>
                    </div>
                </div>
            </nav>
        </>
    );
}
