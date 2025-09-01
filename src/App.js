import { useRef, useState } from 'react';
import ControlsPanel from './components/ControlsPanel';
import Header from './components/Header';
import PixelGrid from './components/PixelGrid';
import './index.css';

function App() {
  const [penColor, setPenColor] = useState('#000000');
  const [backgroundColor, setBackgroundColor] = useState('#222222'); // or '#ffffff'
  const [isFillOn, setIsFillOn] = useState(false);
  const [isEraserOn, setIsEraserOn] = useState(false);
  const [isRainbowOn, setIsRainbowOn] = useState(false);
  const [isShadingOn, setIsShadingOn] = useState(false);
  const [isLightenOn, setIsLightenOn] = useState(false);
  const [gridSize, setGridSize] = useState(24);
  const [showGridLines, setShowGridLines] = useState(true);

  const clearGridRef = useRef(() => { });
  const exportGridRef = useRef(() => { });

  const handleExport = () => {
    if (exportGridRef.current) {
      exportGridRef.current();
    }
  };

  return (
    <div className="App">
      <Header />
      <main style={{ display: 'flex', justifyContent: 'center', gap: '50px', marginTop: '40px' }}>
        <ControlsPanel
          penColor={penColor}
          setPenColor={setPenColor}
          backgroundColor={backgroundColor}
          setBackgroundColor={setBackgroundColor}
          isFillOn={isFillOn}
          setIsFillOn={setIsFillOn} // only to ControlsPanel
          isEraserOn={isEraserOn}
          setIsEraserOn={setIsEraserOn}
          isRainbowOn={isRainbowOn}
          setIsRainbowOn={setIsRainbowOn}
          isShadingOn={isShadingOn}
          setIsShadingOn={setIsShadingOn}
          isLightenOn={isLightenOn}
          setIsLightenOn={setIsLightenOn}
          gridSize={gridSize}
          setGridSize={setGridSize}
          showGridLines={showGridLines}
          setShowGridLines={setShowGridLines}
          onClearGrid={() => clearGridRef.current()}
          onExportImage={handleExport}
        />
        <PixelGrid
          penColor={penColor}
          backgroundColor={backgroundColor}
          isFillOn={isFillOn}
          isEraserOn={isEraserOn}
          isRainbowOn={isRainbowOn}
          isShadingOn={isShadingOn}
          isLightenOn={isLightenOn}
          gridSize={gridSize}
          showGridLines={showGridLines}
          setClearGridFn={(fn) => (clearGridRef.current = fn)}
          setExportImageFn={(fn) => (exportGridRef.current = fn)}
        />
      </main>
    </div>
  );
}

export default App;