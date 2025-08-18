'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function CosmeticDentistrySection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const beforeAfterImages = [
    {
      id: 1,
      mainImage: "/images/before-after-home.jpg",
      smallImage1: "/images/smile-with-confidence-slide.f1cbdca1.jpg",
      smallImage2: "/images/see-what-others-slide.8281e1ac.jpg"
    },
    {
      id: 2,
      mainImage: "/images/smile-with-confidence-slide.f1cbdca1.jpg",
      smallImage1: "/images/see-what-others-slide.8281e1ac.jpg",
      smallImage2: "/images/testimonial-video-slide.704e1603.jpg"
    }
  ];

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === beforeAfterImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? beforeAfterImages.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="w-full px-4 md:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Title */}
          <h2 className="text-[32px] font-sansation-bold text-[#004B87] text-center mb-12 md:mb-16">
            Cosmetic Dentistry
          </h2>
          
          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-12">
            {/* Left Column - Text Content */}
            <div className="space-y-6">
              <p className="text-gray-700 font-sansation-regular text-base md:text-lg leading-relaxed">
                Your smile is often your first impression you make, so it&apos;s important to have a smile that you are confident in showing. Our office is known for high-quality cosmetic work with great aesthetics.
              </p>
              
              <p className="text-gray-700 font-sansation-regular text-base md:text-lg leading-relaxed">
                Our office offers a full line of cosmetic dentistry services, including:
              </p>
              
              {/* Services List */}
              <ul className="space-y-3">
                {[
                  "Porcelain Veneers",
                  "Invisalign",
                  "Dental Implants",
                  "Whitening"
                ].map((service, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#004B87] rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700 font-sansation-regular text-base md:text-lg">
                      {service}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column - Image Carousel */}
            <div className="relative">
              {/* Main Before & After Image */}
              <div className="relative mb-6">
                <Image 
                  src={beforeAfterImages[currentImageIndex].mainImage} 
                  alt="Before and After Dental Treatment" 
                  width={800}
                  height={320}
                  className="w-full h-64 md:h-80 object-cover rounded-lg shadow-lg"
                />
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors duration-200"
                  aria-label="Previous image"
                >
                  <svg className="w-5 h-5 text-[#004B87]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                
                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors duration-200"
                  aria-label="Next image"
                >
                  <svg className="w-5 h-5 text-[#004B87]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {/* Before/After Labels */}
                <div className="absolute top-4 left-4 bg-white bg-opacity-90 px-3 py-1 rounded-full">
                  <span className="text-sm font-sansation-bold text-[#004B87]">BEFORE</span>
                </div>
                <div className="absolute top-4 right-4 bg-white bg-opacity-90 px-3 py-1 rounded-full">
                  <span className="text-sm font-sansation-bold text-[#004B87]">AFTER</span>
                </div>
              </div>

              {/* Smaller Before & After Images */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="relative">
                  <Image 
                    src={beforeAfterImages[currentImageIndex].smallImage1} 
                    alt="Before Treatment" 
                    width={400}
                    height={96}
                    className="w-full h-24 object-cover rounded-lg shadow-md"
                  />
                  <div className="absolute top-2 left-2 bg-white bg-opacity-90 px-2 py-1 rounded-full">
                    <span className="text-xs font-sansation-bold text-[#004B87]">Before</span>
                  </div>
                </div>
                <div className="relative">
                  <Image 
                    src={beforeAfterImages[currentImageIndex].smallImage2} 
                    alt="After Treatment" 
                    width={400}
                    height={96}
                    className="w-full h-24 object-cover rounded-lg shadow-md"
                  />
                  <div className="absolute top-2 left-2 bg-white bg-opacity-90 px-2 py-1 rounded-full">
                    <span className="text-xs font-sansation-bold text-[#004B87]">After</span>
                  </div>
                </div>
              </div>

              {/* Attribution */}
              <div className="text-center text-gray-600 font-sansation-regular text-sm">
                <p>Images by Dentistry at SuburbanSquare.com</p>
                <p>Michael I. Wollock, D.M.D. (610) 649-0313</p>
              </div>
            </div>
          </div>

          {/* Learn More Button */}
          <div className="text-center">
            <button className="bg-[#004B87] hover:bg-[#003366] text-white font-sansation-bold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
