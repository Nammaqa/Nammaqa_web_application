import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import MarketingPageLayout from '../components/MarketingPageLayout.tsx'
import PageLayout from '../components/PageLayout.tsx'
import About from '../pages/About.tsx'
import Batches from '../pages/Batches.tsx'
import Blog from '../pages/Blog.tsx'
import Contact from '../pages/Contact.tsx'
import {
  AuthJourney,
  CommunityPage,
  FAQ,
  Fees,
  Gallery,
  LegalPage,
  Testimonials,
  Trainers,
} from '../pages/ContentPages.tsx'
import CourseDetails from '../pages/CourseDetails.tsx'
import Courses from '../pages/Courses.tsx'
import { BlogPost, InterviewQuestion, JobDetail, StoreResource } from '../pages/DetailPages.tsx'
import EventDetails from '../pages/EventDetails.tsx'
import Events from '../pages/Events.tsx'
import ForgotPassword from '../pages/ForgotPassword.tsx'
import Home from '../pages/Home.tsx'
import InterviewInsights from '../pages/InterviewInsights.tsx'
import Jobs from '../pages/Jobs.tsx'
import Login from '../pages/Login.tsx'
import Playgrounds from '../pages/Playgrounds.tsx'
import Signup from '../pages/Signup.tsx'
import Store from '../pages/Store.tsx'
import SuccessStories from '../pages/SuccessStories.tsx'
import { notFoundContent } from '../data/pageInventory.ts'

function NotFound() {
  return (
    <section className="container empty-page">
      <p className="eyebrow">{notFoundContent.eyebrow}</p>
      <h1>{notFoundContent.title}</h1>
      <Link className="text-link" to="/">{notFoundContent.action}</Link>
    </section>
  )
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PageLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/" element={<MarketingPageLayout><Home /></MarketingPageLayout>} />
        <Route path="store" element={<MarketingPageLayout><Store /></MarketingPageLayout>} />
        <Route path="jobs" element={<MarketingPageLayout><Jobs /></MarketingPageLayout>} />
        <Route
          path="courses"
          element={
            <MarketingPageLayout>
              <Courses />
            </MarketingPageLayout>
          }
        />
        <Route
          path="courses/:slug"
          element={
            <MarketingPageLayout>
              <CourseDetails />
            </MarketingPageLayout>
          }
        />
        <Route
          path="batches"
          element={
            <MarketingPageLayout>
              <Batches />
            </MarketingPageLayout>
          }
        />
        <Route path="blog" element={<MarketingPageLayout><Blog /></MarketingPageLayout>} />
        <Route path="contact" element={<MarketingPageLayout><Contact /></MarketingPageLayout>} />
        <Route path="blog-post" element={<MarketingPageLayout><BlogPost /></MarketingPageLayout>} />
        <Route path="nstore-resource/:slug?" element={<MarketingPageLayout><StoreResource /></MarketingPageLayout>} />
        <Route path="njob-detail" element={<MarketingPageLayout><JobDetail /></MarketingPageLayout>} />
        <Route path="interview-question" element={<MarketingPageLayout><InterviewQuestion /></MarketingPageLayout>} />
        <Route path="trainers" element={<MarketingPageLayout><Trainers /></MarketingPageLayout>} />
        <Route path="faq" element={<MarketingPageLayout><FAQ /></MarketingPageLayout>} />
        <Route path="fees" element={<MarketingPageLayout><Fees /></MarketingPageLayout>} />
        <Route path="testimonials" element={<MarketingPageLayout><Testimonials /></MarketingPageLayout>} />
        <Route path="gallery" element={<MarketingPageLayout><Gallery /></MarketingPageLayout>} />
        <Route path="nademundhe" element={<MarketingPageLayout><CommunityPage kind="nademundhe" /></MarketingPageLayout>} />
        <Route path="bowizzy" element={<MarketingPageLayout><CommunityPage kind="bowizzy" /></MarketingPageLayout>} />
        <Route path="playgrounds" element={<MarketingPageLayout><Playgrounds /></MarketingPageLayout>} />
        <Route path="privacy" element={<MarketingPageLayout><LegalPage kind="privacy" /></MarketingPageLayout>} />
        <Route path="terms" element={<MarketingPageLayout><LegalPage kind="terms" /></MarketingPageLayout>} />
        <Route path="nammaqa-auth-journey" element={<AuthJourney />} />
        <Route
          path="interview-insights"
          element={
            <MarketingPageLayout variant="interview">
              <InterviewInsights />
            </MarketingPageLayout>
          }
        />
        <Route
          path="success-stories"
          element={
            <MarketingPageLayout>
              <SuccessStories />
            </MarketingPageLayout>
          }
        />
        <Route
          path="about"
          element={
            <MarketingPageLayout>
              <About />
            </MarketingPageLayout>
          }
        />
        <Route
          path="events"
          element={
            <MarketingPageLayout>
              <Events />
            </MarketingPageLayout>
          }
        />
        <Route
          path="event-nconnect"
          element={
            <MarketingPageLayout>
              <EventDetails eventKey="event-nconnect" />
            </MarketingPageLayout>
          }
        />
        <Route
          path="event-ai-workshop"
          element={
            <MarketingPageLayout>
              <EventDetails eventKey="event-ai-workshop" />
            </MarketingPageLayout>
          }
        />
        <Route
          path="event-kannada-rajyotsva"
          element={
            <MarketingPageLayout>
              <EventDetails eventKey="event-kannada-rajyotsva" />
            </MarketingPageLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
