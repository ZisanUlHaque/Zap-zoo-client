import React from "react";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import amazon from "../../assets/amazon.png";
import amazon_vector from "../../assets/amazon_vector.png";
import casio from "../../assets/casio.png";
import moonstar from "../../assets/moonstar.png";
import randstad from "../../assets/randstad.png";
import star from "../../assets/star.png";
import start_people from "../../assets/start_people.png";
import { Autoplay } from "swiper/modules";

const brandLogos = [
  amazon,
  amazon_vector,
  casio,
  moonstar,
  randstad,
  star,
  start_people,
  amazon,
  amazon_vector,
  casio,
  moonstar,
  randstad,
  star,
  start_people,
];

const Brands = () => {
  return (
    <div className="px-4">
      <h2 className="text-secondary font-bold text-2xl sm:text-3xl text-center mt-10 mb-8">
        We've helped thousands of sales teams
      </h2>
      <Swiper
        loop={true}
        slidesPerView={2}
        breakpoints={{
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
        centeredSlides={true}
        spaceBetween={30}
        grabCursor={true}
        modules={[Autoplay]}
        autoplay={{
          delay: 1500,
          disableOnInteraction: false,
        }}
      >
        {brandLogos.map((logo, index) => (
          <SwiperSlide key={index}>
            <img src={logo} alt="Partner brand logo" className="h-8 object-contain mx-auto" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Brands;
