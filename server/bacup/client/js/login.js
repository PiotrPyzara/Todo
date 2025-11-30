document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault(); // Zatrzymujemy domyślną akcję formularza

  const email = document.getElementById("email").value; // Pobieramy wpisany email
  const password = document.getElementById("password").value; // Pobieramy wpisane hasło

  const res = await fetch("/api/auth/login", {
    method: "POST", // Ustawiamy metodę POST
    headers: { "Content-Type": "application/json" }, // Informujemy o formacie danych
    body: JSON.stringify({ email, password }), // Wysyłamy dane logowania jako JSON
  });

  const data = await res.json(); // Parsujemy odpowiedź jako JSON

  if (res.ok) {
    // Jeśli logowanie się powiodło
    localStorage.setItem("token", data.token); // Zapisujemy token w localStorage
    window.location.href = "/"; // Przekierowujemy na stronę główną
  } else {
    document.getElementById("error").textContent = data.message; // Wyświetlamy błąd użytkownikowi
  }
});
