// Menu Component - Start screen
import { motion } from 'framer-motion';
import useGameStore from '../../store/gameStore';
import './Menu.css';

function Menu() {
    const setGameState = useGameStore(state => state.setGameState);

    const handleStart = () => {
        setGameState('story');
    };

    return (
        <div className="screen-overlay menu-screen">
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
            >
                <h1 className="title neon-glow">ECHO RUNNER</h1>
                <p className="subtitle">The Rhythm of Time</p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="menu-buttons"
            >
                <button className="neon-button" onClick={handleStart}>
                    Start Game
                </button>
            </motion.div>

            {/* Floating particles background */}
            <div className="particles-bg">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="particle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${5 + Math.random() * 5}s`
                        }}
                    />
                ))}
            </div>
        </div>
    );
}

export default Menu;
