export type ErrorType = {
  message: string;
  code: number | null;
};

export interface IAuthState {
  userId: number | string | null;
  name: string | null;
  email: string | null;
  role: number | null;
  error: ErrorType;
}

/** Пользователь в формате UserResource */
export interface IUser {
  id: number;
  name: string;
  email: string;
  role: number;
  created_at?: string;
}

/** Ответ POST /api/auth/login */
export interface ILoginResponse {
  user: IUser;
  message: string;
}

/** Ответ GET /api/user */
export interface IMeResponse {
  data: IUser;
}
