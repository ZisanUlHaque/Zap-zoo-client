import React, { useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Link, useNavigate } from "react-router";
import bannerImg1 from "../../assets/banner1.jpeg";
import bannerImg2 from "../../assets/banner2.jpeg";
import bannerImg3 from "../../assets/banner3.jpeg";
import { MdArrowOutward } from "react-icons/md";
import { FaMagnifyingGlass } from "react-icons/fa6";

const bannerSlides = [bannerImg1, bannerImg2, bannerImg3];

const Banner = () => {
  const [trackingInput, setTrackingInput] = useState("");
  const navigate = useNavigate();

  const handleQuickTrack = (e) => {
    e.preventDefault();
    const id = trackingInput.trim();
    if (!id) {
      navigate("/parcel-track");
      return;
    }
    navigate(`/parcel-track/${encodeURIComponent(id)}`);
  };

  return (
    <div className="mt-4 space-y-4">
      <div className="rounded-3xl overflow-hidden shadow-md bg-base-100">
        <Carousel autoPlay={true} infiniteLoop={true} showThumbs={false} showStatus={false}>
          {bannerSlides.map((img, index) => (
            <div key={index} className="relative overflow-hidden rounded-3xl">
              <img src={img} alt={`Duronto banner ${index + 1}`} className="w-full scale-[1.03]" />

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
                  to="/parcel-track"
                  className="btn btn-primary text-black font-semibold flex items-center gap-1.5 rounded-full shadow-md btn-xs sm:btn-sm md:btn-md"
                >
                  Track Your Parcel
                  <MdArrowOutward className="text-base sm:text-xl" />
                </Link>

                <Link to="/rider" className="btn bg-white/95 hover:bg-white text-slate-900 border-0 rounded-full shadow-md btn-xs sm:btn-sm md:btn-md">
                  Be a Rider
                </Link>
              </div>
            </div>
          ))}
        </Carousel>
      </div>

      {/* Quick Public Tracking Bar */}
      <div className="card bg-base-100 border border-base-200 shadow-sm p-4 sm:p-5 rounded-2xl">
        <form onSubmit={handleQuickTrack} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <span className="badge badge-primary text-black font-semibold">Live Track</span>
            <span className="font-semibold text-sm sm:text-base">Have a Tracking ID?</span>
          </div>
          <label className="input input-bordered flex items-center gap-2 flex-1 rounded-xl">
            <FaMagnifyingGlass className="text-base-content/50" />
            <input
              type="text"
              value={trackingInput}
              onChange={(e) => setTrackingInput(e.target.value)}
              placeholder="Enter Tracking ID (e.g., PRCL-20261214-A1B2C3)"
              className="grow"
            />
          </label>
          <button type="submit" className="btn btn-primary text-black font-semibold rounded-xl">
            Track Parcel
          </button>
        </form>
      </div>
    </div>
  );
};

export default Banner;
