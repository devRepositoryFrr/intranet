import $ from 'jquery';
import '../../assets/css/scroll.css';
import '../../assets/css/modal.css';
import '../../assets/css/content.css';
import '../../assets/css/listas.css';
import '../../assets/css/menu-list.css';
import { getUserCredenciales } from '../../utils/storage';



const user = getUserCredenciales();
    if (!user) {
      window.location.href = "/int/#/";
       }


export default function ModalDt() {


	const limpiar = () => {
		$("#modal").css("display", "none");
		$("#content-nt").css("display", "none");
		$('html').css("overflow", "");
	}



	return (
		<div id='content-nt' className='modal-content' style={{ display: "none", overflow: "hidden" }}>

			<div className='modal-header'>
				<h4 id='titulo-modal' style={{ fontWeight: 300 }}>Normateca interna</h4>
			</div>

			
			<div style={{ padding: 0 }} className='modal-body list-parent-nt'>
				<div id="accordion" class="accordion">
				    <div class="card-list mb-0" id="menu">
                    </div>
                </div>
			</div>
        
			<div style={{ padding: 40 }}>
				<button id="btnCerrar-nt" className='col-md-3 col-xs-12  btn-default bottom-buffer-x15'
					onClick={limpiar}>Salir</button>
			</div>

		</div>
	);
}
