const Die = (props) => {
  return (
    <div
      onClick={() => props.hold(props.id)}
      className={`w-14 h-14 shadow-[0px_2px_2px_rgba(0,0,0,0.15)]  border-none flex justify-center items-center text-4xl rounded-2xl font-semibold cursor-pointer ${props.isHeld ? "bg-[#59E391]" : "bg-white"}`}
    >
      <button
        className="font-[Karla,sans-serif]"
        aria-pressed={props.isHeld}
        aria-label={`Die with value ${props.value}, 
            ${props.isHeld ? "held" : "not held"}`}
      >
        {props.value}
      </button>
    </div>
  );
};

export default Die;
