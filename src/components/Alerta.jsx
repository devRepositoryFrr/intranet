import React, { useState } from 'react';
import '../assets/css/sesion.css';

export default function Alerta() {
    // ✅ Estado para controlar si la alerta debe mostrarse
    const [mostrarAlerta, setMostrarAlerta] = useState(false);
    const [mensaje, setMensaje] = useState('');
    const [tipo, setTipo] = useState('');

    // ✅ Función global para activar la alerta desde otros componentes
    window.mostrarAlertaGlobal = (msg, tipoAlerta) => {
        setMensaje(msg);
        setTipo(tipoAlerta);
        setMostrarAlerta(true);
        
        // Auto-ocultar después de 5 segundos
        setTimeout(() => {
            setMostrarAlerta(false);
        }, 5000);
    };

    // ✅ Función para cerrar manualmente
    const cerrarAlerta = () => {
        setMostrarAlerta(false);
    };

    // ✅ Solo renderizar si mostrarAlerta es true
    if (!mostrarAlerta) {
        return null; // No mostrar nada
    }

    return (
        <div 
            className={`alert ${tipo}`}
            style={{
                position: 'fixed',
                top: '80px',
                right: '20px',
                zIndex: 10000,
                maxWidth: '400px',
                padding: '15px',
                borderRadius: '8px',
                animation: 'alertSlideIn 0.3s ease-out',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
                fontSize: '14px'
            }}
        >
            <button 
                type="button" 
                onClick={cerrarAlerta}
                style={{
                    float: 'right',
                    background: 'none',
                    border: 'none',
                    fontSize: '18px',
                    cursor: 'pointer',
                    marginLeft: '10px'
                }}
            >
                ×
            </button>
            <div dangerouslySetInnerHTML={{ __html: mensaje }} />
        </div>
    );
}
