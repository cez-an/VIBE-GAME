// Canvas Renderer - Main game component
import { useEffect, useRef } from 'react';
import useGameStore from '../store/gameStore';
import InputManager from '../game/engine/inputManager';
import BeatEngine from '../game/engine/beatEngine';
import EchoRecorder from '../game/engine/echoRecorder';
import LevelManager from '../game/engine/levelManager';
import Player from '../game/entities/player';
import Echo from '../game/entities/echo';
import { Projectile, VibePulse, HealthPack } from '../game/entities/projectiles';
import Collision from '../game/engine/collision';
import ParticleSystem from '../game/effects/particles';
import ScreenShake from '../game/effects/screenShake';
import HealthBar from './UI/HealthBar';
import ChargeBar from './UI/ChargeBar';

// Import sprites
import playerSprite from '../assets/sprites/player.png';
import echoSprite from '../assets/sprites/echo.png';
import beatWalkerSprite from '../assets/sprites/beat-walker.png';
import pulseShooterSprite from '../assets/sprites/pulse-shooter.png';
import tempoChargerSprite from '../assets/sprites/tempo-charger.png';
import projectileSprite from '../assets/sprites/projectile.png';
import xpOrbSprite from '../assets/sprites/xp-orb.png';
import healthPackSprite from '../assets/sprites/health-pack.png';
import gridBg from '../assets/backgrounds/grid.png';
import gradientBg from '../assets/backgrounds/gradient.png';

const CANVAS_WIDTH = 1280;
const CANVAS_HEIGHT = 720;

