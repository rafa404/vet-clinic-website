import { Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

import { SiteLayout } from './layouts/SiteLayout.tsx'
import { AboutDoctorPage } from './pages/AboutDoctorPage.tsx'
import { AppointmentPage } from './pages/AppointmentPage.tsx'
import { AskQuestionPage } from './pages/AskQuestionPage.tsx'
import { CartPage } from './pages/CartPage.tsx'
import { CheckoutPage } from './pages/CheckoutPage.tsx'
import { ContactPage } from './pages/ContactPage.tsx'
import { HomePage } from './pages/HomePage.tsx'
import { NotFoundPage } from './pages/NotFoundPage.tsx'
import { ReviewsPage } from './pages/ReviewsPage.tsx'
import { ServicesPage } from './pages/ServicesPage.tsx'
import { StorePage } from './pages/StorePage.tsx'
import { MediaPage } from './pages/MediaPage.tsx'

export function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#102a43',
            color: '#fff',
            borderRadius: '8px',
          },
          success: {
            iconTheme: {
              primary: '#0f9f7a',
              secondary: '#fff',
            },
          },
        }}
      />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/about-doctor" element={<AboutDoctorPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/store" element={<StorePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/appointment" element={<AppointmentPage />} />
          <Route path="/ask-question" element={<AskQuestionPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/media" element={<MediaPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  )
}
