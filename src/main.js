import { loadImage } from "./assets.js";
import { setupCanvas } from "./canvas.js";
import { isColliding } from "./collision.js";
import { projects } from "./projects.js";
import { setupInput, keys, pressed } from "./input.js";
import { createPlayer, drawPlayer, updatePlayer, getFeetBox } from "./player.js";
import { loadTiledMap, lookupGid, drawTileLayer, drawObject } from "./tiled.js";

const canvasSetup = setupCanvas("canvas");
const canvas = canvasSetup.canvas;
const ctx = canvasSetup.ctx;

ctx.imageSmoothingEnabled = false;

// add ?player=penguin to the address to test with the penguin
const playerName = new URLSearchParams(window.location.search).get("player") || "veronica";
const player = createPlayer(playerName);

// Every visit shows one of the three cats
const catVariants = [
    "cozy/props/cat_bed_orange_tabby.png",
    "cozy/props/cat_bed_grey_tabby.png",
    "cozy/props/cat_bed_white_longhair.png"
];
const randomCat = loadImage(catVariants[Math.floor(Math.random() * catVariants.length)]);
const promptImage = loadImage("desktop/ui/prompt_e.png");

const desktopImage = loadImage("desktop/desktop_background.png");
const windowImage = loadImage("desktop/window_frame.png");
const sortedProjects = [...projects].sort((a, b) => a.date.localeCompare(b.date));
const projectIcons = sortedProjects.map((project) => ({
    ...project,
    image: loadImage(`desktop/icons/folder_${project.folder}.png`)
}));

const GRID_LEFT = 16; // left edge of 1st col
const GRID_TOP = 26; // just below menu bar
const CELL_WIDTH = 64; // space for 1 folder + label, side to side
const CELL_HEIGHT = 46; // space for 1 folder + label, top to bottom
const COLUMNS = 7; // 7 x 64 = 448 px

function imageFor(map, object) {
    const tile = lookupGid(map, object.gid);
    if (tile && tile.src && tile.src.endsWith("cat_bed.png") && randomCat.complete) {
        return randomCat;
    }
    return null;
}

function drawObjectLayer(map, layer) {
    let objects = layer.objects.filter((object) => object.gid && object.visible !== false);
    if (layer.draworder === "topdown") {
        objects = [...objects].sort((a, b) => a.y - b.y);
    }
    for (const object of objects) {
        drawObject(ctx, map, object, imageFor(map, object));
    }
}

function getFolderCell(i) {
    const col = i % COLUMNS;
    const row = Math.floor(i / COLUMNS);
    return {
        x: GRID_LEFT + col * CELL_WIDTH,
        y: GRID_TOP + row * CELL_HEIGHT,
        width: CELL_WIDTH,
        height: CELL_HEIGHT
    };
}

function getWindowRect() {
    const width = windowImage.width;
    const height = windowImage.height;
    return {
        x: Math.round((canvas.width - width) / 2),
        y: Math.round((canvas.height - height) / 2),
        width,
        height
    };
}

function getWindowButtons(win) {
    const box = (cx) => ({ x: win.x + cx - 4, y: win.y + 3, width: 8, height: 8 });
    return {
        close: box(9),
        minimize: box(18),
        maximize: box(27)
    };
}

function drawFolders(projectIcons) {
    for (let i = 0; i < projectIcons.length; i++) {
        const project = projectIcons[i];
        const cell = getFolderCell(i);
        ctx.drawImage(project.image, cell.x + (cell.width - project.image.width) / 2, cell.y);
        ctx.fillText(project.name, cell.x + cell.width / 2, cell.y + 29);
    }
}

function drawDesktop() {
    ctx.drawImage(desktopImage, 0, 0);

    ctx.fillStyle = "#4a3640";
    ctx.font = "8px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";

    drawFolders(projectIcons);
}

function drawProjectWindow(project) {
    const win = getWindowRect();
    ctx.drawImage(windowImage, win.x, win.y);
    ctx.fillStyle = "#4a3640";
    ctx.font = "8px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(project.name, win.x + windowImage.width / 2, win.y + 9);
}

