let amigos = []

function agregarAmigo() {
  let  amigo = document.getElementById("amigo").value;

  if (amigo.trim() === "") {
    alert("Por favor escribe un nombre.");
    return;
  }

  amigos.push(amigo);
  console.log(`Amigo ${amigo} added.`);
  console.log(`Amigos ${amigos} list updated.`);
}