////////////////////////////////////////////////////////////////// Librerías importadas

import $ from 'jquery'; 
import "datatables.net-dt/css/dataTables.dataTables.min.css"; 
import "datatables.net-dt/js/dataTables.dataTables"; 
import 'datatables.net'; 
import '../../assets/css/scroll.css'; 
import '../../assets/css/modal.css'; 
import '../../assets/css/content.css'; 
import '../../assets/css/listas.css'; 
import '../../assets/css/reservacion.css'; 
import '../../assets/css/emergente.css'; 
import '../../assets/css/datepicker.css'; 
import '../../assets/js/jquery.serializeToJSON.js'; 
import '../../assets/js/soporte.js'; 
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { getUserCredenciales } from '../../utils/storage';

var api_cnfg = "https://sistemaintegral.conavi.gob.mx:81";
var nomina;

const limpiar = () => {
    $("#modal").css("display", "none");
    $("#content-cn").css("display", "none");
    $('html').css("overflow", "");

    // 🔹 En lugar de .empty(), solo reseteamos valores y estados
    $('#anioSelect').val('').prop('selectedIndex', 0);
    $('#tipoSelect').val('').prop('selectedIndex', 0).prop('disabled', true);
    $('#periodoSelect').val('').prop('selectedIndex', 0).prop('disabled', true);

    // 🔹 Oculta el botón de descarga
    $('#btnDown').hide();

    // 🔹 Limpia DataTable sin destruirla
    if ($.fn.DataTable.isDataTable('#archivosTable')) {
        const table = $('#archivosTable').DataTable();
        table.clear().draw(); // borra filas, pero mantiene configuración
    }

    // 🔹 Limpia variable global
    nomina = null;
};


var lang = {
    "sProcessing": "Procesando...",
    "sLengthMenu": "Mostrar _MENU_ registros",
    "sZeroRecords": "No se encontraron resultados",
    "sEmptyTable": "Ningún dato disponible en esta tabla",
    "sInfo": "Mostrando registros del _START_ al _END_ de un total de _TOTAL_ registros",
    "sInfoEmpty": "Mostrando registros del 0 al 0 de un total de 0 registros",
    "sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
    "sInfoPostFix": "",
    "sSearch": "Buscar:",
    "sUrl": "",
    "sInfoThousands": ",",
    "sLoadingRecords": "Cargando...",
    "oPaginate": {
        "sFirst": "Primero",
        "sLast": "Último",
        "sNext": "Siguiente",
        "sPrevious": "Anterior"
    },
    "oAria": {
        "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
        "sSortDescending": ": Activar para ordenar la columna de manera descendente"
    }
};

const DownloadZip = async () => {
    try {
        const response = await axios.post(
            api_cnfg + "/api/downNomina/",
            { nomina: nomina },
            { responseType: 'blob' }
        );
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', nomina+'.zip'); 
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
    } catch (err) {
        console.error('Error al descargar el archivo ZIP:', err);
    }
};

