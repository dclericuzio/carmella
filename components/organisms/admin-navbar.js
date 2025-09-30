"use client";
import { FaArrowLeft } from "react-icons/fa";
import { AiOutlineGlobal } from "react-icons/ai";
import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAdmin } from "@/contexts/AdminContext";

export default function AdminNavbar() {
    const { isOpen, setIsOpen } = useAdmin();
    const pathname = usePathname();

    // Lock page scroll when menu is open (like your reference)
    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "auto";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);

    const menuItems = [
        { name: "Works", href: "/admin/works", icon: "🧬" },
        // { name: "Test", href: "/admin/test", icon: "💩" },
    ];

    return (
        <>
            {/* Top bar toggle (mobile / small screens) */}
            <div
                onClick={() => setIsOpen((v) => !v)}
                className={`${isOpen ? "" : ""} z-[200] sm:hidden block rotate-180 absolute cursor-pointer mt-[15px] ml-[21px] `}>
                <FaArrowLeft
                    className={`text-[14px] ${
                        isOpen ? "rotate-180" : "rotate-0"
                    }`}
                />
            </div>

            {/* Aside / Sidebar */}
            <aside
                className={`
                    fixed top-0 left-0 z-[100] h-screen ${
                        isOpen ? "w-fit" : "w-[180px]"
                    } bg-white shadow-lg border-r
                    py-[10px] flex flex-col
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                    sm:translate-x-0
                `}
            >
                {/* Header */}
                <div className="flex items-center justify-between pb-[10px] border-b w-full px-[10px]">
                    <Link href="/admin/works" className={`${
                                isOpen
                                    ? "opacity-0 w-0"
                                    : "opacity-100 overflow-hidden"
                            }`}>
                        <span
                            className='text-[14px] font-semibold text-gray-900 whitespace-nowrap'
                        >
                            CMS Dashboard
                        </span>
                    </Link>
                    <div
                        onClick={() => setIsOpen((v) => !v)}
                        className={`${
                            isOpen ? "w-full justify-center flex" : ""
                        } cursor-pointer`}
                    >
                        <FaArrowLeft
                            className={`sm:block hidden text-[14px] ${
                                isOpen ? "rotate-180" : "rotate-0"
                            }`}
                        />
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-[10px]">
                    <ul className="space-y-[10px]">
                        {menuItems.map((item) => {
                            const active = pathname === item.href;
                            return (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        onClick={() => setIsOpen(v => !v)}
                                        className={`
                                            flex items-center px-[10px] py-[10px] rounded-[4px]
                                        ${
                                            active
                                                ? "bg-blue-50 text-blue-700"
                                                : "text-gray-700 hover:bg-gray-100" 
                                        }
                                        ${isOpen ? "justify-center" : "gap-[10px]"}
                                        `}
                                    >
                                        <span className="text-[16px]">
                                            {item.icon}
                                        </span>
                                        <span className={`${isOpen ? "opacity-0 w-0" : "opacity-100 overflow-hidden"} font-semibold whitespace-nowrap text-[14px]`}>
                                            {item.name}
                                        </span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Footer */}
                <div className="pt-[10px] border-t">
                    <Link
                        href="/"
                        className="cursor-pointer text-[20px] text-gray-600 hover:text-gray-900 flex items-center justify-center"
                        onClick={() => setIsOpen(false)}
                    >
                        <AiOutlineGlobal/>
                    </Link>
                </div>
            </aside>
        </>
    );
}
