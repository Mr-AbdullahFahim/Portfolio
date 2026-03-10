"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fab } from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

library.add(fas, far, fab);

export default function Designportfolio() {
    const [filenames, setFilenames] = useState([]);
    const [selectedImage, setSelectedImage] = useState(null);

    // Fetch the images from our secure API route when the page loads
    useEffect(() => {
        const fetchImages = async () => {
            try {
                const response = await fetch('/api/designs');
                const data = await response.json();
                if (data.files) {
                    setFilenames(data.files);
                }
            } catch (error) {
                console.error("Failed to fetch images:", error);
            }
        };
        fetchImages();
    }, []);

    // Function to close the lightbox when clicking outside the image
    const handleCloseLightbox = (e) => {
        if (e.target.id === "lightbox-backdrop") {
            setSelectedImage(null);
        }
    };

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
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 uppercase">Design <span className="text-[#F42A0F]">Gallery</span></h1>
                    <p className="text-gray-500 max-w-2xl text-lg">A showcase of my graphic design work, focusing on visual identity, layout structure, and creative branding.</p>
                </div>

                {/* CSS Masonry Layout */}
                <section className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6 w-full mx-auto">
                    {filenames.map((filename, index) => (
                        <div 
                            key={index} 
                            onClick={() => setSelectedImage(`/designs/${filename}`)}
                            className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 break-inside-avoid border border-gray-200/60 bg-white cursor-pointer"
                        >
                            <Image
                                src={`/designs/${filename}`}
                                alt={`Gallery Asset ${index}`}
                                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
                                width={400}
                                height={400}
                            />
                            {/* Hover Overlay with Magnify Icon */}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="bg-white/20 backdrop-blur-md p-3 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                     <FontAwesomeIcon icon={['fas', 'magnifying-glass-plus']} className="text-white text-xl" />
                                </div>
                            </div>
                        </div>
                    ))}
                </section>
                
                {filenames.length === 0 && (
                    <p className="text-center text-gray-500 py-10 flex flex-col items-center gap-3">
                        <FontAwesomeIcon icon={['fas', 'spinner']} className="animate-spin text-2xl text-gray-400" />
                        Loading gallery...
                    </p>
                )}
            </main>

            <hr className="m-0 h-px w-full border-0 bg-gradient-to-r from-neutral-200/0 via-slate-300 to-neutral-200/0" />
            <footer className="flex justify-center items-center py-6 bg-white">
                <p className="text-gray-500 text-sm">&copy; 2025 Abdullah Fahim. All rights reserved.</p>
            </footer>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div 
                    id="lightbox-backdrop"
                    onClick={handleCloseLightbox}
                    className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-10 cursor-zoom-out animate-fadeIn"
                >
                    <div className="relative max-w-5xl w-full h-full flex items-center justify-center">
                        {/* Close Button */}
                        <button 
                            onClick={() => setSelectedImage(null)}
                            className="absolute top-4 right-4 z-50 bg-black/50 hover:bg-[#F42A0F] text-white rounded-full w-12 h-12 flex items-center justify-center transition-colors duration-300"
                        >
                            <FontAwesomeIcon icon={['fas', 'xmark']} className="text-2xl" />
                        </button>
                        
                        <img 
                            src={selectedImage} 
                            alt="Enlarged design work" 
                            className="max-h-full max-w-full object-contain rounded-lg shadow-2xl cursor-default"
                        />
                    </div>
                </div>
            )}
        </div>
    );
}