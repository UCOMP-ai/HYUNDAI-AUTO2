import React from 'react';
import { ChevronRight, Star, User, Monitor, Share2 } from 'lucide-react';
import { Container } from './Container';

export const Hero = () => {
  return (
    <section className="bg-bg-gray-50 border-b border-border-medium pt-12 pb-16">
      <Container className="flex gap-10 items-start">
        <div className="flex-1 max-w-[872px]">
          <div className="text-body-sm text-text-subtle mb-6 flex items-center gap-2">
            <span>프로그래밍</span> <ChevronRight size={14} /> <span>데이터 분석</span>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-3 py-1 rounded-full text-label border border-brand-purple text-brand-purple bg-brand-purple-bg font-bold">
              BEST
            </span>
            <span className="px-3 py-1 rounded-full text-label border border-border-default text-text-secondary bg-bg-white">
              이러닝
            </span>
            <span className="px-3 py-1 rounded-full text-label border border-border-default text-text-secondary bg-bg-white">
              초급
            </span>
          </div>

          <h1 className="text-display text-text-primary mb-6 break-keep leading-tight">
            1일 업무를 10분만에 해결하는<br/>파이썬 업무자동화
          </h1>
          
          <p className="text-body-lg text-text-tertiary mb-8 leading-relaxed max-w-[760px]">
            엑셀 반복 업무, 파일 정리, 웹 데이터 수집까지. 파이썬 기초부터 실무 자동화 스크립트 작성까지 한 번에 끝내는 비개발자 맞춤형 실전 과정입니다.
          </p>

          <div className="flex flex-wrap items-center gap-6 text-body-sm text-text-secondary bg-bg-white py-4 px-6 rounded-xl border border-border-medium inline-flex shadow-sm">
            <div className="flex items-center gap-1.5"><Star size={18} className="text-yellow-400 fill-yellow-400" /> <strong className="text-text-primary text-body-lg-bold">4.8</strong> <span className="text-text-subtle">(500+ 리뷰)</span></div>
            <div className="w-px h-4 bg-border-medium"></div>
            <div className="flex items-center gap-1.5"><User size={18} className="text-text-subtle" /> 수강생 1,200명</div>
            <div className="w-px h-4 bg-border-medium"></div>
            <div className="flex items-center gap-1.5"><Monitor size={18} className="text-text-subtle" /> 100% 온라인 비대면</div>
            <div className="w-px h-4 bg-border-medium"></div>
            <button className="flex items-center gap-1.5 text-text-subtle hover:text-text-primary transition-colors"><Share2 size={18} /> 공유</button>
          </div>
        </div>
      </Container>
    </section>
  );
};
