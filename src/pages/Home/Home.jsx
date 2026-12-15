import React, { Suspense } from 'react';
import Banner from './Banner';
import Brands from './Brands';
import Review from './Review';
import HowItWorks from './HowItWorks';
import OurService from './OurService';
import Divider from './Divider';
import CostCalculator from './CostCalculator';

const reviewPromise = fetch('/reviews.json').then(res => res.json());
const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <HowItWorks></HowItWorks>
            <CostCalculator></CostCalculator>
            <OurService></OurService>
            <Brands></Brands>
            <Divider></Divider>
            <Suspense fallback={<div className="flex justify-center py-12"><span className="loading loading-infinity loading-lg"></span></div>}>
                <Review reviewPromise={reviewPromise}></Review>
            </Suspense>
        </div>
    );
};

export default Home;