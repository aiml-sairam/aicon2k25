import React, { useRef, useEffect, useState } from 'react';

const CustomScratchCard = ({ 
  width = 192, 
  height = 192, 
  scratchImage, 
  hiddenImage,
  brushSize = 20,
  finishPercent = 20,
  onComplete = () => {}
}) => {
  const canvasRef = useRef(null);
  const [isScratching, setIsScratching] = useState(false);
  const [scratchedPercent, setScratchedPercent] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Load and draw the scratch surface image
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, width, height);
    };
    img.src = scratchImage;
  }, [scratchImage, width, height]);

  const getMousePos = (canvas, e) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    const clientY = e.clientY || (e.touches && e.touches[0].clientY);
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const scratch = (x, y) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, brushSize, 0, Math.PI * 2);
    ctx.fill();
    
    // Calculate scratched percentage
    const imageData = ctx.getImageData(0, 0, width, height);
    const pixels = imageData.data;
    let transparent = 0;
    
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] === 0) transparent++;
    }
    
    const percent = (transparent / (pixels.length / 4)) * 100;
    setScratchedPercent(percent);
    
    if (percent >= finishPercent && !isCompleted) {
      setIsCompleted(true);
      onComplete();
    }
  };

  const handleStart = (e) => {
    e.preventDefault();
    setIsScratching(true);
    const canvas = canvasRef.current;
    const pos = getMousePos(canvas, e);
    scratch(pos.x, pos.y);
  };

  const handleMove = (e) => {
    if (!isScratching) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    const pos = getMousePos(canvas, e);
    scratch(pos.x, pos.y);
  };

  const handleEnd = () => {
    setIsScratching(false);
  };

  return (
    <div 
      className="relative"
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      {/* Hidden image underneath */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${hiddenImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          width: '100%',
          height: '100%'
        }}
      />
      
      {/* Scratch canvas overlay */}
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="absolute inset-0 cursor-crosshair"
        onMouseDown={handleStart}
        onMouseMove={handleMove}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={handleStart}
        onTouchMove={handleMove}
        onTouchEnd={handleEnd}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

export default CustomScratchCard;
