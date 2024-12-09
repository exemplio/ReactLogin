import StaticNamesPath from './routesServices';
import Request from './request'

class ApiServices{
  static async getService(params) {
    let uri = `${StaticNamesPath.signIn}`;
    return Request.sendPostService(uri,params);
  }

  static async passwordGrant(request) {
    let uri = `${MyUtils.type}${MyUtils.authContextPath}${StaticNamesPath.refresh}grant_type:${grant_type}password${password}`;    
    return Request.sendGetService(uri,params,data);
  }

  // static async refreshToken(accessToken, refreshToken) {
  //   let uri = `${MyUtils.type}${MyUtils.authContextPath}${StaticNamesPath.refresh}refresh_token: ${refreshToken}`;
  //   let headers = {
  //     contentTypeHeader: ContentType.json.toString(),
  //     authorizationHeader: "Bearer $accessToken",
  //     "app-id": MyUtils.clientId,
  //   };

  //   return httpCall((client) => client.put(uri, headers),
  //       parseJson: (json) => AccessTokenResponse.fromJson(json));
  // }

  // static async authDevice(accessToken, request) {
  //   let uri = `${MyUtils.type}${MyUtils.authContextPath}${StaticNamesPath.device}refresh_token: refreshToken`;
  //   let headers = {
  //     contentTypeHeader: ContentType.json.toString(),
  //     authorizationHeader: "Bearer $accessToken",
  //   };

  //   return httpCall(
  //           (client) =>
  //               client.post(uri, jsonEncode(request), headers: headers),
  //           parseJson: (json) => Message.fromJson(json))
  //       .then((value) => Result(value.success, value.obj, value.error,
  //           value.stackTrace, value.errorMessage, value.obj));
  // }

  // static async authDeviceCode(accessToken, request) {
  //   let uri = `${MyUtils.type}${MyUtils.authContextPath}${StaticNamesPath.device}refresh_token: ${request.toJson}`;
  //   let headers = {
  //     contentTypeHeader: ContentType.json.toString(),
  //     authorizationHeader: "Bearer $accessToken",
  //   };

  //   return httpCall(
  //           (client) =>
  //               client.put(uri,jsonEncode(request), headers: headers),
  //           parseJson: (json) => Message.fromJson(json))
  //       .then((value) => Result(value.success, value.obj, value.error,
  //           value.stackTrace, value.errorMessage, value.obj));
  // }

  // static async recoverExpiredPassword(email, body) {
  //   let params = {"app-id": MyUtils.clientId, "email": email};
  //   let uri = `${MyUtils.type}${MyUtils.authContextPath}${StaticNamesPath.recoverExpired}refresh_token: ${params}`;
  //   let headers = {
  //     contentTypeHeader: ContentType.json.toString(),
  //     acceptHeader: ContentType.json.toString(),
  //     "app-id": MyUtils.clientId,
  //   };
  //   return httpCall(
  //       (client) => client.put(uri, jsonEncode(body), headers: headers),
  //       parseJson: (json) => json);
  // }

  // static async recovery(body) {
  //   params = {};
  //   params["app-id"] = MyUtils.clientId;
  //   let uri = `${MyUtils.type}${MyUtils.authContextPath}${StaticNamesPath.sendRecover}refresh_token: ${params}`;
  //   let headers = {
  //     contentTypeHeader: ContentType.json.toString(),
  //     acceptHeader: ContentType.json.toString(),
  //     "app-id": MyUtils.clientId,
  //   };

  //   return httpCall(
  //       (client) => client.post(uri, jsonEncode(body), headers: headers));
  // }

  // static async resendSign(param) {
  //   let params = {};
  //   params["app-id"] = MyUtils.clientId;
  //   params["email"] = param;
  //   let headers = {
  //     contentTypeHeader: ContentType.json.toString(),
  //     acceptHeader: ContentType.json.toString(),
  //     "app-id": MyUtils.clientId,
  //   };
  //   let uri = `${MyUtils.type}${MyUtils.authContextPath}${StaticNamesPath.resend}refresh_token: ${params}`;
  //   return httpCall((client) => client.get(uri, headers: headers),
  //       parseJson: (json) => json);
  // }

  // static async recoveryQuestions(param) {
  //   let params = {};
  //   params["app-id"] = MyUtils.clientId;
  //   params["email"] = param;
  //   let headers = {
  //     contentTypeHeader: ContentType.json.toString(),
  //     acceptHeader: ContentType.json.toString(),
  //     "app-id": MyUtils.clientId,
  //   };
  //   let uri = `${MyUtils.type}${MyUtils.authContextPath}${StaticNamesPath.recover}refresh_token: ${params}`;
  //   return httpCall((client) => client.get(uri, headers: headers),
  //       parseJson: (json) => json);
  // }

