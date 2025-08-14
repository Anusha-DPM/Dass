'use client';

import { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

export default function AskExpertSection() {
  const swiperRef = useRef<any>(null);

  const goNext = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideNext();
    }
  };

  const goPrev = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slidePrev();
    }
  };

  const expertVideos = [
    {
      id: 1,
      image: "/images/video1-img.jpg",
      title: "",
      expert: "",
      practice: "",
      youtubeUrl: "https://youtu.be/example1"
    },
    {
      id: 2,
      image: "/images/video3-img.jpg",
      title: "",
      expert: "",
      practice: "",
      youtubeUrl: "https://youtu.be/example2"
    },
    {
      id: 3,
      image: "/images/video4-img.jpg",
      title: "",
      expert: "",
      practice: "",
      youtubeUrl: "https://youtu.be/example3"
    }
  ];

  const handleCardClick = (youtubeUrl: string) => {
    window.open(youtubeUrl, '_blank');
  };

  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="w-full px-4 md:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Title */}
          <h2 className="text-[32px] font-sansation-bold text-[#004B87] text-center mb-12 md:mb-16">
            Ask the Expert
          </h2>
          
          {/* Swiper Carousel */}
          <div className="relative">
                                                   <Swiper
                ref={swiperRef}
                modules={[Pagination]}
                spaceBetween={24}
                slidesPerView={1}
                breakpoints={{
                  640: {
                    slidesPerView: 2,
                    spaceBetween: 24,
                  },
                  1024: {
                    slidesPerView: 3,
                    spaceBetween: 32,
                  },
                }}
                pagination={{
                  clickable: true,
                  el: '.swiper-pagination',
                  bulletClass: 'swiper-pagination-bullet',
                  bulletActiveClass: 'swiper-pagination-bullet-active',
                }}
                className="!pb-12"
                loop={true}
              >
              {expertVideos.map((video) => (
                <SwiperSlide key={video.id}>
                  <div 
                    className="group cursor-pointer transform transition-all duration-300 hover:scale-105"
                    onClick={() => handleCardClick(video.youtubeUrl)}
                  >
                                         {/* Video Card */}
                     <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                       {/* Video Thumbnail */}
                      <div className="relative overflow-hidden">
                        <img 
                          src={video.image} 
                          alt={video.title} 
                          className="w-full h-48 md:h-56 object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        
                        {/* Play Button Overlay */}
                        <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center">
                            <svg className="w-8 h-8 text-[#004B87] ml-1" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z"/>
                            </svg>
                          </div>
                        </div>
                      </div>
                      
                      
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            
                         {/* Custom Navigation Buttons - Outside Swiper */}
             <button 
               onClick={goPrev}
               className="absolute -left-8 md:-left-12 lg:-left-16 top-1/2 transform -translate-y-1/2 z-10 bg-white rounded-full p-3 shadow-lg hover:bg-gray-50 transition-colors duration-200 border border-gray-200"
             >
               <svg className="w-6 h-6 text-[#004B87]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
               </svg>
             </button>
             
             <button 
               onClick={goNext}
               className="absolute -right-8 md:-right-12 lg:-right-16 top-1/2 transform -translate-y-1/2 z-10 bg-white rounded-full p-3 shadow-lg hover:bg-gray-50 transition-colors duration-200 border border-gray-200"
             >
               <svg className="w-6 h-6 text-[#004B87]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
               </svg>
             </button>
            
            {/* Custom Pagination */}
            <div className="swiper-pagination flex justify-center space-x-2 mt-6"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
