import React, { useState } from 'react';
import { Check, User, ChevronDown, ChevronUp, Play, Target, Award, Zap, Lightbulb } from 'lucide-react';

const Section = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
  <div className={`mb-16 ${className}`}>
    {children}
  </div>
);

const SectionTitle = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
  <h2 className={`text-[24px] font-bold text-text-primary mb-6 ${className}`}>{children}</h2>
);

export const Divider = () => <hr className="border-t border-border-medium my-12" />;

export const CourseValueProposition = () => (
  <Section>
    <SectionTitle>이 과정을 통해 무엇을 얻을 수 있나요?</SectionTitle>
    <div className="grid grid-cols-2 gap-6">
      <div className="bg-bg-gray-50 p-6 rounded-xl border border-border-medium">
        <div className="flex items-center gap-2 mb-4 text-action-blue">
          <Target size={20} />
          <h3 className="text-body-lg-bold">학습 목표</h3>
        </div>
        <ul className="flex flex-col gap-3">
          {['제조실행시스템(MES) 적용방법 이해', 'MES를 활용한 기업의 생산 및 품질관리 능력 배양', '클라우드시스템, AR MES&ERP 실무'].map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-body-sm text-text-secondary">
              <Check size={16} className="text-action-blue shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-bg-gray-50 p-6 rounded-xl border border-border-medium">
        <div className="flex items-center gap-2 mb-4 text-brand-purple">
          <User size={20} />
          <h3 className="text-body-lg-bold">추천 대상</h3>
        </div>
        <ul className="flex flex-col gap-3">
          {['파이썬을 처음 접해보는 입문자/초급자', '파이썬을 배워 실무에 적용하고 싶은 비개발자/직장인', '중급 이상 난이도에 적합', '타 과정에 비해 수료가 쉬운 편'].map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-body-sm text-text-secondary">
              <Check size={16} className="text-brand-purple shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="mt-6 grid grid-cols-4 gap-4">
      {[
        { icon: <Award size={24} />, title: '실무사례 중심 학습', desc: '보고서 자동 작성, 데이터 정리, 템플릿 기반 출력' },
        { icon: <Lightbulb size={24} />, title: '현직자 피드백 제공', desc: '정해진 규칙에 따라 파일 이름 변경, 폴더 분류' },
        { icon: <Zap size={24} />, title: '실시간 데이터 연동', desc: '실시간 데이터 수집, 가격/날씨/뉴스 정보 자동 업데이트' },
        { icon: <Target size={24} />, title: '프로그래밍 스킬 성장', desc: 'CSV 및 텍스트 파일 자동 처리, 실전 프로젝트' },
      ].map((item, i) => (
        <div key={i} className="p-5 border border-border-medium rounded-xl flex flex-col gap-3 bg-bg-white hover:border-brand-purple transition-colors">
          <div className="text-text-primary">{item.icon}</div>
          <div className="text-body-sm-bold text-text-primary">{item.title}</div>
          <div className="text-[13px] text-text-secondary leading-relaxed">{item.desc}</div>
        </div>
      ))}
    </div>
  </Section>
);

export const CourseProgram = () => {
  const [openSections, setOpenSections] = useState<number[]>([0]);

  const toggleSection = (index: number) => {
    setOpenSections(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const sections = [
    {
      title: '반드시 알아야하는 파이썬 기본지식 반드시 알아야하는 파이썬(189)',
      lessons: [
        { title: '1. 현업사례로 보는 업무자동화에 파이썬이 필요한 이유', time: '12:00' },
        { title: '2. 현업사례로 보는 업무자동화에 파이썬이 필요한 이유', time: '13:24' },
        { title: '3. 현업사례로 보는 업무자동화에 파이썬이 필요한 이유', time: '99:28:24' },
        { title: '4. 현업사례로 보는 업무자동화에 파이썬이 필요한 이유', time: '28:24' },
        { title: '5. 현업사례로 보는 업무자동화에 파이썬이 필요한 이유', time: '01:10:45' },
      ]
    },
    { title: '관리자 대상 법정 필수 패키지(90)', lessons: [] },
    { title: '신규입사자 법정 이수 통합 패키지(20)', lessons: [] },
  ];

  return (
    <Section>
      <SectionTitle>커리큘럼</SectionTitle>
      <div className="mb-6 flex items-end justify-between">
        <div>
          <div className="text-h3 text-text-primary">1일 업무를 10분만에 해결하는 파이썬 업무자동화</div>
          <div className="text-body-sm text-text-secondary mt-1">총 3개 섹션 · 99시간 33분</div>
        </div>
        <button className="text-body-sm-bold text-action-blue hover:underline">모두 펼치기</button>
      </div>

      <div className="flex flex-col gap-3">
        {sections.map((section, i) => {
          const isOpen = openSections.includes(i);
          return (
            <div key={i} className="border border-border-medium rounded-xl overflow-hidden bg-bg-white">
              <div 
                className="p-5 flex items-center justify-between cursor-pointer hover:bg-bg-gray-50 transition-colors"
                onClick={() => toggleSection(i)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-bg-gray-100 text-text-secondary text-body-sm-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </div>
                  <div className="text-body-lg-bold text-text-primary">{section.title}</div>
                </div>
                <div className="text-text-placeholder">
                  {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </div>
              {isOpen && section.lessons.length > 0 && (
                <div className="border-t border-border-medium bg-bg-gray-50/50">
                  {section.lessons.map((lesson, j) => (
                    <div key={j} className="p-4 px-6 flex items-center gap-4 border-b border-border-medium last:border-b-0 hover:bg-bg-white transition-colors cursor-pointer group">
                      <Play size={16} className="text-text-placeholder group-hover:text-brand-purple transition-colors" />
                      <div className="flex-1 text-body-sm text-text-primary group-hover:text-brand-purple transition-colors">{lesson.title}</div>
                      <div className="flex items-center gap-3 text-caption text-text-placeholder">
                        <span>동영상</span>
                        <span>{lesson.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
};

export const CoursePackages = () => (
  <Section>
    <SectionTitle>함께 들으면 좋은 패키지 과정</SectionTitle>
    <div className="grid grid-cols-2 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex gap-4 p-4 border border-border-medium rounded-xl hover:border-brand-purple transition-colors cursor-pointer group">
          <div className="w-[100px] h-[70px] rounded-lg bg-gradient-to-br from-blue-900 to-blue-500 relative overflow-hidden shrink-0">
            <div className="absolute top-1.5 left-1.5 bg-brand-purple text-on-brand text-[10px] font-bold px-1.5 py-0.5 rounded-[3px]">패키지</div>
          </div>
          <div className="flex-1 min-w-0 flex flex-col justify-center">
            <div className="text-body-sm-bold text-text-primary line-clamp-2 mb-1 group-hover:text-brand-purple transition-colors">
              스마트제조를 위한 스마트공장 구축 및 추진실무-MES 구축
            </div>
            <div className="text-caption text-text-secondary">필수 개발 과정 Spring Framework OpenAPI 서비스 필수 요소 {i}</div>
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export const CourseInstructor = () => (
  <Section>
    <SectionTitle>강사 소개</SectionTitle>
    <div className="flex gap-6 items-start p-8 border border-border-medium rounded-xl bg-bg-white">
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-on-brand text-[28px] font-bold shrink-0 shadow-md">
        안
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <h3 className="text-[20px] font-bold text-text-primary">안민구</h3>
          <span className="text-body-sm text-text-secondary">한국산업기술협회 연구원 수석교수</span>
        </div>
        
        <div className="flex items-center gap-2 mb-4">
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-yellow-100">
            <span className="text-[12.8px] font-black text-yellow-500">LV.1</span>
          </div>
          <span className="text-[13px] text-text-primary font-medium">프로그래밍 루키</span>
          <span className="text-[13px] text-text-secondary border-l border-border-medium pl-2 ml-1">학습의 시작, 당신의 성장을 기대해요!</span>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-bg-gray-50 border border-border-medium rounded-full text-body-sm text-text-secondary">✅ 질문 대응이 뛰어나요</span>
          <span className="px-3 py-1 bg-bg-gray-50 border border-border-medium rounded-full text-body-sm text-text-secondary">📄 자료 퀄리티가 높아요</span>
        </div>
      </div>
    </div>
  </Section>
);

export const CourseReviews = () => (
  <Section>
    <SectionTitle>수강생 후기</SectionTitle>
    <div className="flex gap-12 items-center mb-8 bg-bg-gray-50 p-8 rounded-xl border border-border-medium">
      <div className="text-center shrink-0">
        <div className="text-[56px] font-bold text-text-primary leading-none mb-2">4.2</div>
        <div className="text-yellow-400 text-[24px] tracking-widest mb-2">★★★★☆</div>
        <div className="text-body-sm text-text-secondary">총 500개 후기</div>
      </div>
      <div className="w-px h-24 bg-border-medium"></div>
      <div className="flex-1 flex flex-col gap-2">
        {[
          { label: '5점', width: '65%' },
          { label: '4점', width: '20%' },
          { label: '3점', width: '8%' },
          { label: '2점', width: '4%' },
          { label: '1점', width: '3%' },
        ].map((bar, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="text-body-sm text-text-secondary min-w-[28px]">{bar.label}</span>
            <div className="flex-1 h-2 bg-border-medium rounded-full overflow-hidden">
              <div className="h-full bg-brand-purple rounded-full" style={{ width: bar.width }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="flex flex-col gap-4">
      <div className="p-6 border border-border-medium rounded-xl bg-bg-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-on-brand text-body-sm-bold shrink-0">ME</div>
            <div>
              <div className="text-body-sm-bold text-text-primary">수강생</div>
              <div className="text-yellow-400 text-caption">★★★★★ 5.0</div>
            </div>
          </div>
          <span className="text-caption text-text-placeholder">2026.04.01</span>
        </div>
        <p className="text-body text-text-secondary leading-relaxed mb-4">
          실무에 바로 적용 가능한 예제들로 구성되어 있어서 매우 유익했습니다. 강사님의 설명이 친절하고 이해하기 쉬웠습니다.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-action-blue/10 text-action-blue text-caption font-medium rounded-full">질문 대응이 뛰어나요</span>
          <span className="px-3 py-1 bg-action-blue/10 text-action-blue text-caption font-medium rounded-full">자료 퀄리티가 높아요</span>
        </div>
      </div>
    </div>
  </Section>
);
