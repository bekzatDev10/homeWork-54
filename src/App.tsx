import './App.css'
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
       return cells;
  }
}



export default App
