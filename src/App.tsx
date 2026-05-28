import Header from './components/Header';
import Summary from './components/Summary';
import TechStack from './components/TechStack';
import Experience from './components/Experience';
import Education from './components/Education';
import Footer from './components/Footer';
import resumeData from './data/resumeData';
import './index.css';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Sticky Nav */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200 hidden sm:block">
        <div className="max-w-5xl mx-auto px-6 py-3 flex gap-6 text-sm font-medium text-slate-500">
          {['Summary', 'Tech Stack', 'Experience', 'Education'].map((section) => (
            <a
              key={section}
              href={`#${section.toLowerCase().replace(' ', '-')}`}
              className="hover:text-sky-600 transition-colors"
            >
              {section}
            </a>
          ))}
        </div>
      </nav>

      {/* Header */}
      <Header
        data={{
          name: resumeData.name,
          title: resumeData.title,
          location: resumeData.location,
          phone: resumeData.phone,
          email: resumeData.email,
          linkedin: resumeData.linkedin,
        }}
      />

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-12 space-y-16">
        <Summary summary={resumeData.summary} />
        <TechStack techStack={resumeData.techStack} />
        <Experience experience={resumeData.experience} />
        <Education education={resumeData.education} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
