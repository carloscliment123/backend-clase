const API = "http://localhost:3000";

async function pedir(ruta, metodo, datos) {
  const opciones = {
    method: metodo,
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + localStorage.getItem("token")
    }
  };
  if(datos){
    opciones.body = JSON.stringify(datos);
  }

  let res;
  try {
    res = await fetch(API + ruta, opciones);
  } catch (error) {
    throw new Error("No se ha podido conectar con el servidor");
  }

  const json = await res.json();

  if(!res.ok){
    if(res.status==401 && ruta=="/api/auth/login"){
      throw new Error("Correo o contraseña incorrectos");
    }
    if(res.status==401){
      salir();
    }
    throw new Error(json.error);
  }
  return json;
}

function mensaje(texto, tipo) {
  const p = document.getElementById("mensaje");
  p.textContent = texto;
  p.className = tipo;
}

function irPagina(rol) {
  if(rol=="professor"){
    window.location.href = "avaluacio.html";
  }else{
    window.location.href = "notes.html";
  }
}

function salir() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}

async function cerrarSesion() {
  try{
    await pedir("/api/auth/logout", "POST");
  }catch(error){
    console.log(error.message);
  }
  salir();
}

function celda(tr, texto) {
  const td = document.createElement("td");
  td.textContent = texto;
  tr.appendChild(td);
}
