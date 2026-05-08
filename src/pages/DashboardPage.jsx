import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, LayoutGrid, Trash2, Edit, DollarSign, Users, Award } from 'lucide-react';
import { usePrompts } from '../context/PromptContext';
import { Button } from '../components/Button';
import { PromptCard } from '../components/PromptCard';

export const DashboardPage = () => {
  const { purchases, userPrompts, deletePrompt, user, sales, fetchUserPurchases, fetchCreatorSales } = usePrompts();
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/auth');
    } else {
      if (user.role === 'creator') {
        fetchCreatorSales(user.user_id);
      } else {
        fetchUserPurchases(user.user_id);
      }
    }
  }, [user, navigate]);

  if (!user) return null;

  const isCreator = user.role === 'creator';

  // Calculate total earnings
  const totalEarnings = sales.reduce((sum, sale) => sum + Number(sale.price), 0).toFixed(2);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            {isCreator ? 'Creator Dashboard' : 'Buyer Dashboard'}
          </h1>
          <p className="text-slate-500">Welcome back, {user.name}. Here is your activity summary.</p>
        </div>
        
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'overview' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500'
            }`}
          >
            {isCreator ? <LayoutGrid className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
            {isCreator ? 'My Prompts' : 'Purchase History'}
          </button>
          {isCreator && (
            <button
              onClick={() => setActiveTab('sales')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'sales' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500'
              }`}
            >
              <DollarSign className="h-4 w-4" /> Earnings
            </button>
          )}
        </div>
      </div>

      {isCreator && activeTab === 'sales' ? (
        <div className="space-y-8 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="h-10 w-10 bg-emerald-50 rounded-lg flex items-center justify-center mb-4">
                <DollarSign className="h-6 w-6 text-emerald-600" />
              </div>
              <p className="text-sm text-slate-500 font-medium">Total Revenue</p>
              <h3 className="text-3xl font-bold text-slate-900">${totalEarnings}</h3>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="h-10 w-10 bg-primary-50 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-primary-600" />
              </div>
              <p className="text-sm text-slate-500 font-medium">Total Sales</p>
              <h3 className="text-3xl font-bold text-slate-900">{sales.length}</h3>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="h-10 w-10 bg-amber-50 rounded-lg flex items-center justify-center mb-4">
                <Award className="h-6 w-6 text-amber-600" />
              </div>
              <p className="text-sm text-slate-500 font-medium">Portfolio Size</p>
              <h3 className="text-3xl font-bold text-slate-900">{userPrompts.length} Prompts</h3>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-900">Recent Sales</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-sm font-medium">
                  <tr>
                    <th className="px-6 py-3">Prompt</th>
                    <th className="px-6 py-3">Buyer</th>
                    <th className="px-6 py-3">Price</th>
                    <th className="px-6 py-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sales.map((sale) => (
                    <tr key={sale.purchase_id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-900">{sale.title}</td>
                      <td className="px-6 py-4 text-slate-600">{sale.buyer}</td>
                      <td className="px-6 py-4 font-bold text-slate-900">${sale.price}</td>
                      <td className="px-6 py-4 text-slate-500 text-sm">
                        {new Date(sale.purchase_date).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                  {sales.length === 0 && (
                    <tr>
                      <td colSpan="4" className="px-6 py-10 text-center text-slate-500">No sales recorded yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-fade-in">
          {activeTab === 'overview' && (
            isCreator ? (
              userPrompts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {userPrompts.map(prompt => (
                    <div key={prompt.prompt_id} className="relative group">
                      <PromptCard prompt={prompt} />
                      <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => navigate(`/edit/${prompt.prompt_id}`)}
                          className="p-2 bg-white rounded-full shadow-lg text-slate-600 hover:text-primary-600"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => deletePrompt(prompt.prompt_id)}
                          className="p-2 bg-white rounded-full shadow-lg text-slate-600 hover:text-red-600"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-2xl border border-slate-100 shadow-sm">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">No prompts uploaded</h3>
                  <Button onClick={() => navigate('/upload')} className="mt-4">Upload Your First Prompt</Button>
                </div>
              )
            ) : (
              purchases.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {purchases.map(prompt => (
                    <PromptCard key={prompt.purchase_id} prompt={prompt} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-2xl border border-slate-100 shadow-sm">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">No purchases yet</h3>
                  <Button onClick={() => navigate('/browse')} className="mt-4">Browse Marketplace</Button>
                </div>
              )
            )
          )}
        </div>
      )}
    </div>
  );
};