function CanvasRenderer() {
    const canvasRef = useRef(null);
    const gameStateRef = useRef({
        player: null,
        echo: null,
        enemies: [],
        projectiles: [],
        vibePulses: [],
        xpOrbs: [],
        healthPacks: [],
        inputManager: null,
        beatEngine: null,
        echoRecorder: null,
        levelManager: null,
        particleSystem: null,
        screenShake: null,
        images: {},
        bgOffset: 0,
        lastTime: 0,
        animationId: null
    });

    const { setGameState, currentWave, setWave, nextWave, setFinalScore } = useGameStore();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) {
            console.error('CanvasRenderer: Canvas ref is null!');
            return;
        }

        const ctx = canvas.getContext('2d');

        // Reset game state to ensure fresh start
        gameStateRef.current = {
            player: null,
            echo: null,
            enemies: [],
            projectiles: [],
            vibePulses: [],
            xpOrbs: [],
            healthPacks: [],
            inputManager: null,
            beatEngine: null,
            echoRecorder: null,
            levelManager: null,
            particleSystem: null,
            screenShake: null,
            images: {},
            bgOffset: 0,
            lastTime: 0,
            animationId: null,
            gameEnded: false  // Flag to prevent multiple setGameState calls
        };

        const game = gameStateRef.current;

        // Load images
        const loadImages = async () => {
            const imageUrls = {
                player: playerSprite,
                echo: echoSprite,
                beatwalker: beatWalkerSprite,
                pulseshooter: pulseShooterSprite,
                tempocharger: tempoChargerSprite,
                projectile: projectileSprite,
                xpOrb: xpOrbSprite,
                healthPack: healthPackSprite,
                grid: gridBg,
                gradient: gradientBg
            };

            for (const [key, url] of Object.entries(imageUrls)) {
                const img = new Image();
                img.src = url;
                await new Promise(resolve => {
                    img.onload = resolve;
                });
                game.images[key] = img;
            }
        };

        // Initialize game
        const initGame = async () => {
            console.log('CanvasRenderer: Initializing game...');
            await loadImages();

            game.inputManager = new InputManager();
            game.beatEngine = new BeatEngine(120);
            game.echoRecorder = new EchoRecorder();
            game.levelManager = new LevelManager();
            game.particleSystem = new ParticleSystem();
            game.screenShake = new ScreenShake();

            game.player = new Player(200, 600);
            game.echo = new Echo();

            console.log('Player created with health:', game.player.health, 'maxHealth:', game.player.maxHealth);

            // Start systems
            game.beatEngine.start();
            game.echoRecorder.start();

            // Beat event listeners
            game.beatEngine.on('beat', (data) => {
                // Enemy AI reactions
                game.enemies.forEach(enemy => {
                    if (enemy.onBeat) {
                        const result = enemy.onBeat(game.player.x, game.player.y);

                        // Handle enemy shooting
                        if (result && result.shoot) {
                            const dx = result.targetX - enemy.x;
                            const dy = result.targetY - enemy.y;
                            const length = Math.sqrt(dx * dx + dy * dy);
                            const vx = (dx / length) * 300;
                            const vy = (dy / length) * 300;

                            game.projectiles.push(new Projectile(
                                enemy.x + enemy.width / 2,
                                enemy.y + enemy.height / 2,
                                vx,
                                vy,
                                'enemy'
                            ));
                        }
                    }
                });
            });

            // Start first wave
            game.levelManager.startWave(1, game.beatEngine);

            // Start game loop
            game.lastTime = performance.now();
            console.log('CanvasRenderer: Starting game loop');
            gameLoop();
        };

        // Game loop
        const gameLoop = () => {
            const currentTime = performance.now();
            const deltaTime = Math.min((currentTime - game.lastTime) / 1000, 0.1);
            game.lastTime = currentTime;

            update(deltaTime);
            render(ctx);

            game.animationId = requestAnimationFrame(gameLoop);
        };

        // Update function
        const update = (deltaTime) => {
            // Update beat engine
            game.beatEngine.update();

            // Update player
            game.player.update(deltaTime, game.inputManager);

            // Record player actions for echo
            game.echoRecorder.recordFrame({
                x: game.player.x,
                y: game.player.y,
                vx: game.player.vx,
                vy: game.player.vy,
                shooting: game.player.shooting,
                charging: game.player.charging,
                facingRight: game.player.facingRight
            });

            // Update echo
            game.echo.update(game.echoRecorder);

            // Player shooting
            if (game.player.shooting && game.player.shootCooldown <= 0) {
                const vx = game.player.facingRight ? 400 : -400;
                game.projectiles.push(new Projectile(
                    game.player.x + (game.player.facingRight ? game.player.width : 0),
                    game.player.y + game.player.height / 2,
                    vx,
                    0,
                    'player'
                ));
            }

            // Echo shooting
            if (game.echo.isActive() && game.echo.shooting) {
                const vx = game.echo.facingRight ? 400 : -400;
                game.projectiles.push(new Projectile(
                    game.echo.x + (game.echo.facingRight ? game.echo.width : 0),
                    game.echo.y + game.echo.height / 2,
                    vx,
                    0,
                    'echo'
                ));
            }

            // Vibe Pulse release
            if (game.player.releasePulse()) {
                game.vibePulses.push(new VibePulse(
                    game.player.x + game.player.width / 2,
                    game.player.y + game.player.height / 2
                ));
                game.screenShake.shake(15, 0.3);
                game.particleSystem.createExplosion(
                    game.player.x + game.player.width / 2,
                    game.player.y + game.player.height / 2,
                    '#ffffff',
                    40
                );
            }

            // Update enemies
            game.enemies.forEach(enemy => enemy.update(deltaTime));

            // Update projectiles
            game.projectiles.forEach(p => p.update(deltaTime));
            game.projectiles = game.projectiles.filter(p => p.isActive());

            // Update vibe pulses
            game.vibePulses.forEach(p => p.update(deltaTime));
            game.vibePulses = game.vibePulses.filter(p => p.isActive());

            // Update XP orbs
            game.xpOrbs.forEach(orb => orb.update(deltaTime));
            game.xpOrbs = game.xpOrbs.filter(orb => orb.isActive());

            // Update health packs
            game.healthPacks.forEach(pack => pack.update(deltaTime));
            game.healthPacks = game.healthPacks.filter(pack => pack.isActive());

            // Collision detection
            handleCollisions();

            // Update level manager
            const newEnemies = game.levelManager.update(deltaTime);
            game.enemies.push(...newEnemies);

            // Check wave completion
            if (game.levelManager.isWaveComplete()) {
                if (currentWave < 3) {
                    nextWave();
                    game.levelManager.startWave(currentWave + 1, game.beatEngine);
                } else if (!game.gameEnded) {
                    // Victory!
                    game.gameEnded = true;
                    setFinalScore(game.player.score);
                    setGameState('victory');
                }
            }

            // Check game over
            if (game.player && game.player.isDead() && !game.gameEnded) {
                console.log('Player died - health:', game.player.health);
                game.gameEnded = true;
                setFinalScore(game.player.score);
                setGameState('gameover');
            }

            // Update effects
            game.particleSystem.update(deltaTime);
            game.screenShake.update(deltaTime);

            // Update input (clear pressed/released states)
            game.inputManager.update();

            // Background scroll
            game.bgOffset += deltaTime * 50;
            if (game.bgOffset > CANVAS_HEIGHT) game.bgOffset = 0;
        };

        // Collision handling
        const handleCollisions = () => {
            // Player projectiles vs enemies
            game.projectiles.forEach(proj => {
                if (proj.owner === 'player' || proj.owner === 'echo') {
                    game.enemies.forEach(enemy => {
                        if (Collision.checkCircleAABB(proj.getBounds(), enemy.getBounds())) {
                            enemy.takeDamage(proj.damage);
                            proj.deactivate();

                            if (enemy.isDead()) {
                                game.player.addScore(5);
                                game.particleSystem.createExplosion(enemy.x, enemy.y, '#ff00ff');
                                const orbs = game.levelManager.createXPOrbs(enemy.x, enemy.y, enemy.xpDrop);
                                game.xpOrbs.push(...orbs);
                                const healthPacks = game.levelManager.createHealthPacks(enemy.x, enemy.y);
                                game.healthPacks.push(...healthPacks);
                                game.levelManager.removeEnemy(enemy);
                            }
                        }
                    });
                }
            });

            // Enemy projectiles vs player
            game.projectiles.forEach(proj => {
                if (proj.owner === 'enemy') {
                    if (Collision.checkCircleAABB(proj.getBounds(), game.player.getBounds())) {
                        game.player.takeDamage(proj.damage);
                        proj.deactivate();
                        game.particleSystem.createExplosion(proj.x, proj.y, '#ff0000', 10);
                    }
                }
            });

            // Enemies vs player (contact damage)
            game.enemies.forEach(enemy => {
                if (Collision.checkAABB(enemy.getBounds(), game.player.getBounds())) {
                    game.player.takeDamage(enemy.damage * 0.016); // Per frame damage
                }
            });

            // Vibe Pulse vs enemies and projectiles
            game.vibePulses.forEach(pulse => {
                game.enemies.forEach(enemy => {
                    if (!pulse.hasHit(enemy)) {
                        const dx = enemy.x - pulse.x;
                        const dy = enemy.y - pulse.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);

                        if (dist < pulse.radius) {
                            enemy.takeDamage(pulse.damage);
                            pulse.markHit(enemy);

                            if (enemy.isDead()) {
                                game.player.addScore(5);
                                game.particleSystem.createExplosion(enemy.x, enemy.y, '#ff00ff');
                                const orbs = game.levelManager.createXPOrbs(enemy.x, enemy.y, enemy.xpDrop);
                                game.xpOrbs.push(...orbs);
                                const healthPacks = game.levelManager.createHealthPacks(enemy.x, enemy.y);
                                game.healthPacks.push(...healthPacks);
                                game.levelManager.removeEnemy(enemy);
                            }
                        }
                    }
                });

                // Destroy enemy projectiles
                game.projectiles.forEach(proj => {
                    if (proj.owner === 'enemy') {
                        const dx = proj.x - pulse.x;
                        const dy = proj.y - pulse.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);

                        if (dist < pulse.radius) {
                            proj.deactivate();
                            game.particleSystem.createExplosion(proj.x, proj.y, '#00ffff', 5);
                        }
                    }
                });
            });

            // XP orbs vs player
            game.xpOrbs.forEach(orb => {
                const dx = orb.x - (game.player.x + game.player.width / 2);
                const dy = orb.y - (game.player.y + game.player.height / 2);
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 30) {
                    const xp = orb.collect();
                    game.player.addXP(xp);
                    game.particleSystem.createSparkle(orb.x, orb.y);
                }
            });

            // Health packs vs player
            game.healthPacks.forEach(pack => {
                const dx = pack.x - (game.player.x + game.player.width / 2);
                const dy = pack.y - (game.player.y + game.player.height / 2);
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 30) {
                    const healAmount = pack.collect();
                    game.player.heal(healAmount);
                    game.particleSystem.createExplosion(pack.x, pack.y, '#00ff00', 15);
                }
            });

            // Remove dead enemies
            game.enemies = game.enemies.filter(e => !e.isDead());
        };

        // Render function
        const render = (ctx) => {
            const shake = game.screenShake.getOffset();

            ctx.save();
            ctx.translate(shake.x, shake.y);

            // Background
            if (game.images.gradient) {
                ctx.drawImage(game.images.gradient, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
            }

            // Grid background (parallax)
            if (game.images.grid) {
                ctx.globalAlpha = 0.3;
                ctx.drawImage(game.images.grid, 0, -game.bgOffset, CANVAS_WIDTH, CANVAS_HEIGHT);
                ctx.drawImage(game.images.grid, 0, CANVAS_HEIGHT - game.bgOffset, CANVAS_WIDTH, CANVAS_HEIGHT);
                ctx.globalAlpha = 1;
            }

            // Beat flash
            if (game.beatEngine.isOnBeat(0.05)) {
                ctx.fillStyle = 'rgba(0, 255, 255, 0.1)';
                ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
            }

            // Render XP orbs
            game.xpOrbs.forEach(orb => {
                if (game.images.xpOrb) {
                    const bounds = orb.getBounds();
                    ctx.drawImage(game.images.xpOrb, bounds.x - 12, bounds.y - 12, 24, 24);
                }
            });

            // Render health packs
            game.healthPacks.forEach(pack => {
                if (game.images.healthPack) {
                    const bounds = pack.getBounds();
                    ctx.drawImage(game.images.healthPack, bounds.x - 12, bounds.y - 12, 24, 24);
                }
            });

            // Render enemies
            game.enemies.forEach(enemy => {
                const img = game.images[enemy.type];
                if (img) {
                    ctx.drawImage(img, enemy.x, enemy.y, enemy.width, enemy.height);

                    // Health bar
                    const healthPercent = enemy.health / enemy.maxHealth;
                    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
                    ctx.fillRect(enemy.x, enemy.y - 10, enemy.width, 5);
                    ctx.fillStyle = healthPercent > 0.3 ? '#00ff00' : '#ff0000';
                    ctx.fillRect(enemy.x, enemy.y - 10, enemy.width * healthPercent, 5);
                }
            });

            // Render player
            if (game.images.player) {
                ctx.save();
                if (!game.player.facingRight) {
                    ctx.scale(-1, 1);
                    ctx.drawImage(game.images.player, -game.player.x - game.player.width, game.player.y, game.player.width, game.player.height);
                } else {
                    ctx.drawImage(game.images.player, game.player.x, game.player.y, game.player.width, game.player.height);
                }
                ctx.restore();
            }

            // Render echo
            if (game.echo.isActive() && game.images.echo) {
                ctx.save();
                ctx.globalAlpha = 0.4;
                if (!game.echo.facingRight) {
                    ctx.scale(-1, 1);
                    ctx.drawImage(game.images.echo, -game.echo.x - game.echo.width, game.echo.y, game.echo.width, game.echo.height);
                } else {
                    ctx.drawImage(game.images.echo, game.echo.x, game.echo.y, game.echo.width, game.echo.height);
                }
                ctx.restore();

                // Echo trail
                game.particleSystem.createTrail(game.echo.x + game.echo.width / 2, game.echo.y + game.echo.height / 2);
            }

            // Render projectiles
            game.projectiles.forEach(proj => {
                if (game.images.projectile) {
                    ctx.save();

                    // Tint enemy projectiles red
                    if (proj.owner === 'enemy') {
                        ctx.globalCompositeOperation = 'multiply';
                        ctx.fillStyle = '#ff0000';
                        ctx.fillRect(proj.x - 8, proj.y - 8, 16, 16);
                        ctx.globalCompositeOperation = 'lighter';
                        ctx.drawImage(game.images.projectile, proj.x - 8, proj.y - 8, 16, 16);
                    } else {
                        // Player and echo projectiles - normal cyan color
                        ctx.drawImage(game.images.projectile, proj.x - 8, proj.y - 8, 16, 16);
                    }

                    ctx.restore();
                }
            });

            // Render vibe pulses
            game.vibePulses.forEach(pulse => {
                ctx.save();
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 3;
                ctx.shadowBlur = 20;
                ctx.shadowColor = '#ffffff';
                ctx.beginPath();
                ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            });

            // Render particles
            game.particleSystem.render(ctx);

            ctx.restore();
        };

        initGame();

        return () => {
            console.log('CanvasRenderer: Cleaning up...');
            if (game.animationId) {
                cancelAnimationFrame(game.animationId);
            }
            if (game.inputManager) {
                game.inputManager.cleanup();
            }
            if (game.beatEngine) {
                game.beatEngine.stop();
            }
            console.log('CanvasRenderer: Cleanup complete');
        };
    }, []);

    const player = gameStateRef.current.player;

    return (
        <div className="canvas-container">
            <canvas
                ref={canvasRef}
                width={CANVAS_WIDTH}
                height={CANVAS_HEIGHT}
            />

            {/* HUD */}
            {player && (
                <div className="hud">
                    <HealthBar health={player.health} maxHealth={player.maxHealth} />
                    <ChargeBar
                        chargeTime={player.chargeTime}
                        maxChargeTime={player.chargeTimeMax}
                        ready={player.pulseReady}
                    />
                    <div className="hud-item score">Score: {player.score}</div>
                    <div className="hud-item wave">Wave: {currentWave}</div>
                </div>
            )}
        </div>
    );
}

export default CanvasRenderer;
