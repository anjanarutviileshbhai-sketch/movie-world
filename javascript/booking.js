/* MOVIE LIST */

const movieNames = [
    "Avengers: Endgame",
    "Avatar: The Way of Water",
    "Spider-Man: No Way Home",
    "The Dark Knight",
    "Titanic",
    "Jurassic World",
    "Jawan",
    "Chhaava",
    "3 Idiots",
    "Dangal"
];


/* TICKET PRICES */

const seatPrices = {
    Standard: 180,
    Premium: 250,
    Recliner: 350
};


/* CONVENIENCE FEE PER TICKET */

const convenienceFee = 30;


/* GET HTML ELEMENTS */

const movieSelect = document.getElementById("movie");
const dateInput = document.getElementById("booking-date");
const timeSelect = document.getElementById("show-time");
const seatSelect = document.getElementById("seat-type");
const quantityInput = document.getElementById("ticket-quantity");

const ticketPriceText = document.getElementById("ticket-price");
const ticketCountText = document.getElementById("ticket-count");
const feeText = document.getElementById("convenience-fee");
const totalPriceText = document.getElementById("total-price");

const bookingForm = document.getElementById("booking-form");
const bookingResult = document.getElementById("booking-result");
const confirmationDetails = document.getElementById("confirmation-details");
const printButton = document.getElementById("print-btn");

if (!movieSelect || !dateInput || !timeSelect || !seatSelect ||
    !quantityInput || !ticketPriceText || !ticketCountText ||
    !feeText || !totalPriceText || !bookingForm ||
    !bookingResult || !confirmationDetails || !printButton) {
    throw new Error("Booking page elements are missing.");
}


/* SET MINIMUM BOOKING DATE AS TODAY */

const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

const todayDate = `${year}-${month}-${day}`;

dateInput.min = todayDate;
dateInput.value = todayDate;


/* GET MOVIE ID FROM URL */

const params = new URLSearchParams(window.location.search);
const movieId = Number(params.get("id"));

if (movieId >= 1 && movieId <= movieNames.length) {
    movieSelect.value = movieNames[movieId - 1];
}


/* FORMAT PRICE */

function formatPrice(amount) {
    return "₹" + amount;
}


/* CALCULATE TOTAL PRICE */

function calculatePrice() {

    const selectedSeat = seatSelect.value;

    let quantity = Number(quantityInput.value);

    if (!Number.isInteger(quantity) || quantity < 1) {
        quantity = 1;
    }

    if (quantity > 10) {
        quantity = 10;
    }
    quantityInput.value = quantity;

    const price = seatPrices[selectedSeat] || 0;

    const totalTicketPrice = price * quantity;

    const totalFee = convenienceFee * quantity;

    const grandTotal = totalTicketPrice + totalFee;


    ticketPriceText.textContent = formatPrice(price);

    ticketCountText.textContent = quantity;

    feeText.textContent = formatPrice(totalFee);

    totalPriceText.textContent = formatPrice(grandTotal);

    return {
        price: price,
        quantity: quantity,
        totalTicketPrice: totalTicketPrice,
        totalFee: totalFee,
        grandTotal: grandTotal
    };

}


/* UPDATE PRICE WHEN USER CHANGES OPTIONS */

seatSelect.addEventListener("change", calculatePrice);

quantityInput.addEventListener("input", calculatePrice);


/* BOOKING FORM SUBMIT */

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const movie = movieSelect.value;
    const date = dateInput.value;
    const time = timeSelect.value;
    const seat = seatSelect.value;
    const quantity = Number(quantityInput.value);

    const customerName =
        document.getElementById("customer-name").value.trim();

    const phone =
        document.getElementById("customer-phone").value.trim();


    /* VALIDATION */

    if (!movie || !date || !time || !seat) {
        alert("Please select all booking details!");
        return;
    }

    if (date < todayDate) {
        alert("Please select today's date or a future date!");
        return;
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        alert("Please select between 1 and 10 tickets!");
        return;
    }

    if (customerName.length < 2) {
        alert("Please enter your full name!");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10 digit mobile number!");
        return;
    }

    const priceDetails = calculatePrice();


    /* FORMAT DATE */

    const formattedDate = new Date(date + "T00:00:00")
        .toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });


    /* BOOKING ID */

    const bookingId =
        "MW" + Date.now().toString().slice(-8);


    /* SHOW BOOKING CONFIRMATION */

    confirmationDetails.textContent =

        "Booking ID: " + bookingId + "\n\n" + 

        "Customer Name: " + customerName + "\n" +

        "Mobile Number: " + phone + "\n\n" +

        "Movie: " + movie + "\n" +

        "Date: " + formattedDate + "\n" +

        "Show Time: " + time + "\n" +

        "Seat Type: " + seat + "\n" +

        "Number of Tickets: " + quantity + "\n\n" +

        "Ticket Price: " + formatPrice(priceDetails.totalTicketPrice) + "\n" +

        "Convenience Fee: " + formatPrice(priceDetails.totalFee) + "\n\n" +

        "Total Amount: " + formatPrice(priceDetails.grandTotal) + "\n\n" +

        "Thank you for booking with Movie World!";


    bookingForm.hidden = true;

    bookingResult.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* PRINT BOOKING */

printButton.addEventListener("click", function() {

    window.print();

});


/* INITIAL PRICE */

calculatePrice();