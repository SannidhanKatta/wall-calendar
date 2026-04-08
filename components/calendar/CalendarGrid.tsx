
'use client';

import React from 'react';

const DAYS_OF_WEEK = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

interface CalendarGridProps {
  currentDate: Date;
  startDate: Date | null;
  endDate: Date | null;
  onDateClick: (day: number) => void;
}

export default function CalendarGrid({
  currentDate,
  startDate,
  endDate,
  onDateClick,
}: CalendarGridProps) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // First day of current month
  const firstDay = new Date(year, month, 1);
  // Last day of current month
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();

  // Start day (0 = Sun, 1 = Mon ... 6 = Sat)
  // We want Mon as start (idx 0), so adjust
  let startDayOfWeek = firstDay.getDay() - 1;
  if (startDayOfWeek === -1) startDayOfWeek = 6;

  // Previous month padding
  const prevMonthLastDay = new Date(year, month, 0).getDate();
  const prevMonthDays = [];
  for (let i = startDayOfWeek - 1; i >= 0; i--) {
    prevMonthDays.push({ day: prevMonthLastDay - i, current: false });
  }

  // Current month days
  const currentDays = [];
  for (let i = 1; i <= daysInMonth; i++) {
    currentDays.push({ day: i, current: true });
  }

  // Next month padding
  const nextMonthDays = [];
  const totalSlots = 42; // 6 rows * 7 cols
  const remaining = totalSlots - prevMonthDays.length - currentDays.length;
  for (let i = 1; i <= remaining; i++) {
    nextMonthDays.push({ day: i, current: false });
  }

  const allDays = [...prevMonthDays, ...currentDays, ...nextMonthDays];

  const isDateInRange = (dayNum: number, isCurrent: boolean): boolean => {
    if (!startDate || !endDate || !isCurrent) return false;
    const date = new Date(year, month, dayNum);
    return date >= startDate && date <= endDate;
  };

  const isSelected = (dayNum: number, isCurrent: boolean): boolean => {
    if (!isCurrent) return false;
    const checkDate = new Date(year, month, dayNum).toDateString();
    return (
      (startDate?.toDateString() === checkDate) ||
      (endDate?.toDateString() === checkDate)
    );
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="grid grid-cols-7 mb-6">
        {DAYS_OF_WEEK.map((day, idx) => (
          <div
            key={day}
            className={`text-center text-xs font-bold tracking-tighter ${idx >= 5 ? 'text-[#3b82f6]' : 'text-slate-800'
              }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-y-2 md:gap-y-4">
        {allDays.map((dateObj, idx) => {
          const isWeekend = idx % 7 >= 5;
          const inRange = isDateInRange(dateObj.day, dateObj.current);
          const selected = isSelected(dateObj.day, dateObj.current);

          return (
            <button
              key={idx}
              onClick={() => dateObj.current && onDateClick(dateObj.day)}
              className={`
                relative h-7 sm:h-8 md:h-9 flex items-center justify-center text-xs sm:text-sm md:text-base font-black transition-all perspective-1000
                ${!dateObj.current ? 'text-slate-100 cursor-default' :
                  isWeekend ? 'text-blue-400' : 'text-slate-600'}
                ${selected ? 'bg-[#3b82f6] text-white rounded-full scale-110 shadow-lg animate-flip z-10' : ''}
                ${inRange && !selected ? 'bg-blue-50 text-[#3b82f6] animate-pulse' : ''}
                ${dateObj.current && !selected && !inRange ? 'hover:bg-slate-50 rounded-full' : ''}
              `}
            >
              <span className={selected ? 'animate-in fade-in zoom-in duration-300' : ''}>
                {dateObj.day}
              </span>
              {dateObj.current && !selected && !inRange && isWeekend && (
                <div className="absolute bottom-1 w-1 h-1 bg-blue-300 rounded-full opacity-0" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

