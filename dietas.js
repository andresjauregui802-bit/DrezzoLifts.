function generarDieta() {

    var edad = parseInt(document.getElementById("edad").value);
    var peso = parseFloat(document.getElementById("peso").value);
    var altura = parseInt(document.getElementById("altura").value);
    var genero = document.getElementById("genero").value;
    var objetivo = document.getElementById("objetivo").value;
    var resultado = document.getElementById("resultado");

    if (isNaN(edad) || isNaN(peso) || isNaN(altura)) {
        resultado.innerHTML = "<p style='color:red'>Completa todos los datos correctamente.</p>";
        return;
    }

    // TMB
    var tmb;
    if (genero === "hombre") {
        tmb = (10 * peso) + (6.25 * altura) - (5 * edad) + 5;
    } else {
        tmb = (10 * peso) + (6.25 * altura) - (5 * edad) - 161;
    }

    var calorias = tmb * 1.55;
    if (objetivo === "deficit") calorias *= 0.8;
    if (objetivo === "superavit") calorias *= 1.15;
    calorias = Math.round(calorias);

    var proteina = Math.round(peso * 2);
    var grasas = Math.round(peso * 0.9);
    var kcalProte = proteina * 4;
    var kcalGrasa = grasas * 9;
    var carbos = Math.round((calorias - (kcalProte + kcalGrasa)) / 4);

    var html = "";
    html += "<h2>Dieta Recomendada</h2>";
    html += "<p><strong>Calorías diarias:</strong> " + calorias + " kcal</p>";
    html += "<p><strong>Proteínas:</strong> " + proteina + " g</p>";
    html += "<p><strong>Carbohidratos:</strong> " + carbos + " g</p>";
    html += "<p><strong>Grasas:</strong> " + grasas + " g</p>";

    html += "<table>";
    html += "<tr><th>Comida</th><th>Alimentos (gramos)</th><th>Macros aprox.</th></tr>";

    html += "<tr><td>Desayuno</td><td>Avena 70g<br>Huevos 2 unidades<br>Fruta 100g</td><td>35g Prot / 65g Carb / 20g Grasas</td></tr>";
    html += "<tr><td>Almuerzo</td><td>Arroz cocido 150g<br>Pechuga de pollo 180g<br>Aceite de oliva 10g</td><td>45g Prot / 45g Carb / 15g Grasas</td></tr>";
    html += "<tr><td>Merienda</td><td>Yogur griego 200g<br>Almendras 20g</td><td>30g Prot / 15g Carb / 15g Grasas</td></tr>";
    html += "<tr><td>Cena</td><td>Pescado blanco 200g<br>Papas cocidas 200g<br>Verduras libres</td><td>40g Prot / 40g Carb / 5g Grasas</td></tr>";

    html += "</table>";
    html += "<p><strong>Consejo profesional:</strong> Ajusta porciones según progreso.</p>";

    resultado.innerHTML = html;
}