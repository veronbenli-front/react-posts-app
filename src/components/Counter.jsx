import React, { useState } from 'react'; //Обязательно чтоб работал useState

const Counter = function () {
    const [state,randState]= useState(0)

    function increment() {
		randState(state+1)
	}

	function decrements() {
		randState(state-1)
	}


    return(
        <>
            <div>
                {state}
            </div>
            <input type="button" onClick={increment} value="+" />
            <input type="button" onClick={decrements}  value="-" />
        </>
    )
} 

export default Counter;