import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fab } from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";
import BlogCard from "../components/BlogCard";
import { blogPosts } from "./data"; // Import the data we just created

library.add(fas, far, fab);

export default function BlogList() {
    return (
        <div className="min-h-screen bg-gray-50/50 flex flex-col">
            {/* Sticky Top Navigation */}
            <div className="w-full flex justify-between items-center px-8 md:px-16 py-5 bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
                <Link href="/" className="group flex items-center gap-3 text-gray-600 hover:text-[#F42A0F] transition-colors">
                    <div className="bg-gray-100 group-hover:bg-[#F42A0F]/10 p-2 rounded-full transition-colors flex items-center justify-center">
                        <FontAwesomeIcon icon="fa-solid fa-chevron-left" className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-semibold tracking-wide uppercase text-sm">Back to Home</span>
                </Link>
            </div>
            
            <main className="max-w-7xl mx-auto px-8 md:px-16 pt-12 pb-24 flex-1 w-full">
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 uppercase">My <span className="text-[#F42A0F]">Blog</span></h1>
                    <p className="text-gray-500 max-w-2xl text-lg">Thoughts, tutorials, and research reflections on full-stack development, network security, and digital design.</p>
                </div>

                <section className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 w-full mx-auto">
                    {blogPosts.map((post) => (
                        <BlogCard 
                            key={post.id}
                            id={post.id}
                            title={post.title}
                            excerpt={post.excerpt}
                            date={post.date}
                            readTime={post.readTime}
                            category={post.category}
                        />
                    ))}
                </section>
            </main>

            <hr className="m-0 h-px w-full border-0 bg-gradient-to-r from-neutral-200/0 via-slate-300 to-neutral-200/0" />
            <footer className="flex justify-center items-center py-6 bg-white">
                <p className="text-gray-500 text-sm">&copy; 2025 Abdullah Fahim. All rights reserved.</p>
            </footer>
        </div>
    );
}