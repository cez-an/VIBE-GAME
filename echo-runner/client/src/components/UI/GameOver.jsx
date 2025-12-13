// Game Over Screen
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../store/gameStore';
import './GameOver.css';

function GameOver() {
    const { finalScore, currentWave, setGameState, setPlayerName, resetGame } = useGameStore();
    const [name, setName] = useState('');
    const [highScores, setHighScores] = useState([]);
    const [loadingScores, setLoadingScores] = useState(true);
    const [isNewHighScore, setIsNewHighScore] = useState(false);

    // Fetch high scores when component mounts
    useEffect(() => {
        const fetchHighScores = async () => {
            try {
                const response = await fetch('http://localhost:3001/api/scores');
                if (response.ok) {
                    const scores = await response.json();
                    setHighScores(scores); // Top 3 scores from backend

                    // Check if current score is a new high score
                    if (scores.length === 0 || finalScore > scores[0].score) {
                        setIsNewHighScore(true);
                    }
                }
            } catch (err) {
                console.error('Failed to fetch high scores:', err);
            } finally {
                setLoadingScores(false);
            }
        };
        fetchHighScores();
    }, [finalScore]);

    const handleRetry = () => {
        console.log('Retry clicked - resetting game and starting new game');
        resetGame();
        setGameState('playing');
    };

    const handleMenu = () => {
        console.log('Main Menu clicked - resetting game and going to menu');
        resetGame();
        setGameState('menu');
    };

    const handleSubmit = async () => {
        if (!name.trim()) {
            alert('Please enter your name!');
            return;
        }

        setPlayerName(name);

        // Submit score to backend
        try {
            const response = await fetch('http://localhost:3001/api/score', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: name.trim(),
                    score: finalScore,
                    wave: currentWave,
                    date: new Date().toISOString()
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('Score submitted:', data);

            // Navigate to menu after successful submission
            resetGame();
            setGameState('menu');
        } catch (err) {
            console.error('Failed to submit score:', err);
            alert('Failed to submit score. Please try again.');
        }
    };

    return (
        <div className="screen-overlay gameover-screen">
            {/* New High Score Announcement */}
            {isNewHighScore && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.5, y: -100 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{
                        duration: 0.8,
                        type: 'spring',
                        bounce: 0.5
                    }}
                    style={{
                        position: 'absolute',
                        top: '10%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        zIndex: 1000
                    }}
                >
                    <h1
                        className="neon-glow"
                        style={{
                            color: 'var(--neon-yellow)',
                            fontSize: '3em',
                            textShadow: '0 0 20px var(--neon-yellow), 0 0 40px var(--neon-yellow), 0 0 60px var(--neon-yellow)',
                            animation: 'pulse 1.5s ease-in-out infinite',
                            marginBottom: '0'
                        }}
                    >
                        🏆 NEW HIGH SCORE! 🏆
                    </h1>
                </motion.div>
            )}

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="title neon-glow" style={{ color: 'var(--neon-pink)' }}>
                    GAME OVER
                </h1>
            </motion.div>

            <div className="stats">
                <div className="stat-item">
                    <span className="stat-label">Final Score:</span>
                    <span className="stat-value score">{finalScore}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Wave Reached:</span>
                    <span className="stat-value wave">{currentWave}</span>
                </div>
            </div>

            <div className="name-input-container">
                <input
                    type="text"
                    className="neon-input"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={20}
                />
                <button className="neon-button" onClick={handleSubmit}>
                    Submit Score
                </button>
            </div>

            <div className="menu-buttons">
                <button className="neon-button" onClick={handleRetry}>
                    Retry
                </button>
                <button className="neon-button" onClick={handleMenu}>
                    Main Menu
                </button>
            </div>

            {/* High Scores Section */}
            <motion.div
                className="high-scores-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                style={{ marginTop: '30px', width: '100%', maxWidth: '500px' }}
            >
                <h2 className="neon-glow" style={{ color: 'var(--neon-cyan)', marginBottom: '15px', fontSize: '1.5em' }}>
                    HIGH SCORES
                </h2>
                {loadingScores ? (
                    <p style={{ color: 'var(--neon-purple)' }}>Loading...</p>
                ) : highScores.length > 0 ? (
                    <div className="leaderboard">
                        {highScores.map((score, index) => (
                            <div
                                key={score.id}
                                className={`leaderboard-entry ${score.score === finalScore ? 'highlight' : ''}`}
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    padding: '10px 15px',
                                    marginBottom: '8px',
                                    background: score.score === finalScore
                                        ? 'rgba(255, 0, 255, 0.2)'
                                        : 'rgba(0, 255, 255, 0.1)',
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
        </div>
    );
}

export default GameOver;
