import React, { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { B2BLayout } from '@/pages/b2b/B2BLayout';
import { AdminLayout } from '@/pages/admin/AdminLayout';
import { LoadingScreen } from '@/components/ui/Feedback';

// Lazy-loaded pages for optimal bundle splitting
const HomePage = lazy(() => import('@/pages/home/HomePage').then((m) => ({ default: m.HomePage })));
const DestinationIndex = lazy(() => import('@/pages/destinations/DestinationIndex').then((m) => ({ default: m.DestinationIndex })));
const PackageListing = lazy(() => import('@/pages/packages/PackageListing').then((m) => ({ default: m.PackageListing })));
const PackageDetail = lazy(() => import('@/pages/packages/PackageDetail').then((m) => ({ default: m.PackageDetail })));
const GroupTours = lazy(() => import('@/pages/group-tours/GroupTours').then((m) => ({ default: m.GroupTours })));
const SearchResults = lazy(() => import('@/pages/search/SearchResults').then((m) => ({ default: m.SearchResults })));
const BookingPage = lazy(() => import('@/pages/booking/BookingPage').then((m) => ({ default: m.BookingPage })));
const ServicesPage = lazy(() => import('@/pages/services/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const VisaPage = lazy(() => import('@/pages/static/VisaPage').then((m) => ({ default: m.VisaPage })));
const ForexPage = lazy(() => import('@/pages/static/ForexPage').then((m) => ({ default: m.ForexPage })));
const EnquiryPage = lazy(() => import('@/pages/static/EnquiryPage').then((m) => ({ default: m.EnquiryPage })));
const AboutPage = lazy(() => import('@/pages/static/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('@/pages/static/ContactPage').then((m) => ({ default: m.ContactPage })));
const FaqPage = lazy(() => import('@/pages/static/FaqPage').then((m) => ({ default: m.FaqPage })));
const OffersPage = lazy(() => import('@/pages/static/OffersPage').then((m) => ({ default: m.OffersPage })));
const PolicyPage = lazy(() => import('@/pages/static/PolicyPage').then((m) => ({ default: m.PolicyPage })));
const BlogIndex = lazy(() => import('@/pages/blog/BlogIndex').then((m) => ({ default: m.BlogIndex })));
const BlogPost = lazy(() => import('@/pages/blog/BlogPost').then((m) => ({ default: m.BlogPost })));
const NotFound = lazy(() => import('@/pages/NotFound').then((m) => ({ default: m.NotFound })));

const LoginPage = lazy(() => import('@/pages/auth/LoginPage').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage').then((m) => ({ default: m.RegisterPage })));

const DashboardOverview = lazy(() => import('@/pages/dashboard/DashboardOverview').then((m) => ({ default: m.DashboardOverview })));
const MyBookings = lazy(() => import('@/pages/dashboard/MyBookings').then((m) => ({ default: m.MyBookings })));
const WishlistPage = lazy(() => import('@/pages/dashboard/WishlistPage').then((m) => ({ default: m.WishlistPage })));
const ProfilePage = lazy(() => import('@/pages/dashboard/ProfilePage').then((m) => ({ default: m.ProfilePage })));
const SupportPage = lazy(() => import('@/pages/dashboard/SupportPage').then((m) => ({ default: m.SupportPage })));
const SettingsPage = lazy(() => import('@/pages/dashboard/SettingsPage').then((m) => ({ default: m.SettingsPage })));

const B2BLogin = lazy(() => import('@/pages/b2b/B2BLogin').then((m) => ({ default: m.B2BLogin })));
const B2BDashboard = lazy(() => import('@/pages/b2b/B2BDashboard').then((m) => ({ default: m.B2BDashboard })));
const B2BBookings = lazy(() => import('@/pages/b2b/B2BBookings').then((m) => ({ default: m.B2BBookings })));
const B2BMarkup = lazy(() => import('@/pages/b2b/B2BMarkup').then((m) => ({ default: m.B2BMarkup })));
const B2BCommissions = lazy(() => import('@/pages/b2b/B2BCommissions').then((m) => ({ default: m.B2BCommissions })));
const B2BSubAgents = lazy(() => import('@/pages/b2b/B2BSubAgents').then((m) => ({ default: m.B2BSubAgents })));
const B2BSettings = lazy(() => import('@/pages/b2b/B2BSettings').then((m) => ({ default: m.B2BSettings })));

const AdminDashboard = lazy(() => import('@/pages/admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard })));
const AdminBookings = lazy(() => import('@/pages/admin/AdminBookings').then((m) => ({ default: m.AdminBookings })));
const AdminUsers = lazy(() => import('@/pages/admin/AdminUsers').then((m) => ({ default: m.AdminUsers })));
const AdminPackages = lazy(() => import('@/pages/admin/AdminPackages').then((m) => ({ default: m.AdminPackages })));
const AdminEnquiries = lazy(() => import('@/pages/admin/AdminEnquiries').then((m) => ({ default: m.AdminEnquiries })));
const AdminRevenue = lazy(() => import('@/pages/admin/AdminRevenue').then((m) => ({ default: m.AdminRevenue })));
const AdminContent = lazy(() => import('@/pages/admin/AdminContent').then((m) => ({ default: m.AdminContent })));
const AdminSettings = lazy(() => import('@/pages/admin/AdminSettings').then((m) => ({ default: m.AdminSettings })));

const withSuspense = (el: React.ReactNode) => (
  <Suspense fallback={<LoadingScreen />}>{el}</Suspense>
);

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: withSuspense(<HomePage />) },
      { path: '/destinations', element: withSuspense(<DestinationIndex />) },
      { path: '/destinations/:slug', element: withSuspense(<DestinationIndex />) },
      { path: '/packages', element: withSuspense(<PackageListing />) },
      { path: '/packages/domestic', element: withSuspense(<PackageListing />) },
      { path: '/packages/international', element: withSuspense(<PackageListing />) },
      { path: '/packages/honeymoon', element: withSuspense(<PackageListing />) },
      { path: '/packages/family', element: withSuspense(<PackageListing />) },
      { path: '/packages/educational', element: withSuspense(<PackageListing />) },
      { path: '/packages/cruise', element: withSuspense(<PackageListing />) },
      { path: '/packages/spiritual', element: withSuspense(<PackageListing />) },
      { path: '/packages/luxury', element: withSuspense(<PackageListing />) },
      { path: '/packages/corporate', element: withSuspense(<PackageListing />) },
      { path: '/packages/wedding', element: withSuspense(<PackageListing />) },
      { path: '/packages/europe', element: withSuspense(<PackageListing />) },
      { path: '/packages/customised', element: withSuspense(<PackageListing />) },
      { path: '/packages/:slug', element: withSuspense(<PackageDetail />) },
      { path: '/group-tours', element: withSuspense(<GroupTours />) },
      { path: '/trending', element: withSuspense(<PackageListing />) },
      { path: '/search', element: withSuspense(<SearchResults />) },
      { path: '/booking', element: withSuspense(<BookingPage />) },
      { path: '/services', element: withSuspense(<ServicesPage />) },
      { path: '/visa', element: withSuspense(<VisaPage />) },
      { path: '/forex', element: withSuspense(<ForexPage />) },
      { path: '/enquiry', element: withSuspense(<EnquiryPage />) },
      { path: '/about', element: withSuspense(<AboutPage />) },
      { path: '/contact', element: withSuspense(<ContactPage />) },
      { path: '/faq', element: withSuspense(<FaqPage />) },
      { path: '/offers', element: withSuspense(<OffersPage />) },
      { path: '/blog', element: withSuspense(<BlogIndex />) },
      { path: '/blog/:slug', element: withSuspense(<BlogPost />) },
      { path: '/privacy-policy', element: withSuspense(<PolicyPage />) },
      { path: '/terms', element: withSuspense(<PolicyPage />) },
      { path: '/cancellation-policy', element: withSuspense(<PolicyPage />) },
      { path: '/auth/login', element: withSuspense(<LoginPage />) },
      { path: '/auth/register', element: withSuspense(<RegisterPage />) },
      { path: '*', element: withSuspense(<NotFound />) },
    ],
  },
  {
    path: '/dashboard',
    element: <DashboardLayout />,
    children: [
      { index: true, element: withSuspense(<DashboardOverview />) },
      { path: 'bookings', element: withSuspense(<MyBookings />) },
      { path: 'wishlist', element: withSuspense(<WishlistPage />) },
      { path: 'profile', element: withSuspense(<ProfilePage />) },
      { path: 'support', element: withSuspense(<SupportPage />) },
      { path: 'settings', element: withSuspense(<SettingsPage />) },
    ],
  },
  {
    path: '/b2b/login',
    element: withSuspense(<B2BLogin />),
  },
  {
    path: '/b2b',
    element: <B2BLayout />,
    children: [
      { index: true, element: withSuspense(<B2BDashboard />) },
      { path: 'bookings', element: withSuspense(<B2BBookings />) },
      { path: 'markup', element: withSuspense(<B2BMarkup />) },
      { path: 'commissions', element: withSuspense(<B2BCommissions />) },
      { path: 'sub-agents', element: withSuspense(<B2BSubAgents />) },
      { path: 'settings', element: withSuspense(<B2BSettings />) },
    ],
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: withSuspense(<AdminDashboard />) },
      { path: 'bookings', element: withSuspense(<AdminBookings />) },
      { path: 'users', element: withSuspense(<AdminUsers />) },
      { path: 'packages', element: withSuspense(<AdminPackages />) },
      { path: 'enquiries', element: withSuspense(<AdminEnquiries />) },
      { path: 'revenue', element: withSuspense(<AdminRevenue />) },
      { path: 'content', element: withSuspense(<AdminContent />) },
      { path: 'settings', element: withSuspense(<AdminSettings />) },
    ],
  },
]);
