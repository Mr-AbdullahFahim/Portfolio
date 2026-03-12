import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fab } from "@fortawesome/free-brands-svg-icons";
import PortfolioCard from "../components/PortfolioCard";
import Link from "next/link";

library.add(fas, far, fab);

export default function TechnicalPortfolio() {
    return (
        <div className="min-h-screen bg-gray-50/50">
            {/* Sticky Top Navigation */}
            <div className="w-full flex justify-between items-center px-8 md:px-16 py-5 bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
                <Link href="/" className="group flex items-center gap-3 text-gray-600 hover:text-[#F42A0F] transition-colors">
                    <div className="bg-gray-100 group-hover:bg-[#F42A0F]/10 p-2 rounded-full transition-colors flex items-center justify-center">
                        <FontAwesomeIcon icon="fa-solid fa-chevron-left" className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-semibold tracking-wide uppercase text-sm">Back to Home</span>
                </Link>
            </div>
            
            <main className="max-w-7xl mx-auto px-8 md:px-16 pt-12 pb-24">
                {/* Page Header */}
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 uppercase">Technical <span className="text-[#F42A0F]">Projects</span></h1>
                    <p className="text-gray-500 max-w-2xl text-lg">A comprehensive collection of my software engineering work, spanning full-stack web platforms, mobile applications, network infrastructure, and cybersecurity research.</p>
                </div>

                <section className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 w-full mx-auto">
                    
                    {/* UI-Heavy Projects (Uses Images) */}
                    <PortfolioCard 
                        title="Auction & League Management System - AuctixLab" 
                        description="Led a team to build a highly scalable sports league auction platform using ASP.NET Core & Angular. Features a real-time points-based bidding system, randomized category auctions, and SignalR integration to broadcast live bids." 
                        link="https://www.auctixlab.cloud"
                        imageUrl="./auctixlab.jpg"
                    />

                    <PortfolioCard 
                        title="Food Delivery Platform - majlisGo" 
                        description="Developed dual mobile applications (admin and client) using React Native to facilitate university student food deliveries. Built a secure backend using Supabase Edge Functions, PostgreSQL, and JWT." 
                        link="https://www.mmuoj.org"
                        imageUrl="./majlisgo.jpg"
                    />

                    <PortfolioCard 
                        title="Academic Timetable Viewer - DCS Times" 
                        description="Built a lightweight, open-source mobile app optimized strictly for fast and reliable viewing of the academic timetable using Ionic React. Automated data extraction from official department spreadsheets." 
                        link="https://github.com/Mr-AbdullahFahim/DCS-Times"
                        imageUrl="./dcstimes.jpg"
                    />

                    {/* Moved ToDo app here since it now uses a fallback icon instead of an image */}
                    <PortfolioCard 
                        title="ToDo Mobile Application" 
                        description="A cross-platform iOS and Android app featuring custom UI components and AI-powered task suggestions via OpenAI APIs. Developed a custom calendar component and implemented Async Storage." 
                        link="https://github.com/Mr-AbdullahFahim/todoApp.git"
                        fallbackIcon="list-check"
                    />

                    {/* Backend & Research Projects (Uses Fallback Icons) */}
                    <PortfolioCard 
                        title="Package Caching Proxy Server" 
                        description="Implemented Dockerized caching proxies on an Ubuntu server using Verdaccio, apt-cacher, and pypi-devpi to locally cache development dependencies. Developed automated shell scripts for deployment." 
                        link="https://github.com/Mr-AbdullahFahim"
                        fallbackIcon="server"
                    />

                    <PortfolioCard 
                        title="Zero Day Attack Detection in SDNs" 
                        description="Final year research project focused on improving network security against previously unknown threats. Exploring detection approaches using traffic analysis, anomaly detection techniques, and honeypots."
                        fallbackIcon="shield-halved"
                    />

                    <PortfolioCard 
                        title="Library Management System" 
                        description="A web-based application developed using Laravel to streamline library operations. Offers features for adding/updating book stock, registering members, and handling checkouts/returns with real-time inventory updates." 
                        link="https://github.com/Mr-AbdullahFahim/LibraryManagementSystem.git"
                        fallbackIcon="book"
                    />

                    <PortfolioCard 
                        title="Alumni Networking & Research Platform" 
                        description="A platform created using Laravel to connect alumni, students, and lecturers. Features secure authentication, a research article module, a job posting module, and real-time messaging powered by Chatify and Pusher." 
                        link="https://github.com/Mr-AbdullahFahim"
                        fallbackIcon="network-wired"
                    />

                </section>
            </main>

            <hr className="m-0 h-px w-full border-0 bg-gradient-to-r from-neutral-200/0 via-slate-300 to-neutral-200/0" />
            <footer className="flex justify-center items-center py-6 bg-white">
                <p className="text-gray-500 text-sm">&copy; 2025 Abdullah Fahim. All rights reserved.</p>
            </footer>
        </div>
    );
}