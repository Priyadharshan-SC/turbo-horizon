import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Cpu,
  Laptop,
  RotateCcw,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { SectionHeader } from './SectionHeader';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const STORAGE_KEY = 'turbo_horizon_checklist_v1';

export const EquipmentChecklist: React.FC = () => {
  const reducedMotion = usePrefersReducedMotion();

  const allItemIds = useMemo(
    () =>
      eventConfig.equipmentCategories.flatMap((cat) =>
        cat.items.map((item) => item.id)
      ),
    []
  );

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return parsed as Record<string, boolean>;
        }
      }
    } catch {
      // Ignore malformed storage data
    }
    return {};
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedItems]);

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const resetChecklist = () => {
    setCheckedItems({});
  };

  const totalCount = allItemIds.length;
  const completedCount = allItemIds.filter((id) => Boolean(checkedItems[id])).length;
  const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  const isComplete = completedCount === totalCount && totalCount > 0;

  const panelGroups = [
    {
      id: 'compute-power',
      code: 'PANEL 01',
      heading: 'COMPUTE & POWER',
      icon: Laptop,
      categories: eventConfig.equipmentCategories.filter(
        (c) => c.panelId === 'compute-power'
      ),
    },
    {
      id: 'hardware-iot',
      code: 'PANEL 02',
      heading: 'HARDWARE / IoT',
      icon: Cpu,
      categories: eventConfig.equipmentCategories.filter(
        (c) => c.panelId === 'hardware-iot'
      ),
    },
    {
      id: 'personal-essentials',
      code: 'PANEL 03',
      heading: 'PERSONAL ESSENTIALS',
      icon: UserCheck,
      categories: eventConfig.equipmentCategories.filter(
        (c) => c.panelId === 'personal-essentials'
      ),
    },
  ];

  return (
    <section
      id="equipment"
      className="scroll-mt-20 horizon-divider relative py-16 sm:py-20 lg:py-24 bg-[#10151B] overflow-hidden"
    >
      <div className="absolute inset-0 bg-tactical-grid opacity-45 pointer-events-none" />

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <SectionHeader
            label="06 / REQUIRED EQUIPMENT"
            heading={'GEAR UP BEFORE\nDEPLOYMENT.'}
            description="Verify every piece of equipment before entering KPRIET. Your checklist progress is saved locally on this device."
          />

          {/* Completion Progress HUD */}
          <div className="w-full lg:w-[400px] bg-[#141A22] border border-white/[0.12] p-5 tactical-corners shrink-0">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  className={`w-4 h-4 ${
                    isComplete ? 'text-[#55C58B]' : 'text-[#F5C518]'
                  }`}
                  aria-hidden="true"
                />
                <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#A5ADB8] uppercase">
                  LOADOUT STATUS
                </span>
              </div>
              <span
                className={`font-mono-tech text-sm font-bold tracking-[0.12em] ${
                  isComplete ? 'text-[#55C58B]' : 'text-[#F5C518]'
                }`}
              >
                {percentage}%
              </span>
            </div>

            <div
              role="progressbar"
              aria-valuenow={percentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Equipment checklist completion percentage"
              className="w-full h-2 bg-[#080A0D] border border-white/10 overflow-hidden"
            >
              <motion.div
                initial={false}
                animate={{ width: `${percentage}%` }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                }
                className={`h-full ${
                  isComplete ? 'bg-[#55C58B]' : 'bg-[#F5C518]'
                }`}
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 font-mono-tech text-[11px] tracking-[0.14em] text-[#68727E]">
              <span>
                {String(completedCount).padStart(2, '0')} /{' '}
                {String(totalCount).padStart(2, '0')} ITEMS VERIFIED
              </span>
              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={resetChecklist}
                  className="inline-flex items-center gap-1.5 text-[#A5ADB8] hover:text-[#F5C518] transition-colors cursor-pointer focus:outline-none focus-visible:text-[#F5C518]"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>RESET</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Three Interactive Tactical Inventory Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {panelGroups.map((panel, pIdx) => {
            const PanelIcon = panel.icon;
            const panelItems = panel.categories.flatMap((c) => c.items);
            const panelDone = panelItems.filter((i) => checkedItems[i.id]).length;

            return (
              <motion.div
                key={panel.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: pIdx * 0.08 }}
                className="bg-[#141A22] border border-white/10 p-6 flex flex-col justify-between"
              >
                <div>
                  {/* Panel Header */}
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                    <div>
                      <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#F5C518] uppercase">
                        {panel.code}
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-bold tracking-[0.04em] text-[#F5F5F5] uppercase">
                        {panel.heading}
                      </h3>
                    </div>
                    <div className="w-10 h-10 flex items-center justify-center border border-white/10 bg-[#10151B]">
                      <PanelIcon className="w-4 h-4 text-[#F5C518]" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Categories inside Panel */}
                  <div className="space-y-6">
                    {panel.categories.map((category) => (
                      <div key={category.id}>
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] text-[#3478A8] uppercase">
                            {category.title}
                          </h4>
                          <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#68727E]">
                            {category.categoryCode}
                          </span>
                        </div>

                        <ul className="space-y-2.5">
                          {category.items.map((item) => {
                            const checked = Boolean(checkedItems[item.id]);
                            return (
                              <li key={item.id}>
                                <label
                                  className={`group flex items-start gap-3 p-3 border transition-all cursor-pointer select-none ${
                                    checked
                                      ? 'bg-[#10151B] border-[#55C58B]/45'
                                      : 'bg-[#10151B]/65 border-white/[0.08] hover:border-[#F5C518]/45 hover:bg-[#1A222C]/70'
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggleItem(item.id)}
                                    className="sr-only"
                                  />
                                  <span
                                    aria-hidden="true"
                                    className={`mt-0.5 w-4 h-4 shrink-0 flex items-center justify-center border transition-colors ${
                                      checked
                                        ? 'bg-[#55C58B] border-[#55C58B] text-[#080A0D]'
                                        : 'border-white/30 bg-[#080A0D] group-hover:border-[#F5C518]'
                                    }`}
                                  >
                                    {checked && (
                                      <Check className="w-3 h-3 stroke-[3]" />
                                    )}
                                  </span>

                                  <span className="flex-1">
                                    <span
                                      className={`block text-sm transition-colors ${
                                        checked
                                          ? 'text-[#68727E] line-through'
                                          : 'text-[#F5F5F5]'
                                      }`}
                                    >
                                      {item.label}
                                      {item.mandatory && (
                                        <span className="ml-2 inline-block px-1.5 py-0.5 bg-[#F5C518]/15 border border-[#F5C518]/45 font-mono-tech text-[9px] tracking-[0.16em] text-[#F5C518] uppercase no-underline">
                                          MANDATORY
                                        </span>
                                      )}
                                    </span>
                                    {item.note && (
                                      <span className="mt-0.5 block font-mono-tech text-[10px] tracking-[0.06em] text-[#68727E]">
                                        {item.note}
                                      </span>
                                    )}
                                  </span>
                                </label>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Panel Footer Counter */}
                <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-[#68727E]">
                  <span>VERIFIED IN PANEL</span>
                  <span
                    className={
                      panelDone === panelItems.length
                        ? 'text-[#55C58B]'
                        : 'text-[#A5ADB8]'
                    }
                  >
                    {panelDone} / {panelItems.length}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
