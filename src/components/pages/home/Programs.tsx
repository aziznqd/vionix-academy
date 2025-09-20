import React from 'react'
import { BackendIcon, Book2Broken, DataAnalIcon, DigmarketIcon, FrontendIcon, GraficDesignIcon } from "@/assets/icons/icons";
import Link from "next/link";

const Programs = () => {
    const programs = [
        {
            "id": 1,
            "title": "UX/UI Dizayn",
            "desc": "İstifadəçi təcrübəsini və interfeys dizaynını peşəkar, yaradıcı və innovativ səviyyədə inkişaf etdirin.",
            "formlink": "https://forms.gle/bPK14ufxumqPxt637",
            "icon": <Book2Broken />
        },
        {
            "id": 2,
            "title": "Front-End",
            "desc": "Müasir texnologiyalarla funksional və istifadəçi yönümlü veb interfeyslərin hazırlanmasını öyrənin.",
            "formlink": "https://forms.gle/bPK14ufxumqPxt637",
            "icon": <FrontendIcon />
        },
        {
            "id": 3,
            "title": "Back-End",
            "desc": "Server tərəfi proqramlaşdırma və verilənlər bazası idarəetməsi ilə güclü sistemlər qurma bacarığı əldə edin.",
            "formlink": "https://forms.gle/bPK14ufxumqPxt637",
            "icon": <BackendIcon />
        },
        {
            "id": 4,
            "title": "Digital Marketing",
            "desc": "Rəqəmsal dünyada effektiv marketinq strategiyaları quraraq brendin inkişafını təmin edin.",
            "formlink": "https://forms.gle/bPK14ufxumqPxt637",
            "icon": <DigmarketIcon />
        },
        {
            "id": 5,
            "title": "Qrafik Dizayn",
            "desc": "Brend və məhsullar üçün peşəkar vizual hallar və kreativ dizayn nümunələri hazırlamağı öyrənin.",
            "formlink": "https://forms.gle/bPK14ufxumqPxt637",
            "icon": <GraficDesignIcon />
        },
        {
            "id": 6,
            "title": "Data Analitika",
            "desc": "Məlumatların təhlili vasitəsilə düzgün qərarverməni və biznes proseslərinin optimallaşdırılmasını mənimsəyin.",
            "formlink": "https://forms.gle/bPK14ufxumqPxt637",
            "icon": <DataAnalIcon />
        }
    ]


    return (
        <section id='specialties' className=" pt-[42px] pb-[72px] font-mont">
            <div className="container">
                <div className="py-[10px] px-[14px] border border-primary-violet1-500 mb-3 rounded-full inline-flex items-center gap-[10px] bg-white">
                    <span className="w-3 h-3 rounded-full bg-primary-violet1-500 inline-block" />
                    <p className="text-body2 tracking-body2">İXTİSASLARIMIZ</p>
                </div>
                <h3 className="text-h4 tracking-h4 lg:text-h3 lg:tracking-h3 font-semibold mb-[42px]">
                    Tədris Proqramlarımız
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 ">
                    {programs.map((program) => (
                        <article key={program.id} className="relative roundedBgcard group w-full max-w-[416px] mix-w-[343px] m-auto ">
                            <svg style={{ width: '100%', height: '100%' }} viewBox="0 0 416 317" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <mask id="path-1-inside-1_661_66406" fill="white">
                                    <path
                                        d="M306 79C306 92.2548 316.745 103 330 103H392C405.255 103 416 113.745 416 127V293C416 306.255 405.255 317 392 317H24C10.7452 317 0 306.255 0 293V24C0 10.7452 10.7452 0 24 0H282C295.255 0 306 10.7452 306 24V79Z" />
                                </mask>
                                <path
                                    className="group-hover:fill-primary-violet1-50 transform duration-300"
                                    d="M306 79C306 92.2548 316.745 103 330 103H392C405.255 103 416 113.745 416 127V293C416 306.255 405.255 317 392 317H24C10.7452 317 0 306.255 0 293V24C0 10.7452 10.7452 0 24 0H282C295.255 0 306 10.7452 306 24V79Z" fill="white" />
                                <path d="M330 103V104H392V103V102H330V103ZM416 127H415V293H416H417V127H416ZM392 317V316H24V317V318H392V317ZM0 293H1V24H0H-1V293H0ZM24 0V1H282V0V-1H24V0ZM306 24H305V79H306H307V24H306ZM282 0V1C294.703 1 305 11.2975 305 24H306H307C307 10.1929 295.807 -1 282 -1V0ZM0 24H1C1 11.2974 11.2975 1 24 1V0V-1C10.1929 -1 -1 10.1929 -1 24H0ZM24 317V316C11.2974 316 1 305.703 1 293H0H-1C-1 306.807 10.1929 318 24 318V317ZM416 293H415C415 305.703 404.703 316 392 316V317V318C405.807 318 417 306.807 417 293H416ZM392 103V104C404.703 104 415 114.297 415 127H416H417C417 113.193 405.807 102 392 102V103ZM330 103V102C317.297 102 307 91.7026 307 79H306H305C305 92.8071 316.193 104 330 104V103Z" fill="#D1BAEF" mask="url(#path-1-inside-1_661_66406)" />
                            </svg>
                            <div className="absolute bg-white top-0 right-0 w-[24%] h-[30%] border border-primary-violet1-200 rounded-[20px] flex items-center justify-center">
                                {program.icon}
                            </div>
                            <div className="absolute h-full w-full top-0 left-0 px-[12px] lg:px-[18px] lg:pr-[50px] pb-[14px] ml:pb-[7%] flex flex-col justify-end">
                                <div className="">
                                    <div className="">
                                        <h5 className="text-h5 tracking-h5 font-semibold">
                                            {program.title}
                                        </h5>
                                        <p className="text-body2 tracking-body2 lg:text-body1 lg:tracking-body1 text-text-400 mt-2 mb-6">
                                            {program.desc}
                                        </p>
                                    </div>
                                    <div className="w-full flex justify-between items-center">
                                        <Link href={program.formlink} className="primarybtn flex items-center justify-center p-4 w-full max-w-[200px] rounded-full">Müraciət Et</Link>
                                        <h3 className="text-h3 tracking-h3 font-semibold mr-4 lg:mr-0">{program.id}.</h3>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Programs