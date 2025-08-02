const form = document.getElementById('reservationForm');

function markInvalid(field, message) {
  field.classList.add('invalid');
  document.getElementById(field.id + 'Error').textContent = message;
}

function clearInvalid(field) {
  field.classList.remove('invalid');
  document.getElementById(field.id + 'Error').textContent = '';
}

function validateName() {
  const f = form.guestName;
  const re = /^[A-Za-z\s]{3,35}$/;
  if (!re.test(f.value.trim())) {
    markInvalid(f, '3–35 letters only.');
    return false;
  }
  clearInvalid(f);
  return true;
}

function validatePhone() {
  const f = form.phoneNo;
  const re = /^\d{3} \d{3} \d{4}$/;
  if (!re.test(f.value.trim())) {
    markInvalid(f, 'Format: 123 456 7890.');
    return false;
  }
  clearInvalid(f);
  return true;
}

function validateEmail() {
  const f = form.email;
  const re = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
  if (!re.test(f.value.trim())) {
    markInvalid(f, 'Lowercase only, valid email.');
    return false;
  }
  clearInvalid(f);
  return true;
}

function validateNonEmpty(field) {
  if (!field.value.trim()) {
    markInvalid(field, 'This field is required.');
    return false;
  }
  clearInvalid(field);
  return true;
}

function validateFile() {
  const f = form.passport;
  if (f.files.length === 0) {
    markInvalid(f, 'Please upload a file.');
    return false;
  }
  clearInvalid(f);
  return true;
}

function validateNumber() {
  const f = form.numDays;
  if (f.value === '' || Number(f.value) < 1) {
    markInvalid(f, 'Enter a number ≥ 1.');
    return false;
  }
  clearInvalid(f);
  return true;
}

form.addEventListener('submit', function(e) {
  let ok = true;
  if (!validateName()) ok = false;
  if (!validatePhone()) ok = false;
  if (!validateEmail()) ok = false;
  if (!validateNonEmpty(form.arrivalDate)) ok = false;
  if (!validateNonEmpty(form.arrivalTime)) ok = false;
  if (!validateFile()) ok = false;
  if (!validateNumber()) ok = false;
  if (!validateNonEmpty(form.comments)) ok = false;

  if (!ok) {
    e.preventDefault();
    alert('Please fix the highlighted fields.');
  }
});

// clear error on user input/change
['guestName','phoneNo','email','arrivalDate','arrivalTime','passport','numDays','comments']
  .forEach(id => {
    const el = form[id];
    const evt = (el.type === 'file') ? 'change' : 'input';
    el.addEventListener(evt, () => clearInvalid(el));
  });
