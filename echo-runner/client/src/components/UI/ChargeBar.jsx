// Charge Bar Component
import './ChargeBar.css';

function ChargeBar({ chargeTime, maxChargeTime, ready }) {
    const percentage = (chargeTime / maxChargeTime) * 100;

    return (
        <div className="hud-item charge-container">
            <div className="charge-label">VIBE PULSE</div>
            <div className={`charge-bar ${ready ? 'ready' : ''}`}>
                <div
                    className="charge-bar-fill"
                    style={{
                        background: `conic-gradient(var(--neon-magenta) ${percentage}%, transparent ${percentage}%)`
                    }}
                />
                <div className="charge-center">
                    {ready ? 'READY!' : `${Math.floor(percentage)}%`}
                </div>
            </div>
        </div>
    );
}

export default ChargeBar;
