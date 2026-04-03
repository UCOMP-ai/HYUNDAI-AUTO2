import React from 'react';
import { Container } from './Container';

export const TabBar = () => {
  const tabs = [
    { name: '과정소개', count: 0, active: true },
    { name: '대시보드', count: 0 },
    { name: '교육일정', count: 0 },
    { name: '후기', count: 472 },
    { name: '수강전 문의', count: 0 },
    { name: '커뮤니티', count: 0 },
    { name: '새소식', count: 0 },
    { name: '메뉴5', count: 0 },
  ];

  return (
    <div className="bg-bg-white border-b border-border-medium sticky top-[60px] z-40 shadow-sm">
      <Container className="flex">
        {tabs.map((tab, i) => (
          <button 
            key={i} 
            className={`px-5 py-4 text-body-lg-bold relative flex items-center gap-1.5 whitespace-nowrap transition-colors ${tab.active ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
          >
            {tab.name}
            {tab.count > 0 && <span className={tab.active ? 'text-text-primary' : 'text-text-disabled'}>{tab.count}</span>}
            {tab.active && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-text-primary"></div>}
          </button>
        ))}
      </Container>
    </div>
  );
};
