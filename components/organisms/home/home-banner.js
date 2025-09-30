"use client"
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { MdOutlineContentCopy } from "react-icons/md";
import { useLanguage } from "@/contexts/LanguageContext";
import { HomeData } from "@/constant/en-id";

const EMAIL = "carmellacorleone@gmail.com";

export default function HomeBanner() {
    const { lang } = useLanguage();
    const currentLang = lang === "id" || lang === "en" ? lang : "en";
    const {
        toastCopy, selfIntroduction
    } = HomeData?.[currentLang] ?? HomeData.en;

    const [toast, setToast] = useState(false);
    const timerRef = useRef(null);

    const handleCopy = async () => {
        try {
          await navigator.clipboard.writeText(EMAIL);
          setToast(true);
          if (timerRef.current) clearTimeout(timerRef.current);
          timerRef.current = setTimeout(() => setToast(false), 3000);
        } catch (e) {
          console.error("Copy failed", e);
        }
    };

    useEffect(() => () => timerRef.current && clearTimeout(timerRef.current), []);
      
    return (
        <div className="relative caca-content-container mt-[4.5rem] md:mt-[0.87rem] px-[0.5rem] md:px-[0.35rem]">
            <div
                className={`
                    text-[0.2rem]
                    pointer-events-none fixed left-1/2 top-1 z-[9999] -translate-x-1/2 
                    px-[0.2rem] py-[0.1rem] rounded-full bg-black text-white text-sm font-medium animation-effect
                    ${toast ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`}
            >
                {toastCopy}!
            </div>
            <div className="flex mt-[6rem] md:mt-[1.4rem] md:flex-row flex-col-reverse">
                <div className="md:w-2/3 flex mt-[1.5rem] md:mt-0">
                    <span className="text-[4.5rem] sm:text-[2.5rem] md:text-[1.85rem] font-bold tracking-[-0.1rem] leading-[4.5rem] sm:leading-[2.5rem] md:leading-[1.8rem]">carmella corleone 𐙚</span>
                </div>
                <div className="md:w-1/3 flex md:justify-end">
                    <div className="relative w-[8rem] h-[8rem] md:w-[1.7rem] md:h-[1.7rem] rounded-full overflow-hidden">
                        <Image
                            src="/assets/profile.jpg"
                            alt="profile"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            fill
                            className="object-cover object-center"
                            priority
                        />
                    </div>
                </div>
            </div>
            <div className="flex w-full mt-[0.45rem]">
                <div
                    id="copy-email"
                    data-cursor="copy"
                    className="hidden md:flex items-center cursor-pointer"
                    onClick={handleCopy}
                >
                    <span className="text-[0.25rem] font-semibold">{EMAIL}</span>
                    <MdOutlineContentCopy className="text-[0.25rem] ml-[0.1rem]" />
                </div>
                <div className="md:w-[55%] flex ml-auto mt-[1rem]">
                    <span className="text-[1.5rem] sm:text-[1rem] md:text-[0.32rem] font-semibold text-justify md:indent-4 leading-[2rem] sm:leading-[1rem] md:leading-[0.4rem]">{selfIntroduction} ᯓ 🍵 ‧₊</span>
                </div>
            </div>
        </div>
    );
}