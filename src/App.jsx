import Dog from "./components/Dog";
import Hero from "./components/Hero";
import Features from "./components/Features";
import How from "./components/How";

function App() {
  return (
    <main style={{ position: "relative" }}>
      <img src="/about-xl.png" alt="" className="footer-bg" />
      <Dog />
      <Hero />
      <Features />
      <How />
    </main>
  );
}

export default App;
