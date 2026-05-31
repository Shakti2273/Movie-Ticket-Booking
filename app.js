/* ===================================
   CINEVAULT — APP.JS
   Movie Ticket Booking System
   Developed at NTPC Ltd., Talcher, Odisha
   By: Shakti Swarup Dash (Reg: 2201292273)
   =================================== */

'use strict';

// ============================================================
// DATA: MOVIES DATABASE
// ============================================================
const MOVIES = [
  {
    id: 1,
    title: 'Avengers: Endgame',
    genre: 'Action',
    duration: '3h 1m',
    rating: '8.4',
    language: 'English',
    emoji: '🦸',
    bgColor: '#1a0a2e',
    accentColor: '#7b2fff',
    description: 'After Thanos wiped out half the universe, the remaining Avengers must reverse his actions in one final, desperate mission. The ultimate crossover event featuring every MCU hero.',
    showtimes: ['10:00 AM', '1:30 PM', '5:00 PM', '9:00 PM'],
    price: 220,
    cast: 'Robert Downey Jr., Chris Evans, Scarlett Johansson',
    bookedSeats: ['L3', 'L4', 'R1', 'R2', 'R8', 'L8', 'L9']
  },
  {
    id: 2,
    title: 'Interstellar',
    genre: 'Sci-Fi',
    duration: '2h 49m',
    rating: '8.7',
    language: 'English',
    emoji: '🚀',
    bgColor: '#000d1a',
    accentColor: '#0066ff',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival. A visually stunning and emotionally powerful exploration of time, love, and sacrifice.',
    showtimes: ['11:00 AM', '2:45 PM', '6:30 PM', '10:15 PM'],
    price: 250,
    cast: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain',
    bookedSeats: ['L1', 'L2', 'R5', 'R6', 'L6', 'R10']
  },
  {
    id: 3,
    title: 'Oppenheimer',
    genre: 'Drama',
    duration: '3h 0m',
    rating: '8.3',
    language: 'English',
    emoji: '⚛️',
    bgColor: '#1a0800',
    accentColor: '#ff4400',
    description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II. A grand, ambitious epic from Christopher Nolan.',
    showtimes: ['10:30 AM', '2:00 PM', '5:30 PM', '9:30 PM'],
    price: 240,
    cast: 'Cillian Murphy, Emily Blunt, Matt Damon',
    bookedSeats: ['R3', 'R4', 'L5', 'L7', 'R9']
  },
  {
    id: 4,
    title: 'Dune: Part Two',
    genre: 'Sci-Fi',
    duration: '2h 46m',
    rating: '8.5',
    language: 'English',
    emoji: '🏜️',
    bgColor: '#1a1200',
    accentColor: '#cc8800',
    description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. A breathtaking continuation of the epic saga.',
    showtimes: ['10:00 AM', '1:00 PM', '4:15 PM', '7:30 PM'],
    price: 260,
    cast: 'Timothée Chalamet, Zendaya, Josh Brolin',
    bookedSeats: ['L2', 'L3', 'R7', 'R8', 'L9', 'L10']
  },
  {
    id: 5,
    title: 'The Batman',
    genre: 'Thriller',
    duration: '2h 56m',
    rating: '7.8',
    language: 'English',
    emoji: '🦇',
    bgColor: '#000a0d',
    accentColor: '#001eff',
    description: 'When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city\'s hidden corruption. A gripping neo-noir crime thriller.',
    showtimes: ['12:00 PM', '3:30 PM', '7:00 PM', '10:30 PM'],
    price: 210,
    cast: 'Robert Pattinson, Zoë Kravitz, Paul Dano',
    bookedSeats: ['L4', 'L5', 'R2', 'R3', 'L7']
  },
  {
    id: 6,
    title: 'Spider-Man: No Way Home',
    genre: 'Action',
    duration: '2h 28m',
    rating: '8.2',
    language: 'English / Hindi',
    emoji: '🕷️',
    bgColor: '#0d0019',
    accentColor: '#cc0000',
    description: 'With Spider-Man\'s identity now revealed, Peter Parker asks Doctor Strange for help, opening the multiverse to unfathomable consequences. The most epic Spider-Man adventure yet.',
    showtimes: ['9:30 AM', '12:30 PM', '3:30 PM', '6:30 PM', '9:30 PM'],
    price: 230,
    cast: 'Tom Holland, Zendaya, Benedict Cumberbatch',
    bookedSeats: ['R1', 'R4', 'L1', 'L6', 'R6', 'L10']
  },
  {
    id: 7,
    title: 'Kalki 2898 AD',
    genre: 'Action',
    duration: '2h 57m',
    rating: '7.5',
    language: 'Telugu / Hindi',
    emoji: '🌏',
    bgColor: '#0a0a00',
    accentColor: '#ff9900',
    description: 'Set in a post-apocalyptic world, the movie combines Hindu mythology with futuristic elements. Prabhas plays a bounty hunter who is destined to become Kalki, the final avatar of Vishnu.',
    showtimes: ['10:00 AM', '1:00 PM', '4:00 PM', '7:00 PM'],
    price: 200,
    cast: 'Prabhas, Deepika Padukone, Amitabh Bachchan',
    bookedSeats: ['L2', 'R5', 'R6', 'L8']
  },
  {
    id: 8,
    title: 'A Quiet Place',
    genre: 'Horror',
    duration: '1h 30m',
    rating: '7.5',
    language: 'English',
    emoji: '🤫',
    bgColor: '#050005',
    accentColor: '#880000',
    description: 'In a post-apocalyptic world, a family is forced to live in near silence while hiding from creatures that hunt by sound. A masterclass in tension and atmosphere.',
    showtimes: ['11:30 AM', '2:15 PM', '5:00 PM', '8:00 PM'],
    price: 190,
    cast: 'Emily Blunt, John Krasinski, Millicent Simmonds',
    bookedSeats: ['L3', 'L4', 'R3', 'R4', 'L7', 'R7']
  }
];

