'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import CalendarGrid from './CalendarGrid';

interface CalendarState {
  startDate: Date | null;
  endDate: Date | null;
  notes: string;
}

export default function WallCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [calendarState, setCalendarState] = useState<CalendarState>({
    startDate: null,
    endDate: null,
    notes: '',
  });
  const [isMounted, setIsMounted] = useState(false);

  // Load state from localStorage on mount
  useEffect(() => {
    setIsMounted(true);
    const saved = localStorage.getItem('wallCalendarState');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setCalendarState({
          startDate: parsed.startDate ? new Date(parsed.startDate) : null,
          endDate: parsed.endDate ? new Date(parsed.endDate) : null,
          notes: parsed.notes || '',
        });
      } catch {
        // Failed to parse, use defaults
      }
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem(
        'wallCalendarState',
        JSON.stringify({
          startDate: calendarState.startDate?.toISOString() || null,
          endDate: calendarState.endDate?.toISOString() || null,
          notes: calendarState.notes,
        })
      );
    }
  }, [calendarState, isMounted]);

  const handleDateClick = (day: number) => {
    const selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);

    // If both dates are selected, reset and start over
    if (calendarState.startDate && calendarState.endDate) {
      setCalendarState({
        ...calendarState,
        startDate: selectedDate,
        endDate: null,
      });
      return;
    }

    // If only start date is selected
    if (calendarState.startDate && !calendarState.endDate) {
      if (selectedDate >= calendarState.startDate) {
        setCalendarState({
          ...calendarState,
          endDate: selectedDate,
        });
      } else {
        setCalendarState({
          ...calendarState,
          startDate: selectedDate,
          endDate: calendarState.startDate,
        });
      }
      return;
    }

    // Set start date
    setCalendarState({
      ...calendarState,
      startDate: selectedDate,
    });
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const handleClearDates = () => {
    setCalendarState({
      ...calendarState,
      startDate: null,
      endDate: null,
    });
  };

  const handleNotesChange = (notes: string) => {
    setCalendarState({ ...calendarState, notes });
  };

  if (!isMounted) {
    return null;
  }

  const monthName = currentDate.toLocaleString('default', { month: 'long' });
  const year = currentDate.getFullYear();




  return (
    <div className="min-h-screen w-full bg-[#f1f5f9] p-4 sm:p-8 lg:p-12 flex items-center justify-center">
      <div className="w-full max-w-[580px] bg-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] relative overflow-hidden rounded-[2.5rem] border border-slate-200/50 my-auto transform transition-transform duration-500 hover:scale-[1.01]">
        {/* Top spiral wire inside calendar */}
        <div className="relative h-10 sm:h-11 bg-slate-50 z-40 overflow-hidden border-b border-slate-200/60">
          <svg viewBox="0 0 520 48" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <filter id="spiralShadow" x="-20%" y="-20%" width="140%" height="160%">
                <feDropShadow dx="0" dy="1" stdDeviation="0.6" floodColor="#000" floodOpacity="0.22" />
              </filter>
            </defs>

            <line x1="10" y1="16" x2="238" y2="16" stroke="#1f252d" strokeWidth="1.8" />
            <line x1="282" y1="16" x2="510" y2="16" stroke="#1f252d" strokeWidth="1.8" />

            <path d="M238 16 Q260 -6 282 16" fill="none" stroke="#1f252d" strokeWidth="2.2" />
            <ellipse cx="260" cy="20" rx="22" ry="7" fill="#ffffff" opacity="0.85" />

            <rect x="0" y="17" width="520" height="13" fill="#eef2f7" opacity="0.9" />

            {Array.from({ length: 44 }).map((_, i) => {
              const x = 2 + i * 11.8;
              return (
                <rect
                  key={`slot-${i}`}
                  x={x - 0.2}
                  y="17.2"
                  width="7.6"
                  height="7.2"
                  rx="0.6"
                  fill="#d9dfe7"
                  stroke="#8b98a8"
                  strokeWidth="0.8"
                />
              );
            })}

            {Array.from({ length: 44 }).map((_, i) => {
              const x = 2 + i * 11.8;
              return (
                <g key={i} filter="url(#spiralShadow)">
                  <path
                    d={`M${x} 16 v11 M${x} 16 q3.6 -6.2 7.2 0 M${x + 7.2} 16 v11`}
                    fill="none"
                    stroke="#11161d"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Top Image Section */}
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1551009175-8a68da93d5f9?w=1000&q=80"
            alt="Glacier climber"
            className="w-full h-full object-cover"
          />

          {/* Blue Shape Overlay */}
          <div className="absolute bottom-0 left-0 w-full z-10">
            <svg 
              viewBox="0 0 1440 400" 
              className="w-full h-auto block" 
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0EA5E9" />
                  <stop offset="100%" stopColor="#0284C7" />
                </linearGradient>
                <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
                  <feGaussianBlur in="SourceAlpha" stdDeviation="15" />
                  <feOffset dx="0" dy="-8" result="offsetblur" />
                  <feFlood floodColor="#000" floodOpacity="0.15" />
                  <feComposite in2="offsetblur" operator="in" />
                  <feMerge>
                    <feMergeNode />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              
              <path
                d="M0,220 Q240,260 480,385 Q720,385 960,120 Q1200,60 1440,240 L1440,400 L0,400 Z"
                fill="#0c4a6e"
                opacity="0.2"
              />
              
              <path
                d="M0,240 C240,280 400,400 520,400 C700,400 800,100 1000,100 C1200,100 1350,220 1440,260 L1440,400 L0,400 Z"
                fill="url(#blueGradient)"
                filter="url(#softShadow)"
              />
            </svg>
          </div>

          {/* Text Styling */}
          <div className="absolute bottom-[12%] right-[8%] flex flex-col items-end text-white z-20">
            <span className="text-[clamp(20px,5vw,32px)] font-light tracking-tight leading-none opacity-90">
              {year}
            </span>
            <span className="text-[clamp(14px,3vw,22px)] font-black uppercase tracking-widest leading-none mt-1">
              {monthName}
            </span>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col md:flex-row p-6 sm:p-8 lg:p-10 gap-6 md:gap-8 bg-white relative -mt-1 z-30">
          {/* Notes Section - Left */}
          <div className="flex-1 pt-2">
            <h3 className="text-xs font-black text-slate-600 mb-3 uppercase tracking-[0.2em]">Notes</h3>
            <div className="notebook-lines h-[180px] md:h-[220px] border-none relative">
              <textarea
                value={calendarState.notes}
                onChange={(e) => handleNotesChange(e.target.value)}
                className="w-full h-full bg-transparent border-none focus:ring-0 outline-none resize-none text-slate-600 font-medium leading-[2.2rem] p-0 pt-[0.1rem] text-sm placeholder-slate-200 scrollbar-hide"
                placeholder="Start writing..."
              />
            </div>
          </div>

          {/* Calendar Section - Right */}
          <div className="flex-[1.2] pt-2">
            {/* Nav controls */}
            <div className="flex items-center justify-between gap-4 mb-6">
              <button onClick={handlePrevMonth} className="p-1.5 hover:bg-slate-50 rounded-full transition-colors group">
                <ChevronLeft className="w-4 h-4 text-slate-300 group-hover:text-slate-600 transition-colors" />
              </button>

              <div className="flex items-center gap-4">
                <span className="text-slate-400 font-black text-[9px] uppercase tracking-[0.25em]">
                  {monthName} {year}
                </span>
              </div>

              <button onClick={handleNextMonth} className="p-1.5 hover:bg-slate-50 rounded-full transition-colors group">
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-600 transition-colors" />
              </button>
            </div>

            <CalendarGrid
              currentDate={currentDate}
              startDate={calendarState.startDate}
              endDate={calendarState.endDate}
              onDateClick={handleDateClick}
            />

            {(calendarState.startDate || calendarState.endDate) && (
              <button
                onClick={handleClearDates}
                className="mt-6 text-[8px] text-slate-300 uppercase tracking-[0.3em] font-black hover:text-blue-500 transition-colors block mx-auto py-1"
              >
                Reset Selection
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="fixed bottom-6 text-slate-300 text-[9px] tracking-[0.5em] font-black uppercase z-0 hidden lg:block">
        Wall Calendar — Edition 2026
      </div>
    </div>


  );
}