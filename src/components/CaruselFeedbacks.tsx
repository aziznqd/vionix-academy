'use client'
import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import '@/app/styles.css';

import Image from 'next/image'
import { Comment, Starts4o5 } from '@/assets/icons/icons'
import Elvin from '@/assets/img/feedbackPeople/Elvin.png'
import Samir from '@/assets/img/feedbackPeople/Samir.png'
import Aydan from '@/assets/img/feedbackPeople/Aydan.png'

// import required modules
import { Autoplay } from 'swiper/modules';



const feedbacks = [
  {
    id: 1,
    name: "Elvin Məmmədov",
    job: "UX/Uİ Dizayner",
    desc: "Burada həm nəzəriyyəni, həm də praktikanı öyrənmək imkanım oldu. Təlimçilər hər zaman dəstək göstərir və öyrəndiklərimi real layihələrdə tətbiq etmək çox faydalıdır.",
    img: Elvin
  },
  {
    id: 2,
    name: "Samir Əliyev",
    job: "Data Analitik",
    desc: "Kurs çox sistemli şəkildə qurulub. Ən əsası isə praktiki tapşırıqlar və layihələr sayəsində özümü real iş mühitinə hazır hiss edirəm.",
    img: Samir
  },
  {
    id: 3,
    name: "Aydan Səfərova",
    job: "UX/Uİ Dizayner",
    desc: "Dərslər çox interaktiv keçir və daim yaradıcılığa təşviq olunur. Portfolio yaratmaqda böyük kömək gördüm və artıq freelance işlər götürməyə başlamışam.",
    img: Aydan
  },
]

export default function CaruselFeedbacks() {
  return (
    <>
      <Swiper
        direction={'vertical'}
        loop={true}
        spaceBetween={30}
        breakpoints={{
          1024: {
            slidesPerView: 2.3,
          },
          0: {
            slidesPerView: 2, // mobile/tablet
          },
        }}
        pagination={{
          clickable: false,
        }}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        modules={[Autoplay]}

        className="mySwiper w-full h-full"
      >
        {
          feedbacks.map((item,index) => (
            <SwiperSlide key={'swiper'+index} className='w-full h-full'>
              <article key={'comment' + item.id} className='aspect-[232/127] max-w-[464px] relative'>
                <div className="w-full h-full absolute top-0 left-0 ">
                  <svg className='w-full h-full' viewBox="0 0 464 254" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <mask id="path-1-inside-1_680_66423" fill="white">
                      <path d="M434 0C450.569 3.09245e-06 464 13.4315 464 30V130C464 143.255 453.255 154 440 154H393.784C377.216 154 363.784 167.431 363.784 184V230C363.784 243.255 353.039 254 339.784 254H30C13.4315 254 4.5101e-07 240.569 0 224V30C4.5101e-07 13.4315 13.4315 0 30 0H434Z" />
                    </mask>
                    <path d="M434 0C450.569 3.09245e-06 464 13.4315 464 30V130C464 143.255 453.255 154 440 154H393.784C377.216 154 363.784 167.431 363.784 184V230C363.784 243.255 353.039 254 339.784 254H30C13.4315 254 4.5101e-07 240.569 0 224V30C4.5101e-07 13.4315 13.4315 0 30 0H434Z" fill="white" />
                    <path d="M434 0V-1V0ZM464 30H465H464ZM363.784 184H362.784H363.784ZM30 254V255V254ZM0 224H-1H0ZM0 30H-1H0ZM434 0V1C450.016 1 463 13.9837 463 30H464H465C465 12.8792 451.121 -0.999997 434 -1V0ZM464 30H463V130H464H465V30H464ZM440 154V153H393.784V154V155H440V154ZM393.784 154V153C376.663 153 362.784 166.879 362.784 184H363.784H364.784C364.784 167.984 377.768 155 393.784 155V154ZM363.784 184H362.784V230H363.784H364.784V184H363.784ZM339.784 254V253H30V254V255H339.784V254ZM30 254V253C13.9837 253 1 240.016 1 224H0H-1C-1 241.121 12.8792 255 30 255V254ZM0 224H1V30H0H-1V224H0ZM0 30H1C1 13.9837 13.9837 1 30 1V0V-1C12.8792 -1 -1 12.8792 -1 30H0ZM30 0V1H434V0V-1H30V0ZM363.784 230H362.784C362.784 242.703 352.487 253 339.784 253V254V255C353.591 255 364.784 243.807 364.784 230H363.784ZM464 130H463C463 142.703 452.703 153 440 153V154V155C453.807 155 465 143.807 465 130H464Z" fill="#D1BAEF" mask="url(#path-1-inside-1_680_66423)" />
                  </svg>
                </div>
                <div className="comicon absolute bottom-0 right-0 ">
                  <Comment className='h-[16vw] w-[16vw] ml:h-20 ml:w-20 sm:h-[90px] sm:w-[90px]' />
                </div>
                <div className="context w-full h-full absolute top-0 left-0 z-1 p-6">
                  <Starts4o5 className='mb-1 ml:mb-4 w-[88px] h-[16px]' />
                  <p className="text-caption tracking-caption ml:text-body1 ml:tracking-body1 mb-3  ml:mb-6 line-clamp-3 sm:line-clamp-none ">
                    {item.desc}
                  </p>
                  <div className="person flex items-center gap-[20px] ">
                    <div className="pp w-[50px] aspect-square">
                      <Image
                        src={item.img}
                        alt={item.name}
                        className='w-full h-full object-cover rounded-full'
                      />
                    </div>
                    <div className="">
                      <p className="text-body2 tracking-body2 font-semibold mb-2">
                        {item.name}
                      </p>
                      <p className="text-caption tracking-caption text-text-400">
                        {item.job}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))

        }
      </Swiper>
    </>
  );
}
