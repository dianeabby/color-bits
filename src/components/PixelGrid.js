import { useEffect, useState } from 'react';
import './PixelGrid.css';

const PixelGrid = ({
    penColor,
    backgroundColor,
    isFillOn,
    isEraserOn,
    isRainbowOn,
    isShadingOn,
    isLightenOn,
    gridSize,
    showGridLines,
    setClearGridFn,
    setExportImageFn
}) => {
    const [pixels, setPixels] = useState([]);
    const [isMouseDown, setIsMouseDown] = useState(false);

    useEffect(() => {
        setPixels(Array(gridSize * gridSize).fill(null));
    }, [gridSize]);

    useEffect(() => {
        if (setClearGridFn) {
            setClearGridFn(() => {
                setPixels(Array(gridSize * gridSize).fill(null));
            });
        }
    }, [setClearGridFn, gridSize]);

    useEffect(() => {
        if (setExportImageFn) {
            setExportImageFn(() => {
                exportToImage();
            });
        }
    }, [setExportImageFn, pixels]);

    const getRandomColor = () => `hsl(${Math.random() * 360}, 100%, 50%)`;

    const rgbToHsl = (r, g, b) => {
        r /= 255; g /= 255; b /= 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h = 0, s = 0, l = (max + min) / 2;

        if (max !== min) {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = ((g - b) / d + (g < b ? 6 : 0)); break;
                case g: h = ((b - r) / d + 2); break;
                case b: h = ((r - g) / d + 4); break;
            }
            h *= 60;
        }

        return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
    };

    const hslToCss = (h, s, l) => `hsl(${h}, ${s}%, ${l}%)`;

    const getHslFromCssColor = (color) => {
        const temp = document.createElement('div');
        temp.style.color = color;
        document.body.appendChild(temp);
        const rgb = getComputedStyle(temp).color;
        document.body.removeChild(temp);
        const [r, g, b] = rgb.match(/\d+/g).map(Number);
        return rgbToHsl(r, g, b);
    };

    const adjustLightness = (color, amount) => {
        const [h, s, l] = getHslFromCssColor(color);
        const newL = Math.max(0, Math.min(100, l + amount));
        return hslToCss(h, s, newL);
    };

    const floodFill = (startIndex) => {
        const newPixels = [...pixels];
        const targetColor = newPixels[startIndex];
        const replacementColor = penColor;

        if (targetColor === replacementColor) return;

        const queue = [startIndex];
        const visited = new Set();

        while (queue.length > 0) {
            const index = queue.shift();
            if (visited.has(index)) continue;
            visited.add(index);

            if (newPixels[index] !== targetColor) continue;

            newPixels[index] = replacementColor;

            const x = index % gridSize;
            const y = Math.floor(index / gridSize);

            const neighbors = [
                index - 1, // left
                index + 1, // right
                index - gridSize, // up
                index + gridSize // down
            ];

            for (let n of neighbors) {
                const nx = n % gridSize;
                const ny = Math.floor(n / gridSize);
                const inBounds = n >= 0 && n < gridSize * gridSize;
                const sameRow = Math.floor(n / gridSize) === y;

                if (
                    inBounds &&
                    !visited.has(n) &&
                    (n === index - 1 || n === index + 1 ? sameRow : true)
                ) {
                    queue.push(n);
                }
            }
        }

        setPixels(newPixels);
    };

    
    const paintPixel = (index) => {
        const newPixels = [...pixels];
        const currentColor = newPixels[index];

        if (isFillOn) {
            floodFill(index);
            return;
        }

        
        if (isEraserOn) {
            newPixels[index] = null;
        } else if (isRainbowOn) {
            newPixels[index] = getRandomColor();
        } else if (isShadingOn) {
            const baseColor = currentColor ?? 'hsl(0, 0%, 80%)'; // light gray if blank
            newPixels[index] = adjustLightness(baseColor, -10);
        } else if (isLightenOn) {
            const baseColor = currentColor ?? penColor;
            newPixels[index] = adjustLightness(baseColor, +10);
        } else {
            newPixels[index] = penColor;
        }

        setPixels(newPixels);
    };

    const exportToImage = () => {
        const canvas = document.createElement('canvas');
        const size = 20;
        canvas.width = gridSize * size;
        canvas.height = gridSize * size;
        const ctx = canvas.getContext('2d');

        pixels.forEach((color, i) => {
            const x = (i % gridSize) * size;
            const y = Math.floor(i / gridSize) * size;
            ctx.fillStyle = color ?? backgroundColor;
            ctx.fillRect(x, y, size, size);
        });

        const link = document.createElement('a');
        link.download = 'pixel-sketch.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    };

    return (
        <div
            className="grid-wrapper"
            onMouseDown={() => setIsMouseDown(true)}
            onMouseUp={() => setIsMouseDown(false)}
            onMouseLeave={() => setIsMouseDown(false)}
        >
            <div
                className="grid-container"
                style={{
                    gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
                    gridTemplateRows: `repeat(${gridSize}, 1fr)`
                }}
            >
                {pixels.map((color, index) => (
                    <div
                        key={index}
                        className={`grid-item ${showGridLines ? 'grid-border' : ''}`}
                        // style={{ backgroundColor: color ?? 'transparent' }} //
                        style={{ backgroundColor: color ?? backgroundColor }}
                        onMouseDown={() => paintPixel(index)}
                        onMouseEnter={() => isMouseDown && paintPixel(index)}
                    />
                ))}
            </div>
        </div>
    );
};

export default PixelGrid;