// ============================================================
// STATE
// ============================================================
const state = {
  currentMovie: null,
  selectedShowtime: null,
  selectedSeats: [],
  bookedSeats: {}, // per movieId + date
  bookings: [],    // confirmed bookings
  user: null,
  filteredMovies: [...MOVIES]
};

// ============================================================
// UTILITY
// ============================================================
function $(id) { return document.getElementById(id); }

function showToast(message, type = 'default') {
  const toast = $('toast');
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  setTimeout(() => { toast.className = 'toast'; }, 3200);
}

function openOverlay(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}
function closeOverlay(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('active');
}

function generateTicketId() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let id = 'CVT-';
  for (let i = 0; i < 10; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return id;
}

function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

function formatDate(dateStr) {
  if (!dateStr) return 'Date not selected';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
}

// ============================================================
// RENDER MOVIES GRID
// ============================================================
function renderMovies(movies) {
  const grid = $('moviesGrid');
  if (!movies.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-dimmer)">
      <div style="font-size:48px;margin-bottom:14px">🎭</div>
      <p>No movies found matching your search.</p>
    </div>`;
    return;
  }
  grid.innerHTML = movies.map(m => `
    <div class="movie-card" data-id="${m.id}" onclick="openMovieModal(${m.id})">
      <div class="movie-poster" style="background: linear-gradient(160deg, ${m.bgColor}, #0a0a0f);">
        <div class="movie-poster-bg"></div>
        <div class="movie-poster-emoji">${m.emoji}</div>
        <div class="movie-rating-badge">⭐ ${m.rating}</div>
        <div class="movie-genre-badge">${m.genre}</div>
      </div>
      <div class="movie-card-info">
        <div class="movie-card-title">${m.title}</div>
        <div class="movie-card-meta">
          <span>⏱ ${m.duration}</span>
          <span>₹${m.price}</span>
        </div>
        <button class="btn-primary movie-card-btn" onclick="event.stopPropagation(); openMovieModal(${m.id})">Book Now</button>
      </div>
    </div>
  `).join('');
}

// ============================================================
// MOVIE MODAL
// ============================================================
function openMovieModal(id) {
  const movie = MOVIES.find(m => m.id === id);
  if (!movie) return;
  state.currentMovie = movie;
  state.selectedShowtime = null;

  $('modalPoster').style.cssText = `background: linear-gradient(160deg, ${movie.bgColor}, #0a0a0f); font-size: 90px; display: flex; align-items: center; justify-content: center;`;
  $('modalPoster').textContent = movie.emoji;
  $('modalGenre').textContent = movie.genre;
  $('modalTitle').textContent = movie.title;
  $('modalDuration').textContent = `⏱ ${movie.duration}`;
  $('modalRating').textContent = `⭐ ${movie.rating} / 10`;
  $('modalLang').textContent = `🗣 ${movie.language}`;
  $('modalDesc').textContent = movie.description;

  $('showtimeGrid').innerHTML = movie.showtimes.map(t => `
    <div class="showtime-chip" onclick="selectShowtime(this, '${t}')">${t}</div>
  `).join('');

  openOverlay('movieModalOverlay');
}

function selectShowtime(el, time) {
  document.querySelectorAll('.showtime-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  state.selectedShowtime = time;
}

$('closeMovieModal').addEventListener('click', () => closeOverlay('movieModalOverlay'));
$('movieModalOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeOverlay('movieModalOverlay');
});

$('proceedToSeat').addEventListener('click', () => {
  if (!state.selectedShowtime) {
    showToast('Please select a showtime first', 'error');
    return;
  }
  closeOverlay('movieModalOverlay');
  openSeatModal();
});

// ============================================================
// SEAT SELECTION MODAL
// ============================================================

// Seat layout: Left block (L1-L10) + Right block (R1-R10)
// 2 rows of 5 on each side
const SEAT_LAYOUT = [
  { row: 'A', left: ['L1','L2','L3','L4','L5'], right: ['R1','R2','R3','R4','R5'] },
  { row: 'B', left: ['L6','L7','L8','L9','L10'], right: ['R6','R7','R8','R9','R10'] }
];

function getBookedSeatsKey() {
  const date = $('bookingDate').value || getTodayDate();
  return `${state.currentMovie.id}_${date}`;
}

function getBookedSeats() {
  const key = getBookedSeatsKey();
  if (!state.bookedSeats[key]) {
    // Initialize with default booked seats from movie data
    state.bookedSeats[key] = [...state.currentMovie.bookedSeats];
  }
  return state.bookedSeats[key];
}

function openSeatModal() {
  const movie = state.currentMovie;
  $('seatMovieTitle').textContent = movie.title;
  $('seatShowInfo').textContent = `🎬 ${state.selectedShowtime}`;
  $('seatDateInfo').textContent = `📍 CineVault Multiplex, NTPC Township`;

  // Set default date to today
  const dateInput = $('bookingDate');
  dateInput.min = getTodayDate();
  if (!dateInput.value) dateInput.value = getTodayDate();

  state.selectedSeats = [];
  renderSeatMap();
  updateSeatSummary();
  openOverlay('seatModalOverlay');
}

function renderSeatMap() {
  const container = $('seatContainer');
  const bookedSeats = getBookedSeats();

  container.innerHTML = SEAT_LAYOUT.map(row => `
    <div class="seat-row">
      <span class="row-label">${row.row}</span>
      ${row.left.map(seatId => {
        const isBooked = bookedSeats.includes(seatId);
        const isSelected = state.selectedSeats.includes(seatId);
        const cls = isBooked ? 'booked' : isSelected ? 'selected' : '';
        return `<div class="seat ${cls}" id="seat-${seatId}" data-seat="${seatId}"
          onclick="toggleSeat('${seatId}')" title="${seatId}">${seatId}</div>`;
      }).join('')}
      <div class="seat-spacer"></div>
      ${row.right.map(seatId => {
        const isBooked = bookedSeats.includes(seatId);
        const isSelected = state.selectedSeats.includes(seatId);
        const cls = isBooked ? 'booked' : isSelected ? 'selected' : '';
        return `<div class="seat ${cls}" id="seat-${seatId}" data-seat="${seatId}"
          onclick="toggleSeat('${seatId}')" title="${seatId}">${seatId}</div>`;
      }).join('')}
      <span class="row-label">${row.row}</span>
    </div>
  `).join('');
}

function toggleSeat(seatId) {
  const bookedSeats = getBookedSeats();
  if (bookedSeats.includes(seatId)) return; // can't select booked seat

  const idx = state.selectedSeats.indexOf(seatId);
  if (idx === -1) {
    if (state.selectedSeats.length >= 8) {
      showToast('You can select up to 8 seats at once', 'error');
      return;
    }
    state.selectedSeats.push(seatId);
  } else {
    state.selectedSeats.splice(idx, 1);
  }

  // Update the individual seat element
  const el = document.getElementById(`seat-${seatId}`);
  if (el) {
    el.className = `seat ${state.selectedSeats.includes(seatId) ? 'selected' : ''}`;
  }
  updateSeatSummary();
}

function updateSeatSummary() {
  const seats = state.selectedSeats;
  const price = state.currentMovie ? state.currentMovie.price : 0;
  const total = seats.length * price;

  $('selectedSeatsDisplay').textContent = seats.length ? seats.join(', ') : 'None';
  $('totalPrice').textContent = `₹${total.toLocaleString('en-IN')} (${seats.length} × ₹${price})`;
}

// Re-render when date changes
$('bookingDate').addEventListener('change', () => {
  state.selectedSeats = [];
  renderSeatMap();
  updateSeatSummary();
  showToast(`Showing availability for ${formatDate($('bookingDate').value)}`);
});

$('closeSeatModal').addEventListener('click', () => closeOverlay('seatModalOverlay'));
$('seatModalOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeOverlay('seatModalOverlay');
});

