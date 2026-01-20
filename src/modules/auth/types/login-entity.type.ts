export type TReqLoginEntity = {
  email: string;
  password: string;
};

export type TRespLoginEntity = {
  accessToken: string;
  refreshToken: string;
};