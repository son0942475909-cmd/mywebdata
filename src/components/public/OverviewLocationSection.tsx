import React, { useState } from 'react';
import { EXPRESSWAY_SPECS, PROJECT_IMAGES } from '../../data/projectData';
import {
  MY_LAM_DISTANCES,
  MY_LAM_INVESTMENT_FACTS,
  MY_LAM_ROUTE_DETAILS,
} from '../../data/myLamFacts';

interface OverviewLocationSectionProps {
  showOverview: boolean;
  showLocation: boolean;
}

const EXPRESSWAY_NODES = [
  {
    id: 'km0',
    km: 'Km 0+000',
    title: 'Đầu tuyến · Xã Nhữ Khê',
    note: 'H. Yên Sơn — Kết nối trực tiếp cao tốc Tuyên Quang – Phú Thọ về Hà Nội.',
    x: 82,
    y: 255,
  },
  {
    id: 'km12',
    km: 'Km 12+500',
    title: 'Nút giao QL37 · Vinhomes Mỹ Lâm',
    note: 'Cửa ngõ trực diện Khu du lịch suối khoáng nóng Mỹ Lâm, cách TP Tuyên Quang ~13 km.',
    x: 192,
    y: 204,
    featured: true,
  },
  {
    id: 'km28',
    km: 'Km 28+300',
    title: 'Nút giao TP Tuyên Quang',
    note: 'Kết nối trung tâm hành chính, thương mại và Quốc lộ 2.',
    x: 315,
    y: 162,
  },
  {
    id: 'km61',
    km: 'Km 61+800',
    title: 'Nút giao H. Hàm Yên',
    note: 'Trục trung chuyển du lịch sinh thái dọc sông Lô.',
    x: 458,
    y: 108,
  },
  {
    id: 'km104',
    km: 'Km 104+500',
    title: 'Cuối tuyến · Xã Tân Quang',
    note: 'H. Bắc Quang, tỉnh Hà Giang — thông tuyến du lịch Đông Bắc.',
    x: 590,
    y: 52,
  },
] as const;

