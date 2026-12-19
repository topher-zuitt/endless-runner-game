
/* ============================================
   CUSTOMIZATION AND ADJUSTMENT — JAVASCRIPT
   Modify the values below to customize
   images, positions, sizes, and gameplay.
   ============================================ */

const CONFIG = {

    /* ========================================
       A. IMAGE ASSETS
       Replace these paths with your PNG files.
       Missing images automatically use Canvas graphics.
       ======================================== */

    assets: {

        // Runner image.
        runner: "assets/runner.png",

        // First obstacle image.
        obstacle1: "assets/obstacle1.png",

        // Second obstacle image.
        obstacle2: "assets/obstacle2.png",

        // Background image.
        background: "assets/background.png",

        // First decorative image.
        doodad1: "assets/doodad1.png",

        // Second decorative image.
        doodad2: "assets/doodad2.png"

    },


    /* ========================================
       B. RUNNER
       ======================================== */

    runner: {

        // Horizontal position of the runner.
        x: 145,

        // Vertical adjustment relative to the ground.
        yOffset: 0,

        // Maximum displayed image width.
        maxWidth: 70,

        // Maximum displayed image height.
        maxHeight: 92,

        // Horizontal image adjustment.
        imageOffsetX: 0,

        // Vertical image adjustment.
        imageOffsetY: 30,

        // Upward jumping force.
        jumpStrength: 650,

        // Downward gravity.
        gravity: 1750,

        // Horizontal collision padding.
        hitboxPaddingX: 9,

        // Vertical collision padding.
        hitboxPaddingY: 7

    },


    /* ========================================
       C. OBSTACLE 1
       ======================================== */

    obstacle1: {

        // Maximum displayed image width.
        maxWidth: 120,

        // Maximum displayed image height.
        maxHeight: 68,

        // Horizontal image adjustment.
        imageOffsetX: 0,

        // Vertical image adjustment.
        imageOffsetY: 30,

        // Vertical ground adjustment.
        groundOffset: 0,

        // Horizontal collision padding.
        hitboxPaddingX: 13,

        // Vertical collision padding.
        hitboxPaddingY: 9

    },


    /* ========================================
       D. OBSTACLE 2
       ======================================== */

    obstacle2: {

        // Maximum displayed image width.
        maxWidth: 165,

        // Maximum displayed image height.
        maxHeight: 90,

        // Horizontal image adjustment.
        imageOffsetX: 0,

        // Vertical image adjustment.
        imageOffsetY: 30,

        // Vertical ground adjustment.
        groundOffset: 0,

        // Horizontal collision padding.
        hitboxPaddingX: 50,

        // Vertical collision padding.
        hitboxPaddingY: 12

    },


    /* ========================================
       E. BACKGROUND
       ======================================== */

    background: {

        // Horizontal image adjustment.
        offsetX: 0,

        // Vertical image adjustment.
        offsetY: 0,

        // Background image scaling multiplier.
        scale: 1,

        // Background horizontal scrolling speed.
        scrollSpeed: 22,

        // Fallback background color.
        fallbackColor: "#A9DDF7",

        // Image vertical alignment.
        // Available: "top", "center", "bottom".
        alignment: "center"

    },


    /* ========================================
       F. DOODAD 1
       City smoke and pollution.
       ======================================== */

    doodad1: {

        // Initial horizontal position.
        x: 0,

        // Initial vertical position.
        y: 90,

        // Maximum displayed width.
        maxWidth: 130,

        // Maximum displayed height.
        maxHeight: 75,

        // Horizontal image adjustment.
        imageOffsetX: 0,

        // Vertical image adjustment.
        imageOffsetY: 0,

        // Repeat smoke scenery.
        repeat: true,

        // Horizontal spacing between instances.
        spacing: 250,

        // Independent scrolling speed.
        scrollSpeed: 32

    },


    /* ========================================
       G. DOODAD 2
       Traffic lights with red lights ON.
       ======================================== */

    doodad2: {

        // Initial horizontal position.
        x: 100,

        // Initial vertical position.
        y: 190,

        // Maximum displayed width.
        maxWidth: 75,

        // Maximum displayed height.
        maxHeight: 175,

        // Horizontal image adjustment.
        imageOffsetX: 0,

        // Vertical image adjustment.
        imageOffsetY: 0,

        // Repeat traffic lights.
        repeat: true,

        // Horizontal spacing between instances.
        spacing: 570,

        // Independent scrolling speed.
        scrollSpeed: 85

    },


    /* ========================================
       H. GAMEPLAY
       ======================================== */

    gameplay: {

        // Initial obstacle movement speed.
        startingSpeed: 330,

        // Maximum obstacle movement speed.
        maxSpeed: 650,

        // Speed increase per second.
        difficultyIncrease: 9,

        // Minimum obstacle spacing.
        minObstacleSpacing: 360,

        // Maximum obstacle spacing.
        maxObstacleSpacing: 540

    },


    /* ========================================
       I. DEBUG — HITBOX VISUALIZATION
       ======================================== */

    debug: {

        // Enable or disable collision outlines.
        showHitboxes: false,

        // Runner hitbox outline color.
        runnerHitboxColor: "#00FF00",

        // Obstacle hitbox outline color.
        obstacleHitboxColor: "#FF0000",

        // Hitbox outline thickness.
        hitboxLineWidth: 2

    }

};


/* ============================================
   END OF CUSTOMIZATION AND ADJUSTMENT
   GAME LOGIC BELOW
   ============================================ */


/* ============================================
   1. HTML ELEMENTS AND CANVAS
   ============================================ */

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreDisplay = document.getElementById("scoreDisplay");
const highScoreDisplay = document.getElementById("highScoreDisplay");

