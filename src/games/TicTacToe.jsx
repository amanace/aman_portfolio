import { useEffect, useState } from "react";

const wins = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function getWinner(board) {
  for (let [a,b,c] of wins) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return [board[a], [a,b,c]];
    }
  }
  return [null, []];
}

function getBestMove(board, ai = "O", human = "X") {
  // 1) Win if possible
  for (let [a,b,c] of wins) {
    const line = [board[a], board[b], board[c]];
    if (line.filter(v => v === ai).length === 2 && line.includes(null)) {
      return [a,b,c][line.indexOf(null)];
    }
  }

  // 2) Block human win
  for (let [a,b,c] of wins) {
    const line = [board[a], board[b], board[c]];
    if (line.filter(v => v === human).length === 2 && line.includes(null)) {
      return [a,b,c][line.indexOf(null)];
    }
  }

  // 3) Take center
  if (board[4] === null) return 4;

  // 4) Take corners
  const corners = [0,2,6,8].filter(i => board[i] === null);
  if (corners.length) return corners[Math.floor(Math.random() * corners.length)];

  // 5) Random empty
  const empties = board.map((v,i) => v === null ? i : null).filter(v => v !== null);
  return empties[Math.floor(Math.random() * empties.length)];
}

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xTurn, setXTurn] = useState(true); // X = You
  const [playingAI, setPlayingAI] = useState(true);

  const [winner, winLine] = getWinner(board);
  const isDraw = !winner && board.every(Boolean);

  useEffect(() => {
    if (!playingAI) return;
    if (!xTurn && !winner && !isDraw) {
      const move = getBestMove(board);
      const next = [...board];
      next[move] = "O";
      const id = setTimeout(() => {
        setBoard(next);
        setXTurn(true);
      }, 400);
      return () => clearTimeout(id);
    }
  }, [board, xTurn, playingAI, winner, isDraw]);

  function click(i) {
    if (!xTurn || board[i] || winner) return;
    const nb = [...board];
    nb[i] = "X";
    setBoard(nb);
    setXTurn(false);
  }

  function reset() {
    setBoard(Array(9).fill(null));
    setXTurn(true);
  }

  return (
    <div className="text-center">
      {/* Mode Toggle */}
      <div className="mb-2 flex justify-center gap-2 text-xs">
        <button
          onClick={() => setPlayingAI(true)}
          className={`px-3 py-1 rounded-lg border 
          ${playingAI 
            ? "bg-purple-600 text-white border-purple-600" 
            : "bg-black/5 dark:bg-white/10 border-black/10 dark:border-white/10 text-gray-800 dark:text-white/80"}`}
        >
          Vs Computer
        </button>
        <button
          onClick={() => setPlayingAI(false)}
          className={`px-3 py-1 rounded-lg border 
          ${!playingAI 
            ? "bg-purple-600 text-white border-purple-600" 
            : "bg-black/5 dark:bg-white/10 border-black/10 dark:border-white/10 text-gray-800 dark:text-white/80"}`}
        >
          2 Players
        </button>
      </div>

      {/* Board */}
      <div className="grid grid-cols-3 gap-2 w-48 mx-auto mb-3">
        {board.map((v, i) => {
          const isWinCell = winLine.includes(i);
          return (
            <button
              key={i}
              onClick={() => click(i)}
              className={`h-14 rounded-xl text-xl font-bold transition 
              backdrop-blur-xl 
              bg-black/5 dark:bg-white/10 
              border border-black/10 dark:border-white/10
              hover:bg-black/10 dark:hover:bg-white/20
              ${isWinCell ? "ring-2 ring-purple-500" : ""}`}
            >
              <span className={v === "X" ? "text-purple-600 dark:text-purple-400" : "text-blue-600 dark:text-blue-400"}>
                {v}
              </span>
            </button>
          );
        })}
      </div>

      {/* Status */}
      <p className="text-sm mb-2 text-gray-700 dark:text-white/70">
        {winner ? `Winner: ${winner}` : isDraw ? "It's a draw" : `Turn: ${xTurn ? "You (X)" : playingAI ? "Computer (O)" : "O"}`}
      </p>

      {/* Actions */}
      <div className="flex justify-center gap-2">
        <button
          onClick={reset}
          className="text-xs px-3 py-1 rounded-lg 
          bg-purple-600 hover:bg-purple-700 
          dark:bg-purple-500 dark:hover:bg-purple-600 
          text-white transition"
        >
          Restart
        </button>
      </div>
    </div>
  );
}