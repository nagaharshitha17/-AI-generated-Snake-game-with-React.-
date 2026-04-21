import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GameState, Point } from '../types';
import { Activity, Trophy, Play, RotateCcw } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 150;

export const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GameState>('START');
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('snake-high-score');
    return saved ? parseInt(saved, 10) : 0;
  });

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (currentSnake.some(seg => seg.x === newFood.x && seg.y === newFood.y));
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameState('PLAYING');
    setFood(generateFood(INITIAL_SNAKE));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
        case ' ': 
          if (gameState === 'PLAYING') setGameState('PAUSED');
          else if (gameState === 'PAUSED') setGameState('PLAYING');
          else if (gameState === 'START' || gameState === 'GAME_OVER') resetGame();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, gameState]);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    const moveSnake = () => {
      const newHead = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y,
      };

      // Collision Detection
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE || 
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        snake.some(seg => seg.x === newHead.x && seg.y === newHead.y)
      ) {
        setGameState('GAME_OVER');
        if (score > highScore) {
          setHighScore(score);
          localStorage.setItem('snake-high-score', score.toString());
        }
        return;
      }

      const newSnake = [newHead, ...snake];
      
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      setSnake(newSnake);
    };

    const interval = setInterval(moveSnake, Math.max(80, BASE_SPEED - Math.floor(score / 50) * 10));
    return () => clearInterval(interval);
  }, [snake, direction, food, gameState, score, highScore, generateFood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const cellSize = canvas.width / GRID_SIZE;

    // Draw Grid (subtle)
    ctx.strokeStyle = 'rgba(0, 242, 255, 0.05)';
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw Food
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#ff00ff';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 2 - 2,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

    // Draw Snake
    snake.forEach((seg, i) => {
      ctx.fillStyle = i === 0 ? '#00f2ff' : 'rgba(0, 242, 255, 0.6)';
      ctx.shadowBlur = i === 0 ? 15 : 0;
      ctx.shadowColor = '#00f2ff';
      const x = seg.x * cellSize + 1;
      const y = seg.y * cellSize + 1;
      const size = cellSize - 2;
      
      // Rounded rectangles for snake
      ctx.beginPath();
      ctx.roundRect(x, y, size, size, 4);
      ctx.fill();
    });
    ctx.shadowBlur = 0;

  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex gap-12 text-sm font-display tracking-widest uppercase">
        <div className="flex flex-col items-center">
          <span className="text-gray-500 text-[10px] mb-1">Current Score</span>
          <div className="flex items-center gap-2 neon-text-blue">
            <Activity size={16} />
            <span className="text-xl font-bold">{score}</span>
          </div>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-gray-500 text-[10px] mb-1">High Score</span>
          <div className="flex items-center gap-2 neon-text-pink">
            <Trophy size={16} />
            <span className="text-xl font-bold">{highScore}</span>
          </div>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-blue to-neon-pink rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="relative bg-black/80 rounded-lg neon-border touch-none"
        />

        <AnimatePresence>
          {gameState !== 'PLAYING' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 rounded-lg backdrop-blur-[2px]"
            >
              {gameState === 'START' && (
                <>
                  <h2 className="text-4xl font-display neon-text-blue mb-4">NEON SNAKE</h2>
                  <p className="text-gray-400 mb-8 max-w-[240px] text-center text-sm">
                    Navigate the grid. Consume the pulse. Avoid the cascade.
                  </p>
                  <button
                    onClick={resetGame}
                    className="flex items-center gap-3 px-8 py-3 bg-neon-blue/10 border border-neon-blue/40 rounded-full text-neon-blue hover:bg-neon-blue/20 transition-all font-display text-xs"
                  >
                    <Play size={16} fill="currentColor" />
                    INITIALIZE GAME
                  </button>
                </>
              )}

              {gameState === 'PAUSED' && (
                <>
                  <h2 className="text-4xl font-display neon-text-blue mb-8">PAUSED</h2>
                  <button
                    onClick={() => setGameState('PLAYING')}
                    className="flex items-center gap-3 px-8 py-3 bg-neon-blue/10 border border-neon-blue/40 rounded-full text-neon-blue hover:bg-neon-blue/20 transition-all font-display text-xs"
                  >
                    <Play size={16} fill="currentColor" />
                    RESUME
                  </button>
                </>
              )}

              {gameState === 'GAME_OVER' && (
                <>
                  <h2 className="text-4xl font-display neon-text-pink mb-2">CRITICAL FAILURE</h2>
                  <p className="text-neon-pink/60 mb-8 font-display text-xs tracking-tighter">SCORE: {score}</p>
                  <button
                    onClick={resetGame}
                    className="flex items-center gap-3 px-8 py-3 bg-neon-pink/10 border border-neon-pink/40 rounded-full text-neon-pink hover:bg-neon-pink/20 transition-all font-display text-xs"
                  >
                    <RotateCcw size={16} />
                    REBOOT SYSTEM
                  </button>
                </>
              )}
              
              <div className="mt-8 text-gray-600 text-[10px] font-mono tracking-widest uppercase">
                WASD or Arrows to move • Space to pause
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
