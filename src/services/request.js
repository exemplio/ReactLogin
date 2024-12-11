import Utils from '../util/utils';
import LoadingComponent from '../util/LoadingComponent';

class Request {
    static async sendGetService(uri, params, data) {
        let url = uri;
        let headers = Utils.headers;
        // let token = await getToken();
        // if (token != null) {
        //   headers["Authorization"] = "bearer $token";
        // }
        // if (token) {
        //     headers["Authorization"] = `Bearer ${token}`;
        // }
        try {
            fetch(url, {
                method: 'GET',
                headers: headers,
            })
                .then((response) => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok ' + response.statusText);
                    }
                    return response.json();
                })
                .catch((error) => {})
                .finally(() => {
                    LoadingComponent.HideLoading();
                });
        } catch (error) {
            console.error('Error en la solicitud:', error);
        }
    }

    static async sendPostService(uri, params) {
        let url = uri;
        let headers = Utils.headers;
        LoadingComponent.ActiveLoading();
        // let token = await getToken();
        // if (token != null) {
        //   headers["Authorization"] = "bearer $token";
        // }
        // if (token) {
        //     headers["Authorization"] = `Bearer ${token}`;
        // }
        try {
            fetch(url, {
                method: 'POST',
                headers: headers,
                body: JSON.stringify(params),
                //   mode: 'no-cors'
            })
                .then((response) => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok ' + response.statusText);
                    }
                    return response.json();
                })
                .catch((error) => {})
                .finally(() => {
                    LoadingComponent.HideLoading();
                });
        } catch (error) {
            console.error('Error en la solicitud:', error);
        }
    }

    static async sendPutService(uri, params, data) {
        let url = uri;
        let headers = Utils.headers;
        // let token = await getToken();
        // if (token != null) {
        //   headers["Authorization"] = "bearer $token";
        // }
        // if (token) {
        //     headers["Authorization"] = `Bearer ${token}`;
        // }
        try {
            fetch(url, {
                method: 'PUT',
                headers: headers,
                body: JSON.stringify(data),
            })
                .then((response) => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok ' + response.statusText);
                    }
                    return response.json();
                })
                .catch((error) => {})
                .finally(() => {
                    LoadingComponent.HideLoading();
                });
        } catch (error) {
            console.error('Error en la solicitud:', error);
        }
    }

    static async sendDeleteService(uri, params, data) {
        let url = uri;
        let headers = Utils.headers;
        // let token = await getToken();
        // if (token != null) {
        //   headers["Authorization"] = "bearer $token";
        // }
        // if (token) {
        //     headers["Authorization"] = `Bearer ${token}`;
        // }
        try {
            fetch(url, {
                method: 'DELETE',
                headers: headers,
                body: JSON.stringify(data),
            })
                .then((response) => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok ' + response.statusText);
                    }
                    return response.json();
                })
                .catch((error) => {})
                .finally(() => {
                    LoadingComponent.HideLoading();
                });
        } catch (error) {
            console.error('Error en la solicitud:', error);
        }
    }
}

export default Request;
