export class AuthError extends Error {
  __isAuthError = true;
  status?: number;
  code?: string;

  constructor(message: string, status?: number, code?: string) {
    super(message);
    this.name = 'AuthError';
    this.status = status;
    this.code = code;
    Object.setPrototypeOf(this, AuthError.prototype);
  }
}

export function createAuthError(error: any): AuthError {
  if (error?.__isAuthError) return error;
  
  return new AuthError(
    error?.message || 'Authentication error',
    error?.status,
    error?.code
  );
}
