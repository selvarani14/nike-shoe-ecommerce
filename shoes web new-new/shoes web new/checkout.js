document.addEventListener("DOMContentLoaded", function () {
    const isLoggedIn = sessionStorage.getItem('loggedIn');
  
    if (!isLoggedIn) {
      alert("Please login to proceed to checkout.");
      window.location.href = "login.html"; // redirect to login page
      return;
    }
  
    document.getElementById('checkoutForm').addEventListener('submit', function(e) {
      e.preventDefault();
  
      const data = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        cardNumber: document.getElementById('cardNumber').value,
        expMonth: document.getElementById('expMonth').value,
        expYear: document.getElementById('expYear').value,
        cvv: document.getElementById('cvv').value
      };
  
      fetch('checkout.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      .then(res => res.json())
      .then(response => {
        document.getElementById('checkoutMessage').innerText = response.message;
        if (response.success) {
          setTimeout(() => window.location.href = 'index.html', 1500);
        }
      })
      .catch(err => {
        document.getElementById('checkoutMessage').innerText = "Error processing payment.";
      });
    });
  });
  