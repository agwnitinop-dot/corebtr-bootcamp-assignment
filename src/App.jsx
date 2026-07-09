import Header from './components/Header.jsx';
import AppDownloadWidget from './components/AppDownloadWidget.jsx';
import BootcampPage from './sections/BootcampPage.jsx';
import Footer from './sections/Footer.jsx';

function App() {
  return (
    <>
      <Header />
      <AppDownloadWidget />
      <div className="capsule-container">Interested in CoreBTR ?</div>
      <main>
        <BootcampPage />
      </main>
      <Footer />
    </>
  );
}

export default App;
