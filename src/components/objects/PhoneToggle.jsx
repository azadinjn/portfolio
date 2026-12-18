
function PhoneToggle({ position, isActive, onClick }) {
  // Customize Phone Toggle here
  const SIZE = 100;

  if (!position) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isActive ? "Hide phone" : "Open phone"}
      title={isActive ? "Hide phone" : "Open phone"}
      className={`
        group absolute z-40
        rounded-full
        transition-all duration-300
        hover:scale-80 active:scale-90
        cursor-pointer
      `}
      style={{
        width: SIZE,
        height: SIZE,
        left: position.x - SIZE / 2,
        top: position.y - SIZE / 2,
      }}
    >
      <span
        className="
          pointer-events-none absolute inset-[-5px]
          rounded-full border border-white
          opacity-0 transition-opacity duration-300
          group-hover:opacity-100
        "
      />
    </button>
  );
}

export default PhoneToggle;
