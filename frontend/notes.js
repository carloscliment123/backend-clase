async function cargar() {
  if(!localStorage.getItem("token")){
    salir();
    return;
  }

  try{
    const usuario = await pedir("/api/auth/me", "GET");
    if(usuario.rol!="alumne"){
      irPagina(usuario.rol);
      return;
    }
    document.getElementById("nombre").textContent = usuario.nom;

    const modulos = await pedir("/api/moduls", "GET");
    const notas = await pedir("/api/notes/me", "GET");
    const tabla = document.getElementById("filas");

    for(const m of modulos){
      const x = notas.find((n) => n.modulId == m.id);
      const tr = document.createElement("tr");
      celda(tr, m.codi + " - " + m.nom);
      if(x){
        celda(tr, x.valor);
        celda(tr, x.comentari);
      }else{
        celda(tr, "Sin nota");
        celda(tr, "");
      }
      tabla.appendChild(tr);
    }
  }catch(error){
    mensaje(error.message, "error");
  }
}

document.getElementById("cerrar").addEventListener("click", cerrarSesion);
cargar();
