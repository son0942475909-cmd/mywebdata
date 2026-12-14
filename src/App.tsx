import React, { useEffect } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SpringTownProvider, useSpringTown } from './services/store';
import { PublicSite } from './components/public/PublicSite';
import { OtherProjectsView } from './components/public/OtherProjectsView';
import { LoginPortal } from './components/auth/LoginPortal';
import { AdminLayout } from './components/admin/AdminLayout';
import { CustomerPortal } from './components/portals/CustomerPortal';
import { PartnerPortal } from './components/portals/PartnerPortal';
import { canAccessView } from './utils/realEstateLogic';
import { installDevtoolsGuard } from './security/devtoolsGuard';
import { installScreenGuard } from './security/screenGuard';

function AppShell() {
  const { view, activeRole, currentProfile, user } = useSpringTown();

  const isInternalView =
    (view === 'admin' && canAccessView(activeRole, 'admin')) ||
    (view === 'partner' && canAccessView(activeRole, 'partner'));
  const viewerEmail = currentProfile?.email || user?.email || '';

  useEffect(() => {
    return installDevtoolsGuard();
  }, []);

  useEffect(() => {
    return installScreenGuard({
      isInternalView,
      viewerEmail,
    });
  }, [isInternalView, viewerEmail]);

  if (view === 'projects') {
    return <OtherProjectsView />;
  }
  if (view === 'login') {
    return <LoginPortal />;
  }
  if (view === 'admin') {
    return canAccessView(activeRole, 'admin') ? <AdminLayout /> : <LoginPortal />;
  }
  if (view === 'customer') {
    return canAccessView(activeRole, 'customer') ? <CustomerPortal /> : <LoginPortal />;
  }
  if (view === 'partner') {
    return canAccessView(activeRole, 'partner') ? <PartnerPortal /> : <LoginPortal />;
  }
  return <PublicSite />;
}

export default function App() {
  return (
    <ErrorBoundary>
      <SpringTownProvider>
        <AppShell />
      </SpringTownProvider>
    </ErrorBoundary>
  );
}

