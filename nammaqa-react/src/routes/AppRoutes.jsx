import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import MarketingPageLayout from '../components/MarketingPageLayout.jsx'
import PageLayout from '../components/PageLayout.jsx'
import About from '../pages/About.jsx'
import Batches from '../pages/Batches.jsx'
import Blog from '../pages/Blog.jsx'
import Contact from '../pages/Contact.jsx'
import {
  AuthJourney,
  CommunityPage,
  FAQ,
  Fees,
  Gallery,
  LegalPage,
  Testimonials,
  Trainers,
} from '../pages/ContentPages.jsx'
import CourseDetails from '../pages/CourseDetails.jsx'
import Courses from '../pages/Courses.jsx'
import { BlogPost, InterviewQuestion, JobDetail, StoreResource } from '../pages/DetailPages.jsx'
import EventDetails from '../pages/EventDetails.jsx'
import Events from '../pages/Events.jsx'
import ForgotPassword from '../pages/ForgotPassword.jsx'
import Home from '../pages/Home.jsx'
import InterviewInsights from '../pages/InterviewInsights.jsx'
import Jobs from '../pages/Jobs.jsx'
import Login from '../pages/Login.jsx'
import Playgrounds from '../pages/Playgrounds.jsx'
import Signup from '../pages/Signup.jsx'
import Store from '../pages/Store.jsx'
import SuccessStories from '../pages/SuccessStories.jsx'
import { notFoundContent } from '../data/pageInventory.js'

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
