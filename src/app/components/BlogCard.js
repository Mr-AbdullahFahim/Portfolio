import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCalendar, faClock } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

export default function BlogCard({ id, title, excerpt, date, readTime, category }) {
  return (
    <Link href={`/blog/${id}`} className="group relative bg-white shadow-sm rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl hover:border-[#F42A0F]/40 transition-all duration-300 flex flex-col h-full hover:-translate-y-1 cursor-pointer block">
      {/* Accent gradient line that appears on hover */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#F42A0F] to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
      
      <div className="p-8 flex flex-col flex-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#F42A0F] mb-3 block">
          {category}
        </span>
        
        <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-[#F42A0F] transition-colors duration-300 line-clamp-2">
          {title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-8 flex-1 leading-relaxed text-justify line-clamp-3">
          {excerpt}
        </p>
        
        <div className="flex items-center justify-between text-xs text-gray-400 mt-auto pt-4 border-t border-gray-100">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <FontAwesomeIcon icon={faCalendar} /> {date}
            </span>
            <span className="flex items-center gap-1.5">
              <FontAwesomeIcon icon={faClock} /> {readTime} min read
            </span>
          </div>
          <FontAwesomeIcon icon={faArrowRight} className="text-[#F42A0F] transform group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}