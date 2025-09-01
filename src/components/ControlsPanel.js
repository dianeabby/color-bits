import './ControlsPanel.css';

const ControlsPanel = ({
    penColor,
    setPenColor,
    backgroundColor,
    setBackgroundColor,
    isFillOn,
    setIsFillOn,
    isEraserOn,
    setIsEraserOn,
    isRainbowOn,
    setIsRainbowOn,
    isShadingOn,
    setIsShadingOn,
    isLightenOn,
    setIsLightenOn,
    gridSize,
    setGridSize,
    showGridLines,
    setShowGridLines,
    onClearGrid,
    onExportImage
}) => {
    const handleColorChange = (e) => {
        setPenColor(e.target.value);
        setIsEraserOn(false);
        setIsRainbowOn(false);
        setIsShadingOn(false);
        setIsLightenOn(false);
    };

    const handleBackgroundChange = (e) => {
        setBackgroundColor(e.target.value);
    };

    const handleGridSizeChange = (e) => {
        setGridSize(Number(e.target.value));
    };

    return (
        <div className="controls">
            
            <div className="color-row">
                <div className="color-card">
                    <div className="color-box">
                        <input type="color" value={penColor} onChange={handleColorChange} />
                    </div>
                    <span>Color Pen</span>
                </div>

                <div className="color-card cc2">
                    <div className="color-box">
                        <input type="color" value={backgroundColor} onChange={handleBackgroundChange} />
                    </div>
                    <span>Background</span>
                </div>
            </div>

            <button
                id="color-fill"
                className={isFillOn ? 'btn-on' : ''}
                onClick={() => {
                    setIsFillOn((prev) => !prev);
                    setIsEraserOn(false);
                    setIsRainbowOn(false);
                    setIsShadingOn(false);
                    setIsLightenOn(false);
                }}
            >
                Color Fill
            </button>

            <button
                id="eraser-btn"
                className={isEraserOn ? 'btn-on' : ''}
                onClick={() => {
                    setIsEraserOn((prev) => !prev);
                    setIsRainbowOn(false);
                    setIsShadingOn(false);
                    setIsLightenOn(false);
                }}
            >
                Eraser
            </button>

            <button
                id="rainbow-btn"
                className={isRainbowOn ? 'btn-on' : ''}
                onClick={() => {
                    setIsRainbowOn((prev) => !prev);
                    setIsEraserOn(false);
                    setIsShadingOn(false);
                    setIsLightenOn(false);
                }}
            >
                Multicolor
            </button>

            <button
                id="shader-btn"
                className={isShadingOn ? 'btn-on' : ''}
                onClick={() => {
                    setIsShadingOn((prev) => !prev);
                    setIsEraserOn(false);
                    setIsRainbowOn(false);
                    setIsLightenOn(false);
                }}
            >
                Darken
            </button>

            <button
                id="lighten-btn"
                className={isLightenOn ? 'btn-on' : ''}
                onClick={() => {
                    setIsLightenOn((prev) => !prev);
                    setIsEraserOn(false);
                    setIsRainbowOn(false);
                    setIsShadingOn(false);
                }}
            >
                Lighten
            </button>

            <div className="slider-box">
                <input
                    type="range"
                    min="1"
                    max="60"
                    value={gridSize}
                    onChange={handleGridSizeChange}
                    id="range-slider"
                />
                <div id="progress-bar" style={{ width: `${(gridSize / 60) * 100}%` }}></div>
            </div>

            <p className="grid-size">
                Grid size: <span>{gridSize}</span> x <span>{gridSize}</span>
            </p>

            <button
                id="grid-btn"
                className={showGridLines ? 'btn-on' : ''}
                onClick={() => setShowGridLines((prev) => !prev)}
            >
                Grid Lines
            </button>

            <button id="clear-grid" onClick={onClearGrid}>Clear</button>
            <button onClick={onExportImage}>Save as PNG</button>
        </div>
    );
};

export default ControlsPanel;
