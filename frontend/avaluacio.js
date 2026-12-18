const select = document.getElementById("alumnos");
const tabla = document.getElementById("filas");
let alumnos = [];
let modulos = [];

async function cargar() {
  if(!localStorage.getItem("token")){
    salir();
    return;
  }

  try{
    const usuario = await pedir("/api/auth/me", "GET");
    if(usuario.rol!="professor"){
      irPagina(usuario.rol);
      return;
    }
    document.getElementById("nombre").textContent = usuario.nom;

    modulos = await pedir("/api/moduls", "GET");
    alumnos = await pedir("/api/notes/me/alumnes", "GET");

    for(const a of alumnos){
      const op = document.createElement("option");
      op.value = a.id;
      op.textContent = a.nom + " (" + a.curs + ")";
      select.appendChild(op);
    }
  }catch(error){
    mensaje(error.message, "error");
  }
}

async function cargarNotas() {
  tabla.textContent = "";
  mensaje("", "");
  if(select.value==""){
    return;
  }

  const alumno = alumnos.find((a) => a.id == select.value);
  try{
    const notas = await pedir("/api/notes/alumnes/" + alumno.id, "GET");
    for(const m of modulos){
      if(m.curs==alumno.curs){
        const x = notas.find((n) => n.modulId == m.id);
        fila(alumno.id, m, x);
      }
    }
  }catch(error){
    mensaje(error.message, "error");
  }
}

function fila(alumnoId, modulo, nota) {
  const tr = document.createElement("tr");
  celda(tr, modulo.codi + " - " + modulo.nom);

  const inputNota = document.createElement("input");
  inputNota.setAttribute("placeholder", "Nota");

  const inputComentario = document.createElement("input");
  inputComentario.type = "text";
  inputComentario.placeholder = "Comentario";

  if(nota){
    inputNota.value = nota.valor;
    inputComentario.value = nota.comentari;
  }

  const boton = document.createElement("button");
  boton.textContent = "Guardar";
  boton.addEventListener("click", function () {
    guardar(alumnoId, modulo.id, inputNota.value, inputComentario.value);
  });

  const td1 = document.createElement("td");
  td1.appendChild(inputNota);
  const td2 = document.createElement("td");
  td2.appendChild(inputComentario);
  const td3 = document.createElement("td");
  td3.appendChild(boton);
  tr.appendChild(td1);
  tr.appendChild(td2);
  tr.appendChild(td3);

  tabla.appendChild(tr);
}

async function guardar(alumnoId, modulId, valor, comentario) {
  const n = Number(valor);
  if(valor.trim()=="" || isNaN(n) || n<0 || n>10){
    mensaje("Tienes que escribir una nota entre 0 y 10", "error");
    return;
  }

  try{
    await pedir("/api/notes/alumnes/" + alumnoId + "/moduls/" + modulId, "PUT", { valor: n, comentari: comentario });
    mensaje("Nota guardada correctamente", "correcto");
  }catch(error){
    mensaje(error.message, "error");
  }
}

select.addEventListener("change", cargarNotas);
document.getElementById("cerrar").addEventListener("click", cerrarSesion);
cargar();
