import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faCalendar, faClock } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { blogPosts } from "../data";
import { notFound } from "next/navigation";

// 1. Add 'async' to the function definition
export default async function BlogPost({ params }) {
    // 2. Await the params Promise to unwrap it
    const resolvedParams = await params;
    
    // 3. Now you can safely use resolvedParams.id
    const post = blogPosts.find(p => p.id === resolvedParams.id);

    // If the user types a random URL, show a 404 page
    if (!post) {
        return notFound();
    }

    return (
        <div className="min-h-screen bg-gray-50/50">
            {/* Sticky Top Navigation */}
            <div className="w-full flex justify-between items-center px-8 md:px-16 py-5 bg-white border-b border-gray-200 sticky top-0 z-20 shadow-sm">
                <Link href="/" className="group flex items-center gap-3 text-gray-600 hover:text-[#F42A0F] transition-colors">
                    <span className="font-semibold tracking-wide uppercase text-sm">Portfolio Home</span>
                </Link>
            </div>

            <main className="max-w-4xl mx-auto px-6 md:px-12 pt-12 pb-24">
                
                {/* Back to Blog List Button */}
                <Link 
                    href="/blog"
                    className="inline-flex items-center gap-2 text-gray-500 hover:text-[#F42A0F] transition-colors mb-10 font-medium text-sm"
                >
                    <FontAwesomeIcon icon={faArrowLeft} />
                    Back to Articles
                </Link>

                <article className="bg-white p-8 md:p-14 rounded-3xl shadow-sm border border-gray-100">
                    {/* Article Header */}
                    <header className="mb-12 border-b border-gray-100 pb-8">
                        <span className="text-sm font-bold uppercase tracking-wider text-[#F42A0F] mb-4 block">
                            {post.category}
                        </span>
                        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                            {post.title}
                        </h1>
                        <div className="flex items-center gap-6 text-sm text-gray-400">
                            <span className="flex items-center gap-2">
                                <FontAwesomeIcon icon={faCalendar} /> {post.date}
                            </span>
                            <span className="flex items-center gap-2">
                                <FontAwesomeIcon icon={faClock} /> {post.readTime} min read
                            </span>
                        </div>
                    </header>

                    {/* Render Content Blocks dynamically */}
                    <div className="text-gray-800">
                        {post.content.map((block, index) => {
                            if (block.type === "h3") {
                                return (
                                    <h3 key={index} className="text-2xl font-bold text-gray-900 mt-10 mb-4">
                                        {block.text}
                                    </h3>
                                );
                            }
                            return (
                                <p key={index} className="text-lg leading-relaxed text-gray-600 mb-6 text-justify">
                                    {block.text}
                                </p>
                            );
                        })}
                    </div>
                </article>

            </main>

            <hr className="m-0 h-px w-full border-0 bg-gradient-to-r from-neutral-200/0 via-slate-300 to-neutral-200/0" />
            <footer className="flex justify-center items-center py-6 bg-white">
                <p className="text-gray-500 text-sm">&copy; 2025 Abdullah Fahim. All rights reserved.</p>
            </footer>
        </div>
    );
}