import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { SettingsProvider } from './context/SettingsContext'
import { ToastProvider } from './context/ToastContext'
import { Layout } from './components/layout/Layout'
import { AdminRoute, ProtectedRoute } from './components/layout/ProtectedRoute'
import { Spinner } from './components/ui'
import { trackEvent } from './lib/api'

import HomePage from './pages/HomePage'

/* Route-level bundles keep non-home pages out of the first storefront download. */
const ProductsPage = lazy(() => import('./pages/ProductsPage'))
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'))
const CartPage = lazy(() => import('./pages/CartPage'))
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'))
const OrderPage = lazy(() => import('./pages/OrderPage'))
const TrackOrderPage = lazy(() => import('./pages/TrackOrderPage'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const RegisterPage = lazy(() => import('./pages/RegisterPage'))
const DashboardLayout = lazy(() => import('./pages/dashboard/DashboardLayout'))
const DashboardHome = lazy(() => import('./pages/dashboard/DashboardHome'))
const MyOrdersPage = lazy(() => import('./pages/dashboard/MyOrdersPage'))
const OrderDetailPage = lazy(() => import('./pages/dashboard/OrderDetailPage'))
const ProfilePage = lazy(() => import('./pages/dashboard/ProfilePage'))
const SupportPage = lazy(() => import('./pages/dashboard/SupportPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const FaqPage = lazy(() => import('./pages/FaqPage'))
const OffersPage = lazy(() => import('./pages/OffersPage'))
const GamesPage = lazy(() => import('./pages/GamesPage'))
const LegalPage = lazy(() => import('./pages/LegalPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

/* Admin bundle is code-split so storefront visitors never download it. */
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'))
const AdminSetupPage = lazy(() => import('./pages/admin/AdminSetupPage'))
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'))
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))
const AdminAnalytics = lazy(() => import('./pages/admin/AdminAnalytics'))
const AdminProducts = lazy(() => import('./pages/admin/AdminProducts'))
const AdminCategories = lazy(() => import('./pages/admin/AdminCategories'))
const AdminOrders = lazy(() => import('./pages/admin/AdminOrders'))
const AdminCustomers = lazy(() => import('./pages/admin/AdminCustomers'))
const AdminPromotions = lazy(() => import('./pages/admin/AdminPromotions'))
const AdminHomepage = lazy(() => import('./pages/admin/AdminHomepage'))
const AdminCoupons = lazy(() => import('./pages/admin/AdminCoupons'))
const AdminContent = lazy(() => import('./pages/admin/AdminContent'))
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'))
const AdminSupport = lazy(() => import('./pages/admin/AdminSupport'))
const AdminReviews = lazy(() => import('./pages/admin/AdminReviews'))
const AdminArcade = lazy(() => import('./pages/admin/AdminArcade'))

function PageViewTracker() {
  const { pathname } = useLocation()

  useEffect(() => {
    // Keep admin activity out of public storefront analytics.
    if (pathname.startsWith('/admin')) return

    try {
      const storageKey = 'nexora.analytics.visitor'
      let visitorId = window.sessionStorage.getItem(storageKey)
      if (!visitorId) {
        visitorId = typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : `visitor-${Date.now()}-${Math.random().toString(36).slice(2)}`
        window.sessionStorage.setItem(storageKey, visitorId)
      }
      void trackEvent('page_view', { visitor_id: visitorId })
    } catch {
      // Analytics is optional and must never interrupt storefront navigation.
    }
  }, [pathname])

  return null
}

function PageFallback() {
  return (
    <div className="grid min-h-[50vh] place-items-center">
      <Spinner label="Loading…" />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <PageViewTracker />
      <SettingsProvider>
        <ToastProvider>
          <AuthProvider>
            <CartProvider>
              <Routes>
                <Route path="admin/login" element={<Suspense fallback={<PageFallback />}><AdminLoginPage /></Suspense>} />
                <Route path="admin/setup" element={<Suspense fallback={<PageFallback />}><AdminSetupPage /></Suspense>} />
                <Route element={<Layout />}>
                  <Route index element={<HomePage />} />
                  <Route path="products" element={<Suspense fallback={<PageFallback />}><ProductsPage /></Suspense>} />
                  <Route path="category/:slug" element={<Suspense fallback={<PageFallback />}><ProductsPage /></Suspense>} />
                  <Route path="offers" element={<Suspense fallback={<PageFallback />}><OffersPage /></Suspense>} />
                  <Route path="games" element={<Suspense fallback={<PageFallback />}><GamesPage /></Suspense>} />
                  <Route path="product/:slug" element={<Suspense fallback={<PageFallback />}><ProductDetailPage /></Suspense>} />
                  <Route path="cart" element={<Suspense fallback={<PageFallback />}><CartPage /></Suspense>} />
                  <Route path="checkout" element={<Suspense fallback={<PageFallback />}><CheckoutPage /></Suspense>} />
                  <Route path="order/:orderNumber" element={<Suspense fallback={<PageFallback />}><OrderPage /></Suspense>} />
                  <Route path="track" element={<Suspense fallback={<PageFallback />}><TrackOrderPage /></Suspense>} />
                  <Route path="login" element={<Suspense fallback={<PageFallback />}><LoginPage /></Suspense>} />
                  <Route path="register" element={<Suspense fallback={<PageFallback />}><RegisterPage /></Suspense>} />
                  <Route path="about" element={<Suspense fallback={<PageFallback />}><AboutPage /></Suspense>} />
                  <Route path="contact" element={<Suspense fallback={<PageFallback />}><ContactPage /></Suspense>} />
                  <Route path="faq" element={<Suspense fallback={<PageFallback />}><FaqPage /></Suspense>} />
                  <Route path="privacy" element={<Suspense fallback={<PageFallback />}><LegalPage kind="privacy" /></Suspense>} />
                  <Route path="terms" element={<Suspense fallback={<PageFallback />}><LegalPage kind="terms" /></Suspense>} />
                  <Route path="refund" element={<Suspense fallback={<PageFallback />}><LegalPage kind="refund" /></Suspense>} />

                  <Route
                    path="dashboard"
                    element={
                      <ProtectedRoute>
                        <Suspense fallback={<PageFallback />}><DashboardLayout /></Suspense>
                      </ProtectedRoute>
                    }
                  >
                    <Route index element={<Suspense fallback={<PageFallback />}><DashboardHome /></Suspense>} />
                    <Route path="orders" element={<Suspense fallback={<PageFallback />}><MyOrdersPage /></Suspense>} />
                    <Route path="orders/:orderNumber" element={<Suspense fallback={<PageFallback />}><OrderDetailPage /></Suspense>} />
                    <Route path="profile" element={<Suspense fallback={<PageFallback />}><ProfilePage /></Suspense>} />
                    <Route path="support" element={<Suspense fallback={<PageFallback />}><SupportPage /></Suspense>} />
                  </Route>

                  <Route
                    path="admin"
                    element={
                      <AdminRoute>
                        <Suspense fallback={<PageFallback />}>
                          <AdminLayout />
                        </Suspense>
                      </AdminRoute>
                    }
                  >
                    <Route
                      index
                      element={
                        <Suspense fallback={<PageFallback />}>
                          <AdminDashboard />
                        </Suspense>
                      }
                    />
                    <Route
                      path="analytics"
                      element={<Suspense fallback={<PageFallback />}><AdminAnalytics /></Suspense>}
                    />
                    <Route
                      path="products"
                      element={
                        <Suspense fallback={<PageFallback />}>
                          <AdminProducts />
                        </Suspense>
                      }
                    />
                    <Route
                      path="categories"
                      element={
                        <Suspense fallback={<PageFallback />}>
                          <AdminCategories />
                        </Suspense>
                      }
                    />
                    <Route
                      path="orders"
                      element={
                        <Suspense fallback={<PageFallback />}>
                          <AdminOrders />
                        </Suspense>
                      }
                    />
                    <Route
                      path="customers"
                      element={
                        <Suspense fallback={<PageFallback />}>
                          <AdminCustomers />
                        </Suspense>
                      }
                    />
                    <Route
                      path="homepage"
                      element={
                        <Suspense fallback={<PageFallback />}>
                          <AdminHomepage />
                        </Suspense>
                      }
                    />
                    <Route
                      path="promotions"
                      element={
                        <Suspense fallback={<PageFallback />}>
                          <AdminPromotions />
                        </Suspense>
                      }
                    />
                    <Route
                      path="coupons"
                      element={
                        <Suspense fallback={<PageFallback />}>
                          <AdminCoupons />
                        </Suspense>
                      }
                    />
                    <Route
                      path="content"
                      element={
                        <Suspense fallback={<PageFallback />}>
                          <AdminContent />
                        </Suspense>
                      }
                    />
                    <Route
                      path="reviews"
                      element={
                        <Suspense fallback={<PageFallback />}>
                          <AdminReviews />
                        </Suspense>
                      }
                    />
                    <Route
                      path="support"
                      element={
                        <Suspense fallback={<PageFallback />}>
                          <AdminSupport />
                        </Suspense>
                      }
                    />
                    <Route
                      path="arcade"
                      element={<Suspense fallback={<PageFallback />}><AdminArcade /></Suspense>}
                    />
                    <Route
                      path="settings"
                      element={
                        <Suspense fallback={<PageFallback />}>
                          <AdminSettings />
                        </Suspense>
                      }
                    />
                  </Route>

                  <Route path="*" element={<Suspense fallback={<PageFallback />}><NotFoundPage /></Suspense>} />
                </Route>
              </Routes>
            </CartProvider>
          </AuthProvider>
        </ToastProvider>
      </SettingsProvider>
    </BrowserRouter>
  )
}
