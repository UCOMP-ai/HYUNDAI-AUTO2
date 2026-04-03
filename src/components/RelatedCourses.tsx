import React from 'react';
import { ChevronRight, Star, Clock, Users, Heart } from 'lucide-react';
import { Container } from './Container';

const CourseCard = ({ badge, icon, category, title, likes }: { badge: string, icon: string, category: string, title: string, likes: string }) => (
  <div className="bg-bg-white rounded-xl overflow-hidden border border-border-medium hover:border-brand-purple transition-colors group cursor-pointer">
    <div className="w-full h-[180px] relative bg-gradient-to-br from-blue-900 to-blue-500 flex items-center justify-center overflow-hidden">
      <img 
        src={`https://picsum.photos/seed/${title}/400/250`} 
        alt={title} 
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-50 mix-blend-overlay"
        referrerPolicy="no-referrer"
      />
      {badge && (
        <div className="absolute top-3 left-3 flex gap-1 z-10">
          {badge === 'New' && <span className="bg-status-error text-on-brand text-[11px] font-bold px-2 py-0.5 rounded">New</span>}
          {badge === 'Hot' && <span className="bg-orange-500 text-on-brand text-[11px] font-bold px-2 py-0.5 rounded">Hot</span>}
        </div>
      )}
      <button className="absolute top-3 right-3 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center text-text-primary hover:bg-white transition-colors z-10">
        <Heart size={16} />
      </button>
      <div className="text-on-brand/80 text-5xl z-10 drop-shadow-md">{icon}</div>
    </div>
    <div className="p-5">
      <div className="text-caption text-text-placeholder mb-1.5">{category}</div>
      <div className="text-body-lg-bold text-text-primary leading-[1.5] mb-3 line-clamp-2 group-hover:text-brand-purple transition-colors">{title}</div>
      <div className="flex items-center gap-3 text-caption text-text-secondary">
        <div className="flex items-center gap-1">
          <Star size={14} className="text-yellow-400 fill-yellow-400" />
          <span className="font-bold text-text-primary">4.2</span>
        </div>
        <div className="flex items-center gap-1">
          <Users size={14} />
          <span>78,000</span>
        </div>
        <div className="flex items-center gap-1">
          <Heart size={14} className="text-red-400 fill-red-400" />
          <span>{likes}</span>
        </div>
      </div>
    </div>
  </div>
);

export const RelatedCourses = () => (
  <div className="bg-bg-gray-50 py-16 border-t border-border-medium">
    <Container>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-purple rounded-lg flex items-center justify-center text-on-brand text-base shadow-sm">🔖</div>
          <h2 className="text-[24px] font-bold text-text-primary">과정 운영자가 추천한 연관 과정들을 둘러보세요.</h2>
        </div>
        <button className="flex items-center gap-1 text-body-sm-bold text-text-secondary hover:text-text-primary transition-colors">
          전체보기 <ChevronRight size={16} />
        </button>
      </div>
      <div className="grid grid-cols-4 gap-6 mb-16">
        <CourseCard badge="New" icon="📚" category="제조 · 스마트팩토리" title="필름 쉽게 만드는 문제 해결 시코 사업교" likes="123" />
        <CourseCard badge="Hot" icon="📊" category="데이터 · 분석" title="데이터를 읽고 결정하는 기본이 된 정책" likes="151" />
        <CourseCard badge="" icon="🏢" category="경영 · 리더십" title="시나리언 길들을 보는 방법" likes="151" />
        <CourseCard badge="New" icon="💡" category="혁신 · 전략" title="미래를 준비하는 전략적 사고방식" likes="88" />
      </div>

      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-on-brand text-base shadow-sm">🎯</div>
          <h2 className="text-[24px] font-bold text-text-primary">'프로그래밍' 스킬의 다른 과정들을 둘러보세요.</h2>
        </div>
        <button className="flex items-center gap-1 text-body-sm-bold text-text-secondary hover:text-text-primary transition-colors">
          전체보기 <ChevronRight size={16} />
        </button>
      </div>
      <div className="grid grid-cols-4 gap-6 mb-16">
        <CourseCard badge="New" icon="💻" category="프로그래밍 · 개발" title="파이썬 데이터 분석 입문" likes="123" />
        <CourseCard badge="Hot" icon="📈" category="데이터 · 분석" title="실전! 머신러닝 완벽 가이드" likes="151" />
        <CourseCard badge="" icon="🖥️" category="IT · 기술" title="업무 효율을 높이는 엑셀 매크로 & VBA" likes="151" />
        <CourseCard badge="New" icon="⚙️" category="프로그래밍 · 개발" title="SQL 데이터 분석 캠프" likes="210" />
      </div>

      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-on-brand text-base shadow-sm">👥</div>
          <h2 className="text-[24px] font-bold text-text-primary">이 과정을 학습한 사람들이 이어서 들은 강의예요!</h2>
        </div>
        <button className="flex items-center gap-1 text-body-sm-bold text-text-secondary hover:text-text-primary transition-colors">
          전체보기 <ChevronRight size={16} />
        </button>
      </div>
      <div className="grid grid-cols-4 gap-6">
        <CourseCard badge="" icon="📚" category="기초 · 입문" title="필요이 적어야 할 파이썬 기초 다지기의 기본기" likes="123" />
        <CourseCard badge="Hot" icon="🌐" category="웹 · 인터넷" title="실무에서의 이티즈, 관점을 전환하는 정활" likes="99" />
        <CourseCard badge="" icon="🔒" category="보안 · 정보보호" title="직장 필요 들을 이하기 위한 실전 과정 입문" likes="151" />
        <CourseCard badge="New" icon="🚀" category="자기계발" title="성공적인 커리어를 위한 시간 관리 비법" likes="342" />
      </div>
    </Container>
  </div>
);
