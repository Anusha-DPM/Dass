'use client';

export default function Footer() {
  return (
    <footer className="w-full">
      {/* Main Footer Section */}
      <div className="bg-[#004B87] text-white py-16 md:py-20">
        <div className="w-full px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Three Column Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {/* Left Column - Dentist Info */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-sansation-bold mb-2">
                    Dr. Michael I. Wollock, D.M.D.
                  </h3>
                  <p className="text-gray-300 font-sansation-regular text-sm md:text-base">
                    Dentistry at Suburban Square
                  </p>
                </div>
                
                <div className="space-y-2">
                  <p className="font-sansation-regular text-sm md:text-base">
                    69 W Lancaster Ave<br />
                    Ardmore, PA 19003
                  </p>
                  <p className="font-sansation-regular text-sm md:text-base">
                    Phone: (610) 649-0313
                  </p>
                </div>
                
                <p className="text-gray-300 font-sansation-regular text-sm">
                  Conveniently located in Suburban Square
                </p>
              </div>

              {/* Center Column - Quote & Social Media */}
              <div className="space-y-6 text-center md:text-left">
                <blockquote className="italic font-sansation-regular text-base md:text-lg leading-relaxed">
                  &ldquo;Your smile is your FIRST IMPRESSION. Make it COUNT with QUALITY dental care.&rdquo;
                </blockquote>
                
                {/* Social Media Icons */}
                <div className="flex justify-center md:justify-start space-x-4">
                  {/* Facebook */}
                  <a 
                    href="#" 
                    className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center hover:bg-white hover:text-[#004B87] transition-all duration-300"
                    aria-label="Facebook"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  
                  {/* YouTube */}
                  <a 
                    href="#" 
                    className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center hover:bg-white hover:text-[#004B87] transition-all duration-300"
                    aria-label="YouTube"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </a>
                  
                  {/* Instagram */}
                  <a 
                    href="#" 
                    className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center hover:bg-white hover:text-[#004B87] transition-all duration-300"
                    aria-label="Instagram"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.718-1.297c-.875.807-2.026 1.297-3.323 1.297s-2.448-.49-3.323-1.297c-.807-.875-1.297-2.026-1.297-3.323s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323z"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Right Column - Business Hours */}
              <div className="space-y-4">
                <h3 className="text-xl md:text-2xl font-sansation-bold mb-4">
                  Business Hours
                </h3>
                
                <div className="space-y-2 font-sansation-regular text-sm md:text-base">
                  <div className="flex justify-between">
                    <span>Monday:</span>
                    <span>8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tuesday:</span>
                    <span>8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Wednesday:</span>
                    <span>8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Thursday:</span>
                    <span>8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Friday:</span>
                    <span>8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday:</span>
                    <span className="text-yellow-300">Hours by Appointment</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday:</span>
                    <span className="text-red-300">Closed</span>
                  </div>
                </div>
                
                <p className="text-gray-300 font-sansation-regular text-xs mt-4">
                  *Hours are subject to change
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gold Gradient Strip */}
      <div className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 py-4">
        <div className="w-full px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-8 text-center">
              {/* Copyright */}
              <p className="text-gray-800 font-sansation-regular text-sm">
                © 2024 Dentistry at Suburban Square. All rights reserved.
              </p>
              
              {/* Links */}
              <div className="flex flex-wrap justify-center space-x-4 md:space-x-6">
                <a 
                  href="#" 
                  className="text-gray-800 hover:text-gray-600 font-sansation-regular text-sm transition-colors duration-200"
                >
                  Privacy Policy
                </a>
                <a 
                  href="#" 
                  className="text-gray-800 hover:text-gray-600 font-sansation-regular text-sm transition-colors duration-200"
                >
                  Terms and Conditions
                </a>
                <a 
                  href="#" 
                  className="text-gray-800 hover:text-gray-600 font-sansation-regular text-sm transition-colors duration-200"
                >
                  Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
