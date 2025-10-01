// import { useState } from "react";

// function BookingForm({ room }) {
//   const [checkIn, setCheckIn] = useState("");
//   const [checkOut, setCheckOut] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!checkIn || !checkOut) return alert("Please select dates");

//     const booking = {
//       id: Date.now(),
//       room: room.name,
//       price: room.price,
//       checkIn,
//       checkOut
//     };

//     let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
//     bookings.push(booking);
//     localStorage.setItem("bookings", JSON.stringify(bookings));

//     alert("Booking Successful!");
//   };

//   return (
//     <form onSubmit={handleSubmit} className="p-3">
//       <h4>Booking: {room.name}</h4>
//       <label>Check-in: </label>
//       <input type="date" className="form-control mb-2" onChange={(e) => setCheckIn(e.target.value)} />
//       <label>Check-out: </label>
//       <input type="date" className="form-control mb-2" onChange={(e) => setCheckOut(e.target.value)} />
//       <button type="submit" className="btn btn-success">Confirm Booking</button>
//     </form>
//   );
// }

// export default BookingForm;
