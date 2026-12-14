
import BusVideo from "./BusVideo";
import Phone from "../objects/Phone";

function Scene({ src, onTransitionChange, children }) {
  return (
    <main className="fixed inset-0 overflow-hidden bg-black">
      {/* Background video */}
      <BusVideo
        src={src}
        onTransitionChange={onTransitionChange}
      />

      {/* Scene effects */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        aria-hidden="true"
      />

      {/* Interactive objects */}
      <div className="absolute inset-0 z-20">
        <Phone />
        {children}
      </div>
    </main>
  );
}

export default Scene;
