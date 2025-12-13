// Menu Component - Start screen
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../store/gameStore';
import './Menu.css';

function Menu() {
    const setGameState = useGameStore(state => state.setGameState);
    const [highScores, setHighScores] = useState([]);
    const [loadingScores, setLoadingScores] = useState(true);

    // Fetch high scores when component mounts
    useEffect(() => {
        const fetchHighScores = async () => {
            try {
                const response = await fetch('http://localhost:3001/api/scores');
                if (response.ok) {
                    const scores = await response.json();
                    setHighScores(scores); // Top 3 scores from backend
                }
            } catch (err) {
                console.error('Failed to fetch high scores:', err);
            } finally {
                setLoadingScores(false);
            }
        };
        fetchHighScores();
    }, []);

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

            {/* High Scores Section */}
            <motion.div
                className="high-scores-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                style={{ marginTop: '40px', width: '100%', maxWidth: '500px' }}
            >
                <h2 className="neon-glow " style={{ color: 'var(--neon-cyan)', marginBottom: '15px', fontSize: '1.5em' }}>
                    TOP SCORES
                </h2>
                {loadingScores ? (
                    <p style={{ color: 'var(--neon-purple)' }}>Loading...</p>
                ) : highScores.length > 0 ? (
                    <div className="leaderboard">
                        {highScores.map((score, index) => (
                            <div
                                key={score.id}
                                className="leaderboard-entry"
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    padding: '10px 15px',
                                    marginBottom: '8px',
                                    background: 'rgba(0, 255, 255, 0.1)',
                                    borderLeft: `3px solid ${index === 0 ? 'var(--neon-yellow)' : 'var(--neon-cyan)'}`,
                                    borderRadius: '4px'
                                }}
                            >
                                <span style={{
                                    color: index === 0 ? 'var(--neon-yellow)' : 'var(--neon-cyan)',
                                    fontWeight: 'bold',
                                    minWidth: '30px'
                                }}>
                                    #{index + 1}
                                </span>
                                <span style={{
                                    color: 'white',
                                    flex: 1,
                                    textAlign: 'left',
                                    marginLeft: '15px'
                                }}>
                                    {score.name}
                                </span>
                                <span style={{
                                    color: 'var(--neon-pink)',
                                    fontWeight: 'bold',
                                    marginRight: '15px'
                                }}>
                                    {score.score}
                                </span>
                                <span style={{
                                    color: 'var(--neon-purple)',
                                    fontSize: '0.9em'
                                }}>
                                    Wave {score.wave}
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p style={{ color: 'var(--neon-purple)' }}>No scores yet. Be the first!</p>
                )}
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
