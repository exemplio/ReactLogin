import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useColorModes } from '@coreui/react';
import ApiServices from '../../services/api_services';
import { useState, useRef } from 'react';
import ModalComponent from '../../modals/Modals';
import { useNavigate, useParams } from 'react-router-dom';

const Login = () => {
    const dispatch = useDispatch();
    const { isColorModeSet, setColorMode } = useColorModes('coreui-free-react-admin-template-theme');
    const navigate = useNavigate();
    const userInput = useRef(null);
    const [userValue, setUserValue] = useState(null);
    const passwordInput = useRef(null);
    const [passwordValue, setPasswordValue] = useState(null);
    const [modalValue, setModalValue] = useState(null);
    const saveData = async () => {
        let sendToService = {};
        sendToService.dni = 123;
        sendToService.email = '123';
        if (userValue == null || userValue == undefined || userValue == '') {
            setModalValue('Usuario vacío');
            ModalComponent.ActiveModal('msgWarning');
            return;
        } else {
            sendToService.name = userValue;
        }
        if (passwordValue == null || passwordValue == undefined || passwordValue == '') {
            setModalValue('Contraseña vacía');
            ModalComponent.ActiveModal('msgWarning');
            return;
        } else {
          sendToService.lastname = passwordValue;
        }
        ApiServices.signIn(sendToService);
    };

    return (
        <>
        <div className="min-vh-100 d-flex align-items-center">
            <div className="container">
                <div className="justify-content-center">
                    <div className="row">
                        <div className="col-lg-12 col-md-12 col-sm-12 col-12">
                            <div className="card p-4">
                                <div className="card-body">
                                    <div>
                                        <h1>L</h1>
                                        <p className="text-body-secondary">Iniciar sesión</p>
                                        <div className="input-group mb-3" style={{paddingBottom:'10px'}}>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Username"
                                                ref={userInput}
                                                onChange={() => setUserValue(userInput.current.value)}
                                            />
                                            <input
                                                type="password"
                                                className="form-control"
                                                placeholder="Password"
                                                ref={passwordInput}
                                                onChange={() => setPasswordValue(passwordInput.current.value)}
                                            />
                                        </div>
                                        <div className="row">
                                            <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                                                <button
                                                    className="btn btn-primary"
                                                    style={{
                                                        width: '100%',
                                                    }}
                                                    onClick={() => saveData()}>
                                                    Iniciar sesión
                                                </button>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                                                <button
                                                    color="link"
                                                    className="btn btn-secondary"
                                                    style={{
                                                        width: '100%',
                                                    }}>
                                                    Recuperar
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <button onClick={() => navigate('/register')} color="primary" className="mt-3" tabIndex={-1}>
                                    Registrarse
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ModalComponent.Modals modalBody={modalValue} />
        </div>
        </>
    );
};

export default Login;
