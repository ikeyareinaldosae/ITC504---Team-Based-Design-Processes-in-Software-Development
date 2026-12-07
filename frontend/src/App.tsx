
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

// Reinaldo - Shared Layout
import SharedLayout from './reinaldo/layout/SharedLayout';

// Prakash - Movie Input and Reporting
import MovieInput from './prakash/pages/MovieInput';
import WeeklyReport from './prakash/pages/WeeklyReport';
import MovieDetails from './prakash/pages/MovieDetails';
import ReportInsights from './prakash/pages/ReportInsights';

// Avishek - Analytics and Performance
import AnalyticsDashboard from './avishek/pages/AnalyticsDashboard';
import PerformanceAnalysis from './avishek/pages/PerformanceAnalysis';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SharedLayout />}>
          <Route path="/" element={<Navigate to="/report" replace />} />

          <Route path="/dashboard" element={<AnalyticsDashboard />} />
          <Route path="/performance-analysis" element={<PerformanceAnalysis />} />

          <Route path="/input" element={<MovieInput />} />
          <Route path="/report" element={<WeeklyReport />} />
          <Route path="/insights" element={<ReportInsights />} />
          <Route path="/movies/:movieId" element={<MovieDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
