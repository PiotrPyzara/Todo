document
  .getElementById("loginForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    console.log(data); 

    if (res.ok) {
      localStorage.setItem("token", data.token);
      window.location.href = "/";
    } else {
      document.getElementById("error").textContent = data.message;
    }
  });
