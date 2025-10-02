document.addEventListener('DOMContentLoaded', function () {
  // --- Datepicker (safe guard if element missing) ---
  const dobElem = document.getElementById('dob');
  if (dobElem && typeof Datepicker === 'function') {
    new Datepicker(dobElem, { autohide: true, format: 'MM-dd' });
  }

  // --- Uncheck all boxes by default (Firefox) ---
  document.querySelectorAll('.form-check-input').forEach(c => c.checked = false);

  // --- Checkbox change -> show/hide balloon images with animation ---
  const card = document.getElementById('checkbox-card');
  if (card) {
    card.addEventListener('change', function (e) {
      if (!e.target.classList.contains('form-check-input')) return;
      const img = document.getElementById(e.target.id + 'Img');
      if (!img) return;

      // Make visible when animating in
      img.style.visibility = 'visible';
      // clear previous animation classes
      img.classList.remove('animate__animated', 'animate__bounceInDown', 'animate__bounceOutUp');

      if (e.target.checked) {
        img.classList.add('animate__animated', 'animate__bounceInDown');
        img.addEventListener('animationend', function handler() {
          // keep visible after it finishes in
          img.classList.remove('animate__bounceInDown');
          img.removeEventListener('animationend', handler);
        }, { once: true });
      } else {
        img.classList.add('animate__animated', 'animate__bounceOutUp');
        img.addEventListener('animationend', function handler() {
          // hide after out animation completes
          img.classList.remove('animate__bounceOutUp', 'animate__animated');
          img.style.visibility = 'hidden';
          img.removeEventListener('animationend', handler);
        }, { once: true });
      }
    });
  }

  // --- Random attention seeker animation for the title ---
  const attentionSeekers = [
    'bounce','flash','pulse','rubberBand','shakeX','shakeY',
    'headShake','swing','tada','wobble','jello','heartBeat'
  ];

  const title = document.getElementById('title');
  if (title) {
    // Remove any of those animate__<name> classes just in case
    attentionSeekers.forEach(a => title.classList.remove('animate__' + a));

    const anim = attentionSeekers[Math.floor(Math.random() * attentionSeekers.length)];
    title.classList.add('animate__' + anim);

    // remove after animation so it can re-run later
    title.addEventListener('animationend', function handler() {
      title.classList.remove('animate__' + anim);
      title.removeEventListener('animationend', handler);
    }, { once: true });
  }

  // --- Toast helper 
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (toast) {
      toast.textContent = message;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3000);
    } else {
      // fallback so it doesn't silently fail
      alert(message);
    }
  }

  // --- Submit button 
  const submitBtn = document.getElementById('submit'); // matches your HTML
  if (submitBtn) {
    submitBtn.addEventListener('click', function (e) {
      e.preventDefault(); // stop form submission
      // count checked checkboxes (your HTML uses .form-check-input)
      const balloons = document.querySelectorAll('.form-check-input:checked');
      if (balloons.length === 0) {
        showToast('Please select at least one balloon!');
      } else {
        showToast('Balloons submitted successfully!');
      }
    });
  }

  // --- Toggle all (only if a button with id="toggleAll" exists) ---
  const toggleBtn = document.getElementById('toggleAll');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const checkboxes = Array.from(document.querySelectorAll('.form-check-input'));
      const allChecked = checkboxes.length > 0 && checkboxes.every(cb => cb.checked);
      checkboxes.forEach(cb => { cb.checked = !allChecked; cb.dispatchEvent(new Event('change', { bubbles: true })); });
    });
  }

  const clearBtn = document.getElementById('clearForm');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      // Reset the entire form fields
      document.querySelector('form').reset();

      // Hide balloon images and remove animation classes
      document.querySelectorAll('.ball').forEach(img => {
        img.classList.remove('animate__animated', 'animate__bounceInDown', 'animate__bounceOutUp');
        img.style.visibility = 'hidden';
      });

      // Reset the title color if it was changed on hover
      const title = document.getElementById('title');
      if (title) title.style.color = '';
    });
  }

  // --- Hover labels change the title color (limited to labels inside #checkbox-card) ---
  const labels = document.querySelectorAll('#checkbox-card label');
  labels.forEach(label => {
    const color = label.textContent.trim().split(' ')[0].toLowerCase();
    label.addEventListener('mouseover', () => { if (title) title.style.color = color; });
    label.addEventListener('mouseout', () => { if (title) title.style.color = ''; });
  });
});