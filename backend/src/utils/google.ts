import { GOOGLE_CLIENT_ID } from '@config';
import { OAuth2Client } from 'google-auth-library';

export const getDecodedOAuthGoogle = async (token: string) => {

  try {
    const client = new OAuth2Client(GOOGLE_CLIENT_ID);

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: GOOGLE_CLIENT_ID,
    });

    return ticket;
  } catch (error) {
    return { status: 500, data: error };
  }
}