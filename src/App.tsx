import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';

type Player = 'X' | 'O' | null;
type Board = Player[];

function App() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X');
  const [winner, setWinner] = useState<Player>(null);
  const [winningCells, setWinningCells] = useState<number[]>([]);

  const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6] // diagonals
  ];

  const checkWinner = (board: Board): { winner: Player; winningCells: number[] } => {
    for (const combination of winningCombinations) {
      const [a, b, c] = combination;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], winningCells: combination };
      }
    }
    return { winner: null, winningCells: [] };
  };

  const handleCellClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const { winner: gameWinner, winningCells: cells } = checkWinner(newBoard);
    
    if (gameWinner) {
      setWinner(gameWinner);
      setWinningCells(cells);
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };

  const restartGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setWinningCells([]);
  };

  const isDraw = !winner && board.every(cell => cell !== null);

  const getGameStatus = () => {
    if (winner) return `🎉 Player ${winner} Wins!`;
    if (isDraw) return "🤝 It's a Draw!";
    return `Player ${currentPlayer}'s Turn`;
  };

  const getCellClassName = (index: number) => {
    const baseClasses = "w-20 h-20 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center text-3xl font-bold cursor-pointer transition-all duration-200 hover:border-blue-400 hover:shadow-md active:scale-95";
    
    if (winningCells.includes(index)) {
      return `${baseClasses} bg-green-100 border-green-400 text-green-700`;
    }
    
    if (board[index]) {
      return `${baseClasses} cursor-not-allowed ${board[index] === 'X' ? 'text-blue-600' : 'text-orange-600'}`;
    }
    
    return baseClasses;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Tic-Tac-Toe</h1>
          <div className="flex items-center justify-center space-x-4">
            <div className={`px-4 py-2 rounded-full text-lg font-semibold transition-all duration-300 ${
              currentPlayer === 'X' && !winner ? 'bg-blue-100 text-blue-700' : 'text-gray-500'
            }`}>
              Player X
            </div>
            <div className="w-px h-6 bg-gray-300"></div>
            <div className={`px-4 py-2 rounded-full text-lg font-semibold transition-all duration-300 ${
              currentPlayer === 'O' && !winner ? 'bg-orange-100 text-orange-700' : 'text-gray-500'
            }`}>
              Player O
            </div>
          </div>
        </div>

        {/* Game Status */}
        <div className="text-center mb-6">
          <div className={`text-2xl font-bold px-4 py-2 rounded-lg inline-block transition-all duration-300 ${
            winner ? 'bg-green-100 text-green-700' : 
            isDraw ? 'bg-yellow-100 text-yellow-700' :
            'bg-gray-100 text-gray-700'
          }`}>
            {getGameStatus()}
          </div>
        </div>

        {/* Game Board */}
        <div className="grid grid-cols-3 gap-3 mb-8 p-4 bg-gray-50 rounded-xl">
          {board.map((cell, index) => (
            <div
              key={index}
              className={getCellClassName(index)}
              onClick={() => handleCellClick(index)}
            >
              {cell}
            </div>
          ))}
        </div>

        {/* Restart Button */}
        <div className="text-center">
          <button
            onClick={restartGame}
            className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 hover:shadow-lg active:scale-95"
          >
            <RotateCcw size={20} />
            <span>New Game</span>
          </button>
        </div>

        {/* Game Stats */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="text-center text-sm text-gray-600">
            <p>Click any empty cell to make your move</p>
            <p className="mt-1">First to get 3 in a row wins!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;