import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Link } from "react-router";
import bannerImg1 from "../../assets/banner1.png";
import bannerImg2 from "../../assets/banner2.png";
import bannerImg3 from "../../assets/banner3.png";
import { MdArrowOutward } from "react-icons/md";

const bannerSlides = [bannerImg1, bannerImg2, bannerImg3];

const Banner = () => {
  return (
    <div className="px-2 sm:px-0 mt-4">
      <div className="rounded-3xl overflow-hidden shadow-md">
        <Carousel autoPlay={true} infiniteLoop={true} showThumbs={false} showStatus={false}>
          {bannerSlides.map((img, index) => (
            <div key={index} className="relative">
              <img src={img} alt={`Zhap-Shift banner ${index + 1}`} className="w-full" />

              <div
                className="
                  absolute
                  bottom-3 left-1/2 -translate-x-1/2
                  sm:bottom-8 sm:left-10 sm:translate-x-0
                  md:bottom-14 md:left-14
                  lg:bottom-20 lg:left-20
                  flex flex-wrap items-center justify-center gap-2 sm:gap-3 w-max max-w-[90%]
                "
              >
                <Link
                  to="/coverage"
                  className="btn btn-primary text-black font-semibold flex items-center gap-1.5 rounded-full shadow-md btn-xs sm:btn-sm md:btn-md"
                >
                  Track Your Parcel
                  <MdArrowOutward className="text-base sm:text-xl" />
                </Link>

                <Link to="/rider" className="btn bg-white/95 hover:bg-white text-secondary border-0 rounded-full shadow-md btn-xs sm:btn-sm md:btn-md">
                  Be a Rider
                </Link>
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  );
};

export default Banner;
