import React from 'react';
import { Container } from './Container';

export const Footer = () => (
  <footer className="bg-bg-gray-100 py-12 border-t border-border-medium mt-auto">
    <Container>
      <div className="flex justify-between items-start mb-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-text-primary rounded-lg flex items-center justify-center text-on-brand font-bold text-lg">H</div>
            <span className="text-[20px] font-bold text-text-primary tracking-tight">HMG LXP</span>
          </div>
          <div className="text-body-sm text-text-secondary leading-relaxed">
            서울특별시 서초구 헌릉로 12<br />
            대표이사: 장재훈, 이동석, 호세무뇨스<br />
            사업자등록번호: 101-81-09147
          </div>
        </div>
        <div className="flex gap-16">
          <div className="flex flex-col gap-3">
            <h4 className="text-body-sm-bold text-text-primary">고객센터</h4>
            <a href="#" className="text-body-sm text-text-secondary hover:text-brand-purple transition-colors">1588-0000</a>
            <a href="#" className="text-body-sm text-text-secondary hover:text-brand-purple transition-colors">평일 09:00 - 18:00</a>
            <a href="#" className="text-body-sm text-text-secondary hover:text-brand-purple transition-colors">1:1 문의하기</a>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-body-sm-bold text-text-primary">약관 및 정책</h4>
            <a href="#" className="text-body-sm text-text-secondary hover:text-brand-purple transition-colors">이용약관</a>
            <a href="#" className="text-body-sm-bold text-text-primary hover:text-brand-purple transition-colors">개인정보처리방침</a>
            <a href="#" className="text-body-sm text-text-secondary hover:text-brand-purple transition-colors">운영정책</a>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-body-sm-bold text-text-primary">Family Site</h4>
            <select className="bg-bg-white border border-border-medium rounded-md px-3 py-1.5 text-body-sm text-text-secondary outline-none focus:border-brand-purple cursor-pointer">
              <option>현대자동차그룹</option>
              <option>현대자동차</option>
              <option>기아</option>
              <option>제네시스</option>
            </select>
          </div>
        </div>
      </div>
      <div className="pt-8 border-t border-border-medium flex items-center justify-between">
        <div className="text-caption text-text-placeholder">
          © 2026 HYUNDAI MOTOR GROUP. All rights reserved.
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="w-8 h-8 rounded-full bg-bg-gray-200 flex items-center justify-center text-text-secondary hover:bg-brand-purple hover:text-on-brand transition-colors">Y</a>
          <a href="#" className="w-8 h-8 rounded-full bg-bg-gray-200 flex items-center justify-center text-text-secondary hover:bg-brand-purple hover:text-on-brand transition-colors">I</a>
          <a href="#" className="w-8 h-8 rounded-full bg-bg-gray-200 flex items-center justify-center text-text-secondary hover:bg-brand-purple hover:text-on-brand transition-colors">F</a>
        </div>
      </div>
    </Container>
  </footer>
);
