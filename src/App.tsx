import './App.css'
import getRandomIndex from './components/randomIndex/randomIndexForGame';
import { useState } from "react";
import CounterAttems from "./components/counterAttems/counterAttems.tsx";
import ButtonReset from './components/buttonReset/buttonReset';
import GameBoard from "./components/gameBoard/gameBoard.tsx";
import type { Cell } from './types/types';


const App = () => {
  const [attems, setAttems] = useState(0);

  const createItem = (): Cell[] => {
    const cells: Cell[] = [];

    for (let i = 0; i < 36; i++) {
      cells.push({
        hasItem: false,
        clicked: false,
      });
    }

    const randomIndex = getRandomIndex(cells.length);
    cells[randomIndex].hasItem = true;
    return cells;
  }

  const [cells, setCells] = useState<Cell[]>(createItem);

  const clickedCell = (clickedIndex: number) => {
    if (cells[clickedIndex].clicked === false) {
      const copyCells = [...cells];
      const copyCell = { ...copyCells[clickedIndex] };

      copyCell.clicked = true;
      copyCells[clickedIndex] = copyCell;

      setAttems(prev => prev + 1);
      setCells(copyCells);

  }};

  const handleReset = () => {
    setAttems(0);
    setCells(createItem);
  }

  return (
    <>
      <GameBoard cells={cells} clickedCell={clickedCell} />
      <CounterAttems attems={attems} />
      <ButtonReset handleReset={handleReset} />
    </>
  )
}

export default App