const gameOverlay = document.getElementById("gameOverlay");
const overlayTitle = document.getElementById("overlayTitle");
const overlayMessage = document.getElementById("overlayMessage");

const startButton = document.getElementById("startButton");
const assetStatus = document.getElementById("assetStatus");

const gameTitle = document.getElementById("gameTitle");
const gameDescription = document.getElementById("gameDescription");
const gameInstructions = document.getElementById("gameInstructions");


/* ============================================
   2. BASIC GAME SETTINGS
   ============================================ */

// Logical Canvas dimensions.
const GAME_WIDTH = 960;
const GAME_HEIGHT = 450;

// Ground position.
const GROUND_Y = 382;

// Local storage key.
const HIGH_SCORE_KEY = "filipinoEmployeeRunnerHighScore";

// Button labels are read directly from HTML.
const START_TEXT =
    startButton.dataset.startText || startButton.textContent.trim();

const RESTART_TEXT =
    startButton.dataset.restartText || START_TEXT;

// Check required HTML elements.
const requiredElements = [
    canvas,
    ctx,
    scoreDisplay,
    highScoreDisplay,
    gameOverlay,
    overlayTitle,
    overlayMessage,
    startButton,
    assetStatus,
    gameTitle,
    gameDescription,
    gameInstructions
];

if (requiredElements.some(element => !element)) {
    throw new Error(
        "A required HTML element is missing. Check the HTML element IDs."
    );
}

if (canvas.width !== GAME_WIDTH || canvas.height !== GAME_HEIGHT) {
    throw new Error("The gameCanvas must have a logical resolution of 960 x 450.");
}


/* ============================================
   3. FALLBACK GRAPHIC DIMENSIONS
   ============================================ */

// These dimensions are used when PNG images are unavailable.

const FALLBACK_SIZES = {

    runner: {
        width: 64,
        height: 88
    },

    obstacle1: {
        width: 120,
        height: 62
    },

    obstacle2: {
        width: 170,
        height: 88
    },

    background: {
        width: 960,
        height: 450
    },

    doodad1: {
        width: 120,
        height: 65
    },

    doodad2: {
        width: 70,
        height: 170
    }

};


/* ============================================
   4. LOAD IMAGE ASSETS
   ============================================ */

// Every asset has its own independent image.

const assetImages = {

    runner: new Image(),
    obstacle1: new Image(),
    obstacle2: new Image(),
    background: new Image(),
    doodad1: new Image(),
    doodad2: new Image()

};

// Track image loading.
let loadedAssets = 0;
let failedAssets = 0;
let completedAssets = 0;

const TOTAL_ASSETS = 6;

function updateAssetStatus() {

    if (completedAssets < TOTAL_ASSETS) {

        assetStatus.textContent =
            `Loading game assets: ${completedAssets}/${TOTAL_ASSETS}`;

        return;
    }

    if (failedAssets === 0) {

        assetStatus.textContent =
            "All PNG assets loaded successfully!";

    } else {

        assetStatus.textContent =
            `Game ready! ${loadedAssets} PNG assets loaded. ` +
            "Missing assets are using Canvas graphics.";

    }

}

// Load all six images.
function loadAssets() {

    for (const assetName of Object.keys(assetImages)) {

        const image = assetImages[assetName];

        image.onload = function () {

            loadedAssets++;
            completedAssets++;

            updateAssetStatus();

        };

        image.onerror = function () {

            failedAssets++;
            completedAssets++;

            updateAssetStatus();

        };

        image.src = CONFIG.assets[assetName];

    }

}


/* ============================================
   5. GAME STATE
   ============================================ */

let gameState = "ready";

let score = 0;
let highScore = 0;

let gameSpeed = CONFIG.gameplay.startingSpeed;

let animationFrameId = null;
let previousTime = 0;

let backgroundScroll = 0;

let doodad1Scroll = 0;
let doodad2Scroll = 0;

// Current objects in the game.
let obstacles = [];

// Random spacing for the next obstacle.
let nextObstacleSpacing = 0;

// Runner information.
const runner = {

    x: CONFIG.runner.x,

    y: GROUND_Y + CONFIG.runner.yOffset,

    velocityY: 0,

    onGround: true,

    animationTime: 0

};


/* ============================================
   6. HIGH SCORE STORAGE
   ============================================ */

function loadHighScore() {

    try {

        const savedScore = localStorage.getItem(HIGH_SCORE_KEY);

        if (savedScore !== null) {

            const parsedScore = Number(savedScore);

            if (Number.isFinite(parsedScore) && parsedScore >= 0) {
                highScore = parsedScore;
            }

        }

    } catch (error) {

        console.warn("High score storage is unavailable.");

    }

    updateScoreDisplay();

}

function saveHighScore() {

    try {

        localStorage.setItem(
            HIGH_SCORE_KEY,
            String(highScore)
        );

    } catch (error) {

        console.warn("Unable to save the high score.");

    }

}

// Format scores consistently.
function formatScore(value) {

    return Math.floor(value).toLocaleString();

}

// Update both scoreboard displays.
function updateScoreDisplay() {

    scoreDisplay.textContent = formatScore(score);

    highScoreDisplay.textContent = formatScore(highScore);

}


/* ============================================
   7. IMAGE DIMENSION AND RESIZING FUNCTIONS
   ============================================ */

// Determine the original dimensions of an asset.
function getSourceDimensions(assetName) {

    const image = assetImages[assetName];

    if (
        image &&
        image.complete &&
        image.naturalWidth > 0 &&
        image.naturalHeight > 0
    ) {

        return {
            width: image.naturalWidth,
            height: image.naturalHeight
        };

    }

    return FALLBACK_SIZES[assetName];

}

