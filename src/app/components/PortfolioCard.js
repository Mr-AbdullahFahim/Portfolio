import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faLink } from "@fortawesome/free-solid-svg-icons";

export default function PortfolioCard({ title, description, link, imageUrl, fallbackIcon = 'code' }) {
  return (
    <div className="group relative bg-white shadow-sm rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl hover:border-[#F42A0F]/40 transition-all duration-300 flex flex-col h-full hover:-translate-y-1">
      {/* Accent gradient line that appears on hover */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#F42A0F] to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
      
      {/* Project Image or Fallback Section */}
      <div className="relative w-full h-56 bg-gray-50 overflow-hidden border-b border-gray-100">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={`${title} preview`} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out" 
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200 text-gray-300 group-hover:from-gray-100 group-hover:to-gray-200 transition-colors duration-500">
            <FontAwesomeIcon 
                icon={['fas', fallbackIcon]} 
                className="text-7xl opacity-40 group-hover:scale-110 group-hover:opacity-60 group-hover:text-[#F42A0F] transition-all duration-500 ease-out" 
            />
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-8 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
        <p className="text-gray-600 text-sm mb-8 flex-1 leading-relaxed text-justify">{description}</p>
        
        {/* Conditional Button / Badge Rendering */}
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gray-50 hover:bg-[#F42A0F] text-gray-700 hover:text-white font-medium text-sm mt-auto py-3 px-6 rounded-xl transition-colors duration-300 w-fit"
          >
            <FontAwesomeIcon icon={faLink} className="w-4 h-4" />
            <span>Visit Project</span>
            <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3 transition-transform group-hover:translate-x-1" />
          </a>
        ) : (
          <div className="inline-flex items-center justify-center gap-2 bg-orange-50/50 text-orange-600 font-medium text-sm mt-auto py-3 px-6 rounded-xl w-fit border border-orange-100 cursor-default">
            <FontAwesomeIcon icon={['fas', 'flask']} className="w-4 h-4" />
            <span>Ongoing Research</span>
          </div>
        )}
      </div>
    </div>
  );
}