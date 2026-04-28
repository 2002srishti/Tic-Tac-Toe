import React from 'react'
import { useState } from 'react';
import Circle from '../assets/Circle.png';
import Cross from '../assets/Cross.png';

function Game() {


    const [data, setData] = useState(Array(9).fill(''));
    const [count, setCount] = useState(0);
    const [lock, setLock] = useState(false);

    const toggle = (num) => {
        if (lock || data[num] !== '') return;

        const newData = [...data];
        if (count % 2 === 0) {
            newData[num] = 'x';
        } else {
            newData[num] = 'o';
        }
        setData(newData);
        setCount(count + 1);
    };

    const resetGame = () => {
        setData(Array(9).fill(''));
        setCount(0);
        setLock(false);
    };


    return (
        <div className='container'>
            <h1 className='title'>Tik Tak Toe Game In <span>React</span></h1>
            <div className="board">
                {data.map((val, index) => (
                    <div key={index} className="boxes" onClick={() => toggle(index)}>
                        {val === 'x' && <img src={Cross} alt="Cross" />}
                        {val === 'o' && <img src={Circle} alt="Circle" />}
                    </div>
                ))}
            </div>
            <button className='reset' onClick={resetGame}>Reset</button>
        </div>
    )
}

export default Game
