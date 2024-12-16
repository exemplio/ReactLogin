import React, { useState, useRef } from 'react';
import CIcon from '@coreui/icons-react';
import { cilLockLocked, cilUser } from '@coreui/icons';
import ModalComponent from '../../modals/Modals';
import ApiServices from '../../services/api_services';

const Register = () => {
    const userInput = useRef(null);
    const [userValue, setUserValue] = useState(null);
    const emailInput = useRef(null);
    const [emailValue, setEmailValue] = useState(null);
    const passwordInput = useRef(null);
    const [passwordValue, setPasswordValue] = useState(null);
    const passwordConfirmInput = useRef(null);
    const [passwordConfirmValue, setPasswordConfirmValue] = useState(null);
    const [modalValue, setModalValue] = useState(null);
    const registerButton = async () => {
        let sendToService = {};
        sendToService.username = 'exemplioo';
        sendToService.email = 'r@pruebax.com';
        sendToService.password = '123';
        if (userValue == null || userValue == undefined || userValue == '') {
            setModalValue('Usuario vacío');
            ModalComponent.ActiveModal('msgWarning');
            return;
        } else {
            sendToService.username = userValue;
        }
        if (emailValue == null || emailValue == undefined || emailValue == '') {
            setModalValue('Email vacío');
            ModalComponent.ActiveModal('msgWarning');
            return;
        } else {
            sendToService.email = emailValue;
        }
        if (passwordValue == null || passwordValue == undefined || passwordValue == '') {
            setModalValue('Contraseña vacía');
            ModalComponent.ActiveModal('msgWarning');
            return;
        } else {
            sendToService.password = passwordValue;
        }
        if (passwordConfirmValue == null || passwordConfirmValue == undefined || passwordConfirmValue == '') {
            setModalValue('Confirmación de contraseña vacía');
            ModalComponent.ActiveModal('msgWarning');
            return;
        }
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
                                    <h1>Register</h1>
                                    <p className="text-body-secondary">Crear cuenta</p>
                                    <div className="input-group mb-3">
                                        <div className="input-group-prepend">
                                            <span className="input-group-text" id="basic-addon1">
                                                @
                                            </span>
                                        </div>
                                        <input type="text" className="form-control" placeholder="Usuario" ref={userInput} onChange={() => setUserValue(userInput.current.value)} />
                                    </div>
                                    <div className="input-group mb-3">
                                        <div className="input-group-prepend">
                                            <span className="input-group-text" id="basic-addon1">
                                                @
                                            </span>
                                        </div>
                                        <input type="text" className="form-control" placeholder="Email" ref={emailInput} onChange={() => setEmailValue(emailInput.current.value)} />
                                    </div>
                                    <div className="input-group mb-3">
                                        <div className="input-group-prepend">
                                            <span className="input-group-text" id="basic-addon1">
                                                @
                                            </span>
                                        </div>
                                        <input
                                            type="password"
                                            className="form-control"
                                            placeholder="Contraseña"
                                            ref={passwordInput}
                                            onChange={() => setPasswordValue(passwordInput.current.value)}
                                        />
                                    </div>
                                    <div className="input-group mb-3">
                                        <div className="input-group-prepend">
                                            <span className="input-group-text" id="basic-addon1">
                                                @
                                            </span>
                                        </div>
                                        <input
                                                type="password"
                                                className="form-control"
                                                placeholder="Confirmar contraseña"
                                                ref={passwordConfirmInput}
                                                onChange={() => setPasswordConfirmValue(passwordConfirmInput.current.value)}
                                            />
                                    </div>
                                    <div className="d-grid">
                                        <button className="btn btn-success" onClick={() => registerButton()}>
                                            Crear cuenta
                                        </button>
                                    </div>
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
