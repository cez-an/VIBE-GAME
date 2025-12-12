// Health Bar Component
import './HealthBar.css';

function HealthBar({ health, maxHealth }) {
    const percentage = (health / maxHealth) * 100;
    const isLow = percentage < 30;

    return (
        <div className="hud-item">
            <div className="health-label">HEALTH</div>
            <div className="health-bar">
                <div
                    className={`health-bar-fill ${isLow ? 'low' : ''}`}
                    style={{ width: `${percentage}%` }}
                />
            </div>
            <div className="health-text">{Math.ceil(health)} / {maxHealth}</div>
        </div>
    );
}

export default HealthBar;
