import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { usePrompts } from '../context/PromptContext';
import { useToast } from '../hooks/useToast';

export const EditPromptPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updatePrompt, user, getPromptById } = usePrompts();
  const { showToast, ToastComponent } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Marketing',
    price: '',
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrompt();
  }, [id]);

  const fetchPrompt = async () => {
    setLoading(true);
    const result = await getPromptById(id);
    if (result.success) {
      const prompt = result.data;
      // Check if user is the creator
      if (user && prompt.creator_id !== user.user_id) {
        showToast("Access denied", "error");
        navigate('/dashboard');
        return;
      }
      setFormData({
        title: prompt.title,
        description: prompt.description,
        category: prompt.category,
        price: prompt.price.toString(),
      });
      setLoading(false);
    } else {
      showToast(result.message, "error");
      navigate('/dashboard');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.price) {
      showToast("All fields are required", "error");
      return;
    }
    const result = await updatePrompt(id, {
      ...formData,
      price: Number(formData.price)
    });

    if (result.success) {
      showToast('Prompt updated successfully!');
      setTimeout(() => navigate('/dashboard'), 1500);
    } else {
      showToast(result.message, 'error');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (loading) return <div className="text-center py-20">Loading prompt details...</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <ToastComponent />
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6 flex items-center gap-2">
        <ArrowLeft className="h-4 w-4" /> Back
      </Button>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Edit Prompt</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input 
            label="Prompt Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
          />

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
            <textarea
              name="description"
              rows="4"
              className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              value={formData.description}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
              <select
                name="category"
                className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Marketing">Marketing</option>
                <option value="Development">Development</option>
                <option value="Design">Design</option>
                <option value="Sales">Sales</option>
                <option value="Business">Business</option>
              </select>
            </div>
            <Input 
              label="Price ($)"
              name="price"
              type="number"
              step="0.01"
              value={formData.price}
              onChange={handleChange}
            />
          </div>

          <Button type="submit" className="w-full flex items-center justify-center gap-2">
            <Save className="h-5 w-5" /> Save Changes
          </Button>
        </form>
      </div>
    </div>
  );
};
