import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ItemProvider } from './context/ItemContext';

import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage';
import BrowseItemsPage from './pages/BrowseItemsPage';
import ReportLostPage from './pages/ReportLostPage';
import ReportFoundPage from './pages/ReportFoundPage';
import MatchesPage from './pages/MatchesPage';
import MessagesPage from './pages/MessagesPage';
import MySpacePage from './pages/MySpacePage';
import ProfilePage from './pages/ProfilePage';
import AdminPage from './pages/AdminPage';
import ItemDetailsPage from './pages/ItemDetailsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <AuthProvider>
      <ItemProvider>
        <Router>
          <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans">
            <Routes>
              {/* Public Landing & Auth */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Main App Hubs */}
              <Route path="/home" element={<HomePage />} />
              <Route path="/browse" element={<BrowseItemsPage />} />
              <Route path="/items/:id" element={<ItemDetailsPage />} />

              {/* Reporting Flows */}
              <Route path="/report/lost" element={<ReportLostPage />} />
              <Route path="/report/found" element={<ReportFoundPage />} />
              <Route path="/report" element={<Navigate to="/report/lost" replace />} />

              {/* Matching & Communication */}
              <Route path="/matches" element={<MatchesPage />} />
              <Route path="/messages" element={<MessagesPage />} />
              <Route path="/my-space" element={<MySpacePage />} />
              <Route path="/myspace" element={<MySpacePage />} />
              <Route path="/profile" element={<ProfilePage />} />

              {/* Campus Admin Panel */}
              <Route path="/admin" element={<AdminPage />} />

              {/* 404 Fallback */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
        </Router>
      </ItemProvider>
    </AuthProvider>
  );
}

export default App;
