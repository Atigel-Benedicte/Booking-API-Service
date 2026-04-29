import axios from 'axios';

const API_URL = "http://localhost:5000/api/bookings";
export const createBooking = async (bookingData) => {
    try {
        const res = await axios.post(API_URL, bookingData);
        return res.data;
    } catch (error) {
        console.error("Error creating booking:", error);
        throw error;
    }
    export const getUserBookings = async () => {
     };
            const res = await axios.get(`${API_URL}/my`);
            return res.data;
        };


        

    