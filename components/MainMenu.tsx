import React from 'react';
import { GameScreen } from '../types';

interface MainMenuProps {
  setScreen: (screen: GameScreen) => void;
  setTargetScore: (score: number) => void;
  currentTargetScore: number;
}

const MainMenu: React.FC<MainMenuProps> = ({ setScreen, setTargetScore, currentTargetScore }) => {
  const scoreOptions = [6, 9, 12];

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-8 animate-fade-in select-none">
      <div className="text-center space-y-2">
        <h1 className="text-5xl font-arcade text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-500 tracking-tighter drop-shadow-lg">
          SMASH
        </h1>
        <h2 className="text-2xl font-bold text-white tracking-widest uppercase">
          Ping Pong
        </h2>
      </div>

      <div className="flex flex-col space-y-2 w-72">
        <label className="text-gray-400 text-xs font-bold uppercase tracking-wider text-center">
          Target Score (Points)
        </label>
        <div className="flex justify-between bg-gray-900/50 p-1 rounded-lg border border-gray-700">
          {scoreOptions.map((score) => (
            <button
              key={score}
              onClick={() => setTargetScore(score)}
              className={`flex-1 py-2 rounded-md font-bold transition-all ${
                currentTargetScore === score
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              {score}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col space-y-4 w-64 pt-4">
        <button
          onClick={() => setScreen(GameScreen.PLAYING)}
          className="group relative px-6 py-3 font-bold text-white bg-red-600 rounded-lg shadow-[0_4px_0_rgb(153,27,27)] active:shadow-[0_0px_0_rgb(153,27,27)] active:translate-y-1 transition-all hover:bg-red-500"
        >
          <span className="absolute inset-0 w-full h-full bg-white/20 group-hover:bg-white/30 rounded-lg transition-all" />
          START GAME
        </button>

        <button
          onClick={() => setScreen(GameScreen.LEADERBOARD)}
          className="group relative px-6 py-3 font-bold text-gray-900 bg-yellow-400 rounded-lg shadow-[0_4px_0_rgb(161,98,7)] active:shadow-[0_0px_0_rgb(161,98,7)] active:translate-y-1 transition-all hover:bg-yellow-300"
        >
          LEADERBOARD
        </button>
      </div>
    </div>
  );
};

export default MainMenu;