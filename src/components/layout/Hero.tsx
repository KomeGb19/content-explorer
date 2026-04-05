import React from "react";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative min-h-[500px] w-full">
      <div className="absolute inset-0">
        <Image
          src="/bghero.jpg"
          alt="Hero Background"
          loading="eager"
          fill
          className="object-cover rounded-xl"
        />
      </div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full">
        <h1 className="text-4xl font-bold text-white">
          Welcome to the Hero Section
        </h1>
        <p className="text-white">This is the hero section of the website</p>
      </div>
    </section>
  );
};

export default Hero;
