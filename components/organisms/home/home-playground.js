"use client"
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { HomeData } from "@/constant/en-id";
import { ShowMoreButton } from "@/components/atoms/buttons";
import { Title } from "@/components/atoms/title";

export default function HomePlayground() {
    const { lang } = useLanguage();
    const currentLang = lang === "id" || lang === "en" ? lang : "en";
    const {
        playground, seeMore
    } = HomeData?.[currentLang] ?? HomeData.en;

    const listPlayground = [
        {img: "/assets/work-3.jpg", title: "Fore Caster"},
        {img: "/assets/work-1.jpg", title: "Sumi Matcha"},
    ]
    return (
        <div className="flex flex-col caca-content-container px-[0.5rem] md:px-[0.35rem]">
            <div className="flex items-center justify-between md:my-0 my-[0.5rem]">
                <Title text={playground}/>
                <ShowMoreButton text={seeMore}/>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[0.2rem] mt-[0.5rem]">
                {listPlayground.map((item) => (
                    <div
                        key={item.title}
                        data-cursor="pointer"
                        className="relative w-full h-[13rem] md:h-[6rem] overflow-hidden group"
                    >
                        <Image
                            alt={item.title}
                            src={item.img}
                            width={1000}
                            height={1000}
                            className="w-full h-full object-cover animation-effect group-hover:scale-110"
                        />
                        <div
                            className="absolute inset-0 z-10 bg-gradient-to-t from-[#00000050] to-transparent md:opacity-0 pointer-events-none animation-effect md:group-hover:opacity-100"
                        />
                        <div className="flex absolute left-[0.5rem] bottom-[0.5rem] z-20">
                            <span 
                                className="text-white text-[1rem] md:text-[0.4rem] font-semibold
                                    md:opacity-0 translate-y-[0.15rem]
                                    animation-effect md:group-hover:opacity-100 md:group-hover:translate-y-0
                                "
                            >
                                {item.title}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}