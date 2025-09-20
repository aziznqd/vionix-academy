"use client"

import Image from "next/image"
import logo from "@/../public/logo.png"
import Link from "next/link";
import { BurgerClasic } from "@/assets/icons/icons";
import {  useEffect, useRef, useState } from "react";

const Header = () => {

    const [isModalOpen, setIsModalOpen] = useState(true);

    const navLinks = [
        { name: "Akademiya", path: "#academy" },
        { name: "Üstünlüklər", path: "#advantages" },
        { name: "İxtisaslar", path: "#specialties" },
        { name: "Haqqımızda", path: "#aboutus" },
        { name: "FAQ", path: "#faq" },
    ];


    const modalRef = useRef<HTMLDivElement | null>(null);


    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                setIsModalOpen(true)
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <>
            <header ref={modalRef} className="fixed w-full top-7 z-50">
                <div className="container">
                    <div className={`header-inner  bg-white  ${isModalOpen ? 'rounded-[30px]' : 'rounded-[30px]'} transition-all duration-300`} >
                        <div className="flex items-center justify-between py-1 px-4 lg:px-3">
                            <div className="logo h-14 lg:h-[74px]">
                                <Image src={logo} alt="Vionix"
                                    className="h-full w-full object-contain "
                                />
                            </div>
                            <div className="navigation font-mont hidden lg:flex items-center space-x-24 ">
                                <nav className="p-2">
                                    <ul className="flex space-x-[50px]">
                                        {navLinks.map((link) => (
                                            <li key={link.name}>
                                                <Link href={link.path} className="text-body2 tracking-body2 xl:text-body1 xl:tracking-body1 font-medium hover:text-primary-violet1-500 transition-all duration-300">
                                                    {link.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </nav>
                                <Link href={'https://forms.gle/bPK14ufxumqPxt637'}  className="primarybtn font-mont text-body2 tracking-body2 xl:text-body1 xl:tracking-body1
                             font-medium py-3 px-9 rounded-[50px]">
                                    Əlaqə
                                </Link>
                            </div>
                            <div onClick={() => { setIsModalOpen((prev) =>(!prev)); console.log(isModalOpen) }} className="lg:hidden cursor-pointer">
                                <BurgerClasic isOpen={!isModalOpen} />
                            </div>
                        </div>
                        <div  className={`${isModalOpen ? 'max-h-0' : 'max-h-150'} overflow-hidden transition-all duration-300`}>
                            <div className="">
                                <nav className="py-4 px-4">
                                    <ul className="flex flex-col space-y-3">
                                        {navLinks.map((link) => (
                                            <li
                                                onClick={() => { setIsModalOpen(true) }}
                                                key={link.name}>
                                                <Link href={link.path}

                                                    className="text-body1 tracking-body1 font-semibold font-mont hover:text-primary-violet1-500">
                                                    {link.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </nav>

                            </div>
                        </div>
                    </div>
                </div>
            </header>
            {/* <Modal
                state={isModalOpen}
                closefunc={useCallback(() => { setIsModalOpen(false) }, [])}
                className="!p-4 !max-w-[343px] !rounded-[50px]"
            >
                
            </Modal> */}
        </>
    )
}

export default Header