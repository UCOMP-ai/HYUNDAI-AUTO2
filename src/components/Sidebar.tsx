import React from 'react';
import { Play, Share2, Heart, Award, Clock, Users, BookOpen } from 'lucide-react';

export const Sidebar = () => {
  return (
    <div className="w-[380px] shrink-0">
      <div className="sticky top-[140px] flex flex-col gap-6">
        <div className="bg-bg-white rounded-2xl border border-border-medium shadow-lg overflow-hidden">
          <div className="relative aspect-video bg-bg-gray-100 group cursor-pointer">
            <img 
              src="https://picsum.photos/seed/course/800/450" 
              alt="Course Preview" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-text-primary/20 group-hover:bg-text-primary/30 transition-colors flex items-center justify-center">
              <div className="w-16 h-16 bg-bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Play size={24} className="text-brand-purple ml-1" />
              </div>
            </div>
            <div className="absolute bottom-3 right-3 bg-text-primary/80 text-on-brand text-caption-bold px-2 py-1 rounded backdrop-blur-sm">
              미리보기
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-[32px] font-bold text-text-primary">150,000<span className="text-[20px] font-normal ml-1">원</span></div>
              <div className="flex items-center gap-2">
                <button className="w-10 h-10 rounded-full border border-border-medium flex items-center justify-center text-text-secondary hover:text-brand-purple hover:border-brand-purple transition-colors bg-bg-white">
                  <Share2 size={18} />
                </button>
                <button className="w-10 h-10 rounded-full border border-border-medium flex items-center justify-center text-text-secondary hover:text-red-500 hover:border-red-500 transition-colors bg-bg-white">
                  <Heart size={18} />
                </button>
              </div>
            </div>

            <button className="w-full h-14 bg-brand-purple text-on-brand text-body-lg-bold rounded-xl hover:bg-brand-purple-medium transition-colors mb-3 shadow-md shadow-brand-purple/20">
              수강신청 하기
            </button>
            
            <button className="w-full h-12 bg-bg-white border border-brand-purple text-brand-purple text-body-sm-bold rounded-xl hover:bg-brand-purple-bg transition-colors mb-6">
              내 결재함 바로가기
            </button>

            <div className="flex flex-col gap-4 pt-6 border-t border-border-medium">
              <div className="flex items-center gap-3 text-body-sm text-text-secondary">
                <Clock size={18} className="text-text-placeholder" />
                <span>총 12시간 30분</span>
              </div>
              <div className="flex items-center gap-3 text-body-sm text-text-secondary">
                <BookOpen size={18} className="text-text-placeholder" />
                <span>총 35개 강의</span>
              </div>
              <div className="flex items-center gap-3 text-body-sm text-text-secondary">
                <Users size={18} className="text-text-placeholder" />
                <span>수강기한 무제한</span>
              </div>
              <div className="flex items-center gap-3 text-body-sm text-text-secondary">
                <Award size={18} className="text-text-placeholder" />
                <span>수료증 발급</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-brand-purple-bg rounded-2xl p-6 border border-brand-purple/20">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">✨</span>
            <h3 className="text-body-lg-bold text-brand-purple">AI 과정 요약</h3>
          </div>
          <p className="text-body-sm text-text-secondary leading-relaxed">
            파이썬 기초부터 실무 자동화까지 다루는 입문 과정입니다. 엑셀, 파일 관리, 웹 크롤링 등 반복적인 업무를 자동화하여 업무 효율을 높일 수 있습니다. 비개발자도 쉽게 따라할 수 있는 실습 위주로 구성되어 있습니다.
          </p>
        </div>
      </div>
    </div>
  );
};
