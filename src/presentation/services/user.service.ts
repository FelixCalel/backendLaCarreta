import { envs } from "../../config";
import { JWTGenerator } from "../../config/jwt.adapter";


export const signToken = async (user: any) => {
  try {
    console.log({ sub: user.id, email: user.email });

    const access_token_promise = JWTGenerator.generateToken(
      { sub: user.id, email: user.email },
      'accessToken',
      { expiresIn: `${envs.ACCESS_TOKEN_EXPIRES_IN}m` }
    );

    const refresh_token_promise = JWTGenerator.generateToken(
      { sub: user.id, email: user.email },
      'refreshToken',
      { expiresIn: `${envs.REFRESH_TOKEN_EXPIRES_IN}m` }
    );

    const [access_token, refresh_token] = await Promise.all([
      access_token_promise,
      refresh_token_promise
    ]);

    if (!access_token || !refresh_token) {
      throw new Error('Failed to generate JWTs');
    }

    const userData = JSON.stringify(user.id);

    if (user.id === undefined || user.id === null) {
      throw new Error('User ID is undefined or null');
    }

    return { access_token, refresh_token };

  } catch (error) {
    console.error('Error in signToken:', error);
    throw error;
  }
};
