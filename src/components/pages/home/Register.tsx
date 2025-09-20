import Link from 'next/link'
import React from 'react'

const Register = () => {
  return (
    <section className="py-18 font-mont">
        <div className="container">
            <div className="flex flex-col items-center py-8 md:pt-18 md:pb-13  px-3 bg-white rounded-[30px] md:mx-7">
                <div className="py-[10px] px-[14px] border border-primary-violet1-500 mb-8 rounded-full inline-flex items-center gap-[10px] bg-white">
                    <span className="w-3 h-3 rounded-full bg-primary-violet1-500 inline-block" />
                    <p className="text-body2 tracking-body2">QEYDİYYAT</p>
                </div>
                <h4 className="text-h4 tracking-h4 font-semibold text-center mb-4">Bizə Müraciət Et və Öndə Ol</h4>
                <p className="md:text-body1 md:tracking-body1 text-text-400 text-center mb-8 max-w-[732px]">Vionix Academy-də sən də yerini ayır və karyerana doğru ilk addımı at. Seçdiyin kurs üzrə peşəkar təlimçilərlə bilik və bacarıqlarını inkişaf etdir. İndi qeydiyyatdan keçərək gələcəyini formalaşdırmaq fürsətini qaçırma.</p>
                <div className="btns flex flex-col md:flex-row items-center justify-center gap-3 w-full" >
                    <Link href={'https://forms.gle/bPK14ufxumqPxt637'}  className="primarybtn p-4 w-full max-w-[280px] flex items-center justify-center rounded-full">
                        Müraciət Et
                    </Link>
                    <Link href={'/#specialties'} className="secondarybtn p-4 w-full max-w-70 flex items-center justify-center rounded-full">
                        Kurslara bax
                    </Link>
                </div>
            </div>  
        </div>
    </section>
)
}

export default Register