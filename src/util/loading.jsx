import { CSpinner, useColorModes } from '@coreui/react';

function ActiveLoading(modal) {
    $('#loading').modal('show');
}

const Loading = () => {
    return (
        <div id='loading' className="modal pt-3 text-center">
            <CSpinner color="primary" variant="grow" />
        </div>
    );
};

export default Loading;
