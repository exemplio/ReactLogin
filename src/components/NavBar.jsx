import {Link} from 'react-router-dom';
import React, { useContext,useEffect } from "react";
import { useNavigate, useParams } from 'react-router-dom';
const menu = () => {
    return (
        <div className='containerLogo d-flex'>
            <div className='col-12 d-flex justify-content-end'>
                <nav className="navbar fixed-top navbar-expand-lg navbar-dark bg-dark">
                    <div className="container-fluid">
                        <a className="navbar-brand text-logo" href="https://lovely-tiramisu-f7b40c.netlify.app">
                        </a>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                            data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false"
                            aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>

                    </div>
                </nav>
            </div>
        </div>
    )
}

export default menu