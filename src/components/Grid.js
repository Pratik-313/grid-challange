import GridElement from "./GridElement";
import { useEffect, useState } from "react";

function Grid() {

    const gridArray = [null, null, null, null, null, null, null, null, null]
    const [gridVal, setGridVal] = useState({})
    const [showValue, setShowValue] = useState(1)

    const onElementClick = (index) => {
        setGridVal(gridVal => {
            console.log('gridVal', gridVal)
            gridVal[index] = showValue;
            return gridVal
        })
        if (showValue <= 9) {
            setShowValue(showValue => showValue + 1)
        }
    }

    return (
        <div>
            <div className="grid-container">
                {gridArray.map((element, index) => (
                    <div>
                        <GridElement key={index} index={index} value={gridVal[index]} onElementClick={onElementClick} />
                    </div>
                ))}

            </div>
            <div className="button-container" >
                <button onClick={() => {
                    setGridVal({})
                    setShowValue(1)
                }
                }>Cancel</button>
            </div>
        </div>
    );
}

export default Grid;