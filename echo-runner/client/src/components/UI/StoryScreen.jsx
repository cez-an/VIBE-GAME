// Story Screen Component
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../store/gameStore';
import './StoryScreen.css';

function StoryScreen() {
    const setGameState = useGameStore(state => state.setGameState);
    const [displayedText, setDisplayedText] = useState('');
    const [showButton, setShowButton] = useState(false);

    const storyText = "The timeline is broken.\nRun with your echoes.\nFind the First Beat.";

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            if (index < storyText.length) {
                setDisplayedText(storyText.substring(0, index + 1));
                index++;
            } else {
                clearInterval(interval);
                setTimeout(() => setShowButton(true), 500);
            }
        }, 50);

        return () => clearInterval(interval);
    }, []);

    const handleContinue = () => {
        setGameState('playing');
    };

    return (
        <div className="screen-overlay story-screen">
            <motion.div
                className="story-text neon-glow"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
                {displayedText.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                ))}
            </motion.div>

            {showButton && (
                <motion.button
                    className="neon-button"
                    onClick={handleContinue}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    Continue
                </motion.button>
            )}
        </div>
    );
}

export default StoryScreen;
