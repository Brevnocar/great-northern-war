import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import BattlePage from './pages/BattlePage';
import TimelinePage from './pages/TimelinePage';
import SourcesPage from './pages/SourcesPage';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="timeline" element={<TimelinePage />} />
        <Route path="sources" element={<SourcesPage />} />
        <Route path=":slug" element={<BattlePage />} />
        <Route path=":slug/:section" element={<BattlePage />} />
        <Route path="home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
