async function convertCurrency(amount, from, to) {
  const res = await fetch(`https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${amount}`);
  const data = await res.json();
  return data.result;
}

document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const amount = document.querySelector("input[placeholder='Enter amount']").value;
  const from = document.querySelector("input[placeholder='USD']").value;
  const to = document.querySelector("input[placeholder='EUR']").value;

  const result = await convertCurrency(amount, from, to);
  document.querySelector(".card").insertAdjacentHTML("beforeend", `<p>Converted: ${result} ${to}</p>`);
});
