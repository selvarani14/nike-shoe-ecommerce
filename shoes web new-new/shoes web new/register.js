document.getElementById('registerForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const username = document.getElementById('regUsername').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const errorContainer = document.getElementById('errorMessage');

  errorContainer.innerText = '';

  if (!username || !email || !password || !confirmPassword) {
    errorContainer.innerText = "All fields are required.";
    return;
  }

  if (password !== confirmPassword) {
    errorContainer.innerText = "Passwords do not match.";
    return;
  }

  // ✅ Send data to PHP backend
  fetch('register.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password })
  })
  

  .then(res => res.json())
  .then(data => {
    if (data.success) {
      errorContainer.style.color = "green";
      errorContainer.innerText = data.message;
      setTimeout(() => window.location.href = 'login.html', 1500);
    } else {
      errorContainer.innerText = data.message || "Something went wrong.";
    }
  })
  .catch(err => {
    errorContainer.innerText = "Server error.";
    console.error("Fetch error:", err);
  });
});
