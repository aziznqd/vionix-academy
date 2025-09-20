'use client'
import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import '@/app/styles.css';


import { AppleVisionProVolume, InfiniteCanvas, MovingAnimation, SpatialExperience, VirtualEvent } from '@/assets/icons/icons'

// import required modules
import { Autoplay } from 'swiper/modules';



const steps = [
    {
        "step_number": 1,
        "title": "Qeydiyyat",
        "description": "Sadə bir form dolduraraq təhsilə ilk addımını atırsan. Proses sürətli və rahatdır, cəmi bir neçə dəqiqə davam edir.",
        icon: AppleVisionProVolume
    },
    {
        "step_number": 2,
        "title": "Konsultasiya",
        "description": "Mütəxəssislərimiz məqsədlərinə uyğun istiqamət göstərir. Hansı sahəyə fokuslanmaq istədiyini birlikdə seçirik.",
        icon: VirtualEvent
    },
    {
        "step_number": 3,
        "title": "Tədris",
        "description": "Peşəkar müəllimlərin dəstəyi ilə nəzəriyyəni praktik tapşırıqlarla birləşdirirsən. İntensiv dərslər real biliklər qazanmağa imkan verir.",
        icon: InfiniteCanvas
    },
    {
        "step_number": 4,
        "title": "Sertifikasiya",
        "description": "Təhsilini uğurla başa vurduqda rəsmi sertifikat əldə edirsən. Bu sənəd sənin biliklərini və bacarıqlarını təsdiqləyir.",
        icon: MovingAnimation
    },
    {
        "step_number": 5,
        "title": "Karyera dəstəyi",
        "description": "Mütəxəssislərimiz sənə iş axtarışında yol göstərir. CV hazırlanması, müsahibə hazırlığı və yönləndirmə ilə dəstək alırsan.",
        icon: SpatialExperience
    }
]
export default function StepsCarusel() {
    return (
        <>
            <Swiper
                loop={true}
                spaceBetween={30}
                breakpoints={{
                    1200: {
                        slidesPerView: 5,
                    },
                    1024: {
                        slidesPerView: 4,
                    },
                    768: {
                        slidesPerView: 3,
                    },
                    600: {
                        slidesPerView: 2, // mobile/tablet
                    },
                    0: {
                        slidesPerView: 1, // mobile/tablet
                    },
                }}
                pagination={{
                    clickable: false,
                }}
                autoplay={{
                    delay: 2000,
                    disableOnInteraction: true,
                }}
                modules={[Autoplay]}

                className="mySwiper w-full h-full"
            >
                {steps.map((step,index) => {
                    const Icon = step.icon

                    return (
                        <SwiperSlide key={'step'+index}>
                            <article className="flex flex-col items-center min-w-[242px]" key={"steps" + step.step_number}>
                                <div className="stepCardIcon transform duration-300 w-45 aspect-square flex items-center justify-center mb-6 bg-white hover:bg-primary-violet1-500 rounded-full relative">
                                    <Icon />
                                    <span className="step-number absolute top-0 right-0 w-[52px] h-[52px] flex items-center justify-center font-medium text-[22px] rounded-full border border-text-300 bg-white text-text-500">
                                        {(step.step_number).toString().padStart(2, '0')}
                                    </span>
                                </div>
                                <h5 className="text-h5 tracking-h5 font-semibold mb-1">{step.title}</h5>
                                <p className="text-body2 tracking-body2 text-center">{step.description}</p>
                            </article>
                        </SwiperSlide >
                    )
                })}
            </Swiper>
        </>
    );
}
