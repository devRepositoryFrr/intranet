import $, { each } from 'jquery';
import '../../assets/css/scroll.css';
import '../../assets/css/modal.css';
import '../../assets/css/content.css';
import '../../assets/css/datepicker.css';
import '../../assets/css/bitacora.css';

import Alert from '../../assets/js/Alerta.js';
import Axios from 'axios';
import { getUserCredenciales } from '../../utils/storage';


export default function ModalSac() {
const user = getUserCredenciales();
//console.log("USER:", user); // 👈 AQUÍ EXACTAMENTE
    if (!user || !user[0]) {
    window.location.href = "/int/#/";
    return null;
  }
  	const usuario = user[0]; // 👈 CLAVE

	var url = "https://sistemaintegral.conavi.gob.mx:81"
	//var url = "http://localhost:3001";
	let subject = "nsanchez@conavi.gob.mx;gmiguel@conavi.gob.mx;rtorralba@conavi.gob.mx;amoreno@conavi.gob.mx;coord.seguridad@sedatu.gob.mx;luhernandez@conavi.gob.mx;";
	//let subject = "lmmendoza@conavi.gob.mx ; jmvargas@conavi.gob.mx";
	// var user = JSON.parse(localStorage.getItem('credenciales'));

	const validar = (id, require) => {

		var do_ = true;

		if ($("#" + id).val().length < require) {
			$("#" + id + "-errorSAC").show();
			$("#alert-" + id + "-errorSAC").addClass("hidden");

			do_ = false;

		} else {

			$("#" + id + "-errorSAC").hide();
		}
		return do_;
	}

	const validarcmb = (id, require) => {

		if (id == "ingresa_vehiculo") {
			mostrarHijo(id, $("#" + id).val());
		}
		var do_ = true;

		if ($("#" + id).val() < "0") {
			$("#" + id + "-errorSAC").show();
			$("#alert-" + id + "-errorSAC").addClass("hidden");

			do_ = false;

		} else {

			$("#" + id + "-errorSAC").hide();
		}
		return do_;
	}

	const validarrd = (id) => {

		var do_ = true;

		if ($("#" + id).val().length < 0) {
			$("#" + id + "-errorSAC").show();
			$("#alert-" + id + "-errorSAC").addClass("hidden");

			do_ = false;



		} else {
			$("#" + id + "-errorSAC").hide();
			if (id === "ingresa_vehiculo") {


				if ($("#ingresa_vehiculo").val() === "SI") {
					$(".ingresa_vehiculo").removeClass("hidden");
				} else {
					$(".ingresa_vehiculo").addClass("hidden");
					$("#datos_vehiculo").val("");
				}
			}

		}
		return do_;
	}


	const enviarEmail = (aplicativo, cuerpo, asunto, mensaje, modulo, img1, img2, img3, img4, img5) => {
		Axios.post(url + "/api/send_mail", {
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
		var do_ = true
		var elementos = $(".errorSAC_s").map(function () {
			return this.id;
		}).get();

		for (var i = 0; i < elementos.length; i++) {
			//console.log(elementos[i])
			if ($("#" + elementos[i]).css("display") == "none") {

			}
			else {
				do_ = false;
				$("#" + elementos[i].replace("-errorSAC", "")).focus();

				//scroll(elementos[i].replace("-errorSAC", ""));
				break;
			}

		}

		return do_;
	}

	const submitInsert = () => {
  // Validar que todos los campos requeridos estén llenos
  if (!validaCampos()) {
    Alert("Por favor completa todos los campos requeridos", "alertaOp alert alert-warning alert-dismissible");
    return;
  }

  const fechaVisitaVal = $("#fecha_visita").val();
  if (!fechaVisitaVal) {
    Alert("Debes ingresar la fecha y hora de la visita", "alertaOp alert alert-warning alert-dismissible");
    return;
  }

  const fechaD = new Date(fechaVisitaVal);

  if (isNaN(fechaD.getTime())) {
    Alert("La fecha ingresada no es válida", "alertaOp alert alert-warning alert-dismissible");
    return;
  }

  // Formato de fecha para el correo
  const formatter = new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const formattedTime = formatter.format(fechaD);
  const _fecha = fechaD.toLocaleDateString() + " " + formattedTime.toString();

  // Preparar info del vehículo
  let vehiculo = "";
  if ($("#ingresa_vehiculo").val() === "SI") {
    vehiculo = `<p><span style='color:#821b3f'>●Marca: </span><strong>${$("#datos_marca").val()}</strong></p>
                <p><span style='color:#821b3f'>●Submarca: </span><strong>${$("#datos_submarca").val()}</strong></p>
                <p><span style='color:#821b3f'>●Placas: </span><strong>${$("#datos_placas").val()}</strong></p>
                <p><span style='color:#821b3f'>●Color: </span><strong>${$("#datos_color").val()}</strong></p>`;
  }

  // Enviar datos
  Axios.post(url + '/api/solicitar_acceso', {
    cboUsuario_s: $("#cboUsuario_s").val(),
    //cargo_s: user[0].puesto,
	cargo_s: usuario.puesto || '',
    area: usuario.area || '',
    nombre_visitante: $("#nombre_visitante").val(),
    tipo_personal: $("#tipo_personal").val(),
    fecha_visita: fechaVisitaVal,
    ingresa_vehiculo: $("#ingresa_vehiculo").val(),
    marca: $("#datos_marca").val(),
    submarca: $("#datos_submarca").val(),
    placas: $("#datos_placas").val(),
    color: $("#datos_color").val(),
    area_visita: $("#area_visita").val(),
    email_visitante: $("#email_visitante").val(),
    celular_visitante: $("#celular_visitante").val(),
    observaciones: $("#observaciones_s").val()
  })
    .then((response) => {
      if (response.data !== "") {

						Alert("¡Solicitud realizada con<strong> éxito</strong>!", "alertaOp alert alert-success alert-dismissible");

						enviarEmail(
						/*aplicativo*/"INTRANET - CONAVI:",
						/*cuerpo*/"<p><span style='color:#821b3f'>●Nombre del solicitante:</span><strong>" +  usuario.nombre +  "</strong></p>" +
						"<p><span style='color:#821b3f'></strong> ●Nombre de la persona que ingresa:</span><strong>" + $("#nombre_visitante").val() +"</strong></p>"+
						 "</strong> Si necesitas más detalles puedes escribirle al solicitante a:" +
							"<p><span style='color:#821b3f'>●</span><strong>" + usuario.email + "</strong></p>" +
							"<p><span style='color:#821b3f'>●Telefono del solicitante: </span><strong>" + $("#celular_visitante").val() + "</strong></p>" +
							"<p><span style='colo:#821b3f'>●Cargo del solicitante: </span><strong>" + usuario.puesto + "</strong></p>" +
							"<p><span style='colo:#821b3f'>●Area del solicitante: </span><strong>" + usuario.area + "</strong></p>" +

						/*asunto*/"<p style='text-align:center'><strong>**Datos adicionales**</strong></p>",
							/*mensaje*/
							
							"<p><span style='color:#821b3f'>●Fecha y hora de la visita: </span><strong>" + _fecha + " </strong></p>" +
							"<p><span style='color:#821b3f'>●Área y piso que visita: </span><strong>" + $("#area_visita").val() + "</strong></p>" +
							//	"<p><span style='color:#821b3f'>●Es personal: </span><strong>" + $("#tipo_personal").val() + "</strong></p>" + 
							"<p><span style='color:#821b3f'>●Ingresa con vehiculo: </span><strong>" + $("#ingresa_vehiculo").val() + "</strong></p>" +
							"<p style='margin-top:20px'>Datos del vehiculo:<p>" +
							vehiculo,

							//"<p style='text-align:justify'>De ser necesario, puedes contactar al visitante con los siguientes medios de contacto:</p>" +
							//"<p><span style='color:#821b3f'>●E-mail: </span><strong>" + $("#email_visitante").val() + "</strong></p>" 


							"<p style='margin-top:20px'>Observaciones:<p>" +
							"<p style='margin-top:20px'>" + $("#observaciones_s").val() + "<p>" +
							"<p style='text-align:center'><span style='color:#821b3f'></span><strong>Nota</strong></p>" +
							"<p><span style='color:#821b3f'>●</span><strong>" + $("#nota_1").text() + "</strong></p>",



						/*modulo*/"Nueva solicitud de acceso",
							/*fotos*/
							$("#t-sp1").val(),
							$("#t-sp2").val(),
							$("#t-sp3").val(),
							$("#t-sp4").val(),
							$("#t-sp5").val());
						limpiar();
					} else {
						 Alert("<strong>Ocurrió un error</strong> al realizar esta solicitud.", "alertaOp alert alert-danger alert-dismissible");
      }
    })
    .catch((err) => {
      console.error(err);
      Alert("Error al enviar la solicitud, intenta nuevamente.", "alertaOp alert alert-danger alert-dismissible");
    });
};

	


	function mostrarHijo(id, valor) {
		if (valor == "SI") {

			$("." + id).removeClass("hidden");
		} else {
			$("." + id).addClass("hidden");
		}
	}


	const limpiar = () => {
  $("#modal").css("display", "none");
  $("#content-sac").css("display", "none");
  $("html").css("overflow", "");

  $(".errorSAC").show();
  $(".text").val("");
  $(".check").prop("checked", false);

  // 💡 Solo usuario actual en el combo
  $("#cboUsuario_s").empty();
 if (user && user[0]) {
  $("#cboUsuario_s").append(
    `<option value="${user[0].id}" selected>${user[0].nombre}</option>`
  );
}


  // 💡 Limpia select de vehículo y sus campos
  $("#ingresa_vehiculo").val("0");
  $(".ingresa_vehiculo").addClass("hidden");
  $("#datos_marca").val("");
  $("#datos_submarca").val("");
  $("#datos_placas").val("");
  $("#datos_color").val("");

  // 💡 Limpia campos generales
  $("#fecha_visita").val("");
  $("#area_visita").val("");
  $("#observaciones_s").val("");
};




	return (
		<div id='content-sac' className='modal-content' style={{ display: "none", overflow: "hidden" }}>

			<div className='modal-header'>
				<h4 id='titulo-modal' style={{ fontWeight: 300 }}>Solicitar acceso</h4>
			</div>
			<div className='modal-body' style={{ height: 450, overflowX: "auto", overflowY: "auto" }}>
				<p>Usuario:</p>
				<select className="form-control" id="cboUsuario_s">

				</select>

				{/*<p class="top-buffer-x25">Cargo del solicitante:</p>
				<div>
					<label style={{ fontSize: 12 }}>Carateres restantes: <span class="crt-count" style={{ fontSize: 12 }}>200</span></label>
					<textarea maxLength="200" minLength="1"
						id="cargo_s"
						placeholder="Especifica tu cargo"
						style={{ resize: "none" }} class='form-control  max text'
						onChange={(e) => validar(e.target.id, e.target.minLength)}
					>
					</textarea>
					<label id="cargo_s-errorSAC" class="errorSAC_s errorSAC" for="cargo_s" >Campo requerido *</label>
				</div>

				<p class="top-buffer-x25">Área del solicitante:</p>
				<div>
					<label style={{ fontSize: 12 }}>Carateres restantes: <span class="crt-count" style={{ fontSize: 12 }}>200</span></label>
					<textarea maxLength="200" minLength="1"
						id="area"
						placeholder="Especifica tu área"
						style={{ resize: "none" }} class='form-control  max text'
						onChange={(e) => validar(e.target.id, e.target.minLength)}
					>
					</textarea>
					<label id="area-errorSAC" class="errorSAC_s errorSAC" for="area" >Campo requerido *</label>
				</div>
				<p class="top-buffer-x25">Correo electrónico del solicitante:</p>
				<div>
					<label style={{ fontSize: 12 }}>Carateres restantes: <span class="crt-count" style={{ fontSize: 12 }}>100</span></label>
					<textarea maxLength="100" minLength="1"
						id="email_visitante"
						placeholder="Especifica el correo electrónico del solicitante"
						style={{ resize: "none" }} class='form-control  max text'
						onChange={(e) => validar(e.target.id, e.target.minLength)}
					>
					</textarea>
					<label id="email_visitante-errorSAC" class="errorSAC_s errorSAC" for="email_visitante" >Campo requerido *</label>
				</div>*/}
				<p className="top-buffer-x25">Telefono de contacto del solicitante:</p>
				<div>
					<label style={{ fontSize: 12 }}>Carateres restantes: <span className="crt-count" style={{ fontSize: 12 }}>10</span></label>
					<textarea maxLength="10" minLength="10"
						id="celular_visitante"
						placeholder="Especifica el número telefonico del solicitante"
						style={{ resize: "none" }} className='form-control  max text numonly'
						onChange={(e) => validar(e.target.id, e.target.minLength)}
					>
					</textarea>
					<label id="celular_visitante-errorSAC" className="errorSAC_s errorSAC" htmlFor="celular_visitante" >Campo requerido *</label>
				</div>


				<p className="top-buffer-x25">Nombre del visitante del solicitante:</p>
				<div>
					<label style={{ fontSize: 12 }}>Carateres restantes: <span className="crt-count" style={{ fontSize: 12 }}>150</span></label>
					<textarea maxLength="150" minLength="1"
						id="nombre_visitante"
						placeholder="Especifica el nombre del visitante del solicitante"
						style={{ resize: "none" }} className='form-control  max text'
						onChange={(e) => validar(e.target.id, e.target.minLength)}
					>
					</textarea>
					<label id="nombre_visitante-errorSAC" className="errorSAC_s errorSAC" htmlFor="nombre_visitante" >Campo requerido *</label>
				</div>

				<p className="top-buffer-x25">Fecha y hora de la visita:</p>
				<div>
					<input type="datetime-local" className="form-control datetime text" id="fecha_visita" minLength="1"
						onChange={(e) => validar(e.target.id, e.target.minLength)}></input><br />
					<label id="fecha_visita-errorSAC" className="errorSAC_s errorSAC" htmlFor="fecha_visita" >Campo requerido *</label>
				</div>


				<p className="top-buffer-x25">Área y piso que visita:</p>
				<div>
					<label style={{ fontSize: 12 }}>Carateres restantes: <span className="crt-count" style={{ fontSize: 12 }}>150</span></label>
					<textarea maxLength="150" minLength="1"
						id="area_visita"
						placeholder="Especifica área y piso que visita"
						style={{ resize: "none" }} className='form-control  max text'
						onChange={(e) => validar(e.target.id, e.target.minLength)}
					>
					</textarea>
					<label id="area_visita-errorSAC" className="errorSAC_s errorSAC" htmlFor="area_visita" >Campo requerido *</label>
				</div>

				<p className="top-buffer-x25">Ingresa con vehículo:</p>
				<div className="text-justify">
					<select className="form-control" name="ingresa_vehiculo" id="ingresa_vehiculo"
						onChange={(e) => validarcmb(e.target.id)}>
						<option value="0" >--SELECCIONA--</option>
						<option value="SI">Si (esta sujeto a disponibilidad de espacios de estacionamiento)</option>
						<option value="NO">No</option>
					</select>

					<label id="ingresa_vehiculo-errorSAC" className="errorSAC_s errorSAC" htmlFor="ingresa_vehiculo" style={{ display: 'none' }}>Campo requerido *</label>
				</div>

				<div className="ingresa_vehiculo hidden">
					<p className="top-buffer-x25" >Datos del vehículo (Marca, submarca, placas y color):</p>
					<div>
						<label style={{ fontSize: 12 }}>Marca: <span className="crt-count" style={{ fontSize: 12 }}>150</span></label>
						<textarea maxLength="150" minLength="1"
							id="datos_marca"
							placeholder="Especifica la marca"
							style={{ resize: "none" }} className='form-control  max text'
							onChange={(e) => validar(e.target.id, e.target.minLength)}
						>
						</textarea>
						<label id="datos_marca-errorSAC" className="errorSAC_s errorSAC ingresa_vehiculo hidden" htmlFor="datos_marca" >Campo requerido *</label>
					</div>
					<div>
						<label style={{ fontSize: 12 }}>Submarca: <span className="crt-count" style={{ fontSize: 12 }}>150</span></label>
						<textarea maxLength="150" minLength="1"
							id="datos_submarca"
							placeholder="Especifica la submarca"
							style={{ resize: "none" }} className='form-control  max text'
							onChange={(e) => validar(e.target.id, e.target.minLength)}
						>
						</textarea>
						<label id="datos_submarca-errorSAC" className="errorSAC_s errorSAC ingresa_vehiculo hidden" htmlFor="datos_submarca" >Campo requerido *</label>
					</div>
					<div>
						<label style={{ fontSize: 12 }}>Placas: <span className="crt-count" style={{ fontSize: 12 }}>150</span></label>
						<textarea maxLength="150" minLength="1"
							id="datos_placas"
							placeholder="Especifica las placas"
							style={{ resize: "none" }} className='form-control  max text'
							onChange={(e) => validar(e.target.id, e.target.minLength)}
						>
						</textarea>
						<label id="datos_placas-errorSAC" className="errorSAC_s errorSAC ingresa_vehiculo hidden" htmlFor="datos_placas" >Campo requerido *</label>
					</div>
					<div>
						<label style={{ fontSize: 12 }}>Color: <span className="crt-count" style={{ fontSize: 12 }}>150</span></label>
						<textarea maxLength="150" minLength="1"
							id="datos_color"
							placeholder="Especifica el color"
							style={{ resize: "none" }} className='form-control  max text'
							onChange={(e) => validar(e.target.id, e.target.minLength)}
						>
						</textarea>
						<label id="datos_color-errorSAC" className="errorSAC_s errorSAC ingresa_vehiculo hidden" htmlFor="datos_color" >Campo requerido *</label>
					</div>
				</div>


				<p className="top-buffer-x25">Observaciones:</p>
				<div>
					<label style={{ fontSize: 12 }}>Carateres restantes: <span className="crt-count" style={{ fontSize: 12 }}>200</span></label>
					<textarea maxLength="200" minLength="1"
						id="observaciones_s"
						placeholder="Especifica tus observaciones"
						style={{ resize: "none" }} className='form-control  max text'
						onChange={(e) => validar(e.target.id, e.target.minLength)}
					>
					</textarea>

				</div>
				<br></br>
				<div className="alert alert-info" style={{ textAlign: "justify" }}>
					<p className="p-center"><strong>Nota:</strong></p>
					<p id="nota_1">Para brindar el servicio de acceso de manera eficiente, <strong>se deberá solicitar con 1 día hábil de anticipación, en un horario de 09:00 a 19:00 horas;</strong> asimismo, se informa que no se permitirá el acceso los fines de semana, si no está plenamente justificado por el jefe inmediato del personal que acudirá; siempre y cuando se trate de temas de trabajo, además de enviar invariablemente la solicitud en tiempo y forma.</p>
				</div>

				{/*
				<p class="top-buffer-x25">Es personal:</p>
				<div>
					<input class="check" id="tipo_personal" type="radio" name="tipo_personal" value="interno"
						onChange={(e) => validarrd(e.target.id)} /> Interno<br />
					<input class="check" id="tipo_personal" type="radio" name="tipo_personal" value="externo"
						onChange={(e) => validarrd(e.target.id)} /> Externo<br />
					<label id="tipo_personal-errorSAC" class="errorSAC_s errorSAC" for="tipo_personal" >Campo requerido *</label>
				</div>
*/}

				<div className="row top-buffer bottom-buffer-x15">
					<button id="btnGuardar-sac" className='col-md-3 col-xs-12 btn-primary'
						style={{ marginRight: 10, marginBottom: 10 }}
						onClick={submitInsert}
					>Guardar</button>
					<button id="btnCerrar-sac" className='col-md-3 col-xs-12  btn-default bottom-buffer-x15'
						onClick={limpiar}>Cancelar</button>
				</div>

			</div>
		</div>
	);
}