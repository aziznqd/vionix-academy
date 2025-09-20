import React from 'react'
import studs from '@/assets/img/students.png'
import Image from 'next/image'
import { Right24 } from '@/assets/icons/icons'
import CaruselFeedbacks from '@/components/CaruselFeedbacks'


const Feedback = () => {


   

    return (
        <section className='font-mont py-18'>
            <div className="container flex flex-col lg:flex-row gap-8 lg:gap-0">
                <div className="left flex-1 ">
                    <div className="aspect-square w-full max-w-[636px] relative mx-auto">
                        <Image src={studs} alt="students" className='w-full h-full object-cover' />
                        <div className="top absolute top-0 left-0 bg-white aspect-[327/128] w-[50%] rounded-[20px] 
                            py-[15px] px-[17px] xl:py-[20px] xl:px-[40px]
                            flex items-center">
                            <h5 className="text-body2 tracking-body2 sm:text-h6 sm:tracking-h6 xl:text-h5 xl:tracking-h5 font-semibold">
                                Tələbələrimizin səmimi rəyləri
                            </h5>
                            <div className="h-full flex items-end justify-center">
                                <div className="h-6 ml:h-11 aspect-square flex items-center justify-center rounded-full bg-primary-violet1-300 mb-2">
                                    <Right24 className='h-[16px] w-[16px] ml:h-6 ml:w-6' />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="right flex-1 flex justify-center lg:aspect-square ">
                    <div className=" w-full max-w-[464px] flex flex-col gap-6 max-h-[500px] lg:max-h-full">
                        <CaruselFeedbacks />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Feedback