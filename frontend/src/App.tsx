import { lazy } from 'react'

import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import AppLayout from './components/layout/AppLayout'

import DashboardPage from './pages/DashboardPage'
import NotFoundPage from './pages/NotFoundPage'

const LearningPathsPage = lazy(
  () => import('./pages/LearningPathsPage')
)

const LearningPathPage = lazy(
  () => import('./pages/LearningPathPage')
)

const LessonPage = lazy(
  () => import('./pages/LessonPage')
)

const ChallengesPage = lazy(
  () => import('./pages/ChallengesPage')
)

const BugLabPage = lazy(
  () => import('./pages/BugLabPage')
)

const PerformanceLabPage = lazy(
  () => import('./pages/PerformanceLabPage')
)

const ProgressPage = lazy(
  () => import('./pages/ProgressPage')
)

const ResourcesPage = lazy(
  () => import('./pages/ResourcesPage')
)

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<AppLayout />}>

          <Route index element={<DashboardPage />} />

          <Route
            path="learning"
            element={<LearningPathsPage />}
          />

          <Route
            path="learning/:pathId"
            element={<LearningPathPage />}
          />

          <Route
            path="learning/:pathId/:lessonId"
            element={<LessonPage />}
          />

          <Route
            path="challenges"
            element={<ChallengesPage />}
          />

          <Route
            path="bug-lab"
            element={<BugLabPage />}
          />

          <Route
            path="performance-lab"
            element={<PerformanceLabPage />}
          />

          <Route
            path="progress"
            element={<ProgressPage />}
          />

          <Route
            path="resources"
            element={<ResourcesPage />}
          />

          <Route
            path="*"
            element={<NotFoundPage />}
          />

        </Route>

      </Routes>
    </BrowserRouter>
  )
}