import { CSpinner, useColorModes } from '@coreui/react';

function ActiveLoading() {
    $('#loading').modal('show');
}

function HideLoading() {
    $('#loading').modal('hide');
}

const Loading = () => {
    return (
        <div
            className="modal"
            tabIndex="-1"
            role="dialog"
            data-bs-backdrop="static"
            id="loading"
            aria-hidden="true"
            data-backdrop="static"
            data-keyboard="false"
            style={{ alignItems: 'center', overflow: 'hidden' }}>
            <div className="modal-dialog" role="document" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                <CSpinner color="primary" variant="grow" style={{ width: '100px', height: '100px' }} />
            </div>
        </div>
    );
};

export default { Loading, ActiveLoading, HideLoading };
