import { Link, Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

function AuthLoadingScreen() {
  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center pt-20 px-6">
      <div className="flex items-center gap-3 font-mono text-[11px] tracking-telemetry uppercase text-steel">
        <span className="w-2 h-2 bg-signal animate-ping" />
        Verifying session credentials…
      </div>
    </div>
  );
}

export function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) return <AuthLoadingScreen />;

  if (!isAuthenticated) {
    const redirect = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/auth?redirect=${redirect}`} replace />;
  }

  return children;
}

export function AdminRoute({ children }) {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) return <AuthLoadingScreen />;

  if (!isAuthenticated) {
    const redirect = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/auth?redirect=${redirect}`} replace />;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-obsidian pt-36 pb-24 px-6 flex items-start justify-center bg-grid-hairline bg-grid-lg">
        <div className="max-w-lg w-full bg-graphite hairline-border p-10 text-center shadow-hud">
          <ShieldAlert className="w-8 h-8 text-signal mx-auto mb-4" strokeWidth={1.5} />
          <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-2">
            403 // CLEARANCE DENIED
          </div>
          <h1 className="font-display text-3xl font-medium text-titanium">
            Administrator Access Required
          </h1>
          <p className="text-sm text-steel mt-3 leading-relaxed">
            Your current account carries customer clearance. Sign in with an authorized VALENCE
            operations credential to enter the Command Console.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/account"
              className="px-5 py-3 bg-titanium hover:bg-signal text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase transition-colors"
            >
              Go to Account
            </Link>
            <Link
              to="/shop"
              className="px-5 py-3 hairline-border hover:border-white/30 text-titanium font-mono text-[10px] tracking-telemetry uppercase flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Catalog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
