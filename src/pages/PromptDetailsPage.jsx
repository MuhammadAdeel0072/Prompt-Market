import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Star, ShieldCheck, Clock, Share2, ShoppingCart, Edit, Trash2, MessageSquare } from 'lucide-react';
import { Button } from '../components/Button';
import { usePrompts } from '../context/PromptContext';
import { useToast } from '../hooks/useToast';

const API_URL = '/api';

export const PromptDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { buyPrompt, deletePrompt, user, getPromptById } = usePrompts();
  const { showToast, ToastComponent } = useToast();
  const [prompt, setPrompt] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    setLoading(true);
    const result = await getPromptById(id);
    if (result.success) {
      setPrompt(result.data);
      fetchReviews();
    }
    setLoading(false);
  };

  const fetchReviews = async () => {
    try {
      const res = await fetch(`${API_URL}/reviews/${id}`);
      const result = await res.json();
      if (result.success) setReviews(result.data);
    } catch (err) {
      console.error("Fetch Reviews Error:", err);
    }
  };

  const handleBuy = async () => {
    if (!user) {
      navigate('/auth');
      return;
    }
    const result = await buyPrompt(prompt.prompt_id);
    if (result.success) {
      showToast(result.message);
      setTimeout(() => navigate('/dashboard'), 1500);
    } else {
      showToast(result.message, 'error');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this prompt?')) {
      const result = await deletePrompt(prompt.prompt_id);
      if (result.success) {
        showToast('Prompt deleted successfully');
        navigate('/dashboard');
      }
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/auth');
      return;
    }
    try {
      const res = await fetch(`${API_URL}/review`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          promptId: id,
          userId: user.user_id,
          rating: reviewForm.rating,
          comment: reviewForm.comment
        })
      });
      const result = await res.json();
      if (result.success) {
        showToast("Review added!");
        setReviewForm({ rating: 5, comment: '' });
        fetchReviews();
      } else {
        showToast(result.message, 'error');
      }
    } catch (err) {
      showToast("Failed to post review", "error");
    }
  };

  if (loading) return <div className="py-20 text-center">Loading prompt details...</div>;

  if (!prompt) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Prompt not found</h2>
        <Button onClick={() => navigate('/browse')}>Back to Browse</Button>
      </div>
    );
  }

  const isOwner = user && user.user_id === prompt.creator_id;
  const isBuyer = user && user.role === 'buyer';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <ToastComponent />
      
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Image & Preview */}
        <div className="animate-fade-in">
          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm mb-6 bg-slate-100 flex items-center justify-center min-h-[300px]">
            {/* Fallback image logic if needed, but using unplash as placeholder */}
            <img 
              src={`https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80`} 
              alt={prompt.title} 
              className="w-full h-[400px] object-cover"
            />
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-lg text-slate-900 mb-4">What's included</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-slate-600">
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
                Verified & Tested on latest AI models
              </li>
              <li className="flex items-center gap-3 text-slate-600">
                <Clock className="h-5 w-5 text-primary-500" />
                Lifetime access to this prompt
              </li>
            </ul>
          </div>
        </div>

        {/* Details & Actions */}
        <div className="animate-fade-in-up">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold capitalize">
              {prompt.category}
            </span>
          </div>
          
          <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">{prompt.title}</h1>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">{prompt.description}</p>
          
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-slate-200">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center text-white text-lg font-bold shadow-sm">
              {prompt.creator ? prompt.creator.charAt(0) : 'C'}
            </div>
            <div>
              <p className="text-sm text-slate-500">Created by</p>
              <p className="font-bold text-slate-900">{prompt.creator || 'Elite Creator'}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-8">
            <div className="flex items-center justify-between mb-6">
              <span className="text-slate-500 font-medium">Full License Access</span>
              <span className="text-3xl font-extrabold text-slate-900">${prompt.price}</span>
            </div>
            
            <div className="flex gap-4">
              {isOwner ? (
                <>
                  <Button onClick={() => navigate(`/edit/${prompt.prompt_id}`)} className="flex-1 py-4 flex items-center justify-center gap-2">
                    <Edit className="h-5 w-5" /> Edit Prompt
                  </Button>
                  <Button onClick={handleDelete} variant="outline" className="flex-1 py-4 text-red-600 border-red-200 hover:bg-red-50 flex items-center justify-center gap-2">
                    <Trash2 className="h-5 w-5" /> Delete
                  </Button>
                </>
              ) : (
                <Button onClick={handleBuy} className="flex-1 py-4 text-lg flex items-center justify-center gap-2 shadow-lg shadow-primary-500/20">
                  <ShoppingCart className="h-5 w-5" />
                  {user ? (isBuyer ? 'Buy Now' : 'Creator Account') : 'Sign in to Buy'}
                </Button>
              )}
            </div>
          </div>
          
          {/* Reviews Section */}
          <div>
            <h3 className="font-bold text-lg text-slate-900 mb-6 flex items-center gap-2">
              <MessageSquare className="h-5 w-5" /> Customer Reviews ({reviews.length})
            </h3>
            
            {isBuyer && !isOwner && (
              <form onSubmit={submitReview} className="mb-8 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-4">Leave a Review</h4>
                <div className="flex gap-2 mb-4">
                  {[1,2,3,4,5].map(star => (
                    <button 
                      key={star} 
                      type="button" 
                      onClick={() => setReviewForm(prev => ({...prev, rating: star}))}
                      className="transition-transform active:scale-95"
                    >
                      <Star className={`h-6 w-6 ${reviewForm.rating >= star ? 'text-amber-500 fill-current' : 'text-slate-300'}`} />
                    </button>
                  ))}
                </div>
                <textarea 
                  className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-sm transition-all"
                  rows="3"
                  placeholder="Share your experience with this prompt..."
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm(prev => ({...prev, comment: e.target.value}))}
                  required
                ></textarea>
                <Button type="submit" className="mt-4 w-full" disabled={!reviewForm.comment.trim()}>Submit Review</Button>
              </form>
            )}

            <div className="space-y-4">
              {reviews.map((rev) => (
                <div key={rev.review_id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-slate-900">{rev.name}</span>
                    <div className="flex text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < rev.rating ? 'fill-current' : 'text-slate-200'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm italic">"{rev.comment}"</p>
                  <p className="text-[10px] text-slate-400 mt-2 uppercase tracking-wider">
                    {new Date(rev.review_date).toLocaleDateString()}
                  </p>
                </div>
              ))}
              {reviews.length === 0 && (
                <p className="text-slate-400 italic text-center py-10">No reviews yet. Be the first to buy and review!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
