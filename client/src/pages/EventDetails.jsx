import {useState} from 'react';
import {createBooking} from '../services/bookingService';
function EventDetails() {
    const[quantity, setQuantity] = useState(1);

    const handleBooking = async () => {
        try {
            await createBooking ({
                eventId: event._id,
                quantity: Number(quantity),
            });
            alert("Booking successful!");
        } catch (error) {
            alert("Booking failed");
        }
    };

    return (
        <div>
            {/*existing event details*/}
            <h3> Book Tickets</h3>

            <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
            />
            <button onClick={handleBooking}>Book Now</button>
        </div>

    );



}