$('proceedToPayment').addEventListener('click', () => {
  if (state.selectedSeats.length === 0) {
    showToast('Please select at least one seat', 'error');
    return;
  }
  closeOverlay('seatModalOverlay');
  openBookingForm();
});

// ============================================================
// BOOKING FORM
// ============================================================
function openBookingForm() {
  const movie = state.currentMovie;
  const seats = state.selectedSeats;
  const price = movie.price * seats.length;

  $('formMovieTitle').textContent = `🎬 ${movie.title}`;
  $('formShowInfo').textContent = `🕐 ${state.selectedShowtime}`;
  $('formSeats').textContent = `💺 ${seats.join(', ')}`;
  $('formTotalAmount').textContent = `₹${price.toLocaleString('en-IN')}`;

  // Prefill from logged-in user
  if (state.user) {
    $('formName').value = state.user.name || '';
    $('formEmail').value = state.user.email || '';
    $('formEmpId').value = state.user.empId || '';
  }

  openOverlay('bookingFormOverlay');
}

$('closeBookingForm').addEventListener('click', () => closeOverlay('bookingFormOverlay'));
$('bookingFormOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeOverlay('bookingFormOverlay');
});

$('confirmBookingBtn').addEventListener('click', () => {
  const name = $('formName').value.trim();
  const empId = $('formEmpId').value.trim();
  const email = $('formEmail').value.trim();
  const phone = $('formPhone').value.trim();

  if (!name || !empId || !email || !phone) {
    showToast('Please fill in all required fields', 'error');
    return;
  }
  if (!/\S+@\S+\.\S+/.test(email)) {
    showToast('Please enter a valid email address', 'error');
    return;
  }

  // Simulate payment processing
  $('confirmBookingBtn').textContent = 'Processing Payment...';
  $('confirmBookingBtn').disabled = true;

  setTimeout(() => {
    processBooking({
      name,
      empId,
      email,
      phone,
      gender: $('formGender').value,
      age: $('formAge').value,
      payment: document.querySelector('input[name="payment"]:checked').value
    });
    $('confirmBookingBtn').textContent = 'Confirm & Pay →';
    $('confirmBookingBtn').disabled = false;
  }, 1500);
});