function drawRoom(map) {
    for (const layer of map.layers) {
        if (layer.visible === false) continue;

        if (layer.type === "tilelayer") {
            drawTileLayer(ctx, map, layer);
        } else if (layer.type === "objectgroup") {
            drawObjectLayer(map, layer);
        }

        // the player walks in front of the furniture, under the lights
        if (layer.name === "furniture") {
            drawPlayer(ctx, player);
        }
    }
}

function getCollisionBoxes(map) {
    const layer = map.layers.find((layer) => layer.name === "collision");
    if (!layer) return [];
    return layer.objects.map((object) => ({
        x: object.x,
        y: object.y,
        width: object.width,
        height: object.height
    }));
}

function getInteractionZones(map) {
    const layer = map.layers.find((layer) => layer.name === "interactions");
    if (!layer) return [];
    return layer.objects.map((object) => ({
        name: object.name,
        x: object.x,
        y: object.y,
        width: object.width,
        height: object.height
    }));
}

function findZone(player, zones) {
    for (const zone of zones) {
        if (isColliding(getFeetBox(player, player.x, player.y), zone)) {
            return zone;
        }
    }
    return null;
}

function drawPrompt(player) {
    const x = Math.round(player.x + player.size / 2 - promptImage.width / 2);
    const y = Math.round(player.y - promptImage.height);
    const bob = Math.round(Math.sin(Date.now() / 250));
    ctx.drawImage(promptImage, x, y + bob);
}

function toCanvasPoint(event) {
    const rect = canvas.getBoundingClientRect(); // how big screen is in px
    const scale = Math.min(rect.width / canvas.width, rect.height / canvas.height);
    const offsetX = (rect.width - canvas.width * scale) / 2;
    const offsetY = (rect.height - canvas.height * scale) / 2;
    return {
        x: (event.clientX - rect.left - offsetX) / scale,
        y: (event.clientY - rect.top - offsetY) / scale
    };
}

function findClickedProject(point) {
    const tap = { x: point.x, y: point.y, width: 1, height: 1 };
    for (let i = 0; i < projectIcons.length; i++) {
        if (isColliding(tap, getFolderCell(i))) {
            return projectIcons[i];
        }
    }
    return null;
}

async function start() {
    const map = await loadTiledMap("cozy_room.tmj");
    const boxes = getCollisionBoxes(map);
    const zones = getInteractionZones(map);
    setupInput();

    let lastZone = null;
    let openScreen = null;

    let openProject = null;
    let maximized = false;
    
    let click = null;
    canvas.addEventListener("click", (event) => {
        click = toCanvasPoint(event);
    });

    function gameLoop() {
        if (!openScreen) {
            updatePlayer(player, keys, boxes);
        }

        const nearby = findZone(player, zones);
        if (pressed.interact && nearby && !openScreen) {
            openScreen = nearby.name;
        }
        if (pressed.close) {
            if (openProject) {
                openProject = null;
            } else {
                openScreen = null;
            }
        }

        document.body.style.backgroundColor = openScreen === "desk" ? "#d98b7f" : "#9b7570";

        pressed.interact = false;
        pressed.close = false;
        
        const name = nearby ? nearby.name : null;
        if (name !== lastZone) {
            console.log("now at: ", name);
            lastZone = name;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawRoom(map);

        if (openScreen === "desk") {
            drawDesktop();
            if (openProject) {
                drawProjectWindow(openProject);
            }
        }

        if (click && openProject) {
            const tap = { x: click.x, y: click.y, width: 1, height: 1 };
            const buttons = getWindowButtons(getWindowRect());

            if (isColliding(tap, buttons.close) || isColliding(tap, buttons.minimize)) {
                openProject = null;
            } else if (isColliding(tap, buttons.maximize)) {
                maximized = !maximized;
                console.log("maximized:", maximized);
            }
        } else if (click && openScreen === "desk" && !openProject) {
            const hit = findClickedProject(click);
            if (hit) {
                openProject = hit;
            }
        }
        click = null;

        if (nearby && !openScreen) {
            drawPrompt(player);
        }
        
        requestAnimationFrame(gameLoop);
    }

    gameLoop();
}

start();
