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
const contentBox = document.getElementById("window-content");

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

const windowBody = loadImage("desktop/ui/window_9slice.png");
const titleBar = loadImage("desktop/ui/titlebar_9slice.png");
const closeButton = loadImage("desktop/ui/btn_close.png");
const minButton = loadImage("desktop/ui/btn_min.png");
const maxButton = loadImage("desktop/ui/btn_max.png");

function canvasRectToScreen(r) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / canvas.width, rect.height / canvas.height);
    const offsetX = (rect.width - canvas.width * scale) / 2;
    const offsetY = (rect.height - canvas.height * scale) / 2;
    return {
        left: rect.left + offsetX + r.x * scale,
        top: rect.top + offsetY + r.y * scale,
        width: r.width * scale,
        height: r.height * scale,
        scale
    };
}

function getContentRect(maximized) {
    const win = getWindowRect(maximized);
    return { x: win.x + 2, y: win.y + 15, width: win.width - 4, height: win.height - 17 };
}

let shownProject = null;
let shownMaximized = false;

function updateContentBox(project, maximized) {
    if (!project) {
        contentBox.style.display = "none";
        shownProject = null;
        return;
    }

    if (project !== shownProject || maximized !== shownMaximized) {
        fillContent(project, maximized);
        shownProject = project;
        shownMaximized = maximized;
        contentBox.scrollTop = 0;
    }

    const s = canvasRectToScreen(getContentRect(maximized));
    contentBox.style.display = "block";
    contentBox.style.left = `${s.left}px`;
    contentBox.style.top = `${s.top}px`;
    contentBox.style.width = `${s.width}px`;
    contentBox.style.height = `${s.height}px`;
}


