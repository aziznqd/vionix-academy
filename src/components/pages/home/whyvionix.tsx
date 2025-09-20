import React from 'react'
import Image from "next/image";

import happygirl from "@/assets/img/happygirl.png"
import feedpeople from "@/assets/img/feedpeople.png"
import feedpeoplem from "@/assets/img/feedpeoplemobile.png"
import { BookLinear, Starts4o5, Teacher, Vector } from "@/assets/icons/icons";



const Whyvionix = () => {

  const whyVionix = [
    {
      id: 1,
      icon: Teacher,
      title: "Peşəkar Təlimçilər",
      desc: "Sahəsində təcrübəli mütəxəssislər dərs zamanı sizi istiqamətləndirir. Onların dəstəyi ilə öyrənmə prosesiniz daha effektiv və məqsədyönlü olur.",
    },
    {
      id: 2,
      icon: BookLinear,
      title: "Praktiki Tədris",
      desc: "Dərslər yalnız nəzəriyyə ilə məhdudlaşmır, real layihələr üzərində işləmə imkanı yaradır. Bu yanaşma nəzəri biliklərinizi praktiki bacarıqlara çevirməyə kömək edir.",
    },
    {
      id: 3,
      icon: Vector,
      title: "Karyera İmkanları",
      desc: "Kursu bitirdikdən sonra iş ilə təmin olunma və şəbəkələşmə dəstəyi təqdim olunur. Bu, karyera hədəflərinizə daha sürətli çatmağınıza şərait yaradır.",
    },
  ];

  return (
    <section id='advantages' className="why mt-[42px] mb-11 font-mont">
      <div className="container flex gap-[42px] flex-col lg:flex-row">
        <div className="left flex-1 ">
          <div className="w-full max-w-[636px] aspect-[636/474] relative mx-auto">
            <div className="image w-full h-full ">
              <Image
                src={happygirl}
                alt="Gilr photo"
                fill
                className="h-full w-full object-contain"
              />
            </div>
            <div className="absolute z-10 bg-primary-violet1-500 p-[7.5px]
                w-[42%] h-[15%]
              bottom-0 left-0  rounded-full flex items-center justify-between gap-1 ml:gap-2 xl:gap-4">
              <div className="h-full relative aspect-[124/60] hidden lg:flex">
                <Image
                  src={feedpeople}
                  alt='feedpeopele'
                  className='h-full object-contain'
                />
              </div>

              <div className="h-full relative aspect-[48/32] flex lg:hidden">
                <Image
                  src={feedpeoplem}
                  alt='feedpeopele'
                  className='h-full object-contain'
                />
              </div>

              <div className="flex-1">
                <Starts4o5 className='lg:mb-1 w-[70px] h-[14px] ' />
                <p className="text-[10px] ml:text-body2 ml:tracking-body2 text-text-100">Dəyərləndirmə</p>
              </div>
            </div>
          </div>
        </div>
        {/*  */}
        <div className="right flex-1 font-mont">
          <div className="py-[10px] px-[14px] border border-primary-violet1-500 mb-3 rounded-full inline-flex items-center  gap-[10px]">
            <span className="w-3 h-3 rounded-full bg-primary-violet1-500 inline-block" />
            <p className="text-body2 tracking-body2">ÜSTÜNLÜKLƏRİMİZ NƏDİR?</p>
          </div>
          <h3 className="text-h3 tracking-h3 font-semibold mb-2 ">Niyə Vionix?</h3>
          <ul className="flex flex-col gap-3">
            {whyVionix.map((item) => {
              const Iconcomp = item.icon;
              return (
                <li key={"why" + item.id} className="flex ">
                  <div className="icon mr-[20px]">
                    <div className="iconwarapper w-[62px] h-[62px] bg-primary-violet1-300 rounded-full flex items-center justify-center">
                      <Iconcomp width="32" height="32" />
                    </div>
                  </div>
                  <div className="context">
                    <h6 className="text-h6 tracking-h6 font-semibold mb-1">{item.title}</h6>
                    <p className="text-body1 tracking-body1 text-text-400">{item.desc}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Whyvionix