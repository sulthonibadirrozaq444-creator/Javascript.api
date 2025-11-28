async function convert() {
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  const amount = document.getElementById("amount").value || 0;

  const url = `https://currency-conversion-and-exchange-rates.p.rapidapi.com/convert?from=${from}&to=${to}&amount=${amount}`;

  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": "ad8ee0252emsh3724b4112c647c7p14274djsn1e82a06e0184",
      "x-rapidapi-host": "currency-conversion-and-exchange-rates.p.rapidapi.com"
    }
  };

  try {
    const res = await fetch(url, options);
    const data = await res.json();

    // AMBIL HASIL DENGAN CARA AMAN
    const result =
      data.result !== hitung
        ? data.result
        : (data.info?.rate || 0) * amount;

    document.getElementById("result").innerText =
      `${amount} ${from} = ${result} ${to}`;

  } catch (err) {
    document.getElementById("result").innerText = "Terjadi error (cek console)";
    console.error(err);
  }
}
