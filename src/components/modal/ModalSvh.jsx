import $, { each, error } from 'jquery';
import '../../assets/css/scroll.css';
import '../../assets/css/modal.css';
import '../../assets/css/content.css';
import '../../assets/css/datepicker.css';
import '../../assets/css/bitacora.css';

import Alert from '../../assets/js/Alerta.js';
import Axios from 'axios';
import { useEffect } from 'react';
import { getUserCredenciales } from '../../utils/storage';

const host = "https://sistemaintegral.conavi.gob.mx:81";
//const host = "http://localhost:3001";

export default function ModalSvh() {
    // Siempre garantizamos un user seguro
    const user = getUserCredenciales() || [{ email: "notloged", nombre: "", puesto: "", area: "" }];

    // Subject del correo
    const mail_ = JSON.parse(localStorage.getItem('credenciales')) || [{ email: "notloged", nombre: "" }];
    const subject = "nsanchez@conavi.gob.mx;gmiguel@conavi.gob.mx;rtorralba@conavi.gob.mx;" + mail_[0].email;

    // Validaciones
    const validar = (id, require) => {
        let do_ = true;
        if ($("#" + id).val().length < require) {
            $("#" + id + "-errorVH").show();
            $("#alert-" + id + "-errorVH").addClass("hidden");
            do_ = false;
        } else {
            $("#" + id + "-errorVH").hide();
        }
        return do_;
    }

    const validarrd = (id) => {
        let do_ = true;
        if ($("#" + id).val().length < 0) {
            $("#" + id + "-errorVH").show();
            $("#alert-" + id + "-errorVH").addClass("hidden");
            do_ = false;
        } else {
            $("#" + id + "-errorVH").hide();
        }
        return do_;
    }

    const validarCmb = (id) => {
        let do_ = true;
        if ($("#" + id).val() == 0) {
            $("#" + id + "-errorVH").show();
            do_ = false;
        } else {
            $("#" + id + "-errorVH").hide();
        }
        return do_;
    }

    const enviarEmail = (aplicativo, cuerpo, asunto, mensaje, modulo, img1, img2, img3, img4, img5) => {
        Axios.post(host + "/api/send_mail", {
            aplicativo,
            cuerpo,
            asunto,
            mensaje,
            subject,
            modulo,
            img1,
            img2,
            img3,
            img4,
            img5
        });
    }

    const validaCampos = () => {
        let do_ = true;
        const elementos = $(".errorVH_v").map(function () {
            return this.id;
        }).get();

        for (let i = 0; i < elementos.length; i++) {
            if ($("#" + elementos[i]).css("display") !== "none") {
                do_ = false;
                $("#" + elementos[i].replace("-errorVH", "")).focus();
                break;
            }
        }
        return do_;
    }

    const submitInsert = () => {
        const userSafe = getUserCredenciales() || [{ email: "notloged", nombre: "", puesto: "", area: "" }];
        const usuarioEmail = userSafe[0].email || "notloged";
        const usuarioNombre = userSafe[0].nombre || "";
        const usuarioPuesto = userSafe[0].puesto || "";
        const usuarioArea = userSafe[0].area || "";

        if (!validaCampos()) {
            Alert("Por favor completa todos los campos requeridos", "alertaOp alert-notification alert-warning alert-dismissible");
            return;
        }

        const fechaInicioVal = $("#fecha_inicio_v").val();
        const fechaTerminoVal = $("#fecha_termino_v").val();

        if (!fechaInicioVal || !fechaTerminoVal) {
            Alert("Debes ingresar fecha y hora de inicio y término", "alertaOp alert-notification alert-warning alert-dismissible");
            return;
        }

        const d1 = new Date(fechaInicioVal);
        const d2 = new Date(fechaTerminoVal);

        if (isNaN(d1.getTime()) || isNaN(d2.getTime())) {
            Alert("Las fechas ingresadas no son válidas", "alertaOp alert-notification alert-warning alert-dismissible");
            return;
        }

        const formatoHora = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
        const fechai = d1.toLocaleDateString() + " " + new Intl.DateTimeFormat('en-US', formatoHora).format(d1);
        const fechaf = d2.toLocaleDateString() + " " + new Intl.DateTimeFormat('en-US', formatoHora).format(d2);

        const puesto_a = $('#Jefe_v').find('option:selected').attr('puesto') || "";
        const nombre_a = $('#Jefe_v').find('option:selected').attr('nombre') || "";
        const email_a = $('#Jefe_v').find('option:selected').attr('email') || "";

        if (validaCampos()) {
            Axios.post(host + '/api/solicitud_vehiculo', {
                usuario_v: usuarioEmail,
                telefono_v: $("#telefono_v").val(),
                motivo_solicitud_v: $("#motivo_solicitud_v").val(),
                descripcion_ruta_v: $("#descripcion_ruta_v").val(),
                numero_personas_v: $("#numero_personas_v").val(),
                personal_manejo_v: $("#personal_manejo_v:checked").val(),
                fecha_inicio_v: $("#fecha_inicio_v").val(),
                fecha_termino_v: $("#fecha_termino_v").val(),
                tipo_camino_v: $("#tipo_camino_v option:selected").val(),
                observacion_v: $("#observacion_v").val()
            }).then((response) => {
                if (response.data !== "") {
                    Alert("¡Solicitud realizada con<strong> éxito</strong>!", "alertaOp alert-notification alert-success alert-dismissible");

                    enviarEmail(
                        "INTRANET - CONAVI:",
                        `Nueva solicitud de vehículo de <strong>${usuarioNombre}</strong>.  Si necesitas más detalles puedes escribirle al solicitante a: 
                        <p><span style='color:#821b3f'>●</span><strong>${usuarioEmail}</strong></p>
                        <p><span style='color:#821b3f'>Puesto: </span><strong>${usuarioPuesto}</strong></p>
                        <p><span style='color:#821b3f'>Área: </span><strong>${usuarioArea}</strong></p>
                        <p><span style='color:#821b3f'>●</span><strong>${$("#telefono_v").val()}</strong></p>`,
                        "<p style='text-align:center'><strong>**Datos adicionales**</strong></p>",
                        `<p><span style='color:#821b3f'>●Motivo de la solicitud: </span><strong>${$("#motivo_solicitud_v").val()}</strong></p>
                        <p><span style='color:#821b3f'>●Lugar, ubicación o destino de la Comisión: </span><strong>${$("#descripcion_ruta_v").val()}</strong></p>
                        <p><span style='color:#821b3f'>●¿Requiere personal de manejo?: </span><strong>${$("#personal_manejo_v:checked").val()}</strong></p>
                        <p><span style='color:#821b3f'>●Fecha y hora de inicio: </span><strong>${fechai}</strong></p>
                        <p><span style='color:#821b3f'>●Fecha y hora de termino: </span><strong>${fechaf}</strong></p>
                        <p><span style='color:#821b3f'>●Tipo de camino: </span><strong>${$("#tipo_camino_v option:selected").val()}</strong></p>
                        <p><span style='color:#821b3f'>●Número de personas: </span><strong>${$("#numero_personas_v").val()}</strong></p>`,
                        "Nueva solicitud de vehículo",
                        $("#t-sp1").val(),
                        $("#t-sp2").val(),
                        $("#t-sp3").val(),
                        $("#t-sp4").val(),
                        $("#t-sp5").val()
                    );

                    limpiar();
                } else {
                    Alert("<strong>Ocurrió un error</strong> al realizar esta solicitud.", "alertaOp alert-notification alert-danger alert-dismissible");
                }
            }).catch((err) => { /* console.log(err) */ });
        }
    };

    const limpiar = () => {
        $("#modal").hide();
        $("#content-svh").hide();
        $("html").css("overflow", "");

        $("input[type='text'], input[type='datetime-local'], textarea").val("");

        $("select").each(function () {
            if ($(this).attr("id") !== "Jefe_v") {
                $(this).val("0");
            }
        });

        $("input[type='radio'], input[type='checkbox']").prop("checked", false);

        $(".errorVH, .errorVH_v").hide();
    };

    useEffect(() => {
        const userSafe = getUserCredenciales() || [{ email: "notloged", nombre: "", puesto: "", area: "" }];
        if (!userSafe || userSafe.length === 0) {
            window.location.href = "/int/#/";
            return;
        }

        const select = $("#Jefe_v");
        select.empty();
        select.append(
            `<option puesto="${userSafe[0].puesto || ""}" nombre="${userSafe[0].nombre || ""}" email="${userSafe[0].email || ""}">${userSafe[0].nombre || "Usuario"}</option>`
        );
    }, []);

    return (
        <div id='content-svh' className='modal-content' style={{ display: "none", overflow: "hidden" }}>
            <div className='modal-header'>
                <h4 id='titulo-modal' style={{ fontWeight: 300 }}>Solicitar vehículo</h4>
            </div>
            <div className='modal-body' style={{ height: 450, overflowX: "auto", overflowY: "auto" }}>
                <p>Usuario:</p>
                <select className="form-control" id="Jefe_v"></select>


				<p className="top-buffer-x25">Teléfono de Contacto</p>
				<div>
					<label style={{ fontSize: 12 }}>Caracteres restantes: <span className="crt-count" style={{ fontSize: 12 }}>10</span></label>
					<textarea maxLength="10" minLength="10"
						id="telefono_v"
						placeholder="Especifica tu numero telefónico"
						style={{ resize: "none" }} className='form-control  max text numonly'
						onChange={(e) => validar(e.target.id, e.target.minLength)}
					>
					</textarea>
					<label id="telefono_v-errorVH" className="errorVH_v errorVH" htmlFor="telefono_v" >Campo requerido *</label>
				</div>

				<p className="top-buffer-x25">Motivo de la Solicitud:</p>
				<div>
					<label style={{ fontSize: 12 }}>Caracteres restantes: <span className="crt-count" style={{ fontSize: 12 }}>250</span></label>
					<textarea maxLength="250" minLength="1"
						id="motivo_solicitud_v"
						placeholder="Especifica el motivo de la solicitud"
						style={{ resize: "none" }} className='form-control  max text'
						onChange={(e) => validar(e.target.id, e.target.minLength)}
					>
					</textarea>
					<label id="motivo_solicitud_v-errorVH" className="errorVH_v errorVH" htmlFor="motivo_solicitud_v" >Campo requerido *</label>
				</div>

				<p className="top-buffer-x25">Lugar, ubicación o destino de la Comisión:</p>
				<div>
					<label style={{ fontSize: 12 }}>Caracteres restantes: <span className="crt-count" style={{ fontSize: 12 }}>250</span></label>
					<textarea maxLength="250" minLength="1"
						id="descripcion_ruta_v"
						placeholder="Especifica el lugar, ubicación o destino de la Comisión"
						style={{ resize: "none" }} className='form-control  max text'
						onChange={(e) => validar(e.target.id, e.target.minLength)}
					>
					</textarea>
					<label id="descripcion_ruta_v-errorVH" className="errorVH_v errorVH" htmlFor="descripcion_ruta_v" >Campo requerido *</label>
				</div>

				<p className="top-buffer-x25">Número de personas:</p>
				<div>
					<label style={{ fontSize: 12 }}>Caracteres restantes: <span className="crt-count" style={{ fontSize: 12 }}>2</span></label>
					<textarea maxLength="2" minLength="1"
						id="numero_personas_v"
						placeholder="Especifica el número de personas"
						style={{ resize: "none" }} className='form-control  max text numonly'
						onChange={(e) => validar(e.target.id, e.target.minLength)}
					>
					</textarea>

				</div>

				<p className="top-buffer-x25">Personal para manejo del vehículo (sujeto a disponibilidad):</p>
				<div>
					<input className="check" id="personal_manejo_v" type="radio" name="personal_manejo_v" value="Si"
						onChange={(e) => validarrd(e.target.id)} /> Si<br />
					<input className="check" id="personal_manejo_v" type="radio" name="personal_manejo_v" value="No"
						onChange={(e) => validarrd(e.target.id)} /> No<br />
					<label id="personal_manejo_v-errorVH" className="errorVH_v errorVH" htmlFor="personal_manejo_v" >Campo requerido *</label>
				</div>

				<p className="top-buffer-x25">Fecha y hora de inicio del servicio:</p>
				<div>
					<input type="datetime-local" className="form-control datetime text" id="fecha_inicio_v" minLength="1"
						onChange={(e) => validar(e.target.id, e.target.minLength)}

					></input><br />
					<label id="fecha_inicio_v-errorVH" className="errorVH_v errorVH" htmlFor="fecha_inicio_v" >Campo requerido *</label>
				</div>

				<p className="top-buffer-x25">Fecha y hora de termino del servicio:</p>
				<div>
					<input type="datetime-local" className="form-control datetime text" id="fecha_termino_v" minLength="1"
						onChange={(e) => validar(e.target.id, e.target.minLength)}></input><br />
					<label id="fecha_termino_v-errorVH" className="errorVH_v errorVH" htmlFor="fecha_termino_v" >Campo requerido *</label>
				</div>

				<p className="top-buffer-x25">Tipo de camino</p>
				<div>
					<select className="form-control" name="tipo_camino_v" id="tipo_camino_v"
					onChange={(e) => validarCmb(e.target.id, e.target.minLength)} >
					<option value="0">--SELECCIONA--</option>
						<option value="ASFALTO">Asfalto</option>
						<option value="TERRACERIA">Terracería</option>
					</select>
					
					<label id="tipo_camino_v-errorVH" className="errorVH_v errorVH" htmlFor="tipo_camino_v" >Campo requerido *</label> 
				</div>
				<p className="top-buffer-x25">Observaciones:</p>
				<div>
					<label style={{ fontSize: 12 }}>Caracteres restantes: <span className="crt-count" style={{ fontSize: 12 }}>250</span></label>
					<textarea maxLength="250" minLength="1"
						id="observacion_v"
						placeholder="Especifica observaciones"
						style={{ resize: "none" }} className='form-control  max text'
						onChange={(e) => validar(e.target.id, e.target.minLength)}
					>
					</textarea>
					<label id="observacion_v-errorVH" className="errorVH_v errorVH" htmlFor="observacion_v" >Campo requerido *</label>
				</div>
				<br></br>
		
				{/* ✅ Agregar clase específica para notas informativas */}
				<div className="alert alert-info nota-informativa" style={{ textAlign: "justify" }}>
					<p className="p-center"><strong>Nota:</strong></p>
					<br></br>
					<p id="nota1">*Es importante recordarle que, <strong>LA SOLICITUD DEL VEHÍCULO DEBERÁ REALIZARSE CON 3 DÍAS HÁBILES DE ANTICIPACIÓN,</strong> en horario de<strong> 09:00 a 19:00 horas</strong> y <strong>SE LE ASIGNARÁ UN VEHÍCULO EN UN PLAZO de 24 horas.</strong></p>
					<br></br>
					<p id="nota_2">*<strong>Al inicio </strong>de cada servicio, <strong>SE DEBERÁ LLENAR LA BITÁCORA CON LOS DATOS DE LA COMISIÓN, ESCRIBIR EL KILOMETRAJE Y COMBUSTIBLE INICIAL</strong> (tomar foto) y deberá ser<strong> FIRMADA POR EL USUARIO</strong>, asimismo,<strong> al término</strong> de cada servicio, se <strong>DEBERÁ ESTACIONAR</strong> EN EL <strong>NÚMERO DEL TARJETÓN</strong> CORRESPONDIENTE Y<strong> ENTREGAR EL VEHÍCULO EN LAS MISMAS CONDICIONES EN QUE LE ES ENTREGADO</strong>, así como, la<strong> LLAVE DEL VEHÍCULO ASIGNADO</strong> en su caso,<strong> TARJETA(S) DE COMBUSTIBLE, ESCRIBIR EL KILOMETRAJE Y EL COMBUSTIBLE FINAL EN LA BITÁCORA.</strong></p>
					<br></br>
					<p id="nota_3">*POR FAVOR, se requiere <strong>CONFIRMAR LA RECEPCIÓN</strong> del CORREO ELECTRÓNICO DE LA SOLICITUD<strong> DE ASIGNACIÓN UNA HORA ANTES, DE LO CONTRARIO, NO SE CONTEMPLARÁ EL SERVICIO,</strong> asimismo, SI POR ALGUNA RAZÓN<strong> YA NO SE REQUIERE DEL SERVICIO, FAVOR DE NOTIFICARLO EN EL MISMO CORREO,</strong> PARA QUE SEA REASIGNADO A OTRA ÁREA SOLICITANTE.</p>
				</div>
				<div className="row top-buffer bottom-buffer-x15">
					<button id="btnGuardar-svh" className='col-md-3 col-xs-12 btn-primary'
						style={{ marginRight: 10, marginBottom: 10 }}
						onClick={submitInsert}
					>Guardar</button>
					<button id="btnCerrar-svh" className='col-md-3 col-xs-12  btn-default bottom-buffer-x15'
						onClick={limpiar}>Cancelar</button>
				</div>


			</div>
		</div>   
	);
}