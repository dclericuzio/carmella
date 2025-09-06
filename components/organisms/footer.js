"use client"
import Image from "next/image";
import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { FooterData } from "@/constant/en-id";
import Link from "next/link";

export default function Footer() {
    const { lang, setLang } = useLanguage();
    const currentLang = lang === "id" || lang === "en" ? lang : "en";
    const {
        links = [],
        links2 = [],
        credential = [],
        findUs,
        ready,
        social,
        related,
        contact,
        address,
        contactUs
    } = FooterData?.[currentLang] ?? FooterData.en;
    return (
        <div className="w-full bg-[#FFFFFF] dante-container relative">
            <Image
                src="/assets/footer-bg-pattern.png"
                alt="pattern"
                width={1200}
                height={500}
                className="w-full absolute pointer-events-none"
            />
            <div className="w-full h-full p-[1rem] md:p-[0.35rem] z-[1000]">
                <div className="border-[0.005rem] border-[#646464] w-full flex md:flex-row flex-col md:items-center p-[1.5rem] md:p-[0.5rem]">
                    {/* left */}
                    <div className="md:w-1/3 flex flex-col gap-[0.3rem]">
                        <Image
                            src="/assets/logo-full-black.png"
                            width={150}
                            height={100}
                            alt="logo"
                            className="w-[10rem] md:w-[2rem] block"
                        />
                        <span className="text-[1.5rem] md:text-[0.25rem] md:my-0 my-[1rem]">{ready}</span>
                        <Link href="/" className="flex">
                            <button className="text-[1rem] md:text-[0.15rem] border-[0.01rem] border-[#646464] hover:border-[#000000] px-[3rem] md:px-[0.4rem] py-[0.75rem] md:py-[0.1rem] cursor-pointer bg-transparent hover:bg-[#000000] text-[#646464] hover:text-white animation-effect">
                                {contactUs}
                            </button>
                        </Link>
                    </div>
                    {/* right */}
                    <div className="md:w-2/3 flex flex-row gap-[5rem] md:gap-[0.7rem] mt-[3rem] md:mt-0">
                        <div className="flex flex-col md:mt-0">
                            <span className="text-[0.8rem] md:text-[0.12rem] text-[#646464] hover:text-[#000000] font-medium animation-effect">{social}</span>
                            <ul className="flex flex-col gap-[1rem] md:gap-[0.15rem] mt-[0.5rem] md:mt-[0.2rem]">
                                {links.map((c, index) => (
                                     <li
                                        key={index}
                                        className={`text-[1.2rem] md:text-[0.15rem] text-[#646464] hover:text-[#000000] cursor-pointer`}
                                    >
                                        <Link href={c.href} onClick={() => setOpen(false)}>
                                            {c.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex flex-col md:mt-0">
                            <span className="text-[0.8rem] md:text-[0.12rem] text-[#646464] hover:text-[#000000] font-medium animation-effect">{related}</span>
                            <ul className="flex flex-col gap-[1rem] md:gap-[0.15rem] mt-[0.5rem] md:mt-[0.2rem]">
                                {links2.map((c, index) => (
                                     <li
                                        key={index}
                                        className={`text-[1.2rem] md:text-[0.15rem] text-[#646464] hover:text-[#000000] cursor-pointer`}
                                    >
                                        <Link href={c.href} onClick={() => setOpen(false)}>
                                            {c.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="hidden md:flex flex-col">
                            <span className="text-[0.12rem] text-[#646464] hover:text-[#000000] font-medium animation-effect">{contact}</span>
                            <ul className="flex flex-col gap-[0.15rem] mt-[0.2rem]">
                                {credential.map((c, index) => (
                                     <li
                                        key={index}
                                        className={`text-[0.15rem] text-[#646464] hover:text-[#000000] cursor-pointer`}
                                    >
                                        <Link href={c.href} onClick={() => setOpen(false)}>
                                            {c.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="hidden md:flex flex-col">
                            <span className="text-[0.12rem] text-[#646464] hover:text-[#000000] font-medium animation-effect">{findUs}</span>
                            <div className="flex flex-col mt-[0.2rem]">
                                {address.map((a) => (
                                    <span
                                        key={a}
                                        className="text-[0.15rem] text-[#646464] hover:text-[#000000] whitespace-pre-line"
                                    >
                                        {a}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="flex md:hidden flex-col mt-[3rem]">
                        <span className="text-[0.8rem] text-[#646464] hover:text-[#000000] font-medium animation-effect">{findUs}</span>
                        <ul className="flex flex-col gap-[0.3rem] md:gap-[0.15rem] mt-[0.5rem]">
                            {credential.map((c, index) => (
                                    <li
                                    key={index}
                                    className={`text-[0.8rem] text-[#646464] hover:text-[#000000] cursor-pointer`}
                                >
                                    <Link href={c.href} onClick={() => setOpen(false)}>
                                        {c.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="flex flex-col mt-[0.3rem]">
                            {address.map((a) => (
                                <span
                                    key={a}
                                    className="text-[0.8rem] text-[#646464] hover:text-[#000000] whitespace-pre-line"
                                >
                                    {a}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex justify-center items-center pb-[1rem] md:pb-[0.35rem]">
                <span className="text-[0.5rem] md:text-[0.12rem]">&copy; 2025 <span className="font-bold">Ahlikode</span> All rights reserved</span>
            </div>
        </div>
    );
}
