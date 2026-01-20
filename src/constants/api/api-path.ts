const ApiAuthRoutePath = {
  AUTH: 'auth',
  ACTIVATE: 'activate',
  LOGIN_BASIC: 'login/basic',
  RESET_PASSWORD: 'reset-password',
  REFRESH: 'refresh',
  REGISTER: 'register',
  LOGOUT: 'logout',
};

enum EApiMainRoutePath {
 PROJECTS = 'projects',
 TASKS = 'tasks',
 USERS='users'
}


export { ApiAuthRoutePath, EApiMainRoutePath };
