"use client";
import { useEffect, useState } from "react";
import { GetInTouchButton } from "../atoms/buttons";
import { useLanguage } from "@/contexts/LanguageContext";
import { FooterData } from "@/constant/en-id";

export default function FooterParalax() {
    const [showFooter, setShowFooter] = useState(false);
    const { lang, setLang } = useLanguage();
    const currentLang = lang === "id" || lang === "en" ? lang : "en";
    const {
        links = [],
        ready,
        contactUs,
        credential = []
    } = FooterData?.[currentLang] ?? FooterData.en;

    useEffect(() => {
        const onScroll = () => {
            const scrolledToBottom = window.innerHeight + window.scrollY >=document.body.offsetHeight;
            setShowFooter(scrolledToBottom);
        };
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    if (!showFooter) return null;
    return (
        <footer className="fixed bottom-0 w-full h-[100vh] bg-black z-0">
            <div className="caca-content-container justify-end md:justify-between h-[100vh] items-center flex flex-col px-[0.5rem] md:px-[0.35rem] py-[0.6rem]">
                <div className="w-full sm:mb-[1rem] md:mb-0 md:w-fit flex md:ml-auto">
                    <ul className="flex items-center">
                        {links.map((item,index)=>(
                            <li 
                                key={index} 
                                data-cursor="pointer" 
                                className="text-[1.2rem] sm:text-[0.4rem] md:text-[0.15rem] text-[#FFFFFF]"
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
                </div>
                <div className="flex flex-col mt-[1rem] relative">
                    <div className=" bg-[linear-gradient(to_right,transparent_0%,transparent_50%,#00000050_80%,#00000080_100%)] w-full absolute h-[10rem] sm:h-[5rem] md:h-[1.3rem]"/>
                    <span className="text-[1.4rem] sm:text-[0.65rem] md:text-[0.43rem] font-medium text-white">Let’s connect — I’d be happy to share more about my work and design journey.</span>
                    <div className="flex flex-col-reverse md:flex-row md:items-center mt-[3rem] sm:mt-[1rem] md:mt-[0.5rem]">
                        <GetInTouchButton text={"Get in Touch"}/>
                        <div className="pl-[1rem] sm:pl-0 flex items-center gap-[1rem] md:gap-[0.1rem] md:ml-[0.5rem] mb-[1rem] md:mb-0">
                            <div className="relative h-[1rem] w-[1rem] sm:w-[0.3rem] sm:h-[0.3rem] md:h-[0.1rem] md:w-[0.1rem]">
                                <div className="absolute inset-0 rounded-full bg-white animate-pop-fade"></div>
                                <div className="absolute left-1/2 top-1/2 h-[1rem] w-[1rem] sm:w-[0.3rem] sm:h-[0.3rem] md:h-[0.1rem] md:w-[0.1rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"></div>
                            </div>
                            <span className="text-[1.3rem] sm:text-[0.5rem] md:text-[0.2rem] font-semibold italic text-white">#ReadyForWork</span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row md:justify-between w-full">
                    <div className="flex justify-between flex-row md:flex-col py-[3rem] sm:py-[1rem] md:py-0 sm:my-0 border-b-[0.0001rem] md:border-0 border-[#646464]">
                        {credential.map((item,index) => (
                            <span data-cursor="pointer" key={index} className="text-[0.8rem] sm:text-[0.3rem] md:text-[0.15rem] text-[#FFFFFF]">{item.label}</span>
                        ))}
                    </div>
                    <div className="flex my-[2rem] sm:my-[1rem] md:my-0 flex-col items-center md:items-end md:self-end">
                        <span data-cursor="pointer" className="md:text-right text-[0.8rem] sm:text-[0.3rem] md:text-[0.15rem] text-[#FFFFFF]">&copy; 2025 - Carmella Corleone</span>
                        <span data-cursor="pointer"  className="text-[0.8rem] sm:text-[0.3rem] md:text-[0.15rem] text-[#FFFFFF]">Made with Matcha Lattes (120% sugar, less ice)</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
