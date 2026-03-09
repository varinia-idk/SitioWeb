 // EJERCICIO 1: Multiplicar
        function multiplicar() {
            var valor1 = parseFloat(document.getElementById('num1').value);
            var valor2 = parseFloat(document.getElementById('num2').value);
            var resultado = valor1 * valor2;
            document.getElementById('total').value = resultado;
        }

        // EJERCICIO 2: Cambiar color
        function cambiarColor() {
            var btn = document.getElementById('btnCambiarColor');
            var colorAleatorio = '#' + Math.floor(Math.random()*16777215).toString(16);
            btn.style.backgroundColor = colorAleatorio;
        }

        // EJERCICIO 3: Mensaje hover
        function mostrarMensaje() {
            var msg = document.getElementById('mensajeHover');
            msg.style.display = 'block';
            msg.textContent = '¡Hi!, Papas con queso';
        }

        function ocultarMensaje() {
            document.getElementById('mensajeHover').style.display = 'none';
        }

        // EJERCICIO 4: Calificación
        function calcularCalificacion() {
            var nota = parseFloat(document.getElementById('nota').value);
            var resultado = document.getElementById('resultadoNota');
            var calificacion;

            if (nota >= 0 && nota < 3) calificacion = 'Muy deficiente';
            else if (nota >= 3 && nota < 5) calificacion = 'Insuficiente';
            else if (nota >= 5 && nota < 6) calificacion = 'Suficiente';
            else if (nota >= 6 && nota < 7) calificacion = 'Bien';
            else if (nota >= 7 && nota < 9) calificacion = 'Notable';
            else if (nota >= 9 && nota <= 10) calificacion = 'Sobresaliente';
            else calificacion = 'Nota inválida';

            resultado.style.display = 'block';
            resultado.textContent = 'Nota: ' + nota + ' - Calificación: ' + calificacion;
        }

        // EJERCICIO 5: Área triángulo
        function calcularArea() {
            var base = parseFloat(document.getElementById('base').value);
            var altura = parseFloat(document.getElementById('altura').value);
            var area = (base * altura) / 2;
            var resultado = document.getElementById('resultadoArea');
            resultado.style.display = 'block';
            resultado.textContent = 'Área = (' + base + ' × ' + altura + ') / 2 = ' + area.toFixed(2);
        }

        // EJERCICIO 6: Par o Impar
        function verificarParImpar() {
            var numero = parseInt(document.getElementById('numeroParImpar').value);
            var resultado = document.getElementById('resultadoParImpar');
            var tipo = (numero % 2 === 0) ? 'PAR ' : 'IMPAR ';
            resultado.style.display = 'block';
            resultado.textContent = 'El número ' + numero + ' es ' + tipo;
        }

        // EJERCICIO 7: Día de la semana
        function obtenerDia() {
            var numeroDia = parseInt(document.getElementById('numeroDia').value);
            var resultado = document.getElementById('resultadoDia');
            var dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
            
            if (numeroDia >= 1 && numeroDia <= 7) {
                resultado.textContent = 'Día ' + numeroDia + ': ' + dias[numeroDia - 1];
            } else {
                resultado.textContent = 'Número inválido (debe ser 1-7)';
            }
            resultado.style.display = 'block';
        }

        // EJERCICIO 8: Fibonacci
        function generarFibonacci() {
            var n = parseInt(document.getElementById('cantFibonacci').value);
            var resultado = document.getElementById('resultadoFibonacci');
            var fibonacci = [0, 1];

            for (var i = 2; i < n; i++) {
                fibonacci[i] = fibonacci[i-1] + fibonacci[i-2];
            }

            resultado.style.display = 'block';
            resultado.innerHTML = '<strong>Serie Fibonacci:</strong><br>' + fibonacci.join(', ');
        }

        // EJERCICIO 9: Tablas de multiplicar
        function generarTablas() {
            var resultado = document.getElementById('resultadoTablas');
            var html = '';

            for (var i = 1; i <= 10; i++) {
                html += '<strong>Tabla del ' + i + ':</strong><br>';
                for (var j = 1; j <= 10; j++) {
                    html += i + ' × ' + j + ' = ' + (i * j) + '<br>';
                }
                html += '<br>';
            }

            resultado.style.display = 'block';
            resultado.innerHTML = html;
        }

        // EJERCICIO 10: Suma naturales
        function sumarNaturales() {
            var n = parseInt(document.getElementById('numeroNaturales').value);
            var suma = 0;

            for (var i = 1; i <= n; i++) {
                suma += i;
            }

            var resultado = document.getElementById('resultadoSuma');
            resultado.style.display = 'block';
            resultado.textContent = 'Suma de 1 hasta ' + n + ' = ' + suma;
        }

        // EJERCICIO 11: Invertir cadena
        function invertirTexto() {
            var texto = document.getElementById('textoInvertir').value;
            var textoInvertido = texto.split('').reverse().join('');
            var resultado = document.getElementById('resultadoInvertir');
            resultado.style.display = 'block';
            resultado.textContent = textoInvertido;
        }

        // EJERCICIO 12: División por restas
        function dividirPorRestas() {
            var dividendo = parseInt(document.getElementById('dividendo').value);
            var divisor = parseInt(document.getElementById('divisor').value);
            var cociente = 0;
            var resto = dividendo;

            while (resto >= divisor) {
                resto -= divisor;
                cociente++;
            }

            var resultado = document.getElementById('resultadoDivision');
            resultado.style.display = 'block';
            resultado.textContent = 'Cociente: ' + cociente + ' | Resto: ' + resto;
        }

        // EJERCICIO 13: Suma array
        function sumarArray() {
            var numeros = [5, 10, 15, 20, 25, 30, 35, 40];
            var suma = 0;

            for (var i = 0; i < numeros.length; i++) {
                suma += numeros[i];
            }

            var resultado = document.getElementById('resultadoSumaArray');
            resultado.style.display = 'block';
            resultado.textContent = 'Array: [' + numeros.join(', ') + '] | Suma total: ' + suma;
        }

        // EJERCICIO 14: Buscar elemento
        function buscarElemento() {
            var numeros = [10, 20, 30, 40, 50, 60, 70, 80];
            var buscar = parseInt(document.getElementById('elementoBuscar').value);
            var encontrado = false;
            var posicion = -1;

            for (var i = 0; i < numeros.length; i++) {
                if (numeros[i] === buscar) {
                    encontrado = true;
                    posicion = i;
                    break;
                }
            }

            var resultado = document.getElementById('resultadoBuscar');
            resultado.style.display = 'block';
            if (encontrado) {
                resultado.textContent = ' Elemento ' + buscar + ' encontrado en posición ' + posicion;
            } else {
                resultado.textContent = ' Elemento ' + buscar + ' NO encontrado';
            }
        }

        // EJERCICIO 15: Ordenar array
        function ordenarArray() {
            var numeros = [64, 34, 25, 12, 22, 11, 90];
            var ordenados = numeros.slice().sort(function(a, b) { return a - b; });

            var resultado = document.getElementById('resultadoOrdenar');
            resultado.style.display = 'block';
            resultado.innerHTML = '<strong>Original:</strong> [' + numeros.join(', ') + ']<br>' +
                                 '<strong>Ordenado:</strong> [' + ordenados.join(', ') + ']';
        }