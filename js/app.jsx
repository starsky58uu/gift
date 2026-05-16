/* ============================================================
   APP — composes every section and mounts to #root
   ============================================================ */
function App() {
  return (
    <main className="relative">
      <Hero />
      <WaxSealLetter />
      <FanArtSpotlight />
      <Footer />
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
