import type { Cell } from '../../types/types.ts';
import GameCell from '../gameCell/gameCell';

type Props = {
    cells: Cell[];
    clickedCell:(index: number) => void;
    gameFinsihes: boolean;
}

const GameBoard = ( { cells, clickedCell, gameFinsihes }:Props) => {
    return (
        <>
            <div className="cellsContainer">
                {cells.map((cell, index) => (
                    <GameCell
                        key={index}
                        cell={cell}
                        index={index}
                        clickedCell={clickedCell}
                        gameFinsihes={gameFinsihes}
                    />
                ))}
            </div>

            <p> {gameFinsihes ? 'игра закончилась' : 'не нашел еще'}</p>
        </>

    );
};

export default GameBoard;