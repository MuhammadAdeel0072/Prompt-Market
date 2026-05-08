export const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <span className="font-bold text-xl text-gradient">PromptMarket</span>
            <p className="mt-4 text-slate-500 max-w-sm">
              The premier marketplace for high-quality, professional AI prompts. Supercharge your workflow today.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 tracking-wider uppercase">Platform</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-slate-500 hover:text-primary-600 transition-colors">Browse</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary-600 transition-colors">Categories</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary-600 transition-colors">Become a Creator</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 tracking-wider uppercase">Support</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-slate-500 hover:text-primary-600 transition-colors">Help Center</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary-600 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-200 pt-8 flex items-center justify-between">
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} PromptMarket. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