function escapeAttr(text) {
    return text.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function renderFigure(shot) {
    return `
        <figure class="shot">
            <img src="${shot.image}" alt="${escapeAttr(shot.alt || "")}" loading="lazy">
            ${shot.caption ? `<figcaption>${shot.caption}</figcaption>` : ""}
        </figure>
    `;
}

// content items are in page order: a string is a paragraph, {image} is one
// screenshot, and {row} is a group of screenshots shown side by side
function renderItem(item) {
    if (typeof item === "string") return `<p>${item}</p>`;
    if (item.row) {
        return `<div class="shot-row${item.phones ? " phones" : ""}">${item.row.map(renderFigure).join("")}</div>`;
    }
    return renderFigure(item);
}

function renderDetails(project) {
    const cover = project.cover ? renderFigure(project.cover) : "";
    return cover + (project.details || []).map((section) => `
        <h2>${section.heading}</h2>
        ${section.content.map(renderItem).join("")}
    `).join("");
}

function fillContent(project, maximized) {
    contentBox.innerHTML = `
        <p>${project.description || ""}</p>
        <p><strong>Date:</strong> ${project.date}</p>
        <p><strong>Tags:</strong> ${(project.tags || []).join(", ")}</p>
        ${project.github ? `<p><a href="${project.github}" target="_blank">GitHub</a></p>` : ""}
        ${project.devpost ? `<p><a href="${project.devpost}" target="_blank">Devpost</a></p>` : ""}
        ${project.live ? `<p><a href="${project.live}" target="_blank">Live site</a></p>` : ""}
        ${maximized ? renderDetails(project) : ""}
        ${!maximized && project.details ? `<p class="expand-hint">Expand the window to see more!</p>` : ""}
    `;
}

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

function getWindowRect(maximized) {
    if (maximized) {
        // fill screen area blow menu bar, inside laptop bezel
        return { x: 12, y: 22, width: 456, height: 190 };
    }
    const width = 220;
    const height = 140;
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

// Draws text centered on centerX with its glyph tops at `top`, snapped to whole
// pixels. Centering odd-width text lands on a half pixel and blurs pixel fonts,
// so we left-align from a rounded x instead.
function drawPixelText(text, centerX, top) {
    const m = ctx.measureText(text);
    const x = Math.round(centerX - m.width / 2);
    const y = Math.round(top + m.actualBoundingBoxAscent);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(text, x, y);
}

const LABEL_GAP = 3; // px between folder icon and its label

function drawFolders(projectIcons) {
    for (let i = 0; i < projectIcons.length; i++) {
        const project = projectIcons[i];
        const cell = getFolderCell(i);
        ctx.drawImage(project.image, cell.x + (cell.width - project.image.width) / 2, cell.y);
        const labelTop = cell.y + project.image.height + LABEL_GAP;
        drawPixelText(project.name, cell.x + cell.width / 2, labelTop);
    }
}

const FONT_TOGGLE = { x: 398, y: 10, width: 19, height: 9 };
const FONT_STORAGE_KEY = "readableFont";

// heart + "VERONICA" at the left of the menu bar
const HOME_BUTTON = { x: 12, y: 9, width: 50, height: 11 };

let readableFont = false;
try {
    readableFont = localStorage.getItem(FONT_STORAGE_KEY) === "true";
} catch (e) {}
document.body.classList.toggle("readable-font", readableFont);

function toggleReadableFont() {
    readableFont = !readableFont;
    document.body.classList.toggle("readable-font", readableFont);
    try {
        localStorage.setItem(FONT_STORAGE_KEY, String(readableFont));
    } catch (e) {}
}

function drawFontToggle() {
    const t = FONT_TOGGLE;
    const dark = "#4a3640";
    const light = "#fdf7f0";

    ctx.fillStyle = dark;
    ctx.fillRect(t.x + 1, t.y, t.width - 2, t.height);
    ctx.fillRect(t.x, t.y + 1, t.width, t.height - 2);
    if (!readableFont) {
        ctx.fillStyle = light;
        ctx.fillRect(t.x + 1, t.y + 1, t.width - 2, t.height - 2);
    }

    ctx.fillStyle = readableFont ? light : dark;
    ctx.font = "8px Minecraftia, monospace";
    const ascent = ctx.measureText("Aa").actualBoundingBoxAscent;
    const AA_NUDGE = 2;
    drawPixelText("Aa", t.x + t.width / 2, t.y + Math.round((t.height - ascent) / 2) + AA_NUDGE);
}

function drawDesktop() {
    ctx.drawImage(desktopImage, 0, 0);

    ctx.fillStyle = "#4a3640";
    ctx.font = "8px Minecraftia, monospace";

    drawFolders(projectIcons);
    drawFontToggle();
}

function drawProjectWindow(project, maximized) {
    const win = getWindowRect(maximized);

    drawNineSlice(windowBody, 6, win.x, win.y, win.width, win.height);
    drawNineSlice(titleBar, 6, win.x, win.y, win.width, 14);
    ctx.drawImage(closeButton, win.x + 6, win.y + 4);
    ctx.drawImage(minButton, win.x + 15, win.y + 4);
    ctx.drawImage(maxButton, win.x + 24, win.y + 4);

    ctx.fillStyle = "#4a3640";
    ctx.font = "8px Minecraftia, monospace";
    const titleHeight = ctx.measureText(project.name).actualBoundingBoxAscent;
    const TITLE_NUDGE = 1; // extra px down so the title sits visually centered in the bar
    drawPixelText(project.name, win.x + win.width / 2, win.y + (14 - titleHeight) / 2 + TITLE_NUDGE);
}

function drawRoom(map) {
    for (const layer of map.layers) {
        if (layer.visible === false) continue;

        if (layer.type === "tilelayer") {
            drawTileLayer(ctx, map, layer);
        } else if (layer.type === "objectgroup") {
            drawObjectLayer(map, layer);
        }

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

// s = how many pixels in from each edge count as "corner" (slice value)
function drawNineSlice(image, s, x, y, width, height) {
    const imgw = image.width;
    const imgh = image.height;
    
    // [src x, src w, dest x, dest w] for left, middle, right
    const cols = [
        [0, s, x, s],
        [s, imgw - s * 2, x + s, width - s * 2],
        [imgw - s, s, x + width - s, s]
    ];

    const rows = [
        [0, s, y, s],
        [s, imgh - 2 * s, y + s, height - 2 * s],
        [imgh - s, s, y + height - s, s]
    ];
    
    for (const [sx, sw, dx, dw] of cols) {
        for (const [sy, sh, dy, dh] of rows) {
            ctx.drawImage(image, sx, sy, sw, sh, dx, dy, dw, dh);
        }
    }
}

async function start() {
    await document.fonts.load("8px 'Minecraftia'");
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
                maximized = false;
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
                drawProjectWindow(openProject, maximized);
            }
        }

        if (click && openScreen === "desk" && isColliding({ x: click.x, y: click.y, width: 1, height: 1 }, FONT_TOGGLE)) {
            toggleReadableFont();
            click = null;
        }

        // the heart + VERONICA in the menu bar leaves the desk, back to the room
        if (click && openScreen === "desk" && isColliding({ x: click.x, y: click.y, width: 1, height: 1 }, HOME_BUTTON)) {
            openScreen = null;
            openProject = null;
            maximized = false;
            click = null;
        }

        if (click && openProject) {
            const tap = { x: click.x, y: click.y, width: 1, height: 1 };
            const buttons = getWindowButtons(getWindowRect(maximized));

            if (isColliding(tap, buttons.close) || isColliding(tap, buttons.minimize)) {
                openProject = null;
                maximized = false;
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

        updateContentBox(openScreen === "desk" ? openProject : null, maximized);

        requestAnimationFrame(gameLoop);
    }

    gameLoop();
}

start();