// Fit an image inside its maximum dimensions.
// The original aspect ratio is always preserved.
function fitImage(assetName, maxWidth, maxHeight) {

    const source = getSourceDimensions(assetName);

    const ratio = Math.min(
        maxWidth / source.width,
        maxHeight / source.height
    );

    return {

        width: source.width * ratio,

        height: source.height * ratio

    };

}

// Calculate bottom-center anchored object positions.
function getObjectLayout(assetName, anchorX, anchorY, settings) {

    const dimensions = fitImage(
        assetName,
        settings.maxWidth,
        settings.maxHeight
    );

    return {

        x:
            anchorX -
            dimensions.width / 2 +
            settings.imageOffsetX,

        y:
            anchorY -
            dimensions.height +
            settings.imageOffsetY,

        width: dimensions.width,

        height: dimensions.height

    };

}

// Calculate top-left anchored decorative positions.
function getDoodadLayout(assetName, x, y, settings) {

    const dimensions = fitImage(
        assetName,
        settings.maxWidth,
        settings.maxHeight
    );

    return {

        x: x + settings.imageOffsetX,

        y: y + settings.imageOffsetY,

        width: dimensions.width,

        height: dimensions.height

    };

}


/* ============================================
   8. REUSABLE COLLISION HITBOX FUNCTIONS
   ============================================ */

// Generate the exact rectangle used for collision detection.
function getHitbox(layout, paddingX, paddingY) {

    const safePaddingX = Math.max(
        0,
        Math.min(paddingX, layout.width / 2 - 0.5)
    );

    const safePaddingY = Math.max(
        0,
        Math.min(paddingY, layout.height / 2 - 0.5)
    );

    return {

        x: layout.x + safePaddingX,

        y: layout.y + safePaddingY,

        width: layout.width - safePaddingX * 2,

        height: layout.height - safePaddingY * 2

    };

}

// Runner collision rectangle.
function getRunnerHitbox() {

    const layout = getObjectLayout(
        "runner",
        runner.x,
        runner.y,
        CONFIG.runner
    );

    return getHitbox(
        layout,
        CONFIG.runner.hitboxPaddingX,
        CONFIG.runner.hitboxPaddingY
    );

}

// Obstacle collision rectangle.
function getObstacleHitbox(obstacle) {

    const settings = CONFIG[obstacle.type];

    const layout = getObjectLayout(
        obstacle.type,
        obstacle.x,
        GROUND_Y + settings.groundOffset,
        settings
    );

    return getHitbox(
        layout,
        settings.hitboxPaddingX,
        settings.hitboxPaddingY
    );

}

// Rectangle collision detection.
function rectanglesOverlap(a, b) {

    return (

        a.x < b.x + b.width &&

        a.x + a.width > b.x &&

        a.y < b.y + b.height &&

        a.y + a.height > b.y

    );

}


/* ============================================
   9. FALLBACK DRAWING HELPERS
   ============================================ */

// Draw a rounded rectangle using basic Canvas commands.
function drawRoundedRect(x, y, width, height, radius) {

    const r = Math.min(
        radius,
        width / 2,
        height / 2
    );

    ctx.beginPath();

    ctx.moveTo(x + r, y);

    ctx.lineTo(x + width - r, y);

    ctx.quadraticCurveTo(
        x + width,
        y,
        x + width,
        y + r
    );

    ctx.lineTo(x + width, y + height - r);

    ctx.quadraticCurveTo(
        x + width,
        y + height,
        x + width - r,
        y + height
    );

    ctx.lineTo(x + r, y + height);

    ctx.quadraticCurveTo(
        x,
        y + height,
        x,
        y + height - r
    );

    ctx.lineTo(x, y + r);

    ctx.quadraticCurveTo(
        x,
        y,
        x + r,
        y
    );

    ctx.closePath();

}

// Draw a simple wheel.
function drawWheel(x, y, radius) {

    ctx.fillStyle = "#222222";

    ctx.beginPath();

    ctx.arc(x, y, radius, 0, Math.PI * 2);

    ctx.fill();

    ctx.fillStyle = "#B8C4CC";

    ctx.beginPath();

    ctx.arc(x, y, radius * 0.45, 0, Math.PI * 2);

    ctx.fill();

}


/* ============================================
   10. FALLBACK GRAPHIC: RUNNER
   Filipino employee character.
   ============================================ */

