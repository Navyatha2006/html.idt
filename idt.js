const inputs = document.querySelectorAll('.food-qty');
const totalDisplay = document.getElementById('totalAmount');

function calculateTotal() {
  let total = 0;
  inputs.forEach(input => {
    const quantity = parseInt(input.value) || 0;
    const price = parseFloat(input.dataset.price);
    total += quantity * price;
  });
  totalDisplay.textContent = total.toFixed(2);
}

inputs.forEach(input => {
  input.addEventListener('input', calculateTotal);
});
