// Main App Component
import { useEffect, useState } from 'react';
import useGameStore from './store/gameStore';
import Menu from './components/UI/Menu';
import StoryScreen from './components/UI/StoryScreen';
import CanvasRenderer from './components/CanvasRenderer';
import GameOver from './components/UI/GameOver';
import Victory from './components/UI/Victory';
import './index.css';

function App() {
  const gameState = useGameStore(state => state.gameState);
  const [gameKey, setGameKey] = useState(0);

  // Force remount of CanvasRenderer when entering playing state
  useEffect(() => {
    console.log('Game state changed to:', gameState);
    if (gameState === 'playing') {
      setGameKey(prev => {
        const newKey = prev + 1;
        console.log('Remounting CanvasRenderer with key:', newKey);
        return newKey;
      });
    }
  }, [gameState]);

  return (
    <div className="App">
      {/* Debug info */}
      <div style={{
        position: 'fixed',
        top: 10,
        right: 10,
        background: 'rgba(0,0,0,0.8)',
        color: 'white',
        padding: '10px',
        zIndex: 9999,
        fontFamily: 'monospace',
        fontSize: '12px'
      }}>
        State: {gameState}<br />
        Key: {gameKey}
      </div>

      {gameState === 'menu' && <Menu />}
      {gameState === 'story' && <StoryScreen />}
      {gameState === 'playing' && <CanvasRenderer key={gameKey} />}
      {gameState === 'gameover' && <GameOver />}
      {gameState === 'victory' && <Victory />}
    </div>
  );
}

export default App;
