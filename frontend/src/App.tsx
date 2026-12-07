import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import AppLayout from './components/layout/AppLayout'

import DashboardPage from './pages/DashboardPage'
import LearningPathsPage from './pages/LearningPathsPage'
import ChallengesPage from './pages/ChallengesPage'
import BugLabPage from './pages/BugLabPage'
import PerformanceLabPage from './pages/PerformanceLabPage'
import ProgressPage from './pages/ProgressPage'
import ResourcesPage from './pages/ResourcesPage'
import NotFoundPage from './pages/NotFoundPage'
import LearningPathPage from './pages/LearningPathPage'
import LessonPage from './pages/LessonPage'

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