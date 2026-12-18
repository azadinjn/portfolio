
function BackpackToggle({ position, isActive, onClick }) {
  // Customize Backpack Toggle here
  const SIZE = 130;

  if (!position) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isActive ? "Hide backpack" : "Open backpack"}
      title={isActive ? "Hide backpack" : "Open backpack"}
      className={`
        group absolute z-40flex items-center justify-center
        rounded-full 
        rotate-[20deg]
        transition-all duration-300
        hover:scale-80 active:scale-90
        cursor-pointer 
        
      `}
      style={{
        width: SIZE,
        height: SIZE+120,
        left: (position.x - SIZE / 2)+20,
        top: (position.y - SIZE / 2)-60,
      }}
    >
      <span
        className="
          pointer-events-none absolute inset-[-5px] 
          rounded-full border border-white
          opacity-0 duration-300 
          group-hover:opacity-100
        "
      />
    </button>
  );
}

export default BackpackToggle;
