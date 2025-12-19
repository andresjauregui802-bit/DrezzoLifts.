function rutina() {
    // Obtener valores
    let edad = parseInt(document.getElementById("edad").value);
    let peso = parseFloat(document.getElementById("peso").value);
    let objetivo = document.getElementById("objetivo").value;
    let nivel = document.getElementById("nivel").value;
    let genero = document.getElementById("genero").value;
    let resultado = document.getElementById("resultado");

    // Validación
    if (isNaN(edad) || isNaN(peso) || edad <= 0 || peso <= 0) {
        resultado.innerHTML = "<p style='color:red'>Por favor ingresa edad y peso válidos.</p>";
        return;
    }

    // Cálculo de cargas aproximadas (referencias realistas)
    let sentadilla = Math.round(peso * 1.0);
    let pressBanca = Math.round(peso * 0.6);
    let pesoMuerto = Math.round(peso * 1.1);

    // Inicio del HTML
    let html = "<h2>Rutina recomendada</h2>";

    html += `
        <p><strong>Calentamiento:</strong> 810 minutos de cardio suave +
        movilidad de caderas, hombros y columna.</p>
    `;

    /* =======================
       PRINCIPIANTE
    ======================= */
    if (nivel === "principiante") {

        html += `
        <p><strong>Split:</strong> Full Body 3 días por semana</p>

        <table>
            <tr>
                <th>Día</th>
                <th>Ejercicio</th>
                <th>Series x Reps</th>
                <th>Descanso</th>
            </tr>

            <tr>
                <td>Lunes</td>
                <td>Sentadilla (${sentadilla} kg)</td>
                <td>3×1012</td>
                <td>6090s</td>
            </tr>

            <tr>
                <td>Lunes</td>
                <td>Press banca (${pressBanca} kg)</td>
                <td>3×810</td>
                <td>6090s</td>
            </tr>

            <tr>
                <td>Lunes</td>
                <td>Remo con barra</td>
                <td>3×1012</td>
                <td>6090s</td>
            </tr>

            <tr>
                <td>Miércoles</td>
                <td>Peso muerto (${pesoMuerto} kg)</td>
                <td>3×810</td>
                <td>90120s</td>
            </tr>

            <tr>
                <td>Miércoles</td>
                <td>Press militar</td>
                <td>3×810</td>
                <td>6090s</td>
            </tr>

            <tr>
                <td>Viernes</td>
                <td>Hip Thrust</td>
                <td>3×1215</td>
                <td>6090s</td>
            </tr>
        </table>
        `;
    }

    /* =======================
       INTERMEDIO
    ======================= */
    else if (nivel === "intermedio") {

        if (genero === "hombre") {
            html += `
            <p><strong>Split:</strong> Upper / Lower (4 días)</p>

            <table>
                <tr>
                    <th>Día</th>
                    <th>Entrenamiento</th>
                    <th>Series</th>
                    <th>Descanso</th>
                </tr>

                <tr>
                    <td>Lunes</td>
                    <td>Pecho + Espalda</td>
                    <td>4×812</td>
                    <td>6090s</td>
                </tr>

                <tr>
                    <td>Martes</td>
                    <td>Piernas completas</td>
                    <td>4×812</td>
                    <td>90120s</td>
                </tr>

                <tr>
                    <td>Jueves</td>
                    <td>Hombros + Brazos</td>
                    <td>4×1012</td>
                    <td>6090s</td>
                </tr>

                <tr>
                    <td>Viernes</td>
                    <td>Piernas (énfasis fuerza)</td>
                    <td>4×810</td>
                    <td>90120s</td>
                </tr>
            </table>
            `;
        } else {
            html += `
            <p><strong>Split:</strong> Upper / Lower (énfasis glúteos)</p>

            <table>
                <tr>
                    <th>Día</th>
                    <th>Entrenamiento</th>
                    <th>Series</th>
                    <th>Descanso</th>
                </tr>

                <tr>
                    <td>Lunes</td>
                    <td>Glúteos + Pierna</td>
                    <td>4×1015</td>
                    <td>6090s</td>
                </tr>

                <tr>
                    <td>Martes</td>
                    <td>Espalda + Hombros</td>
                    <td>4×812</td>
                    <td>6090s</td>
                </tr>

                <tr>
                    <td>Jueves</td>
                    <td>Glúteos + Femorales</td>
                    <td>4×1015</td>
                    <td>6090s</td>
                </tr>

                <tr>
                    <td>Viernes</td>
                    <td>Pecho + Brazos</td>
                    <td>4×812</td>
                    <td>6090s</td>
                </tr>
            </table>
            `;
        }
    }

    /* =======================
       AVANZADO
    ======================= */
    else if (nivel === "avanzado") {

        html += `
        <p><strong>Split:</strong> Push / Pull / Legs (6 días)</p>

        <table>
            <tr>
                <th>Día</th>
                <th>Entrenamiento</th>
                <th>Series</th>
                <th>Descanso</th>
            </tr>

            <tr>
                <td>Lunes</td>
                <td>Push (Pecho, Hombro, Tríceps)</td>
                <td>4×812</td>
                <td>6090s</td>
            </tr>

            <tr>
                <td>Martes</td>
                <td>Pull (Espalda, Bíceps)</td>
                <td>4×812</td>
                <td>6090s</td>
            </tr>

            <tr>
                <td>Miércoles</td>
                <td>Legs (Pierna completa)</td>
                <td>4×1015</td>
                <td>90120s</td>
            </tr>

            <tr>
                <td>Jueves</td>
                <td>Push Variado</td>
                <td>4×812</td>
                <td>6090s</td>
            </tr>

            <tr>
                <td>Viernes</td>
                <td>Pull Variado</td>
                <td>4×812</td>
                <td>6090s</td>
            </tr>

            <tr>
                <td>Sábado</td>
                <td>Legs + Glúteos</td>
                <td>4×1215</td>
                <td>90120s</td>
            </tr>
        </table>
        `;
    }

    html += `
        <p><strong>Enfriamiento:</strong>
        10 minutos de estiramientos y movilidad para mejorar la recuperación.</p>
    `;

    resultado.innerHTML = html;
}