const form = document.getElementById("formulario");

form.addEventListener("submit", async function (e) {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try{
    const res = await pedir("/api/auth/login", "POST", { email: email, password: password });
    localStorage.setItem("token", res.token);
    irPagina(res.usuari.rol);
  }catch(error){
    mensaje(error.message, "error");
  }
});
