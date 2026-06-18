// Travel Safe Adventure Interactivity

// Currency Converter Demo
function convertCurrency(amount, from, to) {
  // Simple demo conversion rates
  const rates = {
    USD: { EUR: 0.92, NGN: 1500 },
    EUR: { USD: 1.09, NGN: 1600 },
    NGN: { USD: 0.00067, EUR: 0.00062 }
  };

  if (rates[from] && rates[from][to]) {
    return amount * rates[from][to];
  } else {
    return null;
  }
}

// Attach event listener if on currency page
if (document.body.classList.contains("currency")) {
  const form = document.querySelector("form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const amount = parseFloat(form.querySelector("input[type='number']").value);
    const from = form.querySelectorAll("input")[1].value.toUpperCase();
    const to = form.querySelectorAll("input")[2].value.toUpperCase();

    const result = convertCurrency(amount, from, to);
    alert(result ? `${amount} ${from} = ${result.toFixed(2)} ${to}` : "Conversion not available");
  });
}

// Search Destinations Demo
if (document.body.classList.contains("search")) {
  const form = document.querySelector("form");
  const results = document.querySelector(".results");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = form.querySelector("input").value;
    results.innerHTML = `<p>Searching for "${query}"... (demo results)</p>`;
  });
}

// Map Demo
if (document.body.classList.contains("map")) {
  const mapContainer = document.querySelector(".map-container");
  mapContainer.innerHTML = "<p>🗺️ Map would load here (demo placeholder)</p>";
}
