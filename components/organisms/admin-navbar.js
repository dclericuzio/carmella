"use client";
import { FaArrowLeft, FaUser } from "react-icons/fa";
import { AiOutlineGlobal } from "react-icons/ai";
import { FiLogOut } from "react-icons/fi";
import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAdmin } from "@/contexts/AdminContext";

export default function AdminNavbar() {
    const { isOpen, setIsOpen, user, logout } = useAdmin();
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
                    } animation-effect`}
                />
            </div>

            {/* Aside / Sidebar */}
            <aside
                className={`
                    fixed top-0 left-0 z-[100] h-screen ${
                        isOpen ? "w-[60px]" : "w-[180px]"
                    } bg-white shadow-lg border-r
                    py-[10px] flex flex-col
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                    sm:translate-x-0
                    animation-effect
                `}
            >
                {/* Header */}
                <div className="flex items-center justify-between pb-[10px] border-b w-full px-[10px]">
                    <Link href="/admin/works" className={`${
                                isOpen
                                    ? "opacity-0 w-0"
                                    : "opacity-100 overflow-hidden"
                            } animation-effect`}>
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
                            } animation-effect`}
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
                                        ${isOpen ? "justify-center" : "gap-[10px]"} animation-effect
                                        `}
                                    >
                                        <span className="text-[16px]">
                                            {item.icon}
                                        </span>
                                        <span className={`${isOpen ? "opacity-0 w-0" : "opacity-100 overflow-hidden"} font-semibold whitespace-nowrap text-[14px] animation-effect`}>
                                            {item.name}
                                        </span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* User Info & Actions */}
                <div className="p-[10px] border-t">
                    {/* User Info */}
                    {user && (
                        <div className={`px-[10px] py-[5px] ${isOpen ? "text-center" : ""}`}>
                            <div className={`text-[12px] whitespace-nowrap text-gray-500 ${isOpen ? "opacity-0 w-0" : "opacity-100 overflow-hidden"} animation-effect`}>
                                Logged in as
                            </div>
                            <div className={`py-[10px] rounded-[4px] cursor-pointer text-gray-600 flex items-center ${isOpen ? "justify-center" : "justify-start gap-[10px]"} animation-effect`}>
                                <FaUser className="text-[20px] shrink-0" />
                                <span className={`${isOpen ? "opacity-0 w-0" : "opacity-100 overflow-hidden"} font-semibold whitespace-nowrap text-[14px] animation-effect`}>
                                    Admin
                                </span>
                            </div>
                        </div>
                    )}
                    
                    {/* Actions */}
                    <div className="flex flex-col">
                        <Link
                            href="/"
                            className={`px-[10px] py-[10px] cursor-pointer text-gray-600 hover:text-blue-600 flex items-center ${isOpen ? "justify-center" : "justify-start gap-[10px]"} animation-effect`}
                            onClick={() => setIsOpen(false)}
                        >
                            <AiOutlineGlobal className="text-[20px] shrink-0"/>
                            <span className={`${isOpen ? "opacity-0 w-0" : "opacity-100 overflow-hidden"} font-semibold whitespace-nowrap text-[14px] animation-effect`}>
                                Website
                            </span>
                        </Link>
                        
                        <button
                            onClick={logout}
                            className={`px-[10px] py-[10px] rounded-[4px] cursor-pointer text-gray-600 hover:text-red-600 flex items-center ${isOpen ? "justify-center" : "justify-start gap-[10px]"} animation-effect`}
                            title="Logout"
                        >
                            <FiLogOut className="text-[20px] shrink-0"/>
                            <span className={`${isOpen ? "opacity-0 w-0" : "opacity-100 overflow-hidden"} font-semibold whitespace-nowrap text-[14px] animation-effect`}>
                                Logout
                            </span>
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}
