'use client';

import { usePathname } from 'next/navigation';
import { Card, MobileProfileCard } from './Card';
import HireMePopup from './Popup';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isCreatorSection =
    pathname.startsWith('/tools') || pathname.startsWith('/resources');
  const isAdminSection = pathname.startsWith('/admin');
  const isBuildInPublic = pathname.startsWith('/built-in-public');

  const hideProfileCard = [
    '/freelance-web-developer',
    '/freelancer',
    '/website-developer-vaijapur',
    '/website-developer-chhatrapati-sambhajinagar',
    '/built-in-public',
  ].some((p) => pathname === p || pathname.startsWith('/built-in-public/'));

  if (isCreatorSection || isAdminSection) {
    return (
      <>
        {!isAdminSection && <SiteHeader />}
        <main className="min-h-screen">{children}</main>
        {!isAdminSection && <SiteFooter />}
      </>
    );
  }

  if (isBuildInPublic) {
    return (
      <>
        <div className="mx-auto max-w-6xl min-h-screen px-3 sm:px-6 lg:px-8 py-4 md:py-10">
          <main>{children}</main>
        </div>
        <HireMePopup />
      </>
    );
  }

  return (
    <>
      <div className="flex max-w-[1250px] mx-auto min-h-screen">
        {!hideProfileCard && (
          <div className="hidden lg:block fixed w-[380px] h-screen overflow-hidden">
            <div className="flex items-center justify-center h-full"><Card /></div>
          </div>
        )}

        <div className={`flex-1 ${hideProfileCard ? '' : 'lg:ml-[350px]'}`}>
          {!hideProfileCard && (
            <div className="px-3 pt-4 sm:px-6 lg:hidden">
              <MobileProfileCard />
            </div>
          )}
          <main className="px-3 sm:px-6 lg:px-8 py-4 md:py-12">{children}</main>
        </div>
      </div>
      {/* <Button /> */}
      <HireMePopup />
    </>
  );
}
