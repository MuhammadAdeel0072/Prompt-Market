import { Star, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './Button';

export const PromptCard = ({ prompt }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={`https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=400&q=80`} 
          alt={prompt.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold text-slate-700 shadow-sm">
          {prompt.category}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-slate-900 line-clamp-1">
            {prompt.title}
          </h3>
          <div className="flex items-center gap-1 text-amber-500 bg-amber-50 px-2 py-0.5 rounded-full">
            <Star className="h-3 w-3 fill-current" />
            <span className="text-xs font-bold">{Number(prompt?.rating || 5).toFixed(1)}</span>
          </div>
        </div>
        
        <p className="text-slate-500 text-sm line-clamp-2 mb-4 flex-grow">
          {prompt?.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center text-white text-xs font-bold">
              {(prompt?.creator || 'A').charAt(0)}
            </div>
            <span className="text-xs text-slate-500">{prompt?.creator || 'AI Creator'}</span>
          </div>
          <span className="font-bold text-lg text-slate-900">${prompt?.price || 0}</span>
        </div>

        <Link to={`/prompt/${prompt.prompt_id}`} className="mt-4">
          <Button className="w-full group-hover:bg-primary-700">
            View Details
          </Button>
        </Link>
      </div>
    </div>
  );
};