function drawRunnerFallback(time) {

    // Character head.
    ctx.fillStyle = "#C98959";

    ctx.beginPath();

    ctx.arc(32, 14, 10, 0, Math.PI * 2);

    ctx.fill();

    // Hair.
    ctx.fillStyle = "#29211F";

    ctx.beginPath();

    ctx.arc(32, 10, 10, Math.PI, Math.PI * 2);

    ctx.lineTo(42, 14);

    ctx.lineTo(37, 17);

    ctx.lineTo(25, 17);

    ctx.closePath();

    ctx.fill();

    // Eyes.
    ctx.fillStyle = "#222222";

    ctx.fillRect(27, 14, 2, 2);

    ctx.fillRect(35, 14, 2, 2);

    // Smile.
    ctx.strokeStyle = "#713E32";

    ctx.lineWidth = 1;

    ctx.beginPath();

    ctx.arc(32, 17, 3, 0.15, Math.PI - 0.15);

    ctx.stroke();

    // Neck.
    ctx.fillStyle = "#C98959";

    ctx.fillRect(27, 23, 10, 7);

    // Body.
    ctx.fillStyle = "#0876C9";

    drawRoundedRect(18, 27, 29, 32, 6);

    // Shirt details.
    ctx.fillStyle = "#E7F2FF";

    ctx.fillRect(28, 29, 9, 5);

    // Red tie.
    ctx.fillStyle = "#E63946";

    ctx.beginPath();

    ctx.moveTo(29, 34);

    ctx.lineTo(35, 34);

    ctx.lineTo(34, 46);

    ctx.lineTo(32, 50);

    ctx.lineTo(30, 46);

    ctx.closePath();

    ctx.fill();

    // Yellow office bag.
    ctx.fillStyle = "#F5C542";

    drawRoundedRect(2, 42, 17, 17, 4);

    ctx.strokeStyle = "#875C18";

    ctx.lineWidth = 2;

    ctx.strokeRect(6, 46, 9, 8);

    // Bag strap.
    ctx.strokeStyle = "#E8B52E";

    ctx.lineWidth = 3;

    ctx.beginPath();

    ctx.moveTo(17, 30);

    ctx.lineTo(7, 44);

    ctx.stroke();

    // Arms.
    ctx.strokeStyle = "#C98959";

    ctx.lineWidth = 6;

    const armSwing = Math.sin(time * 12) * 5;

    ctx.beginPath();

    ctx.moveTo(20, 33);

    ctx.lineTo(13, 43 + armSwing);

    ctx.stroke();

    ctx.beginPath();

    ctx.moveTo(45, 34);

    ctx.lineTo(51, 43 - armSwing);

    ctx.stroke();

    // Legs.
    const legSwing = Math.sin(time * 12) * 9;

    ctx.lineWidth = 7;

    ctx.strokeStyle = "#273C57";

    ctx.beginPath();

    ctx.moveTo(25, 57);

    ctx.lineTo(24 + legSwing, 73);

    ctx.lineTo(20 + legSwing, 82);

    ctx.stroke();

    ctx.beginPath();

    ctx.moveTo(39, 57);

    ctx.lineTo(39 - legSwing, 73);

    ctx.lineTo(43 - legSwing, 82);

    ctx.stroke();

    // Shoes.
    ctx.strokeStyle = "#202A36";

    ctx.lineWidth = 5;

    ctx.beginPath();

    ctx.moveTo(20 + legSwing, 82);

    ctx.lineTo(27 + legSwing, 82);

    ctx.stroke();

    ctx.beginPath();

    ctx.moveTo(43 - legSwing, 82);

    ctx.lineTo(49 - legSwing, 82);

    ctx.stroke();

}


/* ============================================
   11. FALLBACK GRAPHIC: OBSTACLE 1
   ============================================ */

function drawObstacle1Fallback() {

    // Vehicle body.
    ctx.fillStyle = "#E63946";

    drawRoundedRect(5, 21, 110, 34, 9);

    // Roof.
    ctx.fillStyle = "#D52E3C";

    ctx.beginPath();

    ctx.moveTo(27, 21);

    ctx.lineTo(40, 5);

    ctx.lineTo(81, 5);

    ctx.lineTo(98, 21);

    ctx.closePath();

    ctx.fill();

    // Windows.
    ctx.fillStyle = "#BFE9FF";

    ctx.fillRect(43, 10, 17, 10);

    ctx.fillRect(65, 10, 19, 10);

    // Front and rear details.
    ctx.fillStyle = "#FFF2B0";

    ctx.fillRect(106, 32, 6, 8);

    ctx.fillStyle = "#F6C3C3";

    ctx.fillRect(7, 32, 5, 8);

    // Bumpers.
    ctx.fillStyle = "#6A3434";

    ctx.fillRect(2, 50, 116, 5);

    // Wheels.
    drawWheel(27, 55, 10);

    drawWheel(91, 55, 10);

    // Door detail.
    ctx.strokeStyle = "#A82735";

    ctx.lineWidth = 2;

    ctx.strokeRect(66, 25, 23, 20);

}


/* ============================================
   12. FALLBACK GRAPHIC: OBSTACLE 2
   ============================================ */

function drawObstacle2Fallback() {

    // Main vehicle body.
    ctx.fillStyle = "#F5C542";

    drawRoundedRect(3, 10, 164, 70, 9);

    // Front windshield.
    ctx.fillStyle = "#B9E7FF";

    drawRoundedRect(128, 17, 30, 27, 4);

    // Passenger windows.
    ctx.fillStyle = "#A8DBF7";

    for (let i = 0; i < 4; i++) {

        ctx.fillRect(12 + i * 27, 19, 22, 20);

    }

    // Window dividers.
    ctx.strokeStyle = "#D89F24";

    ctx.lineWidth = 2;

    for (let i = 0; i < 4; i++) {

        ctx.strokeRect(12 + i * 27, 19, 22, 20);

    }

    // Lower red stripe.
    ctx.fillStyle = "#E63946";

    ctx.fillRect(5, 49, 158, 9);

    // Lower body.
    ctx.fillStyle = "#DFAF32";

    ctx.fillRect(5, 59, 158, 12);

    // Front bumper.
    ctx.fillStyle = "#424B57";

    ctx.fillRect(151, 68, 17, 7);

    // Wheels.
    drawWheel(34, 77, 11);

    drawWheel(132, 77, 11);

}


/* ============================================
   13. FALLBACK GRAPHIC: BACKGROUND
   ============================================ */

