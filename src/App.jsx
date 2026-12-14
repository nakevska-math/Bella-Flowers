import { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Products from './components/Products.jsx';
import ReservationForm from './components/ReservationForm.jsx';
import About from './components/About.jsx';
import Footer from './components/Footer.jsx';
import ChatWidget from './components/ChatWidget.jsx';

export default function App() {
  // Set by a product card's "Reserve" button; the form picks it up.
  // `id` changes on every click so the same bouquet can be requested twice.
  const [reserveRequest, setReserveRequest] = useState(null);

  function handleReserve(bouquet) {
    setReserveRequest({ bouquet, id: Date.now() });
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Products onReserve={handleReserve} />
        <ReservationForm reserveRequest={reserveRequest} />
        <About />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
