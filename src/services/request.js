import LoadingComponent from '../util/LoadingComponent';

class Request {
    static async sendGetService(uri, headers) {
        let url = uri;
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

    static async sendPostService(uri, body, headers) {
        let url = uri;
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
                body: JSON.stringify(body),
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

    static async sendPutService(uri, body, headers) {
        let url = uri;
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
                body: JSON.stringify(body),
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

    static async sendDeleteService(uri, body) {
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
                body: JSON.stringify(body),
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
