import { useState, useEffect, useCallback, useRef } from 'react';

// For this demo, we'll simulate a WebSocket if no real backend is connected.
// In a real app, this would be `new WebSocket(url)`

export interface GameState {
  paddleLeftY: number;
  paddleRightY: number;
  ballX: number;
  ballY: number;
  ballVelX: number;
  ballVelY: number;
  scoreLeft: number;
  scoreRight: number;
  status: 'waiting' | 'playing' | 'ended';
}

export const useGameSocket = (side: 'left' | 'right') => {
  const [gameState, setGameState] = useState<GameState>({
    paddleLeftY: 250,
    paddleRightY: 250,
    ballX: 400,
    ballY: 250,
    ballVelX: 5,
    ballVelY: 3,
    scoreLeft: 0,
    scoreRight: 0,
    status: 'playing'
  });
  const [connected, setConnected] = useState(false);
  const stateRef = useRef<GameState>(gameState);

  // Simulation Logic (normally this happens on the server)
  useEffect(() => {
    setConnected(true);
    
    const interval = setInterval(() => {
      setGameState(prev => {
        let { ballX, ballY, ballVelX, ballVelY, scoreLeft, scoreRight, paddleLeftY, paddleRightY } = prev;
        
        // Move ball
        ballX += ballVelX;
        ballY += ballVelY;

        // Wall bounce
        if (ballY <= 10 || ballY >= 490) ballVelY *= -1;

        // Paddle collisions
        // Left
        if (ballX <= 55 && ballX >= 40 && ballY >= paddleLeftY - 50 && ballY <= paddleLeftY + 50) {
            ballVelX = Math.abs(ballVelX) * 1.05; // speed up
            ballX = 56;
        }
        // Right
        if (ballX >= 745 && ballX <= 760 && ballY >= paddleRightY - 50 && ballY <= paddleRightY + 50) {
            ballVelX = -Math.abs(ballVelX) * 1.05;
            ballX = 744;
        }

        // Scoring
        if (ballX < 0) {
          scoreRight += 1;
          ballX = 400; ballY = 250; ballVelX = 5;
        } else if (ballX > 800) {
          scoreLeft += 1;
          ballX = 400; ballY = 250; ballVelX = -5;
        }

        const newState = { ...prev, ballX, ballY, ballVelX, ballVelY, scoreLeft, scoreRight };
        stateRef.current = newState;
        return newState;
      });
    }, 1000 / 60);

    return () => clearInterval(interval);
  }, []);

  const sendMove = useCallback((y: number) => {
    // In real app: socket.send(JSON.stringify({ type: 'move', y, side }))
    setGameState(prev => ({
      ...prev,
      [side === 'left' ? 'paddleLeftY' : 'paddleRightY']: y
    }));
  }, [side]);

  return { gameState, connected, sendMove };
};