import React, { useState } from 'react';
import { Menu, MessageCircle, PhoneCall, X } from 'lucide-react';
import type { SiteSectionKey } from '../../types/realEstate';
import {
  getRoleLabel,
  getVisibleOrderedSections,
  resolvePortalViewForRole,
} from '../../utils/realEstateLogic';
import { useSpringTown } from '../../services/store';
import { useModalBehavior } from '../../hooks/useModalBehavior';
import { HeroSection } from './HeroSection';
import { OverviewLocationSection } from './OverviewLocationSection';
import { SubdivisionsProductsSection } from './SubdivisionsProductsSection';
import { MyLamInfoSections } from './MyLamInfoSections';
import { GalleryNewsContactSection } from './GalleryNewsContactSection';

export function PublicSite() {
  const { siteConfig, navigate, setSelectedInterestPrefill, activeRole } = useSpringTown();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useModalBehavior(mobileMenuOpen, () => setMobileMenuOpen(false), { lockScroll: false });

  const visibleSections = getVisibleOrderedSections(siteConfig);
  const showHeader = visibleSections.includes('header');

  const hotlineDisplay =
    siteConfig.hotline && /\d/.test(siteConfig.hotline)
      ? siteConfig.hotline.trim()
      : '0355 279 669';
  const hotlineDigits = hotlineDisplay.replace(/\D/g, '') || '0355279669';

  const handlePortalShortcut = () => {
    if (activeRole) {
      navigate(resolvePortalViewForRole(activeRole));
    } else {
      navigate('login');
    }
  };

  const portalLinkLabel = activeRole ? getRoleLabel(activeRole) : 'Đăng nhập';

  const handleSelectInterest = (label: string) => {
    setSelectedInterestPrefill(label);
    const el = document.getElementById('dang-ky');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderSection = (key: SiteSectionKey) => {
    switch (key) {
      case 'hero':
        return (
          <HeroSection
            key="hero"
            showHero={true}
            showMetrics={false}
            onSelectUnitForInquiry={handleSelectInterest}
          />
        );
      case 'metrics':
        return (
          <HeroSection
            key="metrics"
            showHero={false}
            showMetrics={true}
            onSelectUnitForInquiry={handleSelectInterest}
          />
        );
      case 'overview':
        return (
          <OverviewLocationSection
            key="overview"
            showOverview={true}
            showLocation={false}
          />
        );
      case 'location':
        return (
          <OverviewLocationSection
            key="location"
            showOverview={false}
            showLocation={true}
          />
        );
      case 'subdivisions':
        return (
          <SubdivisionsProductsSection
            key="subdivisions"
            showSubdivisions={true}
            showProducts={false}
            onSelectInterest={handleSelectInterest}
          />
        );
      case 'amenities':
        return (
          <MyLamInfoSections
            key="amenities"
            showAmenities={true}
            showLegal={false}
            showFaq={false}
          />
        );
      case 'legal':
        return (
          <MyLamInfoSections
            key="legal"
            showAmenities={false}
            showLegal={true}
            showFaq={false}
          />
        );
      case 'products':
        return (
          <SubdivisionsProductsSection
            key="products"
            showSubdivisions={false}
            showProducts={true}
            onSelectInterest={handleSelectInterest}
          />
        );
      case 'gallery':
        return (
          <GalleryNewsContactSection
            key="gallery"
            showGallery={true}
            showNews={false}
            showContact={false}
          />
        );
      case 'faq':
        return (
          <MyLamInfoSections
            key="faq"
            showAmenities={false}
            showLegal={false}
            showFaq={true}
          />
        );
      case 'news':
        return (
          <GalleryNewsContactSection
            key="news"
            showGallery={false}
            showNews={true}
            showContact={false}
          />
        );
      case 'contact':
        return (
          <GalleryNewsContactSection
            key="contact"
            showGallery={false}
            showNews={false}
            showContact={true}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4EFEA] text-[#17221E] overflow-x-clip pb-24 sm:pb-0">
      {/* Strict 3-Zone Top Bar Contract — zero overflow across 768–1279px */}
      {showHeader && (
        <header className="sticky top-0 z-40 bg-[#F4EFEA]/95 backdrop-blur border-b border-[#E0D8CE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            {/* Zone 1: Single-line brand wordmark */}
            <a
              href="#top"
              className="text-sm sm:text-base font-bold tracking-[0.12em] text-[#12201C] whitespace-nowrap shrink-0"
            >
              VINHOMES MỸ LÂM
            </a>

            {/* Zone 2: Full desktop nav from lg (1024px+); Pháp lý & Hỏi đáp from xl (1280px+) */}
            <nav
              aria-label="Điều hướng chính"
              className="hidden lg:flex items-center gap-4 xl:gap-5 text-[13px] font-medium text-[#45544E]"
            >
              <a
                href="#tong-quan"
                className="hover:text-[#12201C] transition-colors whitespace-nowrap shrink-0"
              >
                Tổng quan
              </a>
              <a
                href="#vi-tri"
                className="hover:text-[#12201C] transition-colors whitespace-nowrap shrink-0"
              >
                Vị trí
              </a>
              <a
                href="#phan-khu"
                className="hover:text-[#12201C] transition-colors whitespace-nowrap shrink-0"
              >
                Phân khu
              </a>
              <a
                href="#tien-ich"
                className="hover:text-[#12201C] transition-colors whitespace-nowrap shrink-0"
              >
                Tiện ích
              </a>
              <a
                href="#phap-ly"
                className="hidden xl:inline-block hover:text-[#12201C] transition-colors whitespace-nowrap shrink-0"
              >
                Pháp lý
              </a>
              <a
                href="#hoi-dap"
                className="hidden xl:inline-block hover:text-[#12201C] transition-colors whitespace-nowrap shrink-0"
              >
                Hỏi đáp
              </a>
              <button
                type="button"
                onClick={() => navigate('projects')}
                className="hover:text-[#12201C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Dự án khác
              </button>
              <button
                type="button"
                onClick={handlePortalShortcut}
                className="hover:text-[#12201C] text-[#1B4332] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {portalLinkLabel}
              </button>
            </nav>

            {/* Zone 3: Clickable Hotline (xl: 1280px+ only) + Primary CTA + Mobile/Tablet menu trigger (<1024px) */}
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={`tel:${hotlineDigits}`}
                data-testid="header-hotline"
                className="hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold font-mono-tabular text-[#1B4332] hover:underline whitespace-nowrap shrink-0"
              >
                <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                {hotlineDisplay}
              </a>
              <a
                href="#dang-ky"
                className="hidden sm:inline-flex items-center px-3.5 py-2 text-xs font-semibold text-white rounded-lg transition-colors whitespace-nowrap shrink-0"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                Nhận tin mở bán
              </a>
              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="lg:hidden p-2 rounded-lg text-[#12201C] hover:bg-[#EAE2D9] cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav
              aria-label="Menu di động"
              className="lg:hidden border-t border-[#E0D8CE] bg-white px-6 py-4 flex flex-col gap-2.5 text-sm font-medium text-[#2B3A34]"
            >
              <a href="#tong-quan" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                Tổng quan
              </a>
              <a href="#vi-tri" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                Vị trí
              </a>
              <a href="#phan-khu" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                Phân khu
              </a>
              <a href="#tien-ich" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                Tiện ích
              </a>
              <a href="#phap-ly" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                Pháp lý & tiến độ
              </a>
              <a href="#san-pham" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                Bảng hàng mẫu
              </a>
              <a href="#hoi-dap" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                Hỏi đáp
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('projects');
                }}
                className="text-left py-1.5"
              >
                Dự án khác (46 dự án)
              </button>
              <a
                href={`tel:${hotlineDigits}`}
                className="py-1.5 font-mono-tabular font-semibold text-[#1B4332] inline-flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                Hotline: {hotlineDisplay}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handlePortalShortcut();
                }}
                className="text-left py-1.5 text-[#1B4332] font-semibold"
              >
                {activeRole ? `Vào cổng ${portalLinkLabel}` : 'Đăng nhập tài khoản'}
              </button>
              <a
                href="#dang-ky"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-1 inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white rounded-lg"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                Nhận tin mở bán
              </a>
            </nav>
          )}
        </header>
      )}

      <main className="flex-1">
        {visibleSections
          .filter((key) => key !== 'header')
          .map((key) => renderSection(key))}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#F4EFEA] border-t border-[#E0D8CE] py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E0D8CE]">
            <div>
              <p className="text-base font-bold tracking-[0.12em] text-[#12201C]">
                VINHOMES MỸ LÂM
              </p>
              <p
                className="text-xs text-[#52605A] mt-1 font-mono-tabular flex flex-wrap items-center gap-x-3 gap-y-1"
                data-testid="footer-hotline"
              >
                <a href={`tel:${hotlineDigits}`} className="hover:text-[#1B4332] font-semibold">
                  Hotline: {hotlineDisplay}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={`https://zalo.me/${hotlineDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1B4332] font-semibold"
                >
                  Zalo: {hotlineDisplay}
                </a>
                <span aria-hidden="true">·</span>
                <span>{siteConfig.domain}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#45544E]">
              <a href="#tong-quan" className="hover:text-[#12201C]">
                Tổng quan
              </a>
              <a href="#vi-tri" className="hover:text-[#12201C]">
                Vị trí
              </a>
              <a href="#phan-khu" className="hover:text-[#12201C]">
                Phân khu
              </a>
              <a href="#tien-ich" className="hover:text-[#12201C]">
                Tiện ích
              </a>
              <a href="#phap-ly" className="hover:text-[#12201C]">
                Pháp lý
              </a>
              <a href="#hoi-dap" className="hover:text-[#12201C]">
                Hỏi đáp
              </a>
              <button
                type="button"
                onClick={() => navigate('projects')}
                className="hover:text-[#12201C] cursor-pointer"
              >
                Dự án khác
              </button>
              <button
                type="button"
                onClick={() => navigate('login')}
                className="text-[#1B4332] font-semibold hover:underline underline-offset-4 cursor-pointer"
              >
                Đăng nhập (Khách hàng · Đối tác · Quản trị)
              </button>
            </div>
          </div>

          <p className="text-xs text-[#687871] leading-relaxed max-w-4xl">
            Trang do đơn vị phân phối lập để giới thiệu thông tin dự án, không phải website chính
            thức của chủ đầu tư. Dự án hiện chưa mở bán chính thức; bảng hàng 8 căn chỉ là dữ liệu
            mẫu minh họa và sơ đồ phân khu không phải mặt bằng chính thức. Nguồn đối chiếu: báo chí,
            văn bản cơ quan nhà nước (qua mylam.ndarealty.com, 13/12/2026) và tổng quan dự án trên
            ssmneo.vn.
          </p>
        </div>
      </footer>

      {/* Mobile contact bar and desktop shortcuts */}
      <div
        className="fixed bottom-0 inset-x-0 z-40 flex items-center justify-center gap-2 bg-white border-t border-[#DFD7CC] p-3 pb-[calc(.75rem+env(safe-area-inset-bottom))] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:flex-col sm:items-end sm:p-0 sm:border-0 sm:bg-transparent"
        aria-label="Liên hệ nhanh"
        data-testid="floating-contact-actions"
      >
        {visibleSections.includes('contact') && !mobileMenuOpen && (
          <a href="#dang-ky" className="sm:hidden flex-1 text-center py-3 rounded-full bg-[#F2DEB9] text-[#143C32] font-semibold text-sm">
            Nhận tư vấn
          </a>
        )}
        <a
          href={`https://zalo.me/${hotlineDigits}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat Zalo ${hotlineDisplay}`}
          className="h-11 px-3.5 rounded-full bg-white border border-[#D4A373] text-[#1B4332] shadow-md hover:bg-[#F9F6F2] inline-flex items-center gap-2 text-xs font-bold transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
          <span>Zalo</span>
        </a>
        <a
          href={`tel:${hotlineDigits}`}
          aria-label={`Gọi hotline ${hotlineDisplay}`}
          className="h-11 px-3.5 rounded-full text-white shadow-md inline-flex items-center gap-2 text-xs font-bold transition-opacity hover:opacity-95"
          style={{ backgroundColor: 'var(--accent-primary)' }}
        >
          <PhoneCall className="w-4 h-4 text-[#D4A373]" aria-hidden="true" />
          <span className="font-mono-tabular">Gọi</span>
        </a>
      </div>
    </div>
  );
}
