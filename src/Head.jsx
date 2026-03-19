import React from "react";
import weather from "./weather.webp";
import logo1 from "./logo1.png";

function Head() {
  return (
    <div className="bg-[#0b0f2b] min-h-screen text-white px-6 py-4">

      <div className="flex items-center mx-5 my-5">
        <img src={weather} className="h-14 w-14" alt="Weather Icon" />
        <p className="ml-2 font-semibold text-lg">Weather Now</p>

        <div className="ml-auto bg-gray-700 px-3 py-1 rounded cursor-pointer">
          Units
        </div>
      </div>

      <div className="text-4xl text-center mt-8 font-semibold">
        How’s the sky looking today?
      </div>
      <div className="flex justify-center mt-8 gap-2">
        <input
          type="text"
          placeholder="Search city..."
          className="px-4 py-2 rounded-md text-black w-72"
        />
        <button className="bg-blue-500 px-4 py-2 rounded-md hover:bg-blue-600">
          Search
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">

    
        <div className="lg:col-span-2">


          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-6 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-semibold">Berlin, Germany</h2>
              <p className="text-sm">Tuesday, Aug 5, 2025</p>
            </div>
            <div className="text-5xl font-bold">20°</div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">

            <div className="bg-gray-800 p-4 rounded-lg text-center">
              <p>Feels Like</p>
              <p className="text-lg font-semibold">18°</p>
            </div>

            <div className="bg-gray-800 p-4 rounded-lg text-center">
              <p>Humidity</p>
              <p className="text-lg font-semibold">46%</p>
            </div>

            <div className="bg-gray-800 p-4 rounded-lg text-center">
              <p>Wind</p>
              <p className="text-lg font-semibold">14 km/h</p>
            </div>

            <div className="bg-gray-800 p-4 rounded-lg text-center">
              <p>Precipitation</p>
              <p className="text-lg font-semibold">0 mm</p>
            </div>

          </div>

          <div className="mt-6">
            <h3 className="mb-3 font-semibold">Daily forecast</h3>

            <div className="flex gap-3 overflow-x-auto">

              <div className="bg-gray-800 px-4 py-3 rounded-lg text-center min-w-[80px]">
                <p>Tue</p>
                <p>20° / 14°</p>
              </div>

              <div className="bg-gray-800 px-4 py-3 rounded-lg text-center min-w-[80px]">
                <p>Wed</p>
                <p>21° / 15°</p>
              </div>

              <div className="bg-gray-800 px-4 py-3 rounded-lg text-center min-w-[80px]">
                <p>Thu</p>
                <p>24° / 14°</p>
              </div>

              <div className="bg-gray-800 px-4 py-3 rounded-lg text-center min-w-[80px]">
                <p>Fri</p>
                <p>25° / 13°</p>
              </div>

              <div className="bg-gray-800 px-4 py-3 rounded-lg text-center min-w-[80px]">
                <p>Sat</p>
                <p>21° / 15°</p>
              </div>

              <div className="bg-gray-800 px-4 py-3 rounded-lg text-center min-w-[80px]">
                <p>Sun</p>
                <p>25° / 16°</p>
              </div>

              <div className="bg-gray-800 px-4 py-3 rounded-lg text-center min-w-[80px]">
                <p>Mon</p>
                <p>24° / 15°</p>
              </div>

            </div>
          </div>

        </div>

        <div className="bg-gray-900 p-4 rounded-xl">

          <div className="flex justify-between mb-4">
            <h3 className="font-semibold">Hourly forecast</h3>
            <button className="bg-gray-700 px-2 py-1 rounded text-sm">
              Tuesday
            </button>
          </div>

          <div className="space-y-3">

            <div className="flex justify-between bg-gray-800 px-3 py-2 rounded">
              <span>3 PM</span>
              <span>20°</span>
            </div>

            <div className="flex justify-between bg-gray-800 px-3 py-2 rounded">
              <span>4 PM</span>
              <span>20°</span>
            </div>

            <div className="flex justify-between bg-gray-800 px-3 py-2 rounded">
              <span>5 PM</span>
              <span>20°</span>
            </div>

            <div className="flex justify-between bg-gray-800 px-3 py-2 rounded">
              <span>6 PM</span>
              <span>19°</span>
            </div>

            <div className="flex justify-between bg-gray-800 px-3 py-2 rounded">
              <span>7 PM</span>
              <span>18°</span>
            </div>

            <div className="flex justify-between bg-gray-800 px-3 py-2 rounded">
              <span>8 PM</span>
              <span>18°</span>
            </div>

            <div className="flex justify-between bg-gray-800 px-3 py-2 rounded">
              <span>9 PM</span>
              <span>17°</span>
            </div>

            <div className="flex justify-between bg-gray-800 px-3 py-2 rounded">
              <span>10 PM</span>
              <span>17°</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Head;