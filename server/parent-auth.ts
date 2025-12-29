import { InsertParent } from "../drizzle/schema";

export interface OAuthProvider {
  name: "google" | "apple" | "microsoft";
  clientId: string;
  clientSecret: string;
  redirectUri: string;
}

export interface OAuthProfile {
  id: string;
  email: string;
  name: string;
  picture?: string;
}

/**
 * Verifica se as credenciais OAuth estão configuradas
 */
export function isOAuthConfigured(provider: "google" | "apple" | "microsoft"): boolean {
  const clientId = process.env[`OAUTH_${provider.toUpperCase()}_CLIENT_ID`];
  const clientSecret = process.env[`OAUTH_${provider.toUpperCase()}_CLIENT_SECRET`];
  return !!(clientId && clientSecret);
}

/**
 * Gera URL de login para Google
 */
export function getGoogleLoginUrl(redirectUri: string): string {
  const clientId = process.env.OAUTH_GOOGLE_CLIENT_ID;
  if (!clientId) throw new Error("Google OAuth not configured");

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email profile",
    access_type: "offline",
  });

  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

/**
 * Gera URL de login para Apple
 */
export function getAppleLoginUrl(redirectUri: string): string {
  const clientId = process.env.OAUTH_APPLE_CLIENT_ID;
  if (!clientId) throw new Error("Apple OAuth not configured");

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    response_mode: "form_post",
    scope: "openid email name",
  });

  return `https://appleid.apple.com/auth/authorize?${params.toString()}`;
}

/**
 * Gera URL de login para Microsoft
 */
export function getMicrosoftLoginUrl(redirectUri: string): string {
  const clientId = process.env.OAUTH_MICROSOFT_CLIENT_ID;
  if (!clientId) throw new Error("Microsoft OAuth not configured");

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email profile",
    prompt: "login",
  });

  return `https://login.microsoftonline.com/common/oauth2/v2.0/authorize?${params.toString()}`;
}

/**
 * Troca código de autorização por token de acesso (Google)
 */
export async function exchangeGoogleCode(code: string, redirectUri: string): Promise<OAuthProfile> {
  const clientId = process.env.OAUTH_GOOGLE_CLIENT_ID;
  const clientSecret = process.env.OAUTH_GOOGLE_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Google OAuth not configured");
  }

  try {
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }).toString(),
    });

    const tokenData = await tokenResponse.json() as { access_token: string };

    const profileResponse = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });

    const profile = await profileResponse.json() as {
      id: string;
      email: string;
      name: string;
      picture?: string;
    };

    return {
      id: profile.id,
      email: profile.email,
      name: profile.name,
      picture: profile.picture,
    };
  } catch (error) {
    console.error("[OAuth] Error exchanging Google code:", error);
    throw error;
  }
}

/**
 * Troca código de autorização por token de acesso (Apple)
 */
export async function exchangeAppleCode(code: string, redirectUri: string): Promise<OAuthProfile> {
  const clientId = process.env.OAUTH_APPLE_CLIENT_ID;
  const clientSecret = process.env.OAUTH_APPLE_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Apple OAuth not configured");
  }

  try {
    const tokenResponse = await fetch("https://appleid.apple.com/auth/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }).toString(),
    });

    const tokenData = await tokenResponse.json() as { id_token: string };

    // Decodificar JWT para obter informações do usuário
    const parts = tokenData.id_token.split(".");
    const payload = JSON.parse(Buffer.from(parts[1], "base64").toString()) as {
      sub: string;
      email: string;
    };

    return {
      id: payload.sub,
      email: payload.email,
      name: payload.email.split("@")[0],
    };
  } catch (error) {
    console.error("[OAuth] Error exchanging Apple code:", error);
    throw error;
  }
}

/**
 * Troca código de autorização por token de acesso (Microsoft)
 */
export async function exchangeMicrosoftCode(code: string, redirectUri: string): Promise<OAuthProfile> {
  const clientId = process.env.OAUTH_MICROSOFT_CLIENT_ID;
  const clientSecret = process.env.OAUTH_MICROSOFT_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Microsoft OAuth not configured");
  }

  try {
    const tokenResponse = await fetch("https://login.microsoftonline.com/common/oauth2/v2.0/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
        scope: "openid email profile",
      }).toString(),
    });

    const tokenData = await tokenResponse.json() as { access_token: string };

    const profileResponse = await fetch("https://graph.microsoft.com/v1.0/me", {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });

    const profile = await profileResponse.json() as {
      id: string;
      userPrincipalName: string;
      displayName: string;
    };

    return {
      id: profile.id,
      email: profile.userPrincipalName,
      name: profile.displayName,
    };
  } catch (error) {
    console.error("[OAuth] Error exchanging Microsoft code:", error);
    throw error;
  }
}

/**
 * Cria ou atualiza perfil de pai baseado em OAuth
 */
export function createParentFromOAuth(
  profile: OAuthProfile,
  provider: "google" | "apple" | "microsoft"
): InsertParent {
  return {
    email: profile.email,
    name: profile.name,
    provider,
    providerId: profile.id,
    profilePicture: profile.picture,
  };
}
