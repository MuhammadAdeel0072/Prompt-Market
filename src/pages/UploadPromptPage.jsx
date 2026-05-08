import { useState } from 'react';
import { Upload, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { usePrompts } from '../context/PromptContext';
import { useToast } from '../hooks/useToast';

export const UploadPromptPage = () => {
  const navigate = useNavigate();
  const { addPrompt } = usePrompts();
  const { showToast, ToastComponent } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Marketing',
    price: '',
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.title) newErrors.title = 'Title is required';
    if (!formData.description) newErrors.description = 'Description is required';
    if (formData.description && formData.description.length < 20) newErrors.description = 'Description must be at least 20 characters';
    if (!formData.price) newErrors.price = 'Price is required';
    if (formData.price && isNaN(Number(formData.price))) newErrors.price = 'Price must be a valid number';
    if (formData.price && Number(formData.price) <= 0) newErrors.price = 'Price must be greater than 0';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      const result = await addPrompt({
        ...formData,
        price: Number(formData.price),
        image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=400&q=80'
      });
      
      if (result.success) {
        showToast(result.message);
        setTimeout(() => navigate('/dashboard'), 1500);
      } else {
        showToast(result.message, 'error');
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <ToastComponent />
      
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary-100 text-primary-600 mb-4">
          <Upload className="h-8 w-8" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Upload a Prompt</h1>
        <p className="text-slate-500">Share your best prompts with the community and start earning.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input 
            label="Prompt Title"
            name="title"
            placeholder="e.g., Ultimate SEO Blog Post Generator"
            value={formData.title}
            onChange={handleChange}
            error={errors.title}
          />

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Description & Instructions
            </label>
            <textarea
              name="description"
              rows="4"
              className={`w-full px-4 py-2 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all ${
                errors.description ? 'border-red-500 focus:ring-red-500' : 'border-slate-300'
              }`}
              placeholder="Describe what your prompt does and how to use it..."
              value={formData.description}
              onChange={handleChange}
            ></textarea>
            {errors.description && (
              <p className="mt-1 text-sm text-red-500 animate-fade-in-up">{errors.description}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Category
              </label>
              <select
                name="category"
                className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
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
              placeholder="e.g., 4.99"
              value={formData.price}
              onChange={handleChange}
              error={errors.price}
            />
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-3">
            <Sparkles className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-slate-600">
              Your prompt will be reviewed by our team within 24 hours. Once approved, it will be visible in the marketplace.
            </p>
          </div>

          <Button type="submit" className="w-full py-3 text-lg">
            Submit Prompt for Review
          </Button>
        </form>
      </div>
    </div>
  );
};