function drawBackgroundFallback(x, y, width, height) {

    ctx.save();

    ctx.translate(x, y);

    ctx.scale(
        width / GAME_WIDTH,
        height / GAME_HEIGHT
    );

    // Sky.
    ctx.fillStyle = CONFIG.background.fallbackColor;

    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Distant clouds.
    ctx.fillStyle = "#EAF7FF";

    for (let i = 0; i < 4; i++) {

        const cloudX = 95 + i * 255;

        ctx.beginPath();

        ctx.arc(cloudX, 70, 22, 0, Math.PI * 2);

        ctx.arc(cloudX + 24, 65, 27, 0, Math.PI * 2);

        ctx.arc(cloudX + 50, 72, 19, 0, Math.PI * 2);

        ctx.fill();

    }

    // City buildings.
    const buildingColors = [
        "#8CA7BC",
        "#668AA6",
        "#A4B9C8",
        "#597D99",
        "#91AFC1"
    ];

    const buildingWidths = [90, 105, 85, 100, 90, 110, 85, 70];

    const buildingHeights = [170, 215, 150, 195, 175, 225, 165, 185];

    let buildingX = 0;

    for (let i = 0; i < buildingWidths.length; i++) {

        const buildingWidth = buildingWidths[i];

        const buildingHeight = buildingHeights[i];

        const buildingY = 355 - buildingHeight;

        ctx.fillStyle = buildingColors[i % buildingColors.length];

        ctx.fillRect(
            buildingX,
            buildingY,
            buildingWidth,
            buildingHeight
        );

        // Building roof detail.
        ctx.fillStyle = "#405D76";

        ctx.fillRect(
            buildingX,
            buildingY,
            buildingWidth,
            6
        );

        // Windows.
        ctx.fillStyle = "#F8D987";

        for (
            let windowX = buildingX + 12;
            windowX < buildingX + buildingWidth - 8;
            windowX += 24
        ) {

            for (
                let windowY = buildingY + 20;
                windowY < 340;
                windowY += 30
            ) {

                ctx.fillRect(windowX, windowY, 10, 13);

            }

        }

        buildingX += buildingWidth + 10;

    }

    // Distant road background.
    ctx.fillStyle = "#505B68";

    ctx.fillRect(0, 355, GAME_WIDTH, 95);

    // Road shoulder.
    ctx.fillStyle = "#B6A17C";

    ctx.fillRect(0, 355, GAME_WIDTH, 10);

    // Road lane markings.
    ctx.fillStyle = "#F5C542";

    for (let i = 0; i < GAME_WIDTH; i += 120) {

        ctx.fillRect(i, 420, 65, 5);

    }

    // Distant vehicles.
    for (let i = 0; i < 3; i++) {

        const vehicleX = 160 + i * 310;

        ctx.fillStyle = i % 2 === 0 ? "#D94B4B" : "#3479B7";

        drawRoundedRect(
            vehicleX,
            333,
            75,
            20,
            5
        );

        ctx.fillStyle = "#C9E8F8";

        ctx.fillRect(vehicleX + 12, 336, 20, 8);

        ctx.fillRect(vehicleX + 39, 336, 22, 8);

    }

    ctx.restore();

}


/* ============================================
   14. FALLBACK GRAPHIC: DOODAD 1
   Smoke and pollution.
   ============================================ */

function drawDoodad1Fallback() {

    // Main smoke cloud.
    ctx.fillStyle = "#87939C";

    ctx.beginPath();

    ctx.arc(27, 39, 20, 0, Math.PI * 2);

    ctx.arc(52, 27, 25, 0, Math.PI * 2);

    ctx.arc(79, 37, 23, 0, Math.PI * 2);

    ctx.arc(98, 43, 17, 0, Math.PI * 2);

    ctx.fill();

    // Lighter smoke details.
    ctx.fillStyle = "#AEB8BF";

    ctx.beginPath();

    ctx.arc(46, 20, 10, 0, Math.PI * 2);

    ctx.arc(74, 19, 12, 0, Math.PI * 2);

    ctx.fill();

    // Smaller pollution details.
    ctx.fillStyle = "#697984";

    ctx.beginPath();

    ctx.arc(35, 45, 7, 0, Math.PI * 2);

    ctx.arc(83, 43, 8, 0, Math.PI * 2);

    ctx.fill();

}


/* ============================================
   15. FALLBACK GRAPHIC: DOODAD 2
   Traffic light with red light ON.
   ============================================ */

function drawDoodad2Fallback() {

    // Pole.
    ctx.fillStyle = "#505967";

    ctx.fillRect(31, 55, 8, 115);

    // Traffic light housing.
    ctx.fillStyle = "#343C49";

    drawRoundedRect(10, 3, 50, 90, 9);

    // Red light housing.
    ctx.fillStyle = "#5A2228";

    ctx.beginPath();

    ctx.arc(35, 24, 14, 0, Math.PI * 2);

    ctx.fill();

    // Red light ON.
    ctx.fillStyle = "#FF2525";

    ctx.beginPath();

    ctx.arc(35, 24, 10, 0, Math.PI * 2);

    ctx.fill();

    // Yellow light OFF.
    ctx.fillStyle = "#5D512B";

    ctx.beginPath();

    ctx.arc(35, 49, 10, 0, Math.PI * 2);

    ctx.fill();

    // Green light OFF.
    ctx.fillStyle = "#28543B";

    ctx.beginPath();

    ctx.arc(35, 74, 10, 0, Math.PI * 2);

    ctx.fill();

    // Pole base.
    ctx.fillStyle = "#424B56";

    ctx.fillRect(21, 164, 28, 6);

}


/* ============================================
   16. FALLBACK GRAPHIC RENDERING
   ============================================ */

