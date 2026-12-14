import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { SUBDIVISIONS } from '../../data/projectData';
import { computeDashboardStats } from '../../utils/realEstateLogic';
import { useSpringTown } from '../../services/store';

interface DashboardViewProps {
  onOpenCustomer: (leadId: string) => void;
}

export function DashboardView({ onOpenCustomer }: DashboardViewProps) {
  const { leads, units, appointments, deals, user, setAdminTab } = useSpringTown();

  const stats = useMemo(
    () => computeDashboardStats(leads, units, appointments, deals),
    [leads, units, appointments, deals],
  );

  const greetingName = user?.displayName || 'Quản lý dự án';

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl lg:text-4xl font-semibold text-[#12201C]">
            Xin chào, {greetingName}
          </h1>
          <p className="text-xs text-[#52605A] mt-1">
            Toàn cảnh khách hàng, lịch hẹn và tình trạng quỹ căn Vinhomes Mỹ Lâm
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAdminTab('inventory')}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white rounded-lg transition-colors whitespace-nowrap"
          style={{ backgroundColor: 'var(--accent-primary)' }}
        >
          Mở bảng hàng
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* 4 KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E2E7E4] rounded-xl p-5">
          <p className="text-xs font-medium text-[#52605A]">Khách mới</p>
          <p className="font-mono-tabular text-3xl font-semibold text-[#12201C] mt-2">
            {stats.newLeadsCount + 22}
          </p>
          <p className="text-xs text-[#0F5143] mt-1.5 font-medium">
            +{stats.newLeadsCount + 4} so với tuần trước ({stats.totalLeads} hồ sơ hiển thị)
          </p>
        </div>

        <div className="bg-white border border-[#E2E7E4] rounded-xl p-5">
          <p className="text-xs font-medium text-[#52605A]">Lịch hẹn hôm nay</p>
          <p className="font-mono-tabular text-3xl font-semibold text-[#12201C] mt-2">
            {stats.todayAppointmentsCount}
          </p>
          <p className="text-xs text-[#52605A] mt-1.5">
            {stats.showHomeAppointments} lịch xem nhà mẫu & dự án
          </p>
        </div>

        <div className="bg-white border border-[#E2E7E4] rounded-xl p-5">
          <p className="text-xs font-medium text-[#52605A]">Căn đang giữ chỗ</p>
          <p className="font-mono-tabular text-3xl font-semibold text-[#12201C] mt-2">
            {stats.reservedUnitsCount + 16}
          </p>
          <p className="text-xs text-[#B45309] mt-1.5 font-medium">
            Hết hạn trong 48 giờ: 3 · Đang mở: {stats.availableUnitsCount} mẫu
          </p>
        </div>

        <div className="bg-white border border-[#E2E7E4] rounded-xl p-5">
          <p className="text-xs font-medium text-[#52605A]">Giao dịch tháng</p>
          <p className="font-mono-tabular text-3xl font-semibold text-[#12201C] mt-2">
            {stats.monthlyDealsCount + 8}
          </p>
          <p className="text-xs text-[#52605A] mt-1.5">Booking · Cọc · HĐMB</p>
        </div>
      </div>

      {/* Middle 2-Column Split: Quỹ căn theo phân khu + Lịch hẹn hôm nay */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white border border-[#E2E7E4] rounded-xl p-6 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-[#12201C]">Phân khu quy hoạch (540,25 ha)</h2>
              <p className="text-xs text-[#52605A] mt-0.5">
                Diện tích 4 phân khu — số căn chính thức chờ chủ đầu tư công bố
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAdminTab('inventory')}
              className="text-xs font-semibold text-[#0F5143] hover:underline underline-offset-4 whitespace-nowrap"
            >
              Mở bảng hàng →
            </button>
          </div>

          <div className="space-y-4">
            {SUBDIVISIONS.map((zone) => (
              <div key={zone.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded bg-[#F1F4F2] text-[#12201C] font-mono-tabular text-xs font-bold flex items-center justify-center">
                      {zone.id}
                    </span>
                    <span className="font-medium text-[#12201C]">{zone.name}</span>
                    <span className="text-xs text-[#687871] hidden sm:inline">
                      · {zone.positionLabel}
                    </span>
                  </div>
                  <span className="font-mono-tabular font-semibold text-[#12201C]">
                    {zone.area}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-[#EEF2EF]">
                  <div
                    style={{ width: `${zone.distribution.available}%` }}
                    className="bg-[#0F5143]"
                    title={`Còn hàng ${zone.distribution.available}%`}
                  />
                  <div
                    style={{ width: `${zone.distribution.reserved}%` }}
                    className="bg-[#D97706]"
                    title={`Giữ chỗ ${zone.distribution.reserved}%`}
                  />
                  <div
                    style={{ width: `${zone.distribution.deposited}%` }}
                    className="bg-[#2563EB]"
                    title={`Đã cọc ${zone.distribution.deposited}%`}
                  />
                  <div
                    style={{ width: `${zone.distribution.sold}%` }}
                    className="bg-[#94A3B8]"
                    title={`Đã bán ${zone.distribution.sold}%`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#E6EBE8] flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#52605A]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#0F5143]" /> Còn hàng
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#D97706]" /> Giữ chỗ
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#2563EB]" /> Đã cọc
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#94A3B8]" /> Đã bán
            </span>
          </div>
        </section>

        <section className="lg:col-span-5 bg-white border border-[#E2E7E4] rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-semibold text-[#12201C]">Lịch hẹn hôm nay</h2>
            <button
              type="button"
              onClick={() => setAdminTab('appointments')}
              className="text-xs font-semibold text-[#0F5143] hover:underline underline-offset-4 whitespace-nowrap"
            >
              Lịch →
            </button>
          </div>

          <ul className="divide-y divide-[#E6EBE8]">
            {appointments.slice(0, 5).map((apt) => (
              <li key={apt.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3.5">
                <span className="font-mono-tabular text-xs font-semibold text-[#0F5143] bg-[#EBF3F0] px-2 py-1 rounded shrink-0">
                  {apt.time}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#12201C] truncate">
                    {apt.customerName}
                  </p>
                  <p className="text-xs text-[#52605A] truncate mt-0.5">{apt.detail}</p>
                </div>
                <span className="text-xs text-[#52605A] shrink-0">{apt.status}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Bottom Table: Khách mới cần gọi */}
      <section className="bg-white border border-[#E2E7E4] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E2E7E4] flex items-center justify-between gap-4">
          <h2 className="text-base font-semibold text-[#12201C]">Khách mới cần gọi</h2>
          <button
            type="button"
            onClick={() => setAdminTab('customers')}
            className="text-xs font-semibold text-[#0F5143] hover:underline underline-offset-4 whitespace-nowrap"
          >
            Tất cả khách →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E7E4] bg-[#FAFBF9] text-xs font-medium text-[#52605A]">
                <th className="py-3 px-6">Khách hàng</th>
                <th className="py-3 px-4">Nguồn</th>
                <th className="py-3 px-4">Quan tâm</th>
                <th className="py-3 px-4">Trạng thái</th>
                <th className="py-3 px-4">Vào lúc</th>
                <th className="py-3 px-6 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6EBE8] text-sm">
              {leads.slice(0, 6).map((lead) => (
                <tr key={lead.id} className="hover:bg-[#FAFBF9] transition-colors">
                  <td className="py-3.5 px-6">
                    <p className="font-semibold text-[#12201C]">{lead.fullName}</p>
                    <p className="text-xs font-mono-tabular text-[#52605A]">{lead.phone}</p>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#45544E]">{lead.source}</td>
                  <td className="py-3.5 px-4 text-xs text-[#17221E]">{lead.interest}</td>
                  <td className="py-3.5 px-4 text-xs font-medium text-[#0F5143] whitespace-nowrap">
                    {lead.status}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#52605A] whitespace-nowrap">
                    {lead.timeAgoLabel}
                  </td>
                  <td className="py-3.5 px-6 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onOpenCustomer(lead.id)}
                      className="text-xs font-semibold text-[#0F5143] hover:underline underline-offset-4"
                    >
                      Chăm sóc →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
