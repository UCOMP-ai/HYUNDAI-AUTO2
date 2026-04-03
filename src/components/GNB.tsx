import React from 'react';
import { Search, Bell, FileText, Plus } from 'lucide-react';

export const GNB = () => {
  return (
    <header className="h-[60px] bg-bg-white border-b border-border-medium sticky top-0 z-50 flex items-center shadow-sm">
      <div className="w-full max-w-[1320px] mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-5">
            <div className="w-9 h-9 rounded-full bg-text-primary flex items-center justify-center text-on-brand font-extrabold text-sm border-2 border-text-primary">
              AO
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-bold tracking-widest leading-tight">HYUNDAI</span>
              <span className="text-[9px] text-text-subtle tracking-[2px]">MOTOR GROUP</span>
            </div>
          </div>
          <div className="w-px h-6 bg-border-medium mx-2"></div>
          <button className="w-7 h-7 rounded-full border-[1.5px] border-border-default flex items-center justify-center text-text-subtle hover:bg-bg-gray-50 transition-colors">
            <Plus size={16} />
          </button>
          <nav className="flex items-center gap-5">
            {['카테고리', '채널', '성장', '배지', '커뮤니티', '나의학습'].map((item, i) => (
              <a key={i} href="#" className="text-body-lg-bold text-text-primary hover:text-brand-purple px-3 py-2 rounded-full hover:bg-brand-purple-bg transition-colors">
                {item}
              </a>
            ))}
            <a href="#" className="text-body-lg-bold text-text-disabled px-3 py-2">추가메뉴7</a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="w-9 h-9 flex items-center justify-center text-text-primary hover:bg-bg-gray-50 rounded-full transition-colors">
            <Search size={20} />
          </button>
          <div className="text-body-sm text-text-subtle mr-2">/를 눌러 검색하세요.</div>
          <button className="w-9 h-9 flex items-center justify-center text-text-primary hover:bg-bg-gray-50 rounded-full relative transition-colors">
            <Bell size={20} />
          </button>
          <button className="w-9 h-9 flex items-center justify-center text-text-primary hover:bg-bg-gray-50 rounded-full relative transition-colors">
            <FileText size={20} />
            <span className="absolute top-0 right-0 bg-status-error text-on-brand text-[8px] font-bold rounded-full px-1 min-w-[16px] text-center border border-bg-white">99+</span>
          </button>
          <button className="w-9 h-9 rounded-full bg-gradient-to-br from-gray-500 to-gray-700 flex items-center justify-center text-on-brand font-bold text-sm ml-2">
            H
          </button>
        </div>
      </div>
    </header>
  );
};
