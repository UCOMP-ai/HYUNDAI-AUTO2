import React from 'react';
import { GNB } from './components/GNB';
import { Hero } from './components/Hero';
import { TabBar } from './components/TabBar';
import { Container } from './components/Container';
import { 
  CourseValueProposition, CourseProgram, CoursePackages, CourseInstructor, CourseReviews, Divider 
} from './components/CourseContent';
import { Sidebar } from './components/Sidebar';
import { RelatedCourses } from './components/RelatedCourses';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-bg-white text-text-primary font-sans">
      <GNB />
      <Hero />
      <TabBar />
      
      <Container className="flex gap-10 py-12 relative">
        <div className="flex-1 min-w-0 pb-20">
          <CourseValueProposition />
          <Divider />
          <CourseProgram />
          <Divider />
          <CourseInstructor />
          <Divider />
          <CourseReviews />
          <Divider />
          <CoursePackages />
        </div>
        
        <Sidebar />
      </Container>

      <RelatedCourses />
      <Footer />
    </div>
  );
}

