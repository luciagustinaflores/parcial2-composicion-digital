const tourDates = [
    { day: 6, city: "San Francisco", state: "CA", venue: "The Warfield", support: "Hollowpoint", price: 45 },
    { day: 10, city: "San Diego", state: "CA", venue: "The Observatory", support: "Grave Signal", price: 40, soldOut: true },
    { day: 11, city: "Los Angeles", state: "CA", venue: "The Wiltern", support: "Grave Signal, Rift Zero", price: 55 },
    { day: 13, city: "Las Vegas", state: "NV", venue: "Brooklyn Bowl", support: "Hollowpoint", price: 42 },
    { day: 14, city: "Phoenix", state: "AZ", venue: "The Van Buren", support: "Rift Zero", price: 38 },
    { day: 19, city: "Denver", state: "CO", venue: "Ogden Theatre", support: "Hollowpoint, The Warden", price: 40 },
    { day: 21, city: "Fort Worth", state: "TX", venue: "Tannahill's", support: "Rift Zero", price: 35, soldOut: true },
    { day: 22, city: "Austin", state: "TX", venue: "Stubb's", support: "Grave Signal", price: 44 },
    { day: 25, city: "Minneapolis", state: "MN", venue: "First Avenue", support: "The Warden", price: 39 },
    { day: 26, city: "Milwaukee", state: "WI", venue: "The Rave", support: "Hollowpoint", price: 36 },
    { day: 27, city: "St. Louis", state: "MO", venue: "The Pageant", support: "Rift Zero", price: 37 },
    { day: 29, city: "Nashville", state: "TN", venue: "Ryman Auditorium", support: "Grave Signal, The Warden", price: 50 }
];

const list = document.getElementById("tourList");
const count = document.getElementById("dateCount");

if (list) {
    count.textContent = `${tourDates.length} dates available`;

    tourDates.forEach(d => {
        // Junio 2026 = mes índice 5; calcula el día de la semana solo
        const weekday = new Date(2026, 5, d.day)
            .toLocaleDateString("en-US", { weekday: "short" })
            .toUpperCase();

        const row = document.createElement("div");
        row.className = "tour-row";
        row.innerHTML = `
                    <div class="date-block">
                        <span class="date-month">JUN</span>
                        <span class="date-day">${String(d.day).padStart(2, "0")}</span>
                        <span class="date-weekday">${weekday}</span>
                    </div>
                    <div class="tour-info">
                        <p class="tour-city m-0">
                            <i class="fa-solid fa-location-dot me-2"></i>${d.city}, ${d.state}
                            <span class="tour-venue">· ${d.venue}</span>
                        </p>
                        ${d.support ? `<p class="tour-support m-0"><i class="fa-solid fa-user-group me-2"></i>w/ ${d.support}</p>` : ""}
                    </div>
                    <div class="tour-cta">
                        <span class="tour-price">$${d.price}</span>
                        ${d.soldOut
                ? `<span class="ticket-btn sold-out">Sold Out</span>`
                : `<a href="#" class="ticket-btn">Get Tickets</a>`}
                    </div>
                `;
        list.appendChild(row);
    });
}

  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => backToTop.classList.toggle('show', window.scrollY > 300));
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
