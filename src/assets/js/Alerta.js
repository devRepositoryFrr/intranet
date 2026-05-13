import $ from 'jquery';

// ✅ Función que usa la alerta React global
function Alert_(mensaje, tipo) {
    // ✅ Verificar si la función global existe
    if (window.mostrarAlertaGlobal) {
        window.mostrarAlertaGlobal(mensaje, tipo);
    } else {
        // ✅ Fallback: crear alerta temporal en el DOM
        console.warn('Alerta global no disponible, usando fallback');
        
        // Crear elemento temporal
        let alertaDiv = document.getElementById('alertaTemporal');
        if (!alertaDiv) {
            alertaDiv = document.createElement('div');
            alertaDiv.id = 'alertaTemporal';
            alertaDiv.style.position = 'fixed';
            alertaDiv.style.top = '80px';
            alertaDiv.style.right = '20px';
            alertaDiv.style.zIndex = '10000';
            alertaDiv.style.maxWidth = '400px';
            alertaDiv.style.padding = '15px';
            alertaDiv.style.borderRadius = '8px';
            alertaDiv.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
            document.body.appendChild(alertaDiv);
        }
        
        // Aplicar estilos y contenido
        alertaDiv.className = `alert ${tipo}`;
        alertaDiv.innerHTML = `
            <button onclick="this.parentElement.remove()" style="float: right; background: none; border: none; font-size: 18px; cursor: pointer; margin-left: 10px;">×</button>
            ${mensaje}
        `;
        alertaDiv.style.display = 'block';
        
        // Auto-remover después de 5 segundos
        setTimeout(() => {
            if (alertaDiv && alertaDiv.parentElement) {
                alertaDiv.remove();
            }
        }, 5000);
    }
}

export default Alert_;

