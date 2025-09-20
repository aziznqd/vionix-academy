'use client'
import { Minus, Plus } from '@/assets/icons/icons'
import React, { useState } from 'react'

const questions = [
  {
    question: "Qeydiyyat üçün hər hansı məhdudiyyət varmı?",
    answer:
      "Kurslarımızda 15-65 yaş arası şəxslər iştirak edə bilər. İstər gənc, istərsə də karyerasını dəyişmək istəyənlər üçün tam uyğundur.",
  },
  {
    question: "Kursların müddəti nə qədərdir?",
    answer:
      "Tədris proqramlarımız 3-6 ay davam edir. Bu müddətdə tələbələr həm nəzəri, həm də praktiki biliklər əldə edirlər.",
  },
  {
    question: "Dərslər online keçirilir, yoxsa oflayn?",
    answer:
      "Bütün dərslər oflayn, sinif şəraitində keçirilir. Bu, müəllim və tələbə arasında daha effektiv ünsiyyət yaradır.",
  },
  {
    question: "Kursu bitirdikdən sonra sertifikat verilirmi?",
    answer:
      "Kursu bitirənlərə rəsmi diplom təqdim olunur. Bu diplom işə qəbul və gələcək karyera imkanlarında üstünlük qazandırır.",
  },
  {
    question: "Akademiya tərəfindən karyera dəstəyi göstərilirmi?",
    answer:
      "Tədris başa çatdıqdan sonra tələbələr karyera dəstəyi alır. CV hazırlığı, müsahibə təlimləri və iş tapmaqda yardım göstərilir.",
  },
];


const Questions = () => {

  const [openIndex, setOpenIndex] = useState<number | null>(null)




  return (
    <section id='faq' className=" py-18 font-mont w-full">
      <div className="container">

        <div className="">
          <h2
            className="text-h4 tracking-h4 md:text-h2 md:tracking-h2 font-semibold text-center mb-13"
          >Tez-tez Verilən Suallar</h2>

        </div>
        <div className=" flex flex-col gap-3">
          {
            questions.map(({ question, answer }, index) => (
              <div key={question + index} >
                <div
                  onClick={() => setOpenIndex((prev) => (prev == index ? null : index))}
                  className="card 
                  flex items-center justify-between
                  px-9
                  bg-basic-white rounded-2xl border border-primary-violet1-200">
                  <div className="">
                    <div className={`title py-6  
                    ${index == openIndex && "pb-2"}
                    flex items-center justify-between transform duration-300`}>
                      <h5
                        className='text-body1 tracking-body1 md:text-h6 md:tracking-h6 font-medium'
                      >{question}</h5>
                    </div>
                    <div className={`${index == openIndex ? "max-h-50 pb-6 " : "max-h-0 pb-[0px] "} transform duration-300 overflow-hidden`}>
                      <p className="text-caption tracking-caption md:text-body1 md:tracking-body1 font-medium text-text-400 max-w-[940px]">
                        {answer}
                      </p>
                    </div>
                  </div>
                  <div className="icon ml-6 ">
                    {index == openIndex ? <Minus /> : <Plus />}
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </section>
  )
}

export default Questions