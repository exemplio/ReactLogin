import Utils from '../util/utils';

class Request{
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
        const response = await fetch(url, {
            method: 'GET',
            headers: headers,
        });
  
        if (response.ok) {
            return await response.json();
        } else {
            if (response.status === 404) {
                return {
                    message: "THIS_ROUTE_DOES_NOT_EXIST",
                    status: 404
                };
            }
            if (response.status === 401) {
                const responseBody = await response.json();
                return responseBody.message ? 
                    { message: responseBody.message.toString(), status: 401 } : 
                    { message: "unauthorized", status: 401 };
            }
            if (response.status === 504) {
                const responseBody = await response.json();
                return responseBody.message ? 
                    { message: responseBody.message.toString(), status: 504 } : 
                    { message: "504_GATEWAY_TIMEOUT", status: 504 };
            }
            const request = await response.json();
            if (request.message) {
                request.message = request.message.toString();
            }
            return request;
        }
    } catch (error) {
        console.error('Error en la solicitud:', error);
    }
  }
  
  static async sendPostService(uri, params) {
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
          method: 'POST',
          headers: headers,
          body: JSON.stringify(params),
        //   mode: 'no-cors'
      }).then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok ' + response.statusText);
        }
        return response.json(); // Devuelve la promesa
      })
      .catch(error => {
        console.error('There was a problem with your fetch operation:', error);
      }).finally(() => {
          setLoading(false);
      })

    //   if (response.ok) {
    //       return await response.json();
    //   } else {
    //       if (response.status === 404) {
    //           return {
    //               message: "THIS_ROUTE_DOES_NOT_EXIST",
    //               status: 404
    //           };
    //       }  
    //       if (response.status === 401) {
    //           const responseBody = await response.json();
    //           return responseBody.message ? 
    //               { message: responseBody.message.toString(), status: 401 } : 
    //               { message: "unauthorized", status: 401 };
    //       }

    //       if (response.status === 504) {
    //           const responseBody = await response.json();
    //           return responseBody.message ? 
    //               { message: responseBody.message.toString(), status: 504 } : 
    //               { message: "504_GATEWAY_TIMEOUT", status: 504 };
    //       }

    //       const request = await response.json();
    //       if (request.message) {
    //           request.message = request.message.toString();
    //       }
    //       return request;
    //   }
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
      const response = await fetch(url, {
          method: 'PUT',
          headers: headers,
          body: JSON.stringify(data),
      });

      if (response.ok) {
          return await response.json();
      } else {
          if (response.status === 404) {
              return {
                  message: "THIS_ROUTE_DOES_NOT_EXIST",
                  status: 404
              };
          }  
          if (response.status === 401) {
              const responseBody = await response.json();
              return responseBody.message ? 
                  { message: responseBody.message.toString(), status: 401 } : 
                  { message: "unauthorized", status: 401 };
          }

          if (response.status === 504) {
              const responseBody = await response.json();
              return responseBody.message ? 
                  { message: responseBody.message.toString(), status: 504 } : 
                  { message: "504_GATEWAY_TIMEOUT", status: 504 };
          }

          const request = await response.json();
          if (request.message) {
              request.message = request.message.toString();
          }
          return request;
      }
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
      const response = await fetch(url, {
          method: 'DELETE',
          headers: headers,
          body: JSON.stringify(data),
      }).catch(error => {
        console.error('There was a problem with your fetch operation:', error);
      }).finally(() => {
          setLoading(false);
      })

      if (response.ok) {
          return await response.json();
      } else {
          if (response.status === 404) {
              return {
                  message: "THIS_ROUTE_DOES_NOT_EXIST",
                  status: 404
              };
          }  
          if (response.status === 401) {
              const responseBody = await response.json();
              return responseBody.message ? 
                  { message: responseBody.message.toString(), status: 401 } : 
                  { message: "unauthorized", status: 401 };
          }

          if (response.status === 504) {
              const responseBody = await response.json();
              return responseBody.message ? 
                  { message: responseBody.message.toString(), status: 504 } : 
                  { message: "504_GATEWAY_TIMEOUT", status: 504 };
          }

          const request = await response.json();
          if (request.message) {
              request.message = request.message.toString();
          }
          return request;
      }
      } catch (error) {
          console.error('Error en la solicitud:', error);
      }
  }
}

export default Request;