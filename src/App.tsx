import { useState } from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { CartProvider } from "./contexts/CartContext";
import { AdminPage } from "./pages/AdminPage";

import { AuthPage } from "./pages/AuthPage";
import { CatalogPage } from "./pages/CatalogPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { OrdersPage } from "./pages/OrdersPage";
import { ProfilePage } from "./pages/ProfilePage";

import { Navigation } from "./components/Navigation";

type NavTab = "home" | "orders" | "profile" | "admin";

function AppContent() {
  const { session, loading } = useAuth();

  const [activeTab, setActiveTab] = useState<NavTab>("home");
  const [showCheckout, setShowCheckout] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!session) {
    return <AuthPage />;
  }

  if (showCheckout) {
    return (
      <>
        <Navigation
          activeTab={activeTab}
          onTabChange={(tab: NavTab) => {
            setActiveTab(tab);
            setShowCheckout(false);
          }}
          onCheckout={() => setShowCheckout(true)}
        />

        <CheckoutPage
          onBack={() => setShowCheckout(false)}
          onSuccess={() => {
            setShowCheckout(false);
            setActiveTab("orders");
          }}
        />
      </>
    );
  }

  return (
    <>
      <Navigation
        activeTab={activeTab}
        onTabChange={(tab: NavTab) => {
          setActiveTab(tab);
          setShowCheckout(false);
        }}
        onCheckout={() => setShowCheckout(true)}
      />

      {activeTab === "home" && <CatalogPage />}
      {activeTab === "orders" && <OrdersPage />}
      {activeTab === "profile" && <ProfilePage />}
      {activeTab === "admin" && <AdminPage />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;