import React, { useRef, useEffect, useState } from 'react';

// 8. The main App component which renders our GameBoard.
function App() {
  return (
    <div>
      <GameBoard />
    </div>
  );
}

function drawNumber(ctx, row, col, lineSpacing, number, noAnimation = false) {
  const centerX = col * lineSpacing + lineSpacing / 2;
  const centerY = row * lineSpacing + lineSpacing / 2;
  const radius = lineSpacing / 3;
  
  ctx.strokeStyle = 'blue';
  ctx.lineWidth = 4;
  ctx.font = `${radius}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  if (noAnimation) {
    ctx.fillText(number, centerX, centerY);
    return;
  }
  

}

function GameBoard() {
  const canvasRef = useRef(null);
  // const fileInputRef = useRef(null); // Ref for the hidden file input
  
  const gridSize = 5;
  const canvasSize = gridSize * 100;

  const [board, setBoard] = useState(Array(gridSize * gridSize).fill(null));
  const [turn, setTurn] = useState(1);
  const [winner, setWinner] = useState(null);

  const drawGrid = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const lineSpacing = canvas.width / gridSize;
    ctx.beginPath();
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 2;

    for (let i = 1; i < gridSize; i++) {
      ctx.moveTo(lineSpacing * i, 0);
      ctx.lineTo(lineSpacing * i, canvas.height);
      ctx.moveTo(0, lineSpacing * i);
      ctx.lineTo(canvas.width, lineSpacing * i);
    }

    ctx.stroke();
  };
  
  // This useEffect now also handles redrawing the pieces on the board whenever it changes.
  useEffect(() => {
    drawGrid();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const lineSpacing = canvas.width / gridSize;

    // board.forEach((cell, index) => {
    //     if (cell) {
    //         const row = Math.floor(index / gridSize);
    //         const col = index % gridSize;
    //         if (cell === 'X') {
    //             drawX(ctx, row, col, lineSpacing, true); // true for no animation
    //         } else if (cell === 'O') {
    //             drawO(ctx, row, col, lineSpacing, true); // true for no animation
    //         }
    //     }
    // });
  }, [board, gridSize, canvasSize]);

  const handleCanvasClick = (event) => {
    if (winner || turn > gridSize * gridSize) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    const lineSpacing = canvas.width / gridSize;
    const col = Math.floor(x / lineSpacing);
    const row = Math.floor(y / lineSpacing);
    const index = row * gridSize + col;

    // if (board[index]) return;

    const currentPlayerSymbol = turn;
    const ctx = canvas.getContext('2d');
    if (currentPlayerSymbol) {
      console.log("turn" + turn);

      drawNumber(ctx, row, col, lineSpacing, currentPlayerSymbol, true);

    } else {}

    const newBoard = [...board];
    newBoard[index] = currentPlayerSymbol;
    setBoard(newBoard);

    // const newWinner = calculateWinner(newBoard, gridSize);
    // if (newWinner) {
    //   setWinner(newWinner);
    // }

  
  

    setTurn(turn + 1);
  };

  let status;
  if (winner) {
    status = `It's number ${turn} !`;
  }



  return (
    <>
      <h1>SUDOKU HARDCORE</h1>
      <h2>{status}</h2>
      <canvas
        ref={canvasRef}
        width={canvasSize}
        height={canvasSize}
        style={{ border: '1px solid black' }}
        onClick={handleCanvasClick}
      ></canvas>
      <div>
        {/* <button id="reset-btn" onClick={handleReset} style={{marginTop: '10px'}}>
          Reset
        </button> */}

        {/* <button id="save-btn" onClick={handleSave} style={{marginTop: '10px', marginLeft: '10px'}}>
          Save Game
        </button> */}

        {/* <button id="load-btn" onClick={handleLoadClick} style={{marginTop: '10px', marginLeft: '10px'}}>
          Load Game
        </button> */}

        {/* <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange}
            style={{ display: 'none' }} 
            accept="application/json"
        /> */}
      </div>
    </>
  );
}

export default App;