// Render a fallback graphic using the same dimensions
// and positions used by the PNG replacement system.
function drawFallbackGraphic(assetName, x, y, width, height, time) {

    ctx.save();

    ctx.translate(x, y);

    ctx.scale(
        width / FALLBACK_SIZES[assetName].width,
        height / FALLBACK_SIZES[assetName].height
    );

    switch (assetName) {

        case "runner":

            drawRunnerFallback(time);

            break;

        case "obstacle1":

            drawObstacle1Fallback();

            break;

        case "obstacle2":

            drawObstacle2Fallback();

            break;

        case "doodad1":

            drawDoodad1Fallback();

            break;

        case "doodad2":

            drawDoodad2Fallback();

            break;

    }

    ctx.restore();

}


/* ============================================
   17. REUSABLE ASSET RENDERING
   ============================================ */

// Automatically use a PNG or its Canvas fallback.
function drawAsset(assetName, x, y, width, height, time = 0) {

    const image = assetImages[assetName];

    if (
        image &&
        image.complete &&
        image.naturalWidth > 0
    ) {

        ctx.drawImage(
            image,
            x,
            y,
            width,
            height
        );

    } else {

        drawFallbackGraphic(
            assetName,
            x,
            y,
            width,
            height,
            time
        );

    }

}


/* ============================================
   18. BACKGROUND RENDERING
   ============================================ */

function drawBackground() {

    const image = assetImages.background;

    // Always fill the entire Canvas first.
    ctx.fillStyle = CONFIG.background.fallbackColor;

    ctx.fillRect(
        0,
        0,
        GAME_WIDTH,
        GAME_HEIGHT
    );

    let tileWidth;
    let tileHeight;
    let drawY;

    if (
        image.complete &&
        image.naturalWidth > 0
    ) {

        // Cover-style scaling without distortion.
        const coverScale = Math.max(
            GAME_WIDTH / image.naturalWidth,
            GAME_HEIGHT / image.naturalHeight
        );

        const scale = coverScale * CONFIG.background.scale;

        tileWidth = image.naturalWidth * scale;

        tileHeight = image.naturalHeight * scale;

        if (CONFIG.background.alignment === "top") {

            drawY = CONFIG.background.offsetY;

        } else if (CONFIG.background.alignment === "bottom") {

            drawY =
                GAME_HEIGHT -
                tileHeight +
                CONFIG.background.offsetY;

        } else {

            drawY =
                (GAME_HEIGHT - tileHeight) / 2 +
                CONFIG.background.offsetY;

        }

    } else {

        tileWidth = GAME_WIDTH * CONFIG.background.scale;

        tileHeight = GAME_HEIGHT * CONFIG.background.scale;

        drawY =
            (GAME_HEIGHT - tileHeight) / 2 +
            CONFIG.background.offsetY;

    }

    tileWidth = Math.max(1, tileWidth);

    // Horizontal wrapping without empty gaps.
    const offset = (
        backgroundScroll + CONFIG.background.offsetX
    ) % tileWidth;

    let startX = -offset;

    while (startX > 0) {

        startX -= tileWidth;

    }

    while (startX < GAME_WIDTH) {

        if (
            image.complete &&
            image.naturalWidth > 0
        ) {

            ctx.drawImage(
                image,
                startX,
                drawY,
                tileWidth,
                tileHeight
            );

        } else {

            drawBackgroundFallback(
                startX,
                drawY,
                tileWidth,
                tileHeight
            );

        }

        startX += tileWidth;

    }

}


/* ============================================
   19. DOODAD RENDERING
   ============================================ */

// Draw one decorative instance.
function drawDoodadInstance(assetName, x, y, settings, time) {

    const layout = getDoodadLayout(
        assetName,
        x,
        y,
        settings
    );

    drawAsset(
        assetName,
        layout.x,
        layout.y,
        layout.width,
        layout.height,
        time
    );

}

// Independently manage each decorative layer.
function drawDoodad(assetName, settings, scrollOffset, time) {

    const dimensions = fitImage(
        assetName,
        settings.maxWidth,
        settings.maxHeight
    );

    const step = Math.max(
        1,
        dimensions.width + settings.spacing
    );

    if (!settings.repeat) {

        drawDoodadInstance(
            assetName,
            settings.x - scrollOffset,
            settings.y,
            settings,
            time
        );

        return;

    }

    // Find the first instance that can cover the left edge.
    const offset = scrollOffset % step;

    let startX = settings.x - offset;

    while (startX > 0) {

        startX -= step;

    }

    // Draw enough instances to cover the entire Canvas.
    while (startX < GAME_WIDTH) {

        drawDoodadInstance(
            assetName,
            startX,
            settings.y,
            settings,
            time
        );

        startX += step;

    }

}

// Draw decorative layers behind gameplay objects.
function drawDecorations(time) {

    drawDoodad(
        "doodad1",
        CONFIG.doodad1,
        doodad1Scroll,
        time
    );

    drawDoodad(
        "doodad2",
        CONFIG.doodad2,
        doodad2Scroll,
        time
    );

}


/* ============================================
   20. RUNNER RENDERING
   ============================================ */

function drawRunner(time) {

    const layout = getObjectLayout(
        "runner",
        runner.x,
        runner.y,
        CONFIG.runner
    );

    drawAsset(
        "runner",
        layout.x,
        layout.y,
        layout.width,
        layout.height,
        time
    );

}


/* ============================================
   21. OBSTACLE CREATION
   ============================================ */

// Random number between two values.
function randomBetween(min, max) {

    return min + Math.random() * (max - min);

}

// Generate one obstacle.
function createObstacle() {

    const type = Math.random() < 0.55
        ? "obstacle1"
        : "obstacle2";

    return {

        type: type,

        x: GAME_WIDTH + randomBetween(40, 110)

    };

}

