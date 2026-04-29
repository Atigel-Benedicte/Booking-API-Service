import {useEffect, useState} from 'react';

import {getuserBookings} from '../services/bookingService';

function MyBookings() {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {

        async function fetchBookings() {
            const data = await getUserBookings();
            setBookings(data);
        }

        fetchBookings();
    }, []);

    return (
        <div>
            <h2>My Bookings</h2>
            
                {bookings.map(booking => (
                    <div key={booking.id}>
                        <h3>{booking.eventId?.title}</h3>
                        <p>Quantity: {booking.quantity}</p>
                        <p>Total: ksh {bookingPrice}</p>
                    </div>
                    
                ))}
            
        </div>
    );
}
export default MyBookings;