  // static async closeSession(accessToken) {
  //   let uri = `${MyUtils.type}${MyUtils.authContextPath}${StaticNamesPath.closeSession}refresh_token: ${params}`;
  //   let headers = {
  //     contentTypeHeader: ContentType.json.toString(),
  //     authorizationHeader: "Bearer $accessToken",
  //   };
  //   return httpCall((client) => client.put(uri, headers: headers));
  // }

  // static async sendAuthDeviceCode(accessToken, fingerprint) {
  //   let uri = `${MyUtils.type}${MyUtils.authContextPath}${StaticNamesPath.resendCode}fingerprint: ${fingerprint}`;
  //   let headers = {
  //     contentTypeHeader: ContentType.json.toString(),
  //     authorizationHeader: "Bearer $accessToken",
  //   };
  //   return httpCall((client) => client.get(uri, headers: headers),
  //           parseJson: (json) => Message.fromJson(json))
  //       .then((value) => Result(value.success, value.obj, value.error,
  //           value.stackTrace, value.errorMessage, value.obj));
  // }

  // static async credentials(body) {
  //   let uri = `${MyUtils.type}${MyUtils.authContextPath}${StaticNamesPath.credentials}`;
  //   let headers = {
  //     contentTypeHeader: "application/x-www-form-urlencoded",
  //   };
  //   return httpCall((client) => client.post(uri, body, headers: headers),
  //       parseJson: (json) => CredentialResponse.fromJson(json));
  // }

  // static async profile() {
  //   let headers = {
  //     contentTypeHeader: ContentType.json.toString(),
  //   };
  //   let uri = `${MyUtils.type}${MyUtils.authContextPath}${StaticNamesPath.profile}`;
  //   return httpCall((client) => client.get(uri, headers: headers),
  //       parseJson: (json) => Profile.fromJson(json));
  // }

  // static async roles() {
  //   let headers = {
  //     contentTypeHeader: ContentType.json.toString(),
  //   };
  //   let token = await initHeaders();
  //   headers.addAll(token);
  //   let uri = `${MyUtils.type}${MyUtils.authContextPath}${StaticNamesPath.roles}`;
  //   return httpCall((client) => client.get(uri, headers: headers),
  //       parseJson: (json) => Roles.fromJson(json));
  // }

  // static async init(businessId) {
  //   let params = {};
  //   params["client_id"] = MyUtils.clientIdRole;
  //   params["role_owner_id"] = businessId;
  //   let headers = {
  //     contentTypeHeader: ContentType.json.toString(),
  //   };
  //   let token = await initHeaders();
  //   headers.addAll(token);
  //   let uri = `${MyUtils.type}${MyUtils.authContextPath}${StaticNamesPath.init}${params}`;
  //   return httpCall((client) => client.get(uri, headers: headers),
  //       parseJson: (json) => Init.fromJson(json));
  // }

  // static async authorize(auth) {
  //   let uri = `${MyUtils.type}${MyUtils.authContextPath}${StaticNamesPath.authorize}`;
  //   let headers = {
  //     authorizationHeader: "Basic $auth",
  //   };

  //   return httpCall((client) => client.post(uri, headers: headers),
  //       parseJson: (json) => AccessTokenResponse.fromJson(json));
  // }

  // static async selfSignUp(body) {
  //   let params = {};
  //   params["app-id"] = MyUtils.clientId;
  //   let uri = `${MyUtils.type}${MyUtils.authContextPath}${StaticNamesPath.selfSignUp}${params}`;
  //   let headers = {
  //     contentTypeHeader: ContentType.json.toString(),
  //     acceptHeader: ContentType.json.toString(),
  //     "app-id": MyUtils.clientId,
  //   };
  //   return httpCall((client) => client.post(uri, headers: headers, jsonEncode(body)),
  //           parseJson: (json) => Message.fromJson(json)).then((value) => Result(value.success, value.obj, value.error,
  //           value.stackTrace, value.errorMessage, value.obj));
  // }

  // static async securityQuestionService(param) {
  //   let params = {};
  //   params["app-id"] = MyUtils.clientId;
  //   params["amount"] = param;
  //   let headers = {
  //     contentTypeHeader: ContentType.json.toString(),
  //     acceptHeader: ContentType.json.toString(),
  //     "app-id": MyUtils.clientId,
  //   };
  //   let uri = `${MyUtils.type}${MyUtils.authContextPath}${StaticNamesPath.securityQuestions}${params}`;
  //   return httpCall((client) => client.get(uri, headers: headers), parseJson: (json)=> json);
  // }
}

export default ApiServices;