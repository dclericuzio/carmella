"use client"
import Image from "next/image";
import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { FooterData } from "@/constant/en-id";
import Link from "next/link";
import { ShowMoreButton } from "../atoms/buttons";

export default function Footer() {
    const { lang, setLang } = useLanguage();
    const currentLang = lang === "id" || lang === "en" ? lang : "en";
    const {
        links = [],
        ready,
        contactUs,
        credential = []
    } = FooterData?.[currentLang] ?? FooterData.en;
    return (
        <div className="w-full bg-[#FFFFFF] caca-container">
            <div className="w-full h-full p-[1rem] md:p-[0.35rem]">
                <div className="border-[0.0025rem] border-[#64646450] w-full flex md:flex-row flex-col md:items-center p-[1.5rem] md:p-[0.5rem]">
                    {/* left */}
                    <div className="md:w-1/2 flex flex-col gap-[0.1rem]">
                        <span className="text-[1.5rem] md:text-[0.32rem] font-semibold md:my-0 my-[1rem]">{ready}</span>
                        <div className="flex items-center gap-[0.1rem]">
                            <div className="relative h-[0.175rem] w-[0.175rem] rounded-full bg-black animate-pop-fade">
                                <div className="absolute left-1/2 top-1/2 h-[0.075rem] w-[0.075rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"/>
                            </div>
                            <span className="text-[1.5rem] md:text-[0.2rem] font-semibold italic">#ReadyForWork</span>
                        </div>
                        <div className="flex">
                            <ShowMoreButton text={contactUs}/>
                        </div>
                    </div>
                    {/* mid */}
                    <div className="md:w-1/2 flex flex-col gap-[0.2rem]">
                        <ul className="flex items-center">
                            {links.map((item,index)=>(
                                <li 
                                    key={index} 
                                    data-cursor="pointer" 
                                    className="text-[0.2rem] text-[#646464] hover:text-black"
                                >
                                    {item.label}
                                    {index < links.length - 1 && (
                                        <span className="px-[0.3rem]">
                                            /
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ul>
                        <span className="text-[0.32rem] font-semibold leading-[0.3rem]">Let’s connect — I’d be happy to share more about my work and design journey.</span>
                        <div className="flex items-center gap-[0.2rem]">
                            {credential.map((item,index) => (
                                <span data-cursor="pointer"  key={index} className="text-[0.15rem] text-[#646464] hover:text-[#000000]">{item.label}</span>
                            ))}
                        </div>
                    </div>
                </div>
                </div>
            <div className="flex justify-center items-center pb-[1rem] md:pb-[0.35rem]">
                <span className="text-[0.5rem] text-[#646464] hover:text-[#000000] md:text-[0.12rem]">&copy; 2025 <span className="font-bold">Carmella Corleone</span> All rights reserved</span>
            </div>
        </div>
    );
}
