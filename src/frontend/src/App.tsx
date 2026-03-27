import { Toaster } from "@/components/ui/sonner";
import {
  Navigate,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import ChatBot from "./components/ChatBot";
import CookieBanner from "./components/CookieBanner";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import ContactPage from "./pages/ContactPage";
import FeaturesPage from "./pages/FeaturesPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import StudyPage from "./pages/StudyPage";
import ToolsDashboard from "./pages/ToolsDashboard";

function ProtectedLayout() {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" />;
  return (
    <>
      <Outlet />
      <ChatBot />
    </>
  );
}

function PublicLayout() {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/" />;
  return <Outlet />;
}

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster />
      <CookieBanner />
    </>
  ),
});

const publicRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "public",
  component: PublicLayout,
});

const loginRoute = createRoute({
  getParentRoute: () => publicRoute,
  path: "/login",
  component: LoginPage,
});

const protectedRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "protected",
  component: ProtectedLayout,
});

const homeRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/",
  component: HomePage,
});

const toolsRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/tools",
  component: ToolsDashboard,
});

const studyRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/study",
  component: StudyPage,
});

const featuresRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/features",
  component: FeaturesPage,
});

const contactRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/contact",
  component: ContactPage,
});

const routeTree = rootRoute.addChildren([
  publicRoute.addChildren([loginRoute]),
  protectedRoute.addChildren([
    homeRoute,
    toolsRoute,
    studyRoute,
    featuresRoute,
    contactRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
