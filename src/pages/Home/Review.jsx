import React, { use } from 'react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import ReviewCard from './ReviewCard';


const Reviews = ({ reviewPromise }) => {
    const reviews = use(reviewPromise);

    return (
        <div className='my-14 sm:my-24 px-4'>
            <div className='text-center mb-12 sm:mb-16 max-w-3xl mx-auto'>
                <h3 className="text-2xl sm:text-3xl text-center font-bold my-4">Review</h3>
                <p className="text-sm sm:text-base text-base-content/80">Discover what our customers say about their experience with us. We take pride in delivering quality service and building trust every day. We work hard to ensure a seamless experience for everyone. Read how our customers feel about the services we provide.</p>
            </div>

            <Swiper
                loop={true}
                effect={'coverflow'}
                grabCursor={true}
                centeredSlides={true}
                slidesPerView={1}
                breakpoints={{
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                }}
                coverflowEffect={{
                    rotate: 30,
                    stretch: '50%',
                    depth: 200,
                    modifier: 1,
                    scale: 0.75,
                    slideShadows: true,
                }}
                autoplay={{
                    delay: 2000,
                    disableOnInteraction: false,
                }}
                pagination={true}
                modules={[EffectCoverflow, Pagination, Autoplay]}
                className="mySwiper"
            >
                {
                    reviews.map(review => <SwiperSlide key={review.id}>
                        <ReviewCard review={review}></ReviewCard>
                    </SwiperSlide>)
                }
            </Swiper>

        </div>
    );
};

export default Reviews;