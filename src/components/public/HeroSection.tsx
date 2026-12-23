import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { HEADLINE_METRICS, PROJECT_IMAGES } from '../../data/projectData';
import type { SubdivisionId, UnitStatus, UnitType } from '../../types/realEstate';
import { filterUnits } from '../../utils/realEstateLogic';
import { useSpringTown } from '../../services/store';

interface HeroSectionProps {
  showHero: boolean;
  showMetrics: boolean;
  onSelectUnitForInquiry: (label: string) => void;
}

export function HeroSection({
  showHero,
  showMetrics,
  onSelectUnitForInquiry,
}: HeroSectionProps) {
  const { units } = useSpringTown();
  const [subdivision, setSubdivision] = useState<SubdivisionId | 'ALL'>('ALL');
  const [unitType, setUnitType] = useState<UnitType | 'ALL'>('ALL');
  const [status, setStatus] = useState<UnitStatus | 'ALL'>('Còn hàng');
  const [hasSearched, setHasSearched] = useState(false);

  const matchingUnits = useMemo(
    () => filterUnits(units, { subdivision, type: unitType, status }),
    [units, subdivision, unitType, status],
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
  };

  return (
    <div id="top" className="bg-[#F4EFEA]">
      {showHero && (
        <section className="resort-hero max-w-7xl mx-auto px-6 lg:px-10 pt-10 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div className="space-y-6">
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#795625] leading-relaxed">
                  Đô thị nghỉ dưỡng khoáng nóng · Tuyên Quang
                </p>

                <h1 className="text-[clamp(2.8rem,5.6vw,5.25rem)] leading-[1.06] tracking-[-0.035em] text-[#073f36]">
                  Vinhomes <em className="block text-[#896432]">Mỹ Lâm</em>
                </h1>

                <p className="text-base lg:text-[17px] leading-[1.68] text-[#45544E] max-w-md">
                  Khoáng nóng · Rừng · Hồ · Sân golf 18 hố. Tọa lạc tại phường Mỹ Lâm, tỉnh Tuyên
                  Quang — tâm điểm vùng du lịch suối khoáng Mỹ Lâm.
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
                  <a
                    href="#dang-ky"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white rounded-lg transition-colors whitespace-nowrap shrink-0"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  >
                    Nhận tin mở bán
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#phan-khu"
                    className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#17221E] border border-[#D4DCD7] hover:border-[#12201C] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Khám phá 4 phân khu
                  </a>
                </div>
              </div>

              <div className="pt-6 lg:pt-8 mt-6 lg:mt-8 border-t border-[#C8AB78] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs text-[#5B6B64]">
                <span>Phường Mỹ Lâm & xã Nhữ Khê</span>
                <span className="font-mono-tabular">67–69°C khoáng nóng tự nhiên</span>
              </div>
            </div>

            {/* Architectural Hero Visual */}
            <div className="lg:col-span-7 relative rounded-t-[5rem] lg:rounded-t-[9rem] rounded-b-2xl shadow-xl overflow-hidden bg-[#192823] min-h-[340px] lg:min-h-[480px]">
              <img
                src={PROJECT_IMAGES.heroHotel}
                alt="Khách sạn nghỉ dưỡng khoáng nóng Vinhomes Mỹ Lâm ban ngày"
                width={1376}
                height={768}
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1915]/75 via-[#0D1915]/15 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
                <div>
                  <p className="text-xs text-white/75">Phối cảnh minh họa tiện ích nghỉ dưỡng</p>
                  <p className="text-sm font-medium">
                    Không gian nghỉ dưỡng suối khoáng nóng hướng núi Mỹ Lâm
                  </p>
                </div>
                <span className="font-mono-tabular text-xs text-white/85">
                  Quốc lộ 37 · Tuyên Quang
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Property Quick Search Bar */}
          <div className="mt-8 bg-white border border-[#E2E7E4] rounded-xl p-4 lg:p-5">
            <form
              onSubmit={handleSearchSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end"
              aria-label="Tìm kiếm quỹ căn Vinhomes Mỹ Lâm"
            >
              <div className="lg:col-span-3">
                <label
                  htmlFor="hero-filter-subdivision"
                  className="block text-xs font-medium text-[#52605A] mb-1.5"
                >
                  Phân khu
                </label>
                <select
                  id="hero-filter-subdivision"
                  value={subdivision}
                  onChange={(e) => {
                    setSubdivision(e.target.value as SubdivisionId | 'ALL');
                    setHasSearched(true);
                  }}
                  className="w-full h-11 px-3 text-sm bg-[#FAFBF9] border border-[#D8DFDB] rounded-lg text-[#17221E] focus:outline-none focus:border-[#0F5143]"
                >
                  <option value="ALL">Tất cả 4 phân khu</option>
                  <option value="A">Phân khu A · Biệt thự ven hồ</option>
                  <option value="B">Phân khu B · Biệt thự trong rừng</option>
                  <option value="C">Phân khu C · Biệt thự đồi & golf</option>
                  <option value="D">Phân khu D · Khu mở rộng</option>
                </select>
              </div>

              <div className="lg:col-span-4">
                <label
                  htmlFor="hero-filter-type"
                  className="block text-xs font-medium text-[#52605A] mb-1.5"
                >
                  Dòng sản phẩm
                </label>
                <select
                  id="hero-filter-type"
                  value={unitType}
                  onChange={(e) => {
                    setUnitType(e.target.value as UnitType | 'ALL');
                    setHasSearched(true);
                  }}
                  className="w-full h-11 px-3 text-sm bg-[#FAFBF9] border border-[#D8DFDB] rounded-lg text-[#17221E] focus:outline-none focus:border-[#0F5143]"
                >
                  <option value="ALL">Tất cả loại hình (bảng hàng mẫu)</option>
                  <option value="Biệt thự song lập">Biệt thự song lập</option>
                  <option value="Biệt thự đơn lập">Biệt thự đơn lập</option>
                  <option value="Dinh thự VIP">Dinh thự VIP</option>
                  <option value="Liền kề">Liền kề</option>
                </select>
              </div>

              <div className="lg:col-span-3">
                <label
                  htmlFor="hero-filter-status"
                  className="block text-xs font-medium text-[#52605A] mb-1.5"
                >
                  Trạng thái quỹ căn
                </label>
                <select
                  id="hero-filter-status"
                  value={status}
                  onChange={(e) => {
                    setStatus(e.target.value as UnitStatus | 'ALL');
                    setHasSearched(true);
                  }}
                  className="w-full h-11 px-3 text-sm bg-[#FAFBF9] border border-[#D8DFDB] rounded-lg text-[#17221E] focus:outline-none focus:border-[#0F5143]"
                >
                  <option value="ALL">Tất cả trạng thái</option>
                  <option value="Còn hàng">Còn hàng</option>
                  <option value="Đang giữ chỗ">Đang giữ chỗ</option>
                  <option value="Đã đặt cọc">Đã đặt cọc</option>
                </select>
              </div>

              <div className="lg:col-span-2">
                <button
                  type="submit"
                  className="w-full h-11 px-4 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white rounded-lg transition-colors whitespace-nowrap"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                  Tìm căn
                </button>
              </div>
            </form>

            {hasSearched && (
              <div
                className="mt-4 pt-4 border-t border-[#E6EBE8]"
                data-testid="hero-search-results"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <p className="text-xs font-medium text-[#45544E]">
                    Tìm thấy{' '}
                    <span className="font-mono-tabular font-semibold text-[#12201C]">
                      {matchingUnits.length}
                    </span>{' '}
                    mã căn mẫu phù hợp trong bảng hàng
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubdivision('ALL');
                      setUnitType('ALL');
                      setStatus('ALL');
                      setHasSearched(false);
                    }}
                    className="text-xs text-[#52605A] hover:text-[#12201C] underline underline-offset-4"
                  >
                    Đóng kết quả
                  </button>
                </div>

                {matchingUnits.length === 0 ? (
                  <p className="text-sm text-[#52605A] py-3">
                    Hiện chưa có mã căn mẫu khớp tiêu chí này. Vui lòng để lại thông tin để chuyên
                    viên kiểm tra giỏ hàng trực tiếp.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                    {matchingUnits.slice(0, 4).map((unit) => (
                      <div
                        key={unit.id}
                        className="p-3.5 rounded-lg border border-[#E2E7E4] bg-[#FAFBF9] flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono-tabular text-sm font-semibold text-[#12201C]">
                              {unit.code}
                            </span>
                            <span className="text-xs text-[#52605A]">
                              Phân khu {unit.subdivision}
                            </span>
                          </div>
                          <p className="text-sm font-medium text-[#17221E] mt-1">{unit.type}</p>
                          <p className="text-xs text-[#52605A] mt-0.5">
                            {unit.lotSpec} · {unit.viewType}
                          </p>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-[#E6EBE8]">
                          <span className="text-xs font-medium text-[#0F5143]">{unit.status}</span>
                          <button
                            type="button"
                            onClick={() =>
                              onSelectUnitForInquiry(
                                `Mã căn ${unit.code} · Phân khu ${unit.subdivision} (${unit.type})`,
                              )
                            }
                            className="text-xs font-semibold text-[#12201C] hover:underline underline-offset-4 whitespace-nowrap"
                          >
                            Tư vấn →
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Full-Width 4-Column Key Metrics Strip */}
      {showMetrics && (
        <section
          aria-label="4 con số nổi bật của Vinhomes Mỹ Lâm"
          className="border-y border-[#E2E7E4] bg-white"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 lg:py-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {HEADLINE_METRICS.map((item, idx) => (
                <div
                  key={item.label}
                  className={idx > 0 ? 'lg:border-l lg:border-[#E6EBE8] lg:pl-8' : ''}
                >
                  <p className="font-display text-3xl lg:text-[2.6rem] font-semibold tracking-tight text-[#12201C] tabular-nums leading-none">
                    {item.value}
                  </p>
                  <p className="text-sm text-[#52605A] mt-2">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
