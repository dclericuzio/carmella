"use client"
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { HomeData } from "@/constant/en-id";
import { ShowMoreButton } from "@/components/atoms/buttons";
import { Title } from "@/components/atoms/title";
import { useState, useEffect } from "react";

export default function HomePlayground() {
    const { lang } = useLanguage();
    const currentLang = lang === "id" || lang === "en" ? lang : "en";
    const {
        playground, seeMore
    } = HomeData?.[currentLang] ?? HomeData.en;

    const [listPlayground, setListPlayground] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch uploaded data from API
    useEffect(() => {
        async function fetchPlaygroundData() {
            try {
                setLoading(true);
                const res = await fetch("/api/posts");
                if (!res.ok) throw new Error("Failed to fetch works");
                const data = await res.json();
                
                // Transform the data to match the expected format, filter by isHome: true, and limit to 2 items
                const transformedData = (data.items || [])
                    .filter(item => item.isHome === true)
                    .slice(0, 2)
                    .map(item => ({
                        img: item.imageUrl,
                        title: item.title
                    }));
                
                setListPlayground(transformedData);
            } catch (err) {
                console.error("Error fetching playground data:", err);
                setError(err.message);
                // Fallback to default data if API fails
                setListPlayground([
                    {img: "/assets/work-3.jpg", title: "Fore Caster"},
                    {img: "/assets/work-1.jpg", title: "Sumi Matcha"},
                ]);
            } finally {
                setLoading(false);
            }
        }

        fetchPlaygroundData();
    }, []);
    return (
        <div className="flex flex-col caca-content-container px-[0.5rem] md:px-[0.35rem]">
            <div className="flex items-center justify-between md:my-0 my-[0.5rem]">
                <Title text={playground}/>
                <ShowMoreButton text={seeMore}/>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[1rem] sm:gap-[0.2rem] mt-[0.5rem]">
                {loading ? (
                    // Loading skeleton
                    Array.from({ length: 2 }).map((_, index) => (
                        <div
                            key={index}
                            className="relative w-full h-[24rem] sm:h-[13rem] md:h-[6rem] overflow-hidden bg-gray-200 animate-pulse"
                        >
                            <div className="w-full h-full bg-gray-300"></div>
                        </div>
                    ))
                ) : (
                    listPlayground.map((item) => (
                    <div
                        key={item.title}
                        data-cursor="pointer"
                        className="relative w-full h-[24rem] sm:h-[13rem] md:h-[6rem] overflow-hidden group"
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
                        <div className="flex absolute left-[2rem] sm:left-[0.5rem] bottom-[2rem] sm:bottom-[0.5rem] z-20">
                            <span 
                                className="text-white text-[1.8rem] sm:text-[1rem] md:text-[0.4rem] font-semibold
                                    md:opacity-0 translate-y-[0.15rem]
                                    animation-effect md:group-hover:opacity-100 md:group-hover:translate-y-0
                                "
                            >
                                {item.title}
                            </span>
                        </div>
                    </div>
                    ))
                )}
            </div>
        </div>
    );
}