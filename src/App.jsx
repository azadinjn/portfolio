

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

function App() {
  const container = useRef(null);

  useGSAP(
    () => {
      gsap.from(".welcome-title", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    },
    { scope: container }
  );

  return (
    <main
      ref={container}
      className="min-h-screen bg-black text-white flex flex-col items-center justify-center"
    >
      <h1 className="welcome-title text-4xl font-bold">
        Interactive Portfolio
      </h1>

      <p className="mt-4 text-gray-400">
        Welcome to my interactive world.
      </p>
    </main>
  );
}

export default App;
