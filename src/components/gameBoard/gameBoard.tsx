import type { Cell } from '../../types/types.ts';

type Props = {
    cells: Cell[];
    clickedCell:(index: number) => void;
}

const GameBoard = ( { cells, clickedCell }:Props) => {
    return (
        <div className="cellsContainer">
            {cells.map((cell, index) => (
                <button
                    className={cell.clicked ? 'cell-button clicked' : 'cell-button'}
                    onClick={() => clickedCell(index)}
                    type={"button"}
                    key={index}
                >
                    {cell.clicked && cell.hasItem ? '0' : ''}
                </button>
            ))}
        </div>
    );
};

export default GameBoard;