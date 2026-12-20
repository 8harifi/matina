import React, { useEffect, useState } from 'react';
import { X, Ruler } from 'lucide-react';
import { useStore } from '../../store/StoreContext';
import { SheetShell } from './SheetShell';

export const SizeGuideModal: React.FC = () => {
  const { sizeGuideOpen, closeSizeGuide, sizeGuideTab } = useStore();
  const [tab, setTab] = useState<'abaya' | 'scarf' | 'manto'>(sizeGuideTab);

  useEffect(() => {
    setTab(sizeGuideTab);
  }, [sizeGuideTab, sizeGuideOpen]);

  return (
    <SheetShell
      open={sizeGuideOpen}
      onClose={closeSizeGuide}
      variant="bottom-or-modal"
      maxWidthClass="max-w-lg"
      zIndexClass="z-[60]"
      ariaLabel="راهنمای سایز و قد"
    >
      <div className="px-5 py-4 border-b border-[#3A2B42]/10 flex items-center justify-between">
        <h3 className="text-[16px] font-semibold text-[#1E1126] inline-flex items-center gap-2">
          <Ruler className="w-4.5 h-4.5 text-[#4A235A]" />
          راهنمای انتخاب سایز و قد
        </h3>
        <button
          type="button"
          aria-label="بستن"
          onClick={closeSizeGuide}
          className="w-9 h-9 rounded-full hover:bg-[#EFE9F5] flex items-center justify-center text-[#3A2B42]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="px-5 pt-3 flex gap-4 border-b border-[#3A2B42]/8">
        {[
          { id: 'abaya' as const, label: 'عبا و چادر' },
          { id: 'manto' as const, label: 'مانتو و ست' },
          { id: 'scarf' as const, label: 'شال و روسری' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`pb-3 text-[13.5px] font-medium border-b-2 transition-colors ${
              tab === t.id
                ? 'border-[#4A235A] text-[#4A235A]'
                : 'border-transparent text-[#6E5F77]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="p-5 overflow-y-auto space-y-4">
        {tab === 'abaya' && (
          <table className="w-full text-[13px] border-collapse">
            <thead>
              <tr className="bg-[#F3EFF7] text-[#4A235A]">
                <th className="py-2.5 px-3 text-start rounded-s-lg">قد عبا</th>
                <th className="py-2.5 px-3 text-start">قد مناسب شما</th>
                <th className="py-2.5 px-3 text-start rounded-e-lg">فرم تن‌خور</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3A2B42]/8 num-tabular">
              <tr>
                <td className="py-3 px-3 font-medium">قد ۱۳۵</td>
                <td className="py-3 px-3">۱۵۳ تا ۱۶۰ سانتی‌متر</td>
                <td className="py-3 px-3">آزاد مزونی</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-medium">قد ۱۴۰</td>
                <td className="py-3 px-3">۱۶۱ تا ۱۶۷ سانتی‌متر</td>
                <td className="py-3 px-3">آزاد مزونی</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-medium">قد ۱۴۵</td>
                <td className="py-3 px-3">۱۶۸ تا ۱۷۴ سانتی‌متر</td>
                <td className="py-3 px-3">آزاد مزونی</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-medium">قد ۱۴۸</td>
                <td className="py-3 px-3">۱۷۵ سانتی‌متر به بالا</td>
                <td className="py-3 px-3">آزاد مزونی</td>
              </tr>
            </tbody>
          </table>
        )}

        {tab === 'manto' && (
          <table className="w-full text-[13px] border-collapse">
            <thead>
              <tr className="bg-[#F3EFF7] text-[#4A235A]">
                <th className="py-2.5 px-3 text-start rounded-s-lg">سایز</th>
                <th className="py-2.5 px-3 text-start">معادل</th>
                <th className="py-2.5 px-3 text-start rounded-e-lg">دور سینه (سانت)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3A2B42]/8 num-tabular">
              <tr>
                <td className="py-3 px-3 font-medium">سایز ۱</td>
                <td className="py-3 px-3">۳۶ تا ۴۰</td>
                <td className="py-3 px-3">۱۱۲ سانتی‌متر</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-medium">سایز ۲</td>
                <td className="py-3 px-3">۴۲ تا ۴۶</td>
                <td className="py-3 px-3">۱۲۲ سانتی‌متر</td>
              </tr>
              <tr>
                <td className="py-3 px-3 font-medium">سایز ۳</td>
                <td className="py-3 px-3">۴۸ تا ۵۰</td>
                <td className="py-3 px-3">۱۳۲ سانتی‌متر</td>
              </tr>
            </tbody>
          </table>
        )}

        {tab === 'scarf' && (
          <div className="space-y-3 text-[13.5px] leading-[1.9] text-[#3A2B42]">
            <p className="p-3.5 rounded-xl bg-[#FAF8FC] border border-[#3A2B42]/10">
              <strong>شال‌های متینا:</strong> در قواره‌های بلند ۲۰۰×۷۲ تا ۲۱۰×۷۵ سانتی‌متر برای پوشش کامل و استایل‌های آزاد و مدرن.
            </p>
            <p className="p-3.5 rounded-xl bg-[#FAF8FC] border border-[#3A2B42]/10">
              <strong>روسری‌ها:</strong> قواره ۱۲۵×۱۲۵ مناسب استایل روزمره و رسمی؛ قواره ۱۴۰×۱۴۰ مناسب مجالس و گره‌زدن‌های کلاسیک حجاب.
            </p>
          </div>
        )}
      </div>
    </SheetShell>
  );
};
