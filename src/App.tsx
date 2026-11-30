import './App.css'
import getRandomIndex from './components/randomIndex/randomIndexForGame';
import {useState} from "react";

type Cells  = {
  hasItem:boolean;
  clicked:boolean;
}
const App = () => {

    const createItem = ():Cells[] => {

    const cells: Cells[] = [];

       for (let i = 0; i < 36; i++) {

          cells.push(
              {
                hasItem:false,
                clicked:false,
              }
          );
       }

      const randomIndex = getRandomIndex(cells.length);
       cells[randomIndex].hasItem = true;
       return cells;
  }

    const [cells, setCells] = useState<Cells[]>(createItem);


    const clickedCell = (clickedIndex: number) => {
        const copyCells = [...cells];
        const copyCell = { ...copyCells[clickedIndex] };

        copyCell.clicked = true;
        copyCells[clickedIndex] = copyCell;

        setCells(copyCells);
    };
    console.log(cells);
  return (
      <div className="cellsContainer">

          {cells.map((cell,index) => (
              <button
                  className={cell.clicked ? 'cell-button clicked' : 'cell-button'}
                  onClick={() => clickedCell(index)}
                  type={"button"}
                  key={index}
              >
              </button>

          ))}


      </div>
  )
}




export default App
