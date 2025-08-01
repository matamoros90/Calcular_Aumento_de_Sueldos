 function calcularAumentos() {
  let sueldo;
  let totalAntiguos = 0;
  let totalNuevos = 0;

  while (true) {
    sueldo = parseFloat(prompt("Ingrese el sueldo del empleado (-1 para terminar):"));

    if (isNaN(sueldo)) {
      alert("⚠️ Ingrese un número válido.");
      continue;
    }

    if (sueldo === -1) break;

    if (sueldo < 0) {
      alert("⚠️ El sueldo no puede ser negativo. Use -1 solo para salir.");
      continue;
    }

    let aumento = sueldo < 1000 ? sueldo * 0.15 : sueldo * 0.12;
    let nuevoSueldo = sueldo + aumento;

    alert(
      `💼 Sueldo actual: Q${sueldo.toFixed(2)}\n📈 Aumento: Q${aumento.toFixed(2)}\n💰 Nuevo sueldo: Q${nuevoSueldo.toFixed(2)}`
    );

    totalAntiguos += sueldo;
    totalNuevos += nuevoSueldo;
  }

  document.getElementById("resultado").innerHTML = `
    🔹 Suma total de sueldos anteriores: <strong>Q${totalAntiguos.toFixed(2)}</strong><br>
    🔸 Suma total de sueldos nuevos: <strong>Q${totalNuevos.toFixed(2)}</strong>
  `;
}