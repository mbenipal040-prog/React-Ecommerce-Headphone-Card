import React, { useState } from 'react'
import headphone from '../public/headphone.png'
import { CiTrophy } from "react-icons/ci";
import { RiDiscountPercentLine } from "react-icons/ri";
import { LuDot } from "react-icons/lu";
import { FaStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa6";
import { GrShareOption } from "react-icons/gr";
import { BsThreeDotsVertical } from "react-icons/bs";

function App() {
  let[count,setcount]=useState(0)
  return (
    <div class="flex justify-center items-center bg-gradient-to-r from-purple-100 via-purple-300 to-purple-800">
      <FaRegHeart class="bg-gray-400 text-white absolute left-[480px] top-80 h-6 w-6 rounded-full p-1"/>
      <GrShareOption  class="bg-gray-400 text-white absolute top-80 h-6 w-6 p-1 rounded-full left-[450px]"/>
      <div class="absolute left-72 top-32 border border-gray-400 rounded-2xl w-10 pl-1.5">1/5</div>
      <BsThreeDotsVertical class="text-gray-400 absolute left-[500px] top-32"/>
      <div class="flex bg-white rounded-2xl mt-26 mb-26">
        <div>
        <img src={headphone} alt="wireless headphones" class="mt-2 ml-2" />
        </div>
        <div>
          <div class="flex border w-24 h-6 border-purple-800 rounded-2xl justify-center items-center mt-8 font-semibold ml-6">
          <div><CiTrophy class="mt-0.5 text-purple-800"/></div><div class="text-sm text-purple-800 ml-1">Bestseller</div>
          </div>
          <div class="flex justify-center items-center border w-24 h-6 border-red-600 rounded-2xl font-semibold absolute right-[410px] top-34">
            <div><RiDiscountPercentLine class="text-red-600"/></div><div class="text-sm text-red-600 ml-1">15% OFF</div>
          </div>
        <h1 class="text-3xl mt-4 font-semibold ml-6 mr-4">Bose QuietComfort </h1>
        <h1 class="text-3xl font-semibold ml-6 mr-8">Bluetooth Headphones - </h1>
        <h1 class="text-3xl font-semibold ml-6">Chilled Lilac</h1>
        <div class="flex ml-6">
        <h2 class="text-sm text-gray-800">187 sold this month</h2>
        <LuDot class="text-gray-400 mt-0.5"/>
        <h3 class="text-sm text-gray-800">Free Shipping Available</h3>
        </div>
        <div class="flex ml-6">
        <p class="font-bold text-xl">$736.27</p>
        <p class="text-sm text-gray-500 mt-2">$648.58</p>
        <div class="flex border border-gray-400  rounded-2xl h-8 justify-center items-center  gap-3 ml-22 mt-4">
        <button onClick={()=>{setcount(count-1)}} class="text-4xl text-purple-800 ml-2 pb-2">-</button>
        <h1 class="text-xl  ">{count}</h1>
        <button onClick={()=>{setcount(count+1)}} class="text-3xl text-purple-800 mr-2 pb-1">+</button>
        </div>
        </div>
        <p class="ml-6 text-green-600 text-sm">In-Stock(12)</p>
        <div class="flex ml-6 mt-2 mb-4">
        <FaStar class="text-amber-500 mt-0.5"/>
        <FaStar class="text-amber-500 mt-0.5"/>
        <FaStar class="text-amber-500 mt-0.5"/>
        <FaStar class="text-amber-500 mt-0.5"/>
        <FaStarHalfAlt class="text-amber-500 mt-0.5"/>
        <p class="text-sm font-bold ml-2">4.4</p>
        <p class="text-sm text-slate-500 ml-1">(2,158)</p>
        <p class="text-sm text-purple-800 font-semibold ml-14">14 questions</p>
        </div>
        </div>
      </div>
    </div>
  )
}

export default App
