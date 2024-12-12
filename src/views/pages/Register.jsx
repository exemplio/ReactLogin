import React, { useState, useRef } from 'react';
import CIcon from '@coreui/icons-react';
import { cilLockLocked, cilUser } from '@coreui/icons';
import ModalComponent from '../../modals/Modals';
import ApiServices from '../../services/api_services';

const Register = () => {
    const userInput = useRef(null);
    const [userValue, setUserValue] = useState(null);
    const passwordInput = useRef(null);
    const [passwordValue, setPasswordValue] = useState(null);
    const [modalValue, setModalValue] = useState(null);
    const registerButton = async () => {
        let sendToService = {};
        sendToService.dni = 123;
        sendToService.email = '123';
        // if (userValue == null || userValue == undefined || userValue == '') {
        //     setModalValue('Usuario vacío');
        //     ModalComponent.ActiveModal('msgWarning');
        //     return;
        // } else {
        //     sendToService.name = userValue;
        // }
        // if (passwordValue == null || passwordValue == undefined || passwordValue == '') {
        //     setModalValue('Contraseña vacía');
        //     ModalComponent.ActiveModal('msgWarning');
        //     return;
        // } else {
        //     sendToService.lastname = passwordValue;
        // }
        ApiServices.signUp(sendToService);
    };
    return (
        <>
            <div className="min-vh-100 d-flex align-items-center">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="md={9} lg={7} xl={6}">
                            <div className="card mx-4">
                                <div className="card-body p-4">
                                    <form>
                                        <h1>Register</h1>
                                        <p className="text-body-secondary">Create your account</p>
                                        <div className="input-group mb-3">
                                            <div className="input-group-prepend">
                                                <span className="input-group-text" id="basic-addon1">
                                                    @
                                                </span>
                                            </div>
                                            <input type="text" className="form-control" placeholder="Username" aria-label="Username" aria-describedby="basic-addon1" />
                                        </div>
                                        <div className="input-group mb-3">
                                            <div className="input-group-prepend">
                                                <span className="input-group-text" id="basic-addon1">
                                                    @
                                                </span>
                                            </div>
                                            <input type="text" className="form-control" placeholder="Email" aria-label="Email" aria-describedby="basic-addon1" />
                                        </div>
                                        <div className="input-group mb-3">
                                            <div className="input-group-prepend">
                                                <span className="input-group-text" id="basic-addon1">
                                                    @
                                                </span>
                                            </div>
                                            <input type="text" className="form-control" placeholder="password" aria-label="password" aria-describedby="basic-addon1" />
                                        </div>
                                        <div className="input-group mb-3">
                                            <div className="input-group-prepend">
                                                <span className="input-group-text" id="basic-addon1">
                                                    @
                                                </span>
                                            </div>
                                            <input type="text" className="form-control" placeholder="password" aria-label="password" aria-describedby="basic-addon1" />
                                        </div>
                                        <div className="d-grid">
                                            <button className="btn btn-success" color="success" onClick={() => registerButton()}>
                                                Crear cuenta
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ModalComponent.Modals modalBody={modalValue} />
        </>
    );
};

export default Register;
