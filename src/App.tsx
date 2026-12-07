import Navbar from './assets/components/layout/Navbar';
import Hero from './assets/components/sections/Hero';
import About from './assets/components/sections/About';
import Education from './assets/components/sections/Education';
import FieldsOfStudy from './assets/components/sections/FieldsOfStudy';
import Teachers from './assets/components/sections/Teachers';
import Qiraah from './assets/components/sections/Qiraah';
import TeachingExperience from './assets/components/sections/TeachingExperience';
import BooksTaught from './assets/components/sections/BooksTaught';
import WrittenWork from './assets/components/sections/writtenWork';
import Contact from './assets/components/sections/Contact';
import Footer from './assets/components/layout/Footer';

function App() {
  return (
    <>
      <header className='w-full fixed z-10 bg-base-black/60 backdrop-blur-sm'>
        <div className='max-w-360 mx-auto px-xl lg:px-20 xl:px-30'>
          <Navbar />
        </div>
      </header>

      <main className='max-w-360 mx-auto w-full px-xl lg:px-20 xl:px-30 pt-6xl'>
        <Hero />

        <About />

        <Education />

        <FieldsOfStudy />

        <Teachers />

        <Qiraah />

        <TeachingExperience />

        <BooksTaught />

        <WrittenWork />

        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
