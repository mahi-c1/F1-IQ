import React from 'react';
import f1Wallpaper from './images/f1-wallpaper.jpeg';

const ImageHero = () => {
  return (
    <div
      className="relative h-screen w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${f1Wallpaper})` }}
    >
      {/* Dark overlay with slightly less opacity for better contrast */}
      <div className="absolute inset-0 bg-black bg-opacity-70"></div>

      {/* Content container on left */}
      <div className="absolute inset-0 flex items-center justify-start px-12">
        <div className="max-w-xl text-left text-white space-y-6 z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            F1-IQ
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            Dive into the theory, master the tech, and feel the pulse of Formula 1 innovation.
          </p>

          {/* Buttons */}
          <div className="flex space-x-6">
            <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-md transition-shadow shadow-lg">
              Watch video
            </button>
            <button className="bg-transparent border border-white hover:bg-white hover:text-black font-semibold py-3 px-6 rounded-md transition-colors shadow-lg">
              Contact us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageHero;
