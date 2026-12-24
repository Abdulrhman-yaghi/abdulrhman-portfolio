import { useState } from "react";
import { profile } from "./config";
import type { ContactReason } from "./contact";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Header } from "./sections/Header";
import { Services } from "./sections/Services";
import { Sign } from "./sections/Sign";
import { Work } from "./sections/Work";
import "./App.css";

// Read once at module load; the prerendered year may differ from the visitor's.
const year = new Date().getFullYear();

function App() {
  const [reason, setReason] = useState<ContactReason>("project");
  const goToContact = (next: ContactReason) => () => setReason(next);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header goToContact={goToContact} />
      <main id="main" tabIndex={-1}>
        <Sign goToContact={goToContact} />
        <Services />
        <Work />
        <About goToContact={goToContact} />
        <Contact reason={reason} setReason={setReason} />
      </main>
      <footer className="footer">
        <div className="wrap footer-row">
          <p suppressHydrationWarning>© {year} Abdulrhman Yaghi</p>
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </>
  );
}
export default App;
