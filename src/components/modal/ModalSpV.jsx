import $ from 'jquery';
import '../../assets/css/scroll.css';
import '../../assets/css/modal.css';
import '../../assets/css/content.css';
import '../../assets/css/listas.css';
import '../../assets/css/reservacion.css';
import '../../assets/js/reservacion.js';
import '../../assets/js/directorio.js';
import '../../assets/css/directorio.css';
import { getUserCredenciales } from '../../utils/storage';

const user = getUserCredenciales();
    if (!user) {
      window.location.href = "/int/#/";
      }

export default function ModalSpV() {

   

	const limpiar = () => {
		$("#modal").css("display", "none");
		$("#content-spV").css("display", "none");
		$('html').css("overflow", "");
	}



	return (
		<div id='content-spV' className='modal-content' style={{ display: "none", overflow: "hidden" }}>

			<div className='modal-header'>
				<h4 id='titulo-modal' style={{ fontWeight: 300 }}>Tus tickets levantados</h4>
			</div>




			<div className="row" >
				<div className="col-xs-4">
					<a className="reservacion bottom-buffer-x15">
						<span><i className="fas fa-ticket" style={{ fontSize: 50 }}></i></span>
						<span className="badge-lb"><p id="spV-counter" style={{ marginTop: 5 }}></p></span>
					</a>
				</div>
			
			</div>
			
			<div style={{ padding: 0 }} className='modal-body list-parent'>

				<div className="list-wrapper">
					<div className="user-parent">
						<ul className="list-spv">

						</ul>
					</div>

				</div>


			</div>
			<div style={{ padding: 40 }}>
				<button id="btnCerrar-dt" className='col-md-3 col-xs-12  btn-default bottom-buffer-x15'
					onClick={limpiar}>Salir</button>
			</div>

		</div>
	);
}
