import './App.css'
import getRandomIndex from './randomIndex/randomIndexForGame';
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



  return (
      <div className="App">

          {cells.map((_,index) => (
              <button
                  type={"button"}
                  key={index}>
                  {index + 1}
              </button>
          ))}

      </div>
  )
}




export default App
