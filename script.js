function aleatorio(){ 
  const chistes = [
    "—¿Cuál es el animal más antiguo? —La cebra, porque está en blanco y negro.",
    "—Profesor, ¿me puede castigar por algo que no he hecho? —Claro que no. —¡Qué bien! Porque no hice la tarea."
  ];
  const elegido = chistes[Math.floor(Math.random()*chistes.length)];
  document.getElementById("chiste").textContent = elegido;
}