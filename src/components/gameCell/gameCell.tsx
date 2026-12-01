import type { Cell } from '../../types/types';

type Props = {
    cell: Cell;
    index: number;
    clickedCell: (index: number) => void;
    gameFinsihes: boolean;
};

const GameCell = ({ cell, index, clickedCell, gameFinsihes }: Props) => {
    return (
        <button
            disabled={gameFinsihes}
            className={cell.clicked ? 'cell-button clicked' : 'cell-button'}
            onClick={() => clickedCell(index)}
            type="button"
        >
            {cell.clicked && cell.hasItem ? 'O' : ''}
        </button>
    );
};

export default GameCell;