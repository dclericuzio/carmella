"use client"
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { HomeData } from "@/constant/en-id";
import { ShowMoreButton } from "@/components/atoms/buttons";
import { Title } from "@/components/atoms/title";

export default function HomeAbout() {
    const { lang } = useLanguage();
    const currentLang = lang === "id" || lang === "en" ? lang : "en";
    const {
        aboutMe, seeMore, aboutMeDesc, aboutMeSubDesc
    } = HomeData?.[currentLang] ?? HomeData.en;

    return (
        <div className="flex flex-col caca-content-container px-[0.5rem] md:px-[0.35rem] pb-[1rem]">
            <div className="flex items-center justify-between md:my-0 my-[0.5rem]">
                <Title text={aboutMe}/>
                <ShowMoreButton text={seeMore}/>
            </div>
            <span className="md:w-[7.2rem] mt-[0.5rem] text-[1.5rem] sm:text-[1rem] md:text-[0.43rem] font-semibold leading-[2rem] sm:leading-[1rem] md:leading-[0.45rem]">{aboutMeDesc}</span>
            <div className="flex md:flex-row flex-col items-center justify-center mt-[0.5rem]">
                <Image 
                    src="/assets/matcha.jpg"
                    alt="matcha"
                    width={1000}
                    height={1000}
                    className="md:w-[5.5rem] my-[1rem] md:my-0"
                />
                <span className="md:w-[3rem] md:ml-[0.7rem] text-[1rem] sm:text-[0.6rem] md:text-[0.18rem] leading-[1.5rem] sm:leading-[0.75rem] md:leading-[0.225rem] font-semibold whitespace-pre-line text-justify">{aboutMeSubDesc}</span>
            </div>
        </div>
    );
}