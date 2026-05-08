import { createContext, useState, useContext, useEffect } from 'react';

const PromptContext = createContext();

// Use relative URL so Vite proxy handles forwarding to backend
const API_URL = '/api';

export const usePrompts = () => {
  const context = useContext(PromptContext);
  if (!context) {
    throw new Error('usePrompts must be used within a PromptProvider');
  }
  return context;
};

// Safe JSON fetch helper — prevents crashes from non-JSON responses
const safeFetch = async (url, options = {}) => {
  const res = await fetch(url, options);
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(`Server returned non-JSON response (${res.status})`);
  }
  return res.json();
};

export const PromptProvider = ({ children }) => {
  const [prompts, setPrompts] = useState([]);
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('marketplace_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [purchases, setPurchases] = useState([]);
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Persistence for user session
  useEffect(() => {
    if (user) {
      localStorage.setItem('marketplace_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('marketplace_user');
    }
  }, [user]);

  // Initial fetch
  useEffect(() => {
    fetchPrompts();
  }, []);

  const fetchPrompts = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await safeFetch(`${API_URL}/prompts`);
      if (result.success) {
        setPrompts(result.data || []);
      } else {
        setError(result.message);
      }
    } catch (err) {
      console.error("Fetch Prompts Error:", err);
      setError("Failed to connect to backend. Make sure the server is running.");
    } finally {
      setLoading(false);
    }
  };

  // Auth Actions
  const login = async (email, password) => {
    setLoading(true);
    try {
      const result = await safeFetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (result.success) {
        setUser(result.data);
        setLoading(false);
        return { success: true, message: result.message };
      } else {
        setLoading(false);
        return { success: false, message: result.message };
      }
    } catch (err) {
      console.error("Login Error:", err);
      setLoading(false);
      return { success: false, message: "Server connection failed. Is the backend running?" };
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const result = await safeFetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      if (result.success) {
        // Automatically login after register
        return login(userData.email, userData.password);
      } else {
        setLoading(false);
        return { success: false, message: result.message };
      }
    } catch (err) {
      console.error("Register Error:", err);
      setLoading(false);
      return { success: false, message: "Server connection failed. Is the backend running?" };
    }
  };

  const logout = () => {
    setUser(null);
    setPurchases([]);
    setSales([]);
  };

  // Prompt Actions
  const addPrompt = async (newPrompt) => {
    setLoading(true);
    try {
      const result = await safeFetch(`${API_URL}/prompts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newPrompt, creator_id: user.user_id })
      });
      if (result.success) {
        await fetchPrompts(); // Refresh list
        setLoading(false);
        return { success: true, message: result.message };
      } else {
        setLoading(false);
        return { success: false, message: result.message };
      }
    } catch (err) {
      console.error("Add Prompt Error:", err);
      setLoading(false);
      return { success: false, message: "Failed to add prompt" };
    }
  };

  const updatePrompt = async (id, updatedData) => {
    setLoading(true);
    try {
      const result = await safeFetch(`${API_URL}/prompts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData)
      });
      if (result.success) {
        await fetchPrompts();
        setLoading(false);
        return { success: true, message: result.message };
      } else {
        setLoading(false);
        return { success: false, message: result.message };
      }
    } catch (err) {
      console.error("Update Prompt Error:", err);
      setLoading(false);
      return { success: false, message: "Failed to update prompt" };
    }
  };

  const deletePrompt = async (id) => {
    setLoading(true);
    try {
      const result = await safeFetch(`${API_URL}/prompts/${id}`, { method: 'DELETE' });
      if (result.success) {
        await fetchPrompts();
        setLoading(false);
        return { success: true, message: result.message };
      } else {
        setLoading(false);
        return { success: false, message: result.message };
      }
    } catch (err) {
      console.error("Delete Prompt Error:", err);
      setLoading(false);
      return { success: false, message: "Failed to delete prompt" };
    }
  };

  const buyPrompt = async (promptId) => {
    if (!user) return { success: false, message: "Please login to buy" };
    setLoading(true);
    try {
      const result = await safeFetch(`${API_URL}/buy`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.user_id, promptId })
      });
      setLoading(false);
      return result;
    } catch (err) {
      console.error("Buy Prompt Error:", err);
      setLoading(false);
      return { success: false, message: "Purchase failed" };
    }
  };

  const fetchUserPurchases = async (userId) => {
    try {
      const result = await safeFetch(`${API_URL}/purchases/${userId}`);
      if (result.success) setPurchases(result.data || []);
    } catch (err) {
      console.error("Fetch Purchases Error:", err);
    }
  };

  const fetchCreatorSales = async (creatorId) => {
    try {
      const result = await safeFetch(`${API_URL}/sales/${creatorId}`);
      if (result.success) setSales(result.data || []);
    } catch (err) {
      console.error("Fetch Sales Error:", err);
    }
  };

  const getPromptById = async (id) => {
    try {
      const result = await safeFetch(`${API_URL}/prompts/${id}`);
      return result;
    } catch (err) {
      console.error("Get Prompt Error:", err);
      return { success: false, message: "Failed to fetch prompt" };
    }
  };

  return (
    <PromptContext.Provider value={{
      prompts,
      purchases,
      user,
      loading,
      error,
      sales,
      login,
      register,
      logout,
      addPrompt,
      updatePrompt,
      deletePrompt,
      buyPrompt,
      fetchUserPurchases,
      fetchCreatorSales,
      getPromptById,
      fetchPrompts,
      userPrompts: prompts.filter(p => p.creator_id === user?.user_id)
    }}>
      {children}
    </PromptContext.Provider>
  );
};
