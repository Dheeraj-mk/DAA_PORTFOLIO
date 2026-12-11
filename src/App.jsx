import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import PageLayout from './components/PageLayout';
import NotFoundCard from './components/NotFoundCard';
import HomePage from './pages/HomePage';
import TheoryPage from './pages/TheoryPage';
import TheoryTopicPage from './pages/TheoryTopicPage';
import LabPage from './pages/LabPage';
import LabTopicPage from './pages/LabTopicPage';
import AboutPage from './pages/AboutPage';
import ReferencesPage from './pages/ReferencesPage';

function LegacyLabTopicRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/laboratory/${slug}`} replace />;
}

function App() {
  return (
    <Routes>
      <Route element={<PageLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/theory" element={<TheoryPage />} />
        <Route path="/theory/:slug" element={<TheoryTopicPage />} />
        <Route path="/laboratory" element={<LabPage />} />
        <Route path="/laboratory/:slug" element={<LabTopicPage />} />
        <Route path="/lab" element={<Navigate to="/laboratory" replace />} />
        <Route path="/lab/:slug" element={<LegacyLabTopicRedirect />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/references" element={<ReferencesPage />} />
        <Route
          path="*"
          element={
            <NotFoundCard
              eyebrow="404"
              title="Page Not Found"
              description="The requested route does not exist in this portfolio. Use the navigation bar or return to the homepage."
              backTo="/"
              backLabel="Back to Home"
            />
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
