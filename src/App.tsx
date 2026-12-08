import { Navigate, Route, Routes } from 'react-router-dom';
import { PublicLessonPage, PublicLessonsPage } from '@/pages/learn/PublicLesson';
import { ModuleReviewPage } from '@/pages/learn/ModuleReview';
import { AppLayout } from '@/components/layout/AppLayout';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { AdminGate, StudentGate } from '@/lib/session';
import { LandingPage } from '@/pages/Landing';
import { LoginPage, RegisterPage } from '@/pages/Login';
import { ForgotPasswordPage, ResetPasswordPage } from '@/pages/ResetPassword';
import { ContactPage, PrivacyPage, RefundPage, ShippingPage, TermsPage } from '@/pages/Legal';
import { AdminAudit, AdminSystem } from '@/pages/admin/Ops';
import { AdminPayments } from '@/pages/admin/Payments';
import { AdminReports } from '@/pages/admin/Reports';
import { AdminAssignments } from '@/pages/admin/Assignments';
import { OfflineBanner } from '@/lib/offline';
import { CertificatesPage } from '@/pages/app/Certificates';
import { VerifyPage } from '@/pages/Verify';
import { NotFoundPage } from '@/pages/NotFound';
import { RouteTitle } from '@/components/layout/RouteTitle';
import { DashboardPage } from '@/pages/app/Dashboard';
import { CoursePage } from '@/pages/learn/CoursePage';
import { LogicPage } from '@/pages/app/Logic';
import { LogicDailyPage } from './pages/app/LogicTrack';
import { ProblemsHome } from './pages/solve/Worked';
import { ProblemPage } from '@/pages/solve/ProblemPage';
import { DebugPage } from '@/pages/app/Debug';
import { DebugHome } from '@/pages/debug/DebugLearn';
import { ProgressPage } from '@/pages/app/Progress';
import { ProfilePage } from '@/pages/app/Profile';
import { PlaygroundPage } from '@/pages/app/Playground';
import { CPlaygroundPage } from '@/pages/app/CPlayground';
import { MyProgramsPage } from '@/pages/app/MyPrograms';
import { CheatSheetPage } from '@/pages/app/CheatSheet';
import { CheckoutPage, PricingPage } from '@/pages/app/Pricing';
import { AdminDashboard, AdminInsights, AdminPricing, AdminStudents } from '@/pages/admin/Admin';
import { GatedDebugWorked, GatedLesson, GatedLogicTrack, GatedMock, GatedPractice, GatedWorked, GatedZooBug, StepAutomata, StepDebugTrack, StepOutput, StepZoo } from '@/pages/gated';
import { SkipTestPage } from '@/pages/learn/SkipTest';
import { PublicShortPage, PublicShortsPage, ShortPage, ShortsPage } from '@/pages/app/Shorts';

export function App() {
  return (
    <>
    <RouteTitle />
    <OfflineBanner />
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<Navigate to="/register/student" replace />} />
      <Route path="/register/student" element={<RegisterPage role="student" />} />
      <Route path="/register/admin" element={<RegisterPage role="admin" />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/refund" element={<RefundPage />} />
      <Route path="/shipping" element={<ShippingPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/verify/:id" element={<VerifyPage />} />
      {/* free sample lessons: no login, for visitors and Google */}
      <Route path="/learn" element={<PublicLessonsPage />} />
      <Route path="/learn/:slug" element={<PublicLessonPage />} />
      {/* concept shorts are free for everyone */}
      <Route path="/shorts" element={<PublicShortsPage />} />
      <Route path="/shorts/:slug" element={<PublicShortPage />} />

      {/* student area: only a signed-in student */}
      <Route
        path="/app"
        element={
          <StudentGate>
            <AppLayout />
          </StudentGate>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="learn" element={<CoursePage />} />
        <Route path="learn/skip/:module" element={<SkipTestPage />} />
        <Route path="learn/review/:module" element={<ModuleReviewPage />} />
        <Route path="learn/:slug" element={<GatedLesson />} />
        <Route path="shorts" element={<ShortsPage />} />
        <Route path="shorts/:slug" element={<ShortPage />} />
        <Route path="logic" element={<LogicPage />} />
        <Route path="logic/daily" element={<LogicDailyPage />} />
        <Route path="logic/:track" element={<GatedLogicTrack />} />
        <Route path="problems" element={<ProblemsHome />} />
        <Route path="problems/learn/:slug" element={<GatedWorked />} />
        <Route path="problems/practice/:slug" element={<GatedPractice />} />
        <Route path="problems/canteen-bill" element={<Navigate to="/app/problems/learn/canteen-bill" replace />} />
        <Route path="problems/:slug" element={<ProblemPage />} />
        <Route path="debug" element={<DebugHome />} />
        <Route path="debug/python" element={<DebugPage />} />
        <Route path="debug/learn/:slug" element={<GatedDebugWorked />} />
        <Route path="debug/zoo" element={<StepZoo />} />
        <Route path="debug/zoo/:id" element={<GatedZooBug />} />
        <Route path="debug/output" element={<StepOutput />} />
        <Route path="debug/automata" element={<StepAutomata />} />
        <Route path="debug/mock" element={<GatedMock />} />
        <Route path="debug/:track" element={<StepDebugTrack />} />
        <Route path="progress" element={<ProgressPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="checkout/:plan" element={<CheckoutPage />} />
        <Route path="playground" element={<CPlaygroundPage />} />
        <Route path="playground/python" element={<PlaygroundPage />} />
        <Route path="programs" element={<MyProgramsPage />} />
        <Route path="cheatsheet" element={<CheatSheetPage />} />
        <Route path="certificates" element={<CertificatesPage />} />
        {/* faculty pages moved to the admin area */}
        <Route path="teacher" element={<Navigate to="/app" replace />} />
      </Route>

      {/* admin area: only a signed-in admin; shares nothing with the student area */}
      <Route
        path="/admin"
        element={
          <AdminGate>
            <AdminLayout />
          </AdminGate>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="students" element={<AdminStudents />} />
        <Route path="insights" element={<AdminInsights />} />
        <Route path="pricing" element={<AdminPricing />} />
        <Route path="payments" element={<AdminPayments />} />
        <Route path="audit" element={<AdminAudit />} />
        <Route path="system" element={<AdminSystem />} />
        <Route path="reports" element={<AdminReports />} />
        <Route path="assignments" element={<AdminAssignments />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
    </>
  );
}