export function OverviewLocationSection({
  showOverview,
  showLocation,
}: OverviewLocationSectionProps) {
  const [activeNodeId, setActiveNodeId] = useState<string>('km12');
  const activeNode =
    EXPRESSWAY_NODES.find((node) => node.id === activeNodeId) ?? EXPRESSWAY_NODES[1];

  return (
    <>
      {showOverview && (
        <section id="tong-quan" className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div className="space-y-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#9C7840]">
                  Tổng quan · Đô thị nghỉ dưỡng khoáng nóng
                </p>
                <h2 className="font-display text-3xl lg:text-5xl font-semibold text-[#12201C] leading-[1.1] text-balance">
                  Vùng suối khoáng nóng <span className="italic font-medium">Mỹ Lâm</span>
                </h2>
                <p className="text-base leading-relaxed text-[#45544E] max-w-xl">
                  Nằm trong vùng quy hoạch Khu du lịch Suối khoáng Mỹ Lâm (540,25 ha), dự án do{' '}
                  <strong className="font-semibold text-[#12201C]">
                    {MY_LAM_INVESTMENT_FACTS.developer}
                  </strong>{' '}
                  làm chủ đầu tư, định hướng đô thị nghỉ dưỡng khoáng nóng gắn với rừng, hồ cảnh
                  quan và sân golf 18 hố (~109 ha).
                </p>
              </div>

              <div className="mt-8 pt-8 border-t border-[#E2E7E4]">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-6">
                  <span className="font-display text-5xl lg:text-6xl font-semibold text-[#0F5143] tabular-nums">
                    {MY_LAM_INVESTMENT_FACTS.hotSpringTemp}
                  </span>
                  <span className="text-sm font-medium text-[#45544E]">
                    khoáng nóng tự nhiên · mạch sâu hơn 150 m · phát hiện từ 1923
                  </span>
                </div>

                <ul className="space-y-3.5 text-[15px] text-[#2B3A34]">
                  <li className="flex items-start gap-3">
                    <span className="font-mono-tabular text-xs text-[#9C7840] pt-1">01.</span>
                    <span>
                      {MY_LAM_INVESTMENT_FACTS.hotSpringDepth} —{' '}
                      {MY_LAM_INVESTMENT_FACTS.hotSpringHistory}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono-tabular text-xs text-[#9C7840] pt-1">02.</span>
                    <span>
                      Tổng vốn đầu tư: {MY_LAM_INVESTMENT_FACTS.totalCapitalWithCompensation}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono-tabular text-xs text-[#9C7840] pt-1">03.</span>
                    <span>{MY_LAM_INVESTMENT_FACTS.totalCapitalExcludingCompensation}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono-tabular text-xs text-[#9C7840] pt-1">04.</span>
                    <span>
                      Hiện chưa mở bán chính thức; cụm Vinpearl Onsen Resort 235 phòng, VinWonders
                      và phố J-Town đã hoạt động từ 11/2026
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden bg-[#192823] min-h-[340px]">
              <img
                src={PROJECT_IMAGES.forestOnsen}
                alt="Biệt thự khoáng nóng tự nhiên ẩn mình giữa rừng Mỹ Lâm"
                width={1200}
                height={896}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1915]/70 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-xs text-white/75">Minh họa không gian nghỉ dưỡng khoáng nóng</p>
                <p className="text-sm font-medium mt-0.5">
                  Vùng suối khoáng nóng tự nhiên 67–69°C tại phường Mỹ Lâm, Tuyên Quang
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {showLocation && (
        <section
          id="vi-tri"
          className="bg-white border-y border-[#E2E7E4] py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="max-w-3xl space-y-3 mb-12">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#9C7840]">
                Vị trí & hạ tầng kết nối
              </p>
              <h2 className="font-display text-3xl lg:text-5xl font-semibold text-[#12201C] leading-[1.1] text-balance">
                Khu du lịch suối khoáng nóng Mỹ Lâm, Tuyên Quang
              </h2>
              <p className="text-base text-[#45544E]">
                Mặt tiền Quốc lộ 37, phường Mỹ Lâm, tỉnh Tuyên Quang · Phường Mỹ Lâm & xã Nhữ Khê –
                vùng du lịch suối khoáng Mỹ Lâm.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Column: Connectivity + Distances + Interactive Expressway SVG Map */}
              <div className="lg:col-span-7 space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pb-8 border-b border-[#E6EBE8]">
                  {MY_LAM_DISTANCES.map((dist) => (
                    <div key={dist.label}>
                      <p className="font-display text-3xl lg:text-4xl font-semibold text-[#12201C] tabular-nums">
                        {dist.value}
                      </p>
                      <p className="text-sm font-semibold text-[#17221E] mt-1">{dist.label}</p>
                      <p className="text-xs text-[#52605A] mt-0.5 leading-relaxed">{dist.note}</p>
                    </div>
                  ))}
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#2B3A34] leading-relaxed">
                  {MY_LAM_ROUTE_DETAILS.map((route) => (
                    <li
                      key={route.title}
                      className="rounded-xl border border-[#E6EBE8] bg-[#FAFBF9] p-4"
                    >
                      <strong className="block font-semibold text-[#12201C] mb-1">
                        {route.title}
                      </strong>
                      <span className="text-xs text-[#45544E] leading-relaxed">{route.detail}</span>
                    </li>
                  ))}
                </ul>

                {/* Interactive Architectural SVG Schematic of Expressway Tuyen Quang - Ha Giang */}
                <div className="rounded-xl border border-[#E2E7E4] bg-[#FAFBF9] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-sm font-semibold text-[#12201C]">
                        Sơ đồ tuyến cao tốc Tuyên Quang – Hà Giang (~104,5 km)
                      </h3>
                      <p className="text-xs text-[#52605A]">
                        Bấm vào từng nút giao để xem chi tiết kết nối tới Vinhomes Mỹ Lâm
                      </p>
                    </div>
                    <span className="font-mono-tabular text-xs text-[#9C7840]">
                      7 nút giao · 22 cầu chính
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 680 300"
                    className="w-full h-auto rounded-lg bg-[#11201C]"
                    role="img"
                    aria-label="Sơ đồ minh họa tuyến cao tốc Tuyên Quang đến Hà Giang qua nút giao QL37 Mỹ Lâm"
                  >
                    {/* Subtle topographic grid */}
                    <defs>
                      <pattern id="topoGrid" width="34" height="34" patternUnits="userSpaceOnUse">
                        <path
                          d="M 34 0 L 0 0 0 34"
                          fill="none"
                          stroke="rgba(255,255,255,0.05)"
                          strokeWidth="1"
                        />
                      </pattern>
                    </defs>
                    <rect width="680" height="300" fill="url(#topoGrid)" />

                    {/* Decorative river / terrain curves */}
                    <path
                      d="M 30 280 C 180 245, 290 230, 410 190 C 510 155, 590 120, 660 85"
                      fill="none"
                      stroke="rgba(15, 130, 105, 0.25)"
                      strokeWidth="18"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 40 270 Q 220 220 350 150 T 625 45"
                      fill="none"
                      stroke="rgba(196, 218, 211, 0.2)"
                      strokeWidth="1.5"
                      strokeDasharray="4 6"
                    />

                    {/* Main Expressway Line */}
                    <path
                      d="M 82 255 C 140 228, 165 215, 192 204 C 248 182, 278 175, 315 162 C 385 138, 415 125, 458 108 C 522 82, 558 66, 590 52"
                      fill="none"
                      stroke="#D4AF6A"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />

                    {/* Section labels */}
                    <text x="155" y="274" fill="rgba(255,255,255,0.55)" fontSize="11">
                      Đoạn qua Tuyên Quang (~77 km)
                    </text>
                    <text x="480" y="26" fill="rgba(255,255,255,0.55)" fontSize="11">
                      Đoạn qua Hà Giang (~27,5 km)
                    </text>

                    {/* Interactive Milestone Nodes */}
                    {EXPRESSWAY_NODES.map((node) => {
                      const isActive = node.id === activeNode.id;
                      const isFeatured = 'featured' in node && node.featured;
                      return (
                        <g
                          key={node.id}
                          onClick={() => setActiveNodeId(node.id)}
                          className="cursor-pointer"
                          role="button"
                          tabIndex={0}
                          aria-label={`${node.km} ${node.title}`}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setActiveNodeId(node.id);
                            }
                          }}
                        >
                          {isFeatured && (
                            <circle
                              cx={node.x}
                              cy={node.y}
                              r="17"
                              fill="rgba(15, 130, 105, 0.35)"
                              stroke="#5CE1B8"
                              strokeWidth="1.2"
                            />
                          )}
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={isActive ? 8 : 6}
                            fill={isFeatured ? '#28B78D' : isActive ? '#E8C684' : '#FAFBF9'}
                            stroke="#11201C"
                            strokeWidth="2"
                          />
                          <text
                            x={node.x}
                            y={node.y - 14}
                            textAnchor="middle"
                            fill={isFeatured ? '#8EF0CE' : '#FFFFFF'}
                            fontSize="10.5"
                            fontWeight={isFeatured || isActive ? '600' : '400'}
                          >
                            {node.km}
                          </text>
                        </g>
                      );
                    })}
                  </svg>

                  <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-[#E6EBE8]">
                    <div>
                      <p className="text-xs font-mono-tabular text-[#0F5143] font-semibold">
                        {activeNode.km}
                      </p>
                      <p className="text-sm font-semibold text-[#12201C]">{activeNode.title}</p>
                    </div>
                    <p className="text-xs text-[#52605A] max-w-md">{activeNode.note}</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Technical Specs Table */}
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-[#E2E7E4] bg-[#FAFBF9] overflow-hidden">
                  <div className="px-5 py-4 border-b border-[#E2E7E4] bg-white">
                    <h3 className="text-sm font-semibold text-[#12201C]">
                      Thông số kỹ thuật cao tốc (theo bản đồ tuyến)
                    </h3>
                  </div>
                  <div className="divide-y divide-[#E6EBE8]">
                    {EXPRESSWAY_SPECS.map((row) => (
                      <div
                        key={row.label}
                        className="px-5 py-3 grid grid-cols-12 gap-3 text-xs sm:text-[13px]"
                      >
                        <span className="col-span-5 text-[#52605A] font-medium">{row.label}</span>
                        <span className="col-span-7 text-[#12201C] font-mono-tabular text-right">
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-[11px] text-[#687871] mt-3 leading-relaxed">
                  Nguồn: thông tin báo chí, cơ quan nhà nước (qua mylam.ndarealty.com, 13/12/2026) &
                  bản đồ tuyến cao tốc Tuyên Quang – Hà Giang.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
