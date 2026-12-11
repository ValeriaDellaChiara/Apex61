
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black shadow-2xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <img
            src="/Logo.png"
            alt="Apex 61"
            className="h-12 md:h-14 w-auto hover:scale-105 transition-transform duration-300 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <button
            onClick={() => scrollToSection('courses')}
            className="text-white/80 hover:text-red-600 font-bold text-sm tracking-widest transition-colors"
          >
            I NOSTRI CORSI
          </button>
          <button
            onClick={() => scrollToSection('calendar')}
            className="text-white/80 hover:text-red-600 font-bold text-sm tracking-widest transition-colors"
          >
            CALENDARIO
          </button>
          <button
            onClick={() => scrollToSection('instructor')}
            className="text-white/80 hover:text-red-600 font-bold text-sm tracking-widest transition-colors"
          >
            ISTRUTTORE
          </button>
        </nav>

        <div className="hidden md:block">
          <button
            onClick={scrollToContact}
            className="bg-red-600 hover:bg-red-500 text-white px-8 py-3 rounded-lg font-bold text-sm tracking-wider transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-600/50"
          >
            PRENOTA ORA
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-zinc-950 border-b border-white/5 animate-in slide-in-from-top duration-300">
          <div className="px-4 py-8 flex flex-col space-y-6">
            <button
              onClick={() => scrollToSection('courses')}
              className="text-white text-lg font-bold tracking-widest text-left"
            >
              I NOSTRI CORSI
            </button>
            <button
              onClick={() => scrollToSection('calendar')}
              className="text-white text-lg font-bold tracking-widest text-left"
            >
              CALENDARIO
            </button>
            <button
              onClick={() => scrollToSection('instructor')}
              className="text-white text-lg font-bold tracking-widest text-left"
            >
              ISTRUTTORE
            </button>
            <button
              onClick={scrollToContact}
              className="bg-red-600 text-white px-6 py-4 rounded-xl font-bold text-center"
            >
              PRENOTA ORA
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
