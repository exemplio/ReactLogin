class GetCredentials{
  static async getToken() {
    var res = await cache.getCacheData("access");
    if (res != null) {
      var result = json.decode(res);
      var res2 = json.decode(result);
      if (res2.containsKey("access_token")) {
        return res2["access_token"];
      } else {
        return null;
      }
    }
  }
  
  static async getSessionTime() {
    var res = await cache.getCacheData("access");
    if (res != null) {
      var result = json.decode(res);
      var res2 = json.decode(result);
      if (res2.containsKey("expires_in")) {
        return res2["expires_in"];
      } else {
        return null;
      }
    }
  }
  
  static async getProfile() {
    var res = await cache.getCacheData("profile");
    if (res != null) {
      var result = json.decode(res);
      var res2 = json.decode(result);
      if (res2.containsKey("email")) {
        return {
          "user_id": res2["user_id"],
          "user_email": res2["email"],
          "business_id": res2["id"],
          "realm": res2["realm"]
        };
      } else {
        return null;
      }
    }
  }  

  static async initHeaders() {
    let headers = {};
    let access = await _cache.getAccessTokenResponse();
    var token = access?.accessToken;

    if(token != null){
      headers["Authorization"] = "bearer $token";
    }
    return headers;
  }

  static async initParams() {
    let init = await _cache.getInitData();
    let params = {};
    params["client_id"] = MyUtils.clientIdRole;
    if(init?.role?.businessId!=null){
      params["role_owner_id"] = init?.role?.businessId ?? "";
    }
    return params;
  }
}
