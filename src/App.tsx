import './App.css'
import getRandomIndex from './randomIndex/randomIndexForGame';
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


  return (
      <div className="App">
      </div>
  )
}




export default App