// Reset obstacle spacing.
function chooseObstacleSpacing() {

    nextObstacleSpacing = randomBetween(
        CONFIG.gameplay.minObstacleSpacing,
        CONFIG.gameplay.maxObstacleSpacing
    );

}

// Start with one obstacle.
function initializeObstacles() {

    obstacles = [];

    obstacles.push(createObstacle());

    chooseObstacleSpacing();

}


/* ============================================
   22. OBSTACLE RENDERING
   ============================================ */

function drawObstacles(time) {

    for (const obstacle of obstacles) {

        const settings = CONFIG[obstacle.type];

        const layout = getObjectLayout(
            obstacle.type,
            obstacle.x,
            GROUND_Y + settings.groundOffset,
            settings
        );

        drawAsset(
            obstacle.type,
            layout.x,
            layout.y,
            layout.width,
            layout.height,
            time
        );

    }

}


/* ============================================
   23. HITBOX VISUALIZATION
   ============================================ */

// This function only draws outlines.
// It never changes collision calculations.
function drawHitboxes() {

    if (!CONFIG.debug.showHitboxes) {

        return;

    }

    ctx.save();

    ctx.lineWidth = CONFIG.debug.hitboxLineWidth;

    // Runner hitbox.
    const runnerBox = getRunnerHitbox();

    ctx.strokeStyle = CONFIG.debug.runnerHitboxColor;

    ctx.strokeRect(
        runnerBox.x,
        runnerBox.y,
        runnerBox.width,
        runnerBox.height
    );

    // Both obstacle hitboxes.
    ctx.strokeStyle = CONFIG.debug.obstacleHitboxColor;

    for (const obstacle of obstacles) {

        const obstacleBox = getObstacleHitbox(obstacle);

        ctx.strokeRect(
            obstacleBox.x,
            obstacleBox.y,
            obstacleBox.width,
            obstacleBox.height
        );

    }

    ctx.restore();

}


/* ============================================
   24. RUNNER JUMPING
   ============================================ */

function jump() {

    if (gameState === "ready") {

        startGame();

        return;

    }

    if (gameState !== "playing") {

        return;

    }

    // Prevent double jumping.
    if (!runner.onGround) {

        return;

    }

    runner.velocityY = -CONFIG.runner.jumpStrength;

    runner.onGround = false;

}


/* ============================================
   25. RUNNER PHYSICS
   ============================================ */

function updateRunner(deltaTime) {

    if (runner.onGround) {

        return;

    }

    // Apply gravity.
    runner.velocityY += CONFIG.runner.gravity * deltaTime;

    // Apply vertical movement.
    runner.y += runner.velocityY * deltaTime;

    // Prevent falling through the ground.
    const groundPosition = GROUND_Y + CONFIG.runner.yOffset;

    if (runner.y >= groundPosition) {

        runner.y = groundPosition;

        runner.velocityY = 0;

        runner.onGround = true;

    }

}


/* ============================================
   26. OBSTACLE MOVEMENT
   ============================================ */

function updateObstacles(deltaTime) {

    // Move all obstacles from right to left.
    for (const obstacle of obstacles) {

        obstacle.x -= gameSpeed * deltaTime;

    }

    // Remove obstacles that leave the screen.
    obstacles = obstacles.filter(obstacle => {

        const settings = CONFIG[obstacle.type];

        const dimensions = fitImage(
            obstacle.type,
            settings.maxWidth,
            settings.maxHeight
        );

        return obstacle.x + dimensions.width > -50;

    });

    // Generate another obstacle after a randomized gap.
    if (obstacles.length === 0) {

        obstacles.push(createObstacle());

        chooseObstacleSpacing();

        return;

    }

    const lastObstacle = obstacles[obstacles.length - 1];

    const settings = CONFIG[lastObstacle.type];

    const dimensions = fitImage(
        lastObstacle.type,
        settings.maxWidth,
        settings.maxHeight
    );

    const rightEdge = lastObstacle.x + dimensions.width;

    if (
        rightEdge <
        GAME_WIDTH - nextObstacleSpacing
    ) {

        obstacles.push(createObstacle());

        chooseObstacleSpacing();

    }

}


/* ============================================
   27. COLLISION DETECTION
   ============================================ */

function checkCollisions() {

    const runnerBox = getRunnerHitbox();

    for (const obstacle of obstacles) {

        const obstacleBox = getObstacleHitbox(obstacle);

        if (rectanglesOverlap(runnerBox, obstacleBox)) {

            endGame();

            return;

        }

    }

}


/* ============================================
   28. SCORE AND DIFFICULTY
   ============================================ */

function updateScore(deltaTime) {

    // Score increases with distance traveled.
    score += gameSpeed * deltaTime * 0.05;

    if (score > highScore) {

        highScore = score;

        saveHighScore();

    }

    updateScoreDisplay();

}

function updateDifficulty(deltaTime) {

    gameSpeed +=
        CONFIG.gameplay.difficultyIncrease * deltaTime;

    gameSpeed = Math.min(
        gameSpeed,
        CONFIG.gameplay.maxSpeed
    );

}


/* ============================================
   29. BACKGROUND AND DOODAD MOVEMENT
   ============================================ */

