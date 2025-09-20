import React from 'react'
import Link from 'next/link'
import { Instagram, Linkedin, Tiktok, Youtube } from '@/assets/icons/icons';

const Footer = () => {

    const navLinks = [
        { name: "Akademiya", path: "#academy" },
        { name: "Üstünlüklər", path: "#advantages" },
        { name: "İxtisaslar", path: "#specialties" },
        { name: "Haqqımızda", path: "#aboutus" },
        { name: "FAQ", path: "#faq" },
    ];

    const social = [
        {
            name: 'Instagram',
            link: 'https://www.instagram.com/vionixacademy/',
            icon: Instagram
        },
        {
            name: 'Linkedin',
            link: 'https://www.linkedin.com/company/vionixacademy/',
            icon: Linkedin
        },
        {
            name: 'Tik-Tok',
            link: 'https://www.tiktok.com/@vionixacademy',
            icon: Tiktok
        },
        {
            name: 'Youtube',
            link: '',
            icon: Youtube
        },
    ]


    return (
        <footer className='font-mont border-y border-primary-violet1-500  pt-9'>
            <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-6">
                <div className="">
                    <h6 className="text-h6 tracking-h6 font-semibold mb-9">Naviqasiya</h6>
                    <nav>
                        <ul className='flex flex-col gap-3' >
                            {navLinks?.map((item, index) => (
                                <li key={'footernavigation' + index}>
                                    <Link className='text-body1 tracking-body1 hover:text-primary-violet1-800 transition-all duration-300' href={item.path}>
                                        {item.name}
                                    </Link></li>
                            ))}
                        </ul>
                    </nav>
                </div>
                <div className="">
                    <h6 className="text-h6 tracking-h6 font-semibold mb-9">Sosial Media</h6>
                    <ul className='flex flex-col gap-3'>
                        {social.map((item, index) => {
                            const Icon = item.icon
                            return (<li key={"footerSocial" + index} className='footericon group'>
                                <Link className='text-body1 tracking-body1 flex gap-2 group-hover:text-primary-violet1-800 transition-all duration-300' href={item.link}>
                                    <Icon /> {item.name}
                                </Link></li>)
                        })}
                    </ul>
                </div>
                <div className="">
                    <h6 className="text-h6 tracking-h6 font-semibold mb-9">Əlaqə</h6>
                    <ul className='flex flex-col gap-3'>
                        <li>
                            <Link className='text-body1 tracking-body1 flex gap-2 hover:text-primary-violet1-800 transition-all duration-300' href={'https://www.vionix.az/'}>
                                www.vionix.az
                            </Link>
                        </li>
                        <li>
                            <Link className='text-body1 tracking-body1 flex gap-2 hover:text-primary-violet1-800 transition-all duration-300' href={'https://maps.app.goo.gl/HhrEB7q3uLfeak3C8'}>
                                Sumqayıt şəhəri, 36-cı məhəllə Mərkəz plaza 9-cu mərtəbə
                            </Link>
                        </li>
                        <li>
                            <Link className='text-body1 tracking-body1 flex gap-2 hover:text-primary-violet1-800 transition-all duration-300' href={'tel:+994102347096'}>
                                +994102347096
                            </Link>
                        </li>
                    </ul>
                </div>
                <div className="">
                    <h6 className="text-h6 tracking-h6 font-semibold mb-9">Ünvan</h6>
                    <p className="text-body1 tracking-body1 mb-4 hover:text-primary-violet1-800">Sumqayıtda sizi gözləyirik – Gəl, Vionix ilə gələcəyini qur!</p>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1130.3101028305427!2d49.6688878!3d40.5870529!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4030971d8184f87d%3A0xd95822e16020e50e!2zTcmZcmvJmXogUGxhemE!5e1!3m2!1sen!2saz!4v1757492915477!5m2!1sen!2saz"
                        className='border-0 rounded-xl w-full' allowFullScreen={false} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                </div>
            </div>
            <div className="border-t border-primary-violet1-500 ">
                <p className="text-body2 tracking-body2 text-center p-4">
                    &copy; 2025 Vionix Academy. Bütün hüquqlar qorunur.
                </p>
            </div>
        </footer >
    )
}

export default Footer