// ============================================================
// PROCESS BOOKING
// ============================================================
function processBooking(userDetails) {
  const movie = state.currentMovie;
  const seats = [...state.selectedSeats];
  const showtime = state.selectedShowtime;
  const date = $('bookingDate').value || getTodayDate();
  const ticketId = generateTicketId();
  const totalAmount = movie.price * seats.length;

  // Mark seats as booked
  const key = `${movie.id}_${date}`;
  if (!state.bookedSeats[key]) state.bookedSeats[key] = [...movie.bookedSeats];
  state.bookedSeats[key].push(...seats);

  // Save booking to state
  const booking = {
    ticketId,
    movieId: movie.id,
    movieTitle: movie.title,
    movieEmoji: movie.emoji,
    showtime,
    date,
    seats,
    totalAmount,
    userDetails,
    bookedAt: new Date().toISOString(),
    status: 'Confirmed'
  };
  state.bookings.unshift(booking);

  // Reset seat selection
  state.selectedSeats = [];

  closeOverlay('bookingFormOverlay');
  showConfirmation(booking);
}

// ============================================================
// CONFIRMATION
// ============================================================
function showConfirmation(booking) {
  const card = $('ticketCard');
  card.innerHTML = `
    <div class="ticket-row">
      <span>Movie</span>
      <span>${booking.movieEmoji} ${booking.movieTitle}</span>
    </div>
    <div class="ticket-row">
      <span>Show Date</span>
      <span>${formatDate(booking.date)}</span>
    </div>
    <div class="ticket-row">
      <span>Showtime</span>
      <span>${booking.showtime}</span>
    </div>
    <div class="ticket-row">
      <span>Seats</span>
      <span>${booking.seats.join(', ')}</span>
    </div>
    <div class="ticket-row">
      <span>Name</span>
      <span>${booking.userDetails.name}</span>
    </div>
    <div class="ticket-row">
      <span>Employee ID</span>
      <span>${booking.userDetails.empId}</span>
    </div>
    <div class="ticket-row">
      <span>Payment</span>
      <span>${capitalizePayment(booking.userDetails.payment)} ✓</span>
    </div>
    <div class="ticket-row">
      <span>Total Paid</span>
      <span>₹${booking.totalAmount.toLocaleString('en-IN')}</span>
    </div>
    <div class="ticket-id">TICKET ID: ${booking.ticketId}</div>
  `;

  openOverlay('confirmOverlay');
  showToast('Booking confirmed! Enjoy your movie 🎉', 'success');
}

