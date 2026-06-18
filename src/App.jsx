import Hero from "./components/Hero";
import WorkshopDetails from "./components/WorkshopDetails";
import LearningOutcomes from "./components/LearningOutcomes";
import Certificate from "./components/Certificate";
import FAQ from "./components/FAQ";
import RegistrationForm from "./components/RegistrationForm";
import Testimonials from "./components/Testimonials";

function App() {
  return (
    <>
      <Hero />
      <WorkshopDetails />
      <LearningOutcomes />
      <Certificate />
      <Testimonials />
      <FAQ />
      <RegistrationForm />

      <footer className="bg-gray-900 text-white text-center py-6">
        <p>© 2026 AI & Robotics Summer Workshop. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;