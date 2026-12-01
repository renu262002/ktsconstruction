import React from 'react'
import { Hero } from '../Components/Hero/Hero'
import { AboutUs } from '../Components/AboutUs/AboutUs'
import { Service } from '../Components/Services/Service'
import { WhyChooseus } from '../Components/WhyChooseus/WhyChooseus'
import { Review } from '../Components/Review/Review'
import { Calculation } from '../Components/Calculation/Calculation'
import { OurWorks } from '../Components/OurWorks/OurWorks'
import { Footer } from '../Components/Footer/Footer'
import { FAQ } from '../Components/FAQ/FAQ'

export const Home = () => {
  return (
    <div>
        <Hero/>
        <AboutUs/>
        <Service/>
        <WhyChooseus/>
        <Review/>
        <Calculation/>  
        <OurWorks/>
        <FAQ/>
        </div>
  )
}
