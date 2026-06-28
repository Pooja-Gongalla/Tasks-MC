import React from 'react';
import useDispatch from 'react';
const Cardadd = () => {
   const dispatch=useDispatch();

    const cart = [
        {
            name: 'Biryani',
            rating: 4.5,
            price: 200
        }
    ]
    const handleCard = () => {
        dispatch();

    }
    return (
        <div className="bg-gray-100">
            <h>Biryani</h>
            <p>Rating 4.5</p>
            <p>Prize 200</p>
            <div>
                <button className="bg-color-blue" onClick={handleCard}>Add-to-card</button>
            </div>
        </div>
    )
}
export default Cardadd;