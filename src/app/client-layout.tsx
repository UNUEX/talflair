// client-layout.tsx 
'use client';

import { usePathname } from 'next/navigation';
import Footer from "@/components/ui/Footer";
import Header from "@/components/ui/Header";
import dynamic from 'next/dynamic';
import { I18nextProvider } from 'react-i18next'; // Добавили
import i18n from '@/lib/i18n'; // Добавили


export function ClientLayout({ 
  children 
}: { 
  children: React.ReactNode 
}) {
  const pathname = usePathname();

  const hideHeaderPaths: string[] = ['/auth', '/forum', '/platform', '/course/platform/learn'];
  const hideFooterPaths: string[] = ['/platform', '/course/subscription','/auth','/forum','/course/platform/learn'];

  const shouldHideHeader = hideHeaderPaths.some(path => pathname?.startsWith(path));
  const shouldHideFooter = hideFooterPaths.some(path => pathname?.startsWith(path));

  const Footer = dynamic(() => import("@/components/ui/Footer"), {
    ssr: false,
  });

  const getPageColors = () => {
    // Определяем, нужен ли темный фон для футера
    const isDarkFooter = 
      pathname === '/' || 
      pathname?.includes('/store') || 
      pathname?.includes('/business');

    // Белый хедер для Карьеры, Каталога курсов, Вакансий
    if (
      pathname?.includes('/programm') || 
      pathname?.includes('/course/platform/catalog') ||
      pathname?.includes('/jobs')
    ) {
      return {
        footerColor: 'text-gray-600',
        footerBackground: 'bg-white',
        headerHover: 'text-orange-500',
        headerActive: 'text-orange-500',
        headerBackground: 'bg-white',
        headerText: 'text-gray-900',
      };
    }

    // Черный хедер для Курсов, Науки, Science Nexus Hub
    if (
      pathname?.includes('/course') || 
      pathname?.includes('/science')
    ) {
      return {
        footerColor: 'text-gray-600',
        footerBackground: 'bg-white',
        headerHover: 'text-orange-500',
        headerActive: 'text-orange-500',
        headerBackground: 'bg-black/20',
        headerText: 'text-white',
      };
    }

    if (pathname?.includes('/university')) {
      return {
        footerColor: 'text-gray-600',
        footerBackground: 'bg-white',
        headerHover: 'text-red-500',
        headerActive: 'text-red-500',
        headerBackground: 'bg-black/20',
        headerText: 'text-white',
      };
    }
    if (pathname?.includes('/store')) {
      return {
        footerColor: isDarkFooter ? 'text-white' : 'text-gray-600',
        footerBackground: isDarkFooter ? 'bg-gray-900' : 'bg-white',
        headerHover: 'text-yellow-500',
        headerActive: 'text-yellow-500',
        headerBackground: 'bg-black/20',
        headerText: 'text-white',
      };
    }
    if (pathname?.includes('/business')) {
      return {
        footerColor: isDarkFooter ? 'text-white' : 'text-gray-600',
        footerBackground: isDarkFooter ? 'bg-gray-900' : 'bg-white',
        headerHover: 'text-fuchsia-500',
        headerActive: 'text-fuchsia-500',
        headerBackground: 'bg-black/20',
        headerText: 'text-white',
      };
    }
    return {
      footerColor: isDarkFooter ? 'text-white' : 'text-gray-600',
      footerBackground: isDarkFooter ? 'bg-gray-900' : 'bg-white',
      headerHover: 'text-orange-500',
      headerActive: 'text-orange-500',
      headerBackground: 'bg-black/20',
      headerText: 'text-white',
    };
  };

  const colors = getPageColors();
  const isHomePage = pathname === '/';

  return (
    <I18nextProvider i18n={i18n}>
      {!shouldHideHeader && (
        <>
          {/* Добавили LanguageSwitcher внутрь Header контейнера */}
          <div className="relative">
            <Header 
              key={pathname}
              hoverColor={colors.headerHover} 
              activeColor={colors.headerActive}
              backgroundColor={colors.headerBackground}
              textColor={colors.headerText}
              isFixed={isHomePage}
            />
          </div>
        </>
      )}
      {children}
      {!shouldHideFooter && (
        <Footer 
          textColor={colors.footerColor} 
          bgColor={colors.footerBackground}
        />
      )}
    </I18nextProvider>
  );
}