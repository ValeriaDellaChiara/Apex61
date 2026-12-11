import { Hero } from './components/Hero';
import { Intro } from './components/Intro';
import { Courses } from './components/Courses';
import { Calendar } from './components/Calendar';
import { Instructor } from './components/Instructor';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { CookieConsent } from './components/CookieConsent';

function App() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <Hero />
      <Intro />
      <Courses />
      <Calendar />
      <Instructor />
      <Contact />
      <Footer />
      <CookieConsent />
    </div>
  );
}

export default App;