function capitalizePayment(p) {
  const map = { upi: 'UPI Payment', card: 'Card Payment', netbanking: 'Net Banking' };
  return map[p] || p;
}

$('closeConfirm').addEventListener('click', () => {
  closeOverlay('confirmOverlay');
});

$('downloadTicket').addEventListener('click', () => {
  const booking = state.bookings[0];
  if (!booking) return;

  const content = `
=================================
        CINEVAULT TICKET
  NTPC LTD. Movie Booking System
=================================
Ticket ID : ${booking.ticketId}
Movie     : ${booking.movieTitle}
Date      : ${formatDate(booking.date)}
Showtime  : ${booking.showtime}
Seats     : ${booking.seats.join(', ')}
---------------------------------
Name      : ${booking.userDetails.name}
Emp. ID   : ${booking.userDetails.empId}
Email     : ${booking.userDetails.email}
Phone     : ${booking.userDetails.phone}
---------------------------------
Amount    : Rs. ${booking.totalAmount}
Payment   : ${capitalizePayment(booking.userDetails.payment)}
Status    : CONFIRMED ✓
=================================
Venue: CineVault Multiplex
NTPC Township, Talcher, Odisha
=================================
  `.trim();

  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${booking.ticketId}.txt`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Ticket downloaded!', 'success');
});

// ============================================================
// MY BOOKINGS
// ============================================================
$('myBookingsBtn').addEventListener('click', () => openMyBookings());

function openMyBookings() {
  const list = $('bookingsList');
  if (!state.bookings.length) {
    list.innerHTML = `
      <div class="no-bookings">
        <p style="font-size:40px;margin-bottom:12px">🎟️</p>
        <p>No bookings yet!</p>
        <p class="hint">Book a movie to see your tickets here.</p>
      </div>`;
  } else {
    list.innerHTML = state.bookings.map(b => `
      <div class="booking-list-item">
        <div>
          <div class="booking-list-movie">${b.movieEmoji} ${b.movieTitle}</div>
          <div class="booking-list-details">
            ${formatDate(b.date)} · ${b.showtime} · Seats: ${b.seats.join(', ')} · ₹${b.totalAmount}
          </div>
          <div class="booking-list-details" style="margin-top:4px;font-family:monospace;font-size:11px;color:var(--text-dimmer)">
            ID: ${b.ticketId}
          </div>
        </div>
        <div class="booking-list-status">✓ ${b.status}</div>
      </div>
    `).join('');
  }
  openOverlay('myBookingsOverlay');
}

$('closeMyBookings').addEventListener('click', () => closeOverlay('myBookingsOverlay'));
$('myBookingsOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeOverlay('myBookingsOverlay');
});

// ============================================================
// SEARCH & FILTER
// ============================================================
function filterMovies() {
  const query = $('searchInput').value.toLowerCase().trim();
  const genre = $('genreFilter').value;

  state.filteredMovies = MOVIES.filter(m => {
    const matchQuery = !query ||
      m.title.toLowerCase().includes(query) ||
      m.genre.toLowerCase().includes(query) ||
      m.cast.toLowerCase().includes(query) ||
      m.description.toLowerCase().includes(query);
    const matchGenre = !genre || m.genre === genre;
    return matchQuery && matchGenre;
  });
  renderMovies(state.filteredMovies);
}

$('searchBtn').addEventListener('click', filterMovies);
$('searchInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') filterMovies(); });
$('genreFilter').addEventListener('change', filterMovies);

// ============================================================
// AUTH
// ============================================================
$('loginToggle').addEventListener('click', () => {
  $('loginTab').click();
  openOverlay('authOverlay');
});
$('registerToggle').addEventListener('click', () => {
  $('registerTab').click();
  openOverlay('authOverlay');
});
$('closeAuth').addEventListener('click', () => closeOverlay('authOverlay'));
$('authOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeOverlay('authOverlay');
});

$('loginTab').addEventListener('click', function() {
  this.classList.add('active');
  $('registerTab').classList.remove('active');
  $('loginForm').classList.remove('hidden');
  $('registerForm').classList.add('hidden');
});

$('registerTab').addEventListener('click', function() {
  this.classList.add('active');
  $('loginTab').classList.remove('active');
  $('registerForm').classList.remove('hidden');
  $('loginForm').classList.add('hidden');
});

$('loginBtn').addEventListener('click', () => {
  const id = $('loginId').value.trim();
  const pass = $('loginPass').value.trim();
  if (!id || !pass) {
    showToast('Please enter your credentials', 'error');
    return;
  }
  state.user = { name: 'Guest User', email: id, empId: 'NTPC-GUEST' };
  updateHeaderAuth();
  closeOverlay('authOverlay');
  showToast(`Welcome back! Logged in as ${id}`, 'success');
});

$('registerBtn').addEventListener('click', () => {
  const name = $('regName').value.trim();
  const email = $('regEmail').value.trim();
  const empId = $('regEmpId').value.trim();
  const pass = $('regPass').value.trim();
  if (!name || !email || !pass) {
    showToast('Please fill in all fields', 'error');
    return;
  }
  state.user = { name, email, empId };
  updateHeaderAuth();
  closeOverlay('authOverlay');
  showToast(`Account created! Welcome, ${name} 🎉`, 'success');
});

function updateHeaderAuth() {
  if (state.user) {
    $('loginToggle').textContent = state.user.name.split(' ')[0];
    $('loginToggle').style.color = 'var(--gold)';
    $('registerToggle').textContent = 'Logout';
    $('registerToggle').onclick = () => {
      state.user = null;
      $('loginToggle').textContent = 'Login';
      $('loginToggle').style.color = '';
      $('loginToggle').onclick = null;
      $('registerToggle').textContent = 'Register';
      $('registerToggle').onclick = null;
      rebindAuth();
      showToast('Logged out successfully');
    };
  }
}

function rebindAuth() {
  $('loginToggle').addEventListener('click', () => {
    $('loginTab').click();
    openOverlay('authOverlay');
  }, { once: true });
  $('registerToggle').addEventListener('click', () => {
    $('registerTab').click();
    openOverlay('authOverlay');
  }, { once: true });
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  renderMovies(state.filteredMovies);

  // Set min date for booking
  const today = getTodayDate();
  $('bookingDate').min = today;
  $('bookingDate').value = today;

  console.log('%c🎬 CineVault — Movie Ticket Booking System', 'color:#e8c97a;font-size:16px;font-weight:bold');
  console.log('%cDeveloped at NTPC Ltd., Talcher, Odisha', 'color:#9996a0');
  console.log('%cBy Shakti Swarup Dash (Regd. No. 2201292273)', 'color:#9996a0');
  console.log('%cGuided by: Y. Sriniwas Rao & Sh. Subasish Das', 'color:#9996a0');
});

// Expose globally for inline onclick
window.openMovieModal = openMovieModal;
window.selectShowtime = selectShowtime;
window.toggleSeat = toggleSeat;
