import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router';
import { ErrorBoundary } from './ErrorBoundary';
import { Layout } from './Layout/Layout';
import { RouteFallback } from './RouteFallback';

const HomePage = lazy(() => import('../pages/HomePage'));
const AboutPage = lazy(() => import('../pages/AboutPage'));
const EducationPage = lazy(() => import('../pages/EducationPage'));
const ExperiencePage = lazy(() => import('../pages/ExperiencePage'));
const ExperienceDetailPage = lazy(
  () => import('../pages/ExperienceDetailPage')
);
const SkillsPage = lazy(() => import('../pages/SkillsPage'));
const SkillListPage = lazy(() => import('../pages/SkillListPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

export function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="education" element={<EducationPage />} />
            <Route path="experience" element={<ExperiencePage />} />
            <Route path="experience/:company" element={<ExperienceDetailPage />} />
            <Route path="skills" element={<SkillsPage />}>
              <Route path=":skill" element={<SkillListPage />} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
