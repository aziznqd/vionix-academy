import React from 'react'
import StepsCarusel from '@/components/StepsCarusel';

const Steps = () => {

 
    return (
        <section className="font-mont">
            <div className="container flex flex-col items-center justify-center">
                <div className="py-[10px] px-[14px] border border-primary-violet1-500 mb-3 rounded-full inline-flex items-center gap-[10px] bg-white">
                    <span className="w-3 h-3 rounded-full bg-primary-violet1-500 inline-block" />
                    <p className="text-body2 tracking-body2">SƏNİ NƏ GÖZLƏYİR?</p>
                </div>
                <h3 className="text-h4 tracking-h4 lg:text-h3 lg:tracking-h3 font-semibold mb-[42px]">
                    Hər Addımda Yanınızdayıq
                </h3>
                {/* <div className="flex items-center justify-between space-x-[20px] w-full mb-[42px] overflow-x-auto hidescroll">
                    {steps.map((step) => {
                        const Icon = step.icon

                        return (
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
                        )
                    })}
                </div> */}
                <div className="flex items-center justify-between space-x-[20px] w-full mb-[42px]">
                    <StepsCarusel/>
                </div>
            </div>
        </section>
    )
}

export default Steps