export default function ModalCn() { 
    useEffect(() => {
        let empleado;
        const user = getUserCredenciales();
        if (!user) {
            window.location.href = "/int/#/"; 
            return;
        }
        $.each(user, function (key, val) {
            empleado = val.num_empleado.toString().padStart(8,0);
        });

        const getNomina = async () => {
            try {
                const res = await axios.get(api_cnfg + "/api/lstNominaEmp/" + empleado);
                let data = res.data;

                let dataTable;
                if ($.fn.DataTable.isDataTable('#archivosTable')) {
                    dataTable = $('#archivosTable').DataTable();
                    dataTable.clear().draw();
                } else {
                    dataTable = $('#archivosTable').DataTable({
                        language: lang,
                        searching: false,
                        paging: false,
                        info: false,
                        columns: [
                            { title: "Archivo", data: "archivo" },
                            { title: "Extensión", data: "extension" },
                            { title: "Año", data: "anio" },
                            { title: "Tipo", data: "tipo" },
                            { title: "Periodo", data: "periodo" },
                        ]
                    });
                }

                const tipoLabels = {
                    "1": "Ordinario",
                    "11": "Extraordinario"
                };

                const anioSelect = $('#anioSelect');
                const tipoSelect = $('#tipoSelect');
                const periodoSelect = $('#periodoSelect');
                const btnDown = $("#btnDown");

                anioSelect.empty().append('<option value="" disabled selected>Selecciona un Año</option>');
                tipoSelect.empty().append('<option value="" disabled selected>Selecciona tipo</option>').prop('disabled', true);
                periodoSelect.empty().append('<option value="" disabled selected>Selecciona periodo</option>').prop('disabled', true);
                btnDown.hide();

                if (Object.keys(data).length === 0 || !data.children) return;

                // --- Llenado del select de Año ---
                const availableYears = new Set();
                data.children.forEach(yearDir => {
                    if (yearDir.type === 'directory' && /^\d{4}$/.test(yearDir.name) && yearDir.children) {
                        yearDir.children.forEach(periodDir => {
                            if (periodDir.children && periodDir.children.length > 0) {
                                availableYears.add(yearDir.name);
                            }
                        });
                    }
                });
                Array.from(availableYears).sort().forEach(year => {
                    anioSelect.append(`<option value="${year}">${year}</option>`);
                });

                // === Evento: Año seleccionado ===
                anioSelect.on('change', function () {
                    const selectedYear = $(this).val();

                    tipoSelect.prop('disabled', true).empty().append('<option value="" disabled selected>Selecciona tipo</option>');
                    periodoSelect.prop('disabled', true).empty().append('<option value="" disabled selected>Selecciona periodo</option>');
                    btnDown.hide();
                    dataTable.clear().draw();

                    if (!selectedYear) return;

                    const yearDir = data.children.find(d => d.name === selectedYear);
                    if (!yearDir || !yearDir.children) return;

                    const uniqueTipos = new Set();
                    const periodDirRegex = /^(PDF|XML)_(\d{1,3})_(\d{1,2})$/;

                    yearDir.children.forEach(periodDir => {
                        const match = periodDir.name.match(periodDirRegex);
                        if (match && periodDir.children && periodDir.children.length > 0) {
                            uniqueTipos.add(match[2]);
                        }
                    });

                    if (uniqueTipos.size === 0) {
                        tipoSelect.prop('disabled', true);
                        return;
                    }

                    const tiposOrdenados = Array.from(uniqueTipos).map(t => Number(t)).sort((a, b) => a - b);
                    tipoSelect.prop('disabled', false);
                    tiposOrdenados.forEach(tipoNum => {
                        const tipoStr = tipoNum.toString();
                        tipoSelect.append(`<option value="${tipoStr}">${tipoLabels[tipoStr] || 'Tipo ' + tipoStr}</option>`);
                    });
                });

                // === Evento: Tipo seleccionado ===
                tipoSelect.on('change', function () {
                    const selectedYear = anioSelect.val();
                    const selectedTipo = $(this).val();

                    periodoSelect.prop('disabled', true).empty().append('<option value="" disabled selected>Selecciona periodo</option>');
                    btnDown.hide();
                    dataTable.clear().draw();

                    if (!selectedYear || !selectedTipo) return;

                    const yearDir = data.children.find(d => d.name === selectedYear);
                    if (!yearDir || !yearDir.children) return;

                    const uniquePeriodos = new Set();
                    const periodDirRegex = /^(PDF|XML)_(\d{1,3})_(\d{1,2})$/;

                    yearDir.children.forEach(periodDir => {
                        const match = periodDir.name.match(periodDirRegex);
                        if (match && match[2] === selectedTipo && periodDir.children && periodDir.children.length > 0) {
                            const firstPeriodPart = match[3];
                            uniquePeriodos.add(`${selectedTipo}_${firstPeriodPart}`);
                        }
                    });

                    const sortedPeriodos = Array.from(uniquePeriodos).sort((a, b) => {
                        const [aType, aNum] = a.split('_').map(Number);
                        const [bType, bNum] = b.split('_').map(Number);
                        if (aType !== bType) return aType - bType;
                        return aNum - bNum;
                    });

                    periodoSelect.prop('disabled', false);
                    sortedPeriodos.forEach(periodo => {
                        periodoSelect.append(`<option value="${periodo}">${periodo}</option>`);
                    });
                });

                // === Evento: Periodo seleccionado ===
                periodoSelect.on('change', function () {
                    const selectedYear = anioSelect.val();
                    const selectedTipo = tipoSelect.val();
                    const selectedPeriodo = $(this).val();

                    btnDown.hide();
                    dataTable.clear().draw();

                    if (!selectedYear || !selectedTipo || !selectedPeriodo) return;

                    const yearDir = data.children.find(d => d.name === selectedYear);
                    if (!yearDir || !yearDir.children) return;

                    let files = [];
                    const periodParts = selectedPeriodo.split('_');
                    const typeForDir = periodParts[0];
                    const secondPartForDir = periodParts[1];
                    const periodDirNamePattern = new RegExp(`^(PDF|XML)_${typeForDir}_${secondPartForDir}$`);

                    yearDir.children.forEach(d => {
                        const match = d.name.match(periodDirNamePattern);
                        if (match && d.children && d.children.length > 0) {
                            d.children.forEach(file => {
                                if (file.type === 'file') {
                                    files.push({
                                        archivo: file.name,
                                        extension: file.name.split('.').pop(),
                                        anio: selectedYear,
                                        tipo: tipoLabels[selectedTipo] || 'Tipo ' + selectedTipo,
                                        periodo: selectedPeriodo,
                                        name: file.name.split('.').shift(),
                                    });
                                }
                            });
                        }
                    });

                    dataTable.rows.add(files).draw();
                    if (files.length > 0) {
                        btnDown.show();
                        nomina = files[0].name;
                    } else {
                        btnDown.hide();
                    }
                });

            } catch (err) {
                console.error('Error al obtener la lista de nóminas:', err);
                $('#anioSelect, #tipoSelect, #periodoSelect').prop('disabled', true);
                $('#btnDown').hide();
            }
        };

        getNomina();

    }, []);

    return (
        <div id='content-cn' className='modal-content' style={{ display: "none", overflow: "hidden" }}>
            <div className='modal-header'>
                <h4 id='titulo-modal' style={{ fontWeight: 300 }}>Archivos de Nómina</h4>
            </div>
            <div className='modal-body' style={{ overflowX: "auto", overflowY: "auto", padding: 20 }}>
                <div className="row mb-3">
                    <div className="col-md-4">
                        <label className="form-label">Año</label>
                        <select id="anioSelect" className="form-control" defaultValue="">
                            <option value="" disabled>Selecciona un año</option>
                        </select>
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">Tipo</label>
                        <select id="tipoSelect" className="form-control" defaultValue="" disabled>
                            <option value="" disabled>Selecciona tipo</option>
                        </select>
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">Periodo</label>
                        <select id="periodoSelect" className="form-control" defaultValue="" disabled>
                            <option value="" disabled>Selecciona periodo</option>
                        </select>
                    </div>
                </div>
                <button id="btnDown" className="btn btn-primary" style={{ display: 'none' }} onClick={DownloadZip}>Descargar ZIP</button>
                <table id='archivosTable' className='display nowrap' style={{ width: "100%" }}></table>
            </div>
            <div className='modal-footer'>
                <button className='btn btn-secondary' onClick={limpiar}>Cerrar</button>
            </div>
        </div>
    )
}
