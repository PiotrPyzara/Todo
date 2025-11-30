document
  .getElementById("registerForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault(); // Zatrzymujemy domyślną akcję formularza

    const email = document.getElementById("email").value; // Pobieramy email z formularza
    const password = document.getElementById("password").value; // Pobieramy hasło

    const res = await fetch("/api/auth/register", {
      method: "POST", // Ustawiamy metodę POST
      headers: { "Content-Type": "application/json" }, // Określamy typ przesyłanych danych
      body: JSON.stringify({ email, password }), // Przesyłamy dane rejestracji
    });

    const data = await res.json(); // Parsujemy odpowiedź

    if (res.ok) {
      window.location.href = "/login.html"; // Jeśli rejestracja się powiodła, przekierowujemy na logowanie
    } else {
      document.getElementById("error").textContent = data.message; // Wyświetlamy błąd w formularzu
    }
  });
