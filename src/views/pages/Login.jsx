import React from 'react'
import { Link } from 'react-router-dom'
import { cilLockLocked, cilUser } from '@coreui/icons'
import { useSelector, useDispatch } from 'react-redux'
import {
  useColorModes,
} from '@coreui/react'
import ApiServices from '../../services/api_services';

const Login = () => {
  const dispatch = useDispatch()
  const { isColorModeSet, setColorMode } = useColorModes('coreui-free-react-admin-template-theme')
  const saveData = async () => {

      let bodyPeticion = {
        structuredQuery: {
          from: [
            {
              collectionId: "trabajadores"
            }
          ],
          where: {
            compositeFilter: {
              op: "AND",
              filters: [] // Asegúrate de que este arreglo esté inicializado
            }
          }
        }
      };
      ApiServices.getService(bodyPeticion)

  };
  
  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
      <div className="container">
        <div className="justify-content-center">
            <div className="row">
              <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                <div className="card p-4">
                  <div className="card-body">
                    <div>
                      <h1>Login</h1>
                      <p className="text-body-secondary">Sign In to your account</p>
                      <div className="mb-3 input-group">
                        <div>
                          <img icon={cilUser} />
                        </div>
                        <input placeholder="Username" autoComplete="username" />
                      </div>
                      <div className="mb-4 input-group">
                        <div className="input-group">
                          <img icon={cilLockLocked} />
                        </div>
                        <input
                          type="password"
                          placeholder="Password"
                          autoComplete="current-password"
                        />
                      </div>
                      <div className="row">
                        <div className="xs={6}">
                          <button color="primary" className="px-4" 
                            onClick={() => saveData()}>
                            Login
                          </button>
                        </div>
                        <div className="text-right xs">
                          <button color="link" className="px-0">
                            Forgot password?
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-6 col-sm-6 col-12">
                <div className="card text-white bg-primary py-5">
                  <div className="text-center card-body">
                    <div>
                      <h2>Sign up</h2>
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod
                        tempor incididunt ut labore et dolore magna aliqua.
                      </p>
                      <Link to="/register">
                        <button color="primary" className="mt-3" tabIndex={-1}>
                          Register Now!
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Login
