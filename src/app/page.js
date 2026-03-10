"use client"
import { useState } from "react";
import ButtonCard from "./components/ButtonCard";
import Contactus from "./components/Contactus";
import Navbar from "./components/Navbar";
import Sectiontitle from "./components/Sectiontitle";
import Sidenav from "./components/Sidenav";
import Image from "next/image";

export default function Home() {
  const navigate = (path) => {
      const section = document.getElementById(path);
      if(path){
          section.scrollIntoView({behavior:"smooth"});
      }
  }
  const [isopen,setisopen]=useState(false);
  
  return (
    <div className="grid">
      <Navbar open={setisopen}/>
      <Sidenav open={isopen}/>
      
      <section id="heroSection" className="grid lg:grid-cols-5 w-full h-lvh overflow-hidden -mt-16 pt-16">
        <div className="grid lg:justify-self-end justify-self-center items-center lg:col-span-3 ">
          <div className="ml-4">
            <div className="relative">
              <p className="uppercase col-span-1 grid bottom-0 absolute">-Hello!</p>
              <div className="grid items-end justify-self-center overflow-hidden md:h-96 h-64 translate-x-10 lg:hidden col-span-3">
                <img src="./Abdullah.png" alt="profile picture" className="md:w-[420px] w-[300px]"/>
              </div>
            </div>
            <h1 className="md:text-5xl text-3xl font-extrabold uppercase w-fit">I'm <span className="text-[#F42A0F]">Abdullah</span> Fahim</h1>
            <p className="md:text-xl text-sm font-extralight text-gray-700 mt-2 mb-3 w-fit">
              BSc in Computer Science[UG]  |  Graphic Designer  |<br/>Full-stack Developer  |  PV Team Lead @ IEEE SB UoJ
            </p>
            <button onClick={()=>navigate("Contactus")} className="bg-[#F42A0F] py-2 px-4 rounded-xl text-sm text-white flex items-center uppercase">Contact Us!</button>
          </div>
        </div>
        <div className="hidden lg:col-span-2 lg:grid items-end justify-self-start">
          <img src="Abdullah.png" alt="profile picture" className="w-[420px]"/>
        </div>
      </section>

      <section id="Portfolio" className="lg:h-screen mx-auto pt-20 uppercase">
        <Sectiontitle coloredtitle="Portfolio" title="of work"/>
        <div className="grid lg:grid-cols-2 mx-auto pt-20 lg:gap-20 gap-10">
          <ButtonCard url="./web button.png" alt="Web portfolio Button Icon" title="Projects & Course work" path="webportfolio"/>
          <ButtonCard url="./design button.png" alt="Design portfolio Button Icon" title="Graphic Design Works" path="designportfolio"/>
        </div>
      </section>

      <section id="Experience" className="mx-auto gap-10 pt-20 w-full mb-40 px-4 md:px-0">
        <Sectiontitle coloredtitle="Experience" title="in Related Fields"/>
        
        {/* DESKTOP TIMELINE */}
        <div className="relative max-w-5xl mx-auto w-full pt-16 hidden md:block">
          
          {/* Item 1 - Left */}
          <div className="flex items-start w-full pb-16 relative z-10 group">
            <div className="w-1/2 text-right pr-8">
              <h3 className="font-semibold text-lg -mb-1">Software Developer Intern</h3>
              <h4 className="font-medium text-base -mb-1">Woocurs</h4>
              <p className="font-thin text-gray-600">Jan 2025 - Jul 2025</p>
            </div>
            {/* The Dot */}
            <div className="absolute left-1/2 transform -translate-x-1/2 mt-1.5 h-3 w-3 rounded-full bg-slate-400 z-10"></div>
            {/* The Line (hides on the last item) */}
            <div className="absolute left-1/2 transform -translate-x-1/2 top-3 -bottom-3 w-[2px] bg-gray-500 -z-10 group-last:hidden"></div>
            <div className="w-1/2 pl-8"></div>
          </div>

          {/* Item 2 - Right */}
          <div className="flex items-start w-full pb-16 relative z-10 group">
            <div className="w-1/2 pr-8"></div>
            <div className="absolute left-1/2 transform -translate-x-1/2 mt-1.5 h-3 w-3 rounded-full bg-slate-400 z-10"></div>
            <div className="absolute left-1/2 transform -translate-x-1/2 top-3 -bottom-3 w-[2px] bg-gray-500 -z-10 group-last:hidden"></div>
            <div className="w-1/2 text-left pl-8">
              <h3 className="font-semibold text-lg -mb-1">Practical Assistant - IoT</h3>
              <h4 className="font-medium text-base -mb-1">University of Jaffna</h4>
              <p className="font-thin text-gray-600">Feb 2025 - Apr 2025</p>
            </div>
          </div>

          {/* Item 3 - Left */}
          <div className="flex items-start w-full pb-16 relative z-10 group">
            <div className="w-1/2 text-right pr-8">
              <h3 className="font-semibold text-lg -mb-1">Media Coordinator</h3>
              <h4 className="font-medium text-base -mb-1">IEEE Sri Lanka Section SIGHT - NENASA</h4>
              <p className="font-thin text-gray-600">Apr 2024 - Present</p>
            </div>
            <div className="absolute left-1/2 transform -translate-x-1/2 mt-1.5 h-3 w-3 rounded-full bg-slate-400 z-10"></div>
            <div className="absolute left-1/2 transform -translate-x-1/2 top-3 -bottom-3 w-[2px] bg-gray-500 -z-10 group-last:hidden"></div>
            <div className="w-1/2 pl-8"></div>
          </div>

          {/* Item 4 - Right */}
          <div className="flex items-start w-full pb-16 relative z-10 group">
            <div className="w-1/2 pr-8"></div>
            <div className="absolute left-1/2 transform -translate-x-1/2 mt-1.5 h-3 w-3 rounded-full bg-slate-400 z-10"></div>
            <div className="absolute left-1/2 transform -translate-x-1/2 top-3 -bottom-3 w-[2px] bg-gray-500 -z-10 group-last:hidden"></div>
            <div className="w-1/2 text-left pl-8">
              <h3 className="font-semibold text-lg -mb-1">Public Visibility Team Lead</h3>
              <h4 className="font-medium text-base -mb-1">IEEE Student Branch University of Jaffna</h4>
              <p className="font-thin text-gray-600">Feb 2024 - Present</p>
            </div>
          </div>

          {/* Item 5 - Left */}
          <div className="flex items-start w-full pb-16 relative z-10 group">
            <div className="w-1/2 text-right pr-8">
              <h3 className="font-semibold text-lg -mb-1">Public Visibility Team Member</h3>
              <h4 className="font-medium text-base -mb-1">IEEE Student Branch University of Jaffna</h4>
              <p className="font-thin text-gray-600">Jan 2023 - Feb 2024</p>
            </div>
            <div className="absolute left-1/2 transform -translate-x-1/2 mt-1.5 h-3 w-3 rounded-full bg-slate-400 z-10"></div>
            <div className="absolute left-1/2 transform -translate-x-1/2 top-3 -bottom-3 w-[2px] bg-gray-500 -z-10 group-last:hidden"></div>
            <div className="w-1/2 pl-8"></div>
          </div>

          {/* Item 6 - Right (Last item, line is hidden automatically) */}
          <div className="flex items-start w-full relative z-10 group">
            <div className="w-1/2 pr-8"></div>
            <div className="absolute left-1/2 transform -translate-x-1/2 mt-1.5 h-3 w-3 rounded-full bg-slate-400 z-10"></div>
            <div className="absolute left-1/2 transform -translate-x-1/2 top-3 -bottom-3 w-[2px] bg-gray-500 -z-10 group-last:hidden"></div>
            <div className="w-1/2 text-left pl-8">
              <h3 className="font-semibold text-lg -mb-1">Graphic Designer</h3>
              <h4 className="font-medium text-base -mb-1">Gavel Club University of Jaffna</h4>
              <p className="font-thin text-gray-600">Jan 2023 - Apr 2024</p>
            </div>
          </div>
        </div>

        {/* MOBILE TIMELINE */}
        <div className="relative w-full pt-16 md:hidden max-w-sm mx-auto">
          
          {/* Item 1 */}
          <div className="relative flex items-start pb-12 group">
            {/* The Dot */}
            <div className="absolute left-4 transform -translate-x-1/2 mt-1.5 h-3 w-3 rounded-full bg-slate-400 z-10"></div>
            {/* The Line (hides on the last item) */}
            <div className="absolute left-4 transform -translate-x-1/2 top-3 -bottom-3 w-[2px] bg-gray-500 z-0 group-last:hidden"></div>
            <div className="pl-10 text-left w-full">
              <h3 className="font-semibold text-lg -mb-1">Software Developer Intern</h3>
              <h4 className="font-medium text-sm -mb-1">Woocurs</h4>
              <p className="font-thin text-gray-600">Jan 2025 - Jul 2025</p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="relative flex items-start pb-12 group">
            <div className="absolute left-4 transform -translate-x-1/2 mt-1.5 h-3 w-3 rounded-full bg-slate-400 z-10"></div>
            <div className="absolute left-4 transform -translate-x-1/2 top-3 -bottom-3 w-[2px] bg-gray-500 z-0 group-last:hidden"></div>
            <div className="pl-10 text-left w-full">
              <h3 className="font-semibold text-lg -mb-1">Practical Assistant - IoT</h3>
              <h4 className="font-medium text-sm -mb-1">University of Jaffna</h4>
              <p className="font-thin text-gray-600">Feb 2025 - Apr 2025</p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="relative flex items-start pb-12 group">
            <div className="absolute left-4 transform -translate-x-1/2 mt-1.5 h-3 w-3 rounded-full bg-slate-400 z-10"></div>
            <div className="absolute left-4 transform -translate-x-1/2 top-3 -bottom-3 w-[2px] bg-gray-500 z-0 group-last:hidden"></div>
            <div className="pl-10 text-left w-full">
              <h3 className="font-semibold text-lg -mb-1">Media Coordinator</h3>
              <h4 className="font-medium text-sm -mb-1">IEEE Sri Lanka Section SIGHT - NENASA</h4>
              <p className="font-thin text-gray-600">Apr 2024 - Present</p>
            </div>
          </div>

          {/* Item 4 */}
          <div className="relative flex items-start pb-12 group">
            <div className="absolute left-4 transform -translate-x-1/2 mt-1.5 h-3 w-3 rounded-full bg-slate-400 z-10"></div>
            <div className="absolute left-4 transform -translate-x-1/2 top-3 -bottom-3 w-[2px] bg-gray-500 z-0 group-last:hidden"></div>
            <div className="pl-10 text-left w-full">
              <h3 className="font-semibold text-lg -mb-1">Public Visibility Team Lead</h3>
              <h4 className="font-medium text-sm -mb-1">IEEE Student Branch University of Jaffna</h4>
              <p className="font-thin text-gray-600">Feb 2024 - Present</p>
            </div>
          </div>

          {/* Item 5 */}
          <div className="relative flex items-start pb-12 group">
            <div className="absolute left-4 transform -translate-x-1/2 mt-1.5 h-3 w-3 rounded-full bg-slate-400 z-10"></div>
            <div className="absolute left-4 transform -translate-x-1/2 top-3 -bottom-3 w-[2px] bg-gray-500 z-0 group-last:hidden"></div>
            <div className="pl-10 text-left w-full">
              <h3 className="font-semibold text-lg -mb-1">Public Visibility Team Member</h3>
              <h4 className="font-medium text-sm -mb-1">IEEE Student Branch University of Jaffna</h4>
              <p className="font-thin text-gray-600">Jan 2023 - Feb 2024</p>
            </div>
          </div>

          {/* Item 6 (Last item, line is hidden automatically) */}
          <div className="relative flex items-start group">
            <div className="absolute left-4 transform -translate-x-1/2 mt-1.5 h-3 w-3 rounded-full bg-slate-400 z-10"></div>
            <div className="absolute left-4 transform -translate-x-1/2 top-3 -bottom-3 w-[2px] bg-gray-500 z-0 group-last:hidden"></div>
            <div className="pl-10 text-left w-full">
              <h3 className="font-semibold text-lg -mb-1">Graphic Designer</h3>
              <h4 className="font-medium text-sm -mb-1">Gavel Club University of Jaffna</h4>
              <p className="font-thin text-gray-600">Jan 2023 - Apr 2024</p>
            </div>
          </div>
        </div>
      </section>

      <section id="Contactus" className="pt-20">
        <Sectiontitle coloredtitle="Contact" title="Us" />
        <Contactus/>
      </section>
      
      <hr className="m-0 h-px w-full border-0 bg-gradient-to-r from-neutral-200/0 via-slate-700 to-neutral-200/0" />
      <footer className="flex justify-center items-center py-4">
        <p className="text-gray-800 ">&copy; 2025 Abdullah Fahim. All rights reserved.</p>
      </footer>
    </div>
  );
}