import React from 'react'

import Image from 'next/image'
import { PcCheck, PeopleLinear } from '@/assets/icons/icons'
import custom9 from '@/assets/img/custom/custom9.jpg'
import custom2 from '@/assets/img/custom/custom2.jpg'
import custom3 from '@/assets/img/custom/custom3.jpg'
import custom4 from '@/assets/img/custom/custom4.jpg'



const Aboutus = () => {
    return (
        <section id='aboutus' className='py-18 font-mont'>
            <div className="container">

                <div className="md:flex gap-18">
                    <div className="left flex-1 md:order-2" >
                        <div className="max-w-[521px] mx-auto">
                            <div className="py-[10px] px-[14px] border border-primary-violet1-500 rounded-full inline-flex items-center gap-[10px] bg-white
                        mb-2
                        ">
                                <span className="w-3 h-3 rounded-full bg-primary-violet1-500 inline-block" />
                                <p className="text-body2 tracking-body2">BİZ KİMİK?</p>
                            </div>
                            <h3 className="text-h3 tracking-h3 font-semibold">Haqqımızda</h3>
                            <p className="text-body2 tracking-body2 mt-4">
                                Vionix Academy Sumqayıt İnnovation Hub-ın tərkibində olanı akademiyadır. Biz müasir və praktik yanaşmalarla tələbələrə real bacarıqlar qazandırırıq. Kurslarımız Frontend, Backend, UX/UI, Qrafik Dizayn, Data Analitika və Digital Marketing sahələrini əhatə edir. Təcrübəli mütəxəssislər və akademik partnyorlarımızla birlikdə sizə karyera inkişafı və şəbəkələşmə imkanları təqdim edirik. Məqsədimiz hər tələbəyə peşəkar bilik və bacarıqlar verərək, onların gələcəyini qurmaqdır. Vionix Academy-də öyrənmək həm faydalı, həm də ilhamverici bir təcrübədir.
                            </p>
                        </div>
                    </div>
                    <div className="right flex-1">
                        <div className="">
                            <div className="bottomimg h-[293px] w-full pt-[90px] md:pt-[152px] box-content relative">
                                <Image
                                    src={custom9}
                                    alt='people'
                                    className='w-[70%] h-full object-cover rounded-[20px]'
                                />
                                <div className="
                                w-[123px] h-[92px]
                                md:w-[140px] md:h-[95px]
                                absolute 
                                top-10 left-8 
                                md:top-26
                                ">
                                    <Image
                                        src={custom2}
                                        alt='worklady'
                                        className='h-full w-full object-cover rounded-[10px]'
                                    />
                                </div>
                                <div className="
                                w-[104px] h-[77px] 
                                md:w-[114px] md:h-[77px] 
                                absolute top-0 right-[20%]
                                md:top-10 md:right-10
                                ">
                                    <Image
                                        src={custom4}
                                        alt='worklady'
                                        className='h-full w-full object-cover rounded-[10px]'
                                    />
                                </div>
                                <div className="
                                w-[135px] h-[116px] 
                                md:w-[170px] md:h-[116px] 
                                absolute bottom-18 right-0 
                                md:bottom-27
                                ">
                                    <Image
                                        src={custom3}
                                        alt='worklady'
                                        className='h-full w-full object-cover rounded-[10px]'
                                    />
                                </div>
                                <div className="
                                absolute 
                                top-20 right-0
                                md:top-0 md:right-full md:translate-x-full
                                min-w-[172px]
                                md:min-w-[220px]
                                p-4 rounded-full inline-flex gap-3 items-center border border-[#14121933] bg-white">
                                    <div className="icon 
                                    flex items-center justify-center
                                    h-10 md:h-15 aspect-square bg-primary-violet1-200 rounded-full">
                                        <PeopleLinear />
                                    </div>
                                    <div className="">
                                        <p className="text-body1 tracking-body1 font-semibold">
                                            Ən Yaxşı
                                        </p>
                                        <p className="text-caption tracking-caption text-text-300">Təlimçilər</p>
                                    </div>
                                </div>
                                <div className="
                                absolute -bottom-5 left-8 md:left-full md:-translate-x-full
                                min-w-[172px]
                                md:min-w-[256px]
                                p-4 md:pr-5 rounded-full inline-flex gap-3 items-center border border-[#14121933] bg-white">
                                    <div className="icon
                                    flex items-center justify-center
                                    h-10 md:h-15 aspect-square bg-primary-violet1-200 rounded-full">
                                        <PcCheck />
                                    </div>
                                    <div className="">
                                        <p className="text-body1 tracking-body1 font-semibold">
                                            Ən Effektiv
                                        </p>
                                        <p className="text-caption tracking-caption text-text-300">Tədris proqramları</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Aboutus
