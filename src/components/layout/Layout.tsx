import { PhotoViewer } from '../common/PhotoViewer';
import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { SpatialNavbar } from '../spatial/SpatialNavbar';
import { Footer } from './Footer';
import { FloatingWhatsApp } from './FloatingWhatsApp';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink">
      <SpatialNavbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <PhotoViewer key={pathname} />
      <FloatingWhatsApp />
    </div>
  );
}
