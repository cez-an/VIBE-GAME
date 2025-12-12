// Victory Screen
import { motion } from 'framer-motion';
import useGameStore from '../../store/gameStore';
import './Victory.css';

function Victory() {
    const { finalScore, setGameState, resetGame } = useGameStore();

    const handleContinue = () => {
        resetGame();
        setGameState('menu');
    };

    return (
        <div className="screen-overlay victory-screen">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, type: 'spring' }}
            >
                <h1 className="title neon-glow" style={{ color: 'var(--neon-yellow)' }}>
                    VICTORY!
                </h1>
            </motion.div>

            <motion.div
                className="victory-message"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                <p>You found the First Beat!</p>
                <p>The timeline is restored.</p>
            </motion.div>

            <div className="stats">
                <div className="stat-item">
                    <span className="stat-label">Final Score:</span>
                    <span className="stat-value score">{finalScore}</span>
                </div>
            </div>

            <motion.button
                className="neon-button"
                onClick={handleContinue}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
            >
                Continue
            </motion.button>
        </div>
    );
}

export default Victory;
