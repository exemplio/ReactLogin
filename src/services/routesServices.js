import Url from "./urls";

class StaticNamesPath {
  static signIn = `${Url.API_URL}${Url.CONTEXT_PATH}/sign_in_auth`;
  static passwordGrant = `${Url.API_URL}${Url.CONTEXT_PATH}${Url.AUTH_CONTEXT_PATH}/password_grant`;
  static refresh = `${Url.API_URL}${Url.CONTEXT_PATH}${Url.AUTH_CONTEXT_PATH}/refresh`;
  static authorize = `${Url.API_URL}${Url.CONTEXT_PATH}/oauth/authorize`;
  static device = `${Url.API_URL}${Url.CONTEXT_PATH}/device`;
  static closeSession = "/close_session";
  static resendCode = "/resend_code";
  static credentials = "/oauth/info_from_credentials";
  static profile = "${MyUtils.urlContextPath}/my_profile";
  static init = "${MyUtils.authContextPath}/init";
  static roles = "${MyUtils.authContextPath}/roles";
  static account = "${MyUtils.urlContextPath}/service_pay/consultation";
  static inventory = "${MyUtils.urlContextPath}/service_pay_inventory/get2";
  static banks = "${MyUtils.urlContextPath}/service_pay_payment/collect_channel";
  static balancePayment = "/service_pay_payment/balance_payment";
  static selfSignUp = "/self_sign_up";
  static recover = "/recovery_questions";
  static sendRecover = "/recovery";
  static resend = "/self_sign_up_resend_code";
  static recoverExpired = "/password_expired"; 
  static securityQuestions = "/register_security_questions";
  static rate = "${MyUtils.urlContextPath}/currency_exchange_rate/report";
  static details = "${MyUtils.urlContextPath}/service_pay_inventory_movement/report";
  static fix = "${MyUtils.urlContextPath}/service_pay_movistar_postpaid/fix";
  static payment = "${MyUtils.urlContextPath}/service_pay/payment";
  static createCategory =
    "${MyUtils.urlContextPath}/inventory_category/create_category";
  static withdraw =
    "${MyUtils.urlContextPath}/inventory_pay_payment/withdrawal";
}

export default StaticNamesPath;