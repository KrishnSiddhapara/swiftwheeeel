(() => {
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const password = document.getElementById('regPassword');
      const confirmPassword = document.getElementById('confirmPassword');
      const message = document.getElementById('registerMessage');

      if (password.value !== confirmPassword.value) {
        confirmPassword.classList.add('is-invalid');
        message.textContent = 'Please fix the form errors and try again.';
        message.className = 'small text-danger text-center mt-3 mb-0';
        return;
      }

      confirmPassword.classList.remove('is-invalid');
      message.textContent = 'Account created successfully! Redirecting to login...';
      message.className = 'small text-success text-center mt-3 mb-0';
    });
  }

  const bikeSearch = document.getElementById('bikeSearch');
  const availabilityFilter = document.getElementById('availabilityFilter');
  const bikeItems = document.querySelectorAll('.bike-item');

  const filterBikes = () => {
    if (!bikeItems.length) return;
    const query = bikeSearch ? bikeSearch.value.trim().toLowerCase() : '';
    const filter = availabilityFilter ? availabilityFilter.value : 'all';

    bikeItems.forEach((item) => {
      const name = item.dataset.name.toLowerCase();
      const status = item.dataset.status;
      const matchesQuery = name.includes(query);
      const matchesFilter = filter === 'all' || filter === status;
      item.classList.toggle('d-none', !(matchesQuery && matchesFilter));
    });
  };

  bikeSearch?.addEventListener('input', filterBikes);
  availabilityFilter?.addEventListener('change', filterBikes);

  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    const startTime = document.getElementById('startTime');
    const endTime = document.getElementById('endTime');
    const hourlyRate = document.getElementById('hourlyRate');
    const summaryDuration = document.getElementById('summaryDuration');
    const summaryPrice = document.getElementById('summaryPrice');
    const bookingMessage = document.getElementById('bookingMessage');

    const calculateBooking = () => {
      const start = new Date(startTime.value);
      const end = new Date(endTime.value);
      const rate = Number(hourlyRate.value);

      if (!startTime.value || !endTime.value || end <= start) {
        summaryDuration.textContent = '0 hrs';
        summaryPrice.textContent = '$0.00';
        return null;
      }

      const diffHours = (end - start) / (1000 * 60 * 60);
      const total = diffHours * rate;
      summaryDuration.textContent = `${diffHours.toFixed(1)} hrs`;
      summaryPrice.textContent = `$${total.toFixed(2)}`;
      return { diffHours, total };
    };

    [startTime, endTime, hourlyRate].forEach((input) => input.addEventListener('input', calculateBooking));

    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const calc = calculateBooking();
      if (!calc) {
        bookingMessage.textContent = 'Please select a valid ride start and end time.';
        bookingMessage.className = 'small mt-3 mb-0 text-danger';
        return;
      }

      bookingMessage.textContent = `Booking confirmed for ${calc.diffHours.toFixed(1)} hrs. Have a great ride!`;
      bookingMessage.className = 'small mt-3 mb-0 text-success';
    });
  }
})();
