import { AddDocument, CurlyArrow, CurlyArrowSmall, DecorLines, GlobalSearch, MessageBuble, Responsive } from '@/assets/icons/icons'
import PartnersSlider from '@/components/PartnersSlider'
import Image from 'next/image'
import React from 'react'
import girl from "@/assets/img/girlhome.png"
import logo from "@/../public/vionix.png"
import Link from 'next/link'

const Intro = () => {
    return (
        <section className="bggradient  relative overflow-hidden z-10 font-mont">
            <DecorLines
                className="absolute top-0 left-0 -z-10 h-full max-h-[900px] w-1/2 object-cover"
            />
            <div className="container h-[900px] sm:h-[600px] lg:h-[900px] flex items-center justify-center sm:justify-end relative mt-12 ">
                <div className="context container absolute top-0 left-0 h-full w-full flex flex-col justify-items-start lg:justify-center">
                    <div className="title mt-26 lg:mt-0">
                        <h1 className="text-h4 tracking-h4 lg:text-h2 lg:tracking-h2 cb:!text-h1 cb:!tracking-h1 font-semibold flex flex-col ">
                            <span>Texnologiya</span>
                            <span className="flex items-center h-18">
                                dövründə
                                <div className="logo max-w-[114px] lg:max-w-[200px] cb:!max-w-[297px]">
                                    <Image src={logo} alt="logo" className="" />
                                </div>
                            </span>
                            <span>ilə öndə ol</span>
                        </h1>
                        <Link href={'https://forms.gle/bPK14ufxumqPxt637'} className="primarybtn inline-block p-3 md:p-4 min-w-[206px] rounded-full text-center font-medium text-body1 tracking-body1 mt-[20px] cursor-pointer">
                            İndi Başla
                        </Link>
                    </div>
                </div>
                <div className="roundeffect w-[90vw] h-[90vw] sm:w-[65vw] sm:h-[65vw] md:w-[60vw] md:h-[60vw] lg:w-[53vw] lg:h-[53vw] xl:w-[634px] xl:h-[634px] lg:mr-[100px] mt-[280px] sm:mt-0">
                    <div className="relative h-full w-full -z-1">

                        <div className="absolute z-2 bottom-[-15%] ml:bottom-0 left-[57%] -rotate-12 lg:bottom-0 lg:left-0">
                            <CurlyArrow className="" />
                        </div>
                        <div className="absolute z-2 top-[10%] right-[65%] lg:top-0 lg:right-0">
                            <CurlyArrowSmall />
                        </div>
                        <div className="absolute h-full w-full hidden lg:block deskop-intro">
                            <article className="card p-[6px] lg:p-6 rounded-[20px] flex flex-col items-center justify-center bg-white
                max-w-[260px]
                absolute z-10
                top-[-6%]
                xl:top-[0%] left-[-10%] 
                ">
                                <Responsive className="cardinfointroicon mb-2 lg:mb-4" />
                                <div className="">
                                    <h6 className="text-body2 tracking-body2 lg:text-h6 lg:tracking-h6 text-center font-semibold">Layihələrin Nümayişi</h6>
                                    <p className="text-caption tracking-caption lg:text-body2 lg:tracking-body2 text-center">
                                        Tələbələrimizin işlərini yaxından kəşf edin.
                                    </p>
                                </div>
                            </article>
                            <article className="card p-[6px] lg:p-6 rounded-[20px] flex flex-col items-center justify-center bg-white
                max-w-[260px]
                absolute z-10
                bottom-[35%] right-[-15%] 
                ">
                                <AddDocument className="cardinfointroicon mb-2 lg:mb-4" />
                                <div className="">
                                    <h6 className="text-body2 tracking-body2 lg:text-h6 lg:tracking-h6 text-center font-semibold">Karyera Dəstəyi</h6>
                                    <p className="text-caption tracking-caption lg:text-body2 lg:tracking-body2 text-center">
                                        Karyeranı inkişaf etdirmək üçün dəstəyimiz səninlədir.
                                    </p>
                                </div>
                            </article>
                            <article className="card p-2 lg:p-4 rounded-[20px] flex gap-2 items-center justify-start bg-white
                max-w-[253px]
                absolute z-10
                top-[10%] right-[-5%]
                xl:top-[12%] xl:right-[0%] 

                ">
                                <MessageBuble className="cardinfointroicon " />

                                <h6 className="text-body2 tracking-body2 lg:text-h6 lg:tracking-h6 font-semibold">Şəbəkələşmə İmkanları</h6>


                            </article>
                            <article className="card p-2 lg:p-4 rounded-[20px] flex gap-2 items-center justify-start bg-white
                max-w-[253px]
                absolute z-10
                bottom-[20%] left-[-20%] 
                ">
                                <GlobalSearch className="cardinfointroicon" />

                                <h6 className="text-body2 tracking-body2 lg:text-h6 lg:tracking-h6 font-semibold">Ödənişsiz Konsultasiyalar</h6>


                            </article>

                        </div>
                        <div className="absolute h-full w-full block lg:hidden">
                            <article className="card p-[6px] lg:p-6 rounded-[20px] flex flex-col items-center justify-center bg-white
                max-w-[168px] lg:max-w-[260px]
                absolute z-10
                max-h-[184px]
                lg:top-[-12%] lg:left-[-3%] 
                bottom-[10%] right-[0%]
                ">
                                <AddDocument className="cardinfointroicon mb-2 lg:mb-4" />
                                <div className="">
                                    <h6 className="text-body2 tracking-body2 lg:text-h6 lg:tracking-h6 text-center font-semibold">Layihələrin Nümayişi</h6>
                                    <p className="text-caption tracking-caption lg:text-body1 lg:tracking-body1 text-center">
                                        Tələbələrimizin işlərini yaxından kəşf edin.
                                    </p>
                                </div>
                            </article>
                            <article className="card p-[6px] lg:p-6 rounded-[20px] flex flex-col items-center justify-center bg-white
                max-w-[159px] lg:max-w-[260px]
                absolute z-10
                max-h-[184px]
                lg:bottom-[35%] lg:right-[-15%] 
                bottom-[0%] left-[-3%]
                ">
                                <Responsive className="cardinfointroicon mb-2 lg:mb-4" />
                                <div className="">
                                    <h6 className="text-body2 tracking-body2 lg:text-h6 lg:tracking-h6 text-center font-semibold">Karyera Dəstəyi</h6>
                                    <p className="text-caption tracking-caption lg:text-body1 lg:tracking-body1 text-center">
                                        Karyeranı inkişaf etdirmək üçün dəstəyimiz səninlədir.
                                    </p>
                                </div>
                            </article>
                            <article className="card p-2 lg:p-4 rounded-[20px] flex gap-2 items-center justify-start bg-white
                max-w-[154px]
                absolute z-10
                max-h-[93px]
                lg:top-[12%] lg:right-[0%] 
                top-[40%]
                ml:top-[50%] left-0

                ">
                                <MessageBuble className="cardinfointroicon " />

                                <h6 className="text-body2 tracking-body2 lg:text-h6 lg:tracking-h6 font-semibold">Şəbəkələşmə İmkanları</h6>


                            </article>
                            <article className="card p-2 lg:p-4 rounded-[20px] flex gap-2 items-center justify-start bg-white
                max-w-[167px]
                absolute z-10
                max-h-[93px]
                lg:bottom-[30%] lg:left-[-20%] 
                top-[-5%]
                ml:top-[20%] right-0
                ">
                                <GlobalSearch className="cardinfointroicon " />

                                <h6 className="text-body2 tracking-body2 lg:text-h6 lg:tracking-h6 font-semibold">Ödənişsiz Konsultasiyalar</h6>


                            </article>

                        </div>
                        <div className="girl absolute h-full w-full flex items-center justify-center z-1">
                            <div className="max-w-[55vw] md:max-w-[32vw] lg:max-w-[383px] scale-[1.2] ml:scale-100">
                                <Image src={girl} alt="girl"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                        <div className="w-full h-full flex flex-col justify-center items-center rounded-full
          border border-primary-blue1-100
          bg-[#0066FF0A]
          scale-[2]
          ml:scale-100
          ">
                            <div className="w-[84.125%] h-[84.125%] flex flex-col justify-center items-center rounded-full
          border border-primary-blue1-200
          bg-[#0066FF0D]
          ">
                                <div className="w-[76.925%] h-[76.925%] flex flex-col justify-center items-center rounded-full
          border border-[#0066FF]
          bg-[#0066FF12]
          ">
                                    <div className="w-[70.375%] h-[70.375%] flex flex-col justify-center items-center rounded-full
          border border-[#0066FF]
          bg-[#B0B4FC]

          ">

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
            <div className="mb-11">
                <PartnersSlider />
            </div>
        </section>

    )
}

export default Intro