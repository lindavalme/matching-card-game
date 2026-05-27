export default function Card({ emoji, isFlipped, isMatched, index, onClick }) {
  if (isMatched) {
    return (
      <div
        className="bg-mint-100 border-4 border-mint-500 text-4xl flex items-center justify-center w-24 h-24 rounded-2xl shadow-card-matched select-none"
        role="img"
        aria-label={`Card ${index + 1}: ${emoji}, matched`}
      >
        <span>{emoji} ✓</span>
      </div>
    )
  }

  if (isFlipped) {
    return (
      <div
        className="bg-white border-4 border-coral-500 text-4xl flex items-center justify-center w-24 h-24 rounded-2xl scale-105 shadow-coral-tinted select-none"
        role="img"
        aria-label={`Card ${index + 1}: ${emoji}, revealed`}
      >
        {emoji}
      </div>
    )
  }

  return (
    <button
      className="bg-indigo-500 text-white text-4xl font-bold flex items-center justify-center w-24 h-24 rounded-2xl shadow-card cursor-pointer hover:scale-105 transition-transform duration-150"
      onClick={() => onClick(index)}
      aria-label={`Card ${index + 1}: face down`}
    >
      ?
    </button>
  )
}
