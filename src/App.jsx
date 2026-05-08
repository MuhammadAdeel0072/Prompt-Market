import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PromptProvider } from './context/PromptContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { BrowsePage } from './pages/BrowsePage';
import { PromptDetailsPage } from './pages/PromptDetailsPage';
import { UploadPromptPage } from './pages/UploadPromptPage';
import { EditPromptPage } from './pages/EditPromptPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';

function App() {
  return (
    <PromptProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/browse" element={<BrowsePage />} />
              <Route path="/prompt/:id" element={<PromptDetailsPage />} />
              <Route path="/upload" element={<UploadPromptPage />} />
              <Route path="/edit/:id" element={<EditPromptPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </PromptProvider>
  );
}

export default App;
