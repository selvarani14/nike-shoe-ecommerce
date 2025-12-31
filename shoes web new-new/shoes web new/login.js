document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent form from refreshing the page
  
    // No validation required
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
  
    // Simulate successful login (assume any username/password is valid)
    sessionStorage.setItem('loggedIn', 'true');
    alert('Login successful!');
    window.location.href = 'index.html';
  });
  