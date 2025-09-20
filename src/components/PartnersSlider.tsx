"use client";
import Image from "next/image";
import Link from "next/link";

import SIH from "@/assets/img/partners/sih.png";
import IZIA from "@/assets/img/partners/izia.png";
import ARIVNN from "@/assets/img/partners/arivnn.png";
import IRIA from "@/assets/img/partners/iria.png";
import AIM from "@/assets/img/partners/aim.png";


const partners = [
  { image: SIH, link: "https://aztu.edu.az/az" },
  { image: IZIA, link: "https://unec.edu.az/" },
  { image: ARIVNN, link: "https://idda.az/az" },
  { image: IRIA, link: "https://idda.az/az" },
  { image: AIM, link: "https://idda.az/az" },

];

export default function PartnersSlider() {
  const fullList = [...partners, ...partners, ...partners]; // minimum 3 dəfə

  return (
    <div className="overflow-hidden w-full pause-on-hover">
      <div className="flex w-max animate-scroll whitespace-nowrap gap-10">
        {fullList.map(({ image, link }, i) => (
          <Link
            key={"scrollImage" + i}
            href={link}
            target="_blank"
            className="relative w-[200px] h-[66px] flex-shrink-0 flex items-center justify-center"
          >
            <Image src={image} alt="Partner" fill className="h-full w-full object-contain" />
          </Link>
        ))}
      </div>
    </div>
  );
}