function updateScenery(deltaTime) {

    backgroundScroll +=
        CONFIG.background.scrollSpeed * deltaTime;

    const backgroundImage = assetImages.background;

    let backgroundTileWidth = GAME_WIDTH;

    if (
        backgroundImage.complete &&
        backgroundImage.naturalWidth > 0
    ) {

        const coverScale = Math.max(
            GAME_WIDTH / backgroundImage.naturalWidth,
            GAME_HEIGHT / backgroundImage.naturalHeight
        );

        backgroundTileWidth =
            backgroundImage.naturalWidth *
            coverScale *
            CONFIG.background.scale;

    } else {

        backgroundTileWidth *= CONFIG.background.scale;

    }

    backgroundScroll %= Math.max(1, backgroundTileWidth);

    // Doodad 1 moves independently.
    doodad1Scroll +=
        CONFIG.doodad1.scrollSpeed * deltaTime;

    // Doodad 2 moves independently.
    doodad2Scroll +=
        CONFIG.doodad2.scrollSpeed * deltaTime;

}


/* ============================================
   30. COMPLETE GAME UPDATE
   ============================================ */

function updateGame(deltaTime) {

    if (gameState !== "playing") {

        return;

    }

    // Increase difficulty.
    updateDifficulty(deltaTime);

    // Update character physics.
    updateRunner(deltaTime);

    // Update obstacle positions.
    updateObstacles(deltaTime);

    // Update scrolling scenery.
    updateScenery(deltaTime);

    // Update score.
    updateScore(deltaTime);

    // Check for collisions.
    checkCollisions();

}


/* ============================================
   31. COMPLETE GAME RENDERING
   ============================================ */

function renderGame(time) {

    ctx.clearRect(
        0,
        0,
        GAME_WIDTH,
        GAME_HEIGHT
    );

    // 1. Background.
    drawBackground();

    // 2. Decorative layers.
    drawDecorations(time);

    // 3. Obstacles.
    drawObstacles(time);

    // 4. Runner.
    drawRunner(time);

    // 5. Debug hitboxes.
    drawHitboxes();

}


/* ============================================
   32. START GAME
   ============================================ */

function startGame() {

    if (gameState === "playing") {

        return;

    }

    // Reset game state.
    gameState = "playing";

    score = 0;

    gameSpeed = CONFIG.gameplay.startingSpeed;

    // Reset runner.
    runner.x = CONFIG.runner.x;

    runner.y = GROUND_Y + CONFIG.runner.yOffset;

    runner.velocityY = 0;

    runner.onGround = true;

    runner.animationTime = 0;

    // Reset obstacles.
    initializeObstacles();

    // Reset scenery movement.
    backgroundScroll = 0;

    doodad1Scroll = 0;

    doodad2Scroll = 0;

    // Reset scoreboard.
    updateScoreDisplay();

    // Change button state using the HTML attribute.
    startButton.textContent = RESTART_TEXT;

    // Hide the overlay.
    gameOverlay.style.display = "none";

    // Reset frame timing.
    previousTime = 0;

}


/* ============================================
   33. GAME OVER
   ============================================ */

function endGame() {

    if (gameState !== "playing") {

        return;

    }

    gameState = "gameover";

    // Final score display.
    overlayTitle.textContent = "Game Over!";

    overlayMessage.textContent =
        `Your final score: ${formatScore(score)}. ` +
        "Traffic got the better of you! " +
        "Try again and beat your high score!";

    // Update button.
    startButton.textContent = RESTART_TEXT;

    // Display overlay.
    gameOverlay.style.display = "flex";

    // Save final high score.
    if (score > highScore) {

        highScore = score;

        saveHighScore();

    }

    updateScoreDisplay();

}


/* ============================================
   34. KEYBOARD CONTROLS
   ============================================ */

function handleKeyDown(event) {

    if (
        event.code === "Space" ||
        event.code === "ArrowUp"
    ) {

        event.preventDefault();

        if (!event.repeat) {

            jump();

        }

    }

}

window.addEventListener(
    "keydown",
    handleKeyDown
);


/* ============================================
   35. MOUSE AND TOUCH CONTROLS
   ============================================ */

// Pointer input works with mouse, touch, and stylus.
canvas.addEventListener("pointerdown", function (event) {

    event.preventDefault();

    jump();

});


/* ============================================
   36. START / RESTART BUTTON
   ============================================ */

startButton.addEventListener("click", function () {

    startGame();

});


/* ============================================
   37. MAIN ANIMATION LOOP
   ============================================ */

function gameLoop(timestamp) {

    // Calculate delta time in seconds.
    let deltaTime = 0;

    if (previousTime > 0) {

        deltaTime = (timestamp - previousTime) / 1000;

    }

    previousTime = timestamp;

    // Prevent unusually large time steps.
    deltaTime = Math.min(deltaTime, 0.05);

    // Update character animation time.
    if (gameState === "playing") {

        runner.animationTime += deltaTime;

    }

    // Update gameplay.
    updateGame(deltaTime);

    // Render everything.
    renderGame(runner.animationTime);

    // Schedule exactly one next animation frame.
    animationFrameId = requestAnimationFrame(gameLoop);

}


/* ============================================
   38. GAME INITIALIZATION
   ============================================ */

function initializeGame() {

    // Set the logical drawing resolution.
    canvas.width = GAME_WIDTH;

    canvas.height = GAME_HEIGHT;

    // Load the saved high score.
    loadHighScore();

    // Set the initial button text from HTML.
    startButton.textContent = START_TEXT;

    // Keep the initial overlay visible.
    gameOverlay.style.display = "flex";

    // Load optional PNG assets.
    loadAssets();

    // Initialize runner position.
    runner.x = CONFIG.runner.x;

    runner.y = GROUND_Y + CONFIG.runner.yOffset;

    // Initialize the first frame.
    renderGame(0);

    // Start only one animation loop.
    if (animationFrameId === null) {

        animationFrameId = requestAnimationFrame(gameLoop);

    }

}


/* ============================================
   39. RUN THE GAME
   ============================================ */

initializeGame();
