import { ArrowRight, Zap, Shield, Target, Sparkles, TrendingUp, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { PromptCard } from '../components/PromptCard';
import { usePrompts } from '../context/PromptContext';

export const LandingPage = () => {
  const { prompts, loading, user } = usePrompts();
  const featuredPrompts = Array.isArray(prompts) ? prompts.slice(0, 3) : [];

  const features = [
    {
      icon: <Zap className="h-6 w-6 text-amber-500" />,
      title: 'Ready to Use',
      description: 'Copy and paste directly into ChatGPT, Midjourney, or Claude.'
    },
    {
      icon: <Target className="h-6 w-6 text-primary-500" />,
      title: 'Highly Optimized',
      description: 'Tested and refined prompts that produce consistent high-quality AI outputs.'
    },
    {
      icon: <Shield className="h-6 w-6 text-emerald-500" />,
      title: 'Quality Assured',
      description: 'A curated marketplace where every prompt is reviewed for excellence.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-gradient-to-b from-primary-200/30 to-transparent blur-3xl -z-10 rounded-full"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-slate-100 text-primary-600 font-semibold text-sm mb-10 animate-fade-in-up">
            <Sparkles className="h-4 w-4" />
            <span>Discover the Future of Prompt Engineering</span>
          </div>
          
          <h1 className="text-6xl lg:text-8xl font-black text-slate-900 tracking-tight mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Elevate Your <br />
            <span className="text-gradient">AI Experience</span>
          </h1>
          
          <p className="text-xl lg:text-2xl text-slate-600 max-w-3xl mx-auto mb-12 animate-fade-in-up leading-relaxed" style={{ animationDelay: '0.2s' }}>
            The premier marketplace to discover, buy, and sell high-performance AI prompts. 
            Stop guessing and start getting perfect results every time.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/browse">
              <Button className="px-10 py-5 text-xl w-full sm:w-auto flex items-center justify-center gap-2 shadow-xl shadow-primary-500/20">
                Browse Prompts <ArrowRight className="h-6 w-6" />
              </Button>
            </Link>
            {!user && (
              <Link to="/auth">
                <Button variant="secondary" className="px-10 py-5 text-xl w-full sm:w-auto">
                  Join Marketplace
                </Button>
              </Link>
            )}
            {user && (
              <Link to="/dashboard">
                <Button variant="outline" className="px-10 py-5 text-xl w-full sm:w-auto">
                  Go to Dashboard
                </Button>
              </Link>
            )}
          </div>

          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40 grayscale animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="flex items-center justify-center gap-2 font-bold text-xl"><Sparkles /> ChatGPT</div>
            <div className="flex items-center justify-center gap-2 font-bold text-xl"><Layers /> Midjourney</div>
            <div className="flex items-center justify-center gap-2 font-bold text-xl"><TrendingUp /> Claude</div>
            <div className="flex items-center justify-center gap-2 font-bold text-xl"><Target /> DALL-E</div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          <div>
            <div className="text-4xl font-black text-slate-900 mb-1">10k+</div>
            <div className="text-slate-500 font-medium">Prompts Sold</div>
          </div>
          <div>
            <div className="text-4xl font-black text-slate-900 mb-1">5k+</div>
            <div className="text-slate-500 font-medium">Active Creators</div>
          </div>
          <div>
            <div className="text-4xl font-black text-slate-900 mb-1">99%</div>
            <div className="text-slate-500 font-medium">Success Rate</div>
          </div>
          <div>
            <div className="text-4xl font-black text-slate-900 mb-1">24/7</div>
            <div className="text-slate-500 font-medium">Expert Support</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Built for Performance</h2>
            <p className="text-lg text-slate-500">Everything you need to master prompt engineering.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {features.map((feature, idx) => (
              <div key={idx} className="p-10 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-2xl hover:shadow-primary-500/5 transition-all duration-300">
                <div className="h-16 w-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-8">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 text-lg leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-black text-slate-900 mb-4">Trending Prompts</h2>
              <p className="text-xl text-slate-500">The most popular prompts selected by our community.</p>
            </div>
            <Link to="/browse">
              <Button variant="outline" className="flex items-center gap-2 group">
                View All <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          
          {loading && featuredPrompts.length === 0 ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => <div key={i} className="h-80 bg-slate-200 rounded-2xl animate-pulse" />)}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPrompts.map(prompt => (
                <PromptCard key={prompt.prompt_id} prompt={prompt} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4">
        <div className="max-w-5xl mx-auto bg-slate-900 rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/20 blur-[100px] -z-0"></div>
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-6xl font-black text-white mb-8">Ready to Start?</h2>
            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto">
              Join thousands of creators and buyers in the world's most advanced prompt marketplace.
            </p>
            <Link to="/auth">
              <Button className="px-12 py-6 text-xl bg-white text-slate-900 hover:bg-slate-100 shadow-xl shadow-white/10">
                Get Started Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
