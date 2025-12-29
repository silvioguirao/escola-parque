import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Chrome, Apple, Globe } from "lucide-react";

export default function ParentLogin() {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      // Redirect to OAuth provider
      const redirectUri = `${window.location.origin}/auth/callback/google`;
      const loginUrl = `/api/auth/parent/google?redirect_uri=${encodeURIComponent(redirectUri)}`;
      window.location.href = loginUrl;
    } catch (error) {
      console.error("Google login error:", error);
      setIsLoading(false);
    }
  };

  const handleAppleLogin = async () => {
    setIsLoading(true);
    try {
      const redirectUri = `${window.location.origin}/auth/callback/apple`;
      const loginUrl = `/api/auth/parent/apple?redirect_uri=${encodeURIComponent(redirectUri)}`;
      window.location.href = loginUrl;
    } catch (error) {
      console.error("Apple login error:", error);
      setIsLoading(false);
    }
  };

  const handleMicrosoftLogin = async () => {
    setIsLoading(true);
    try {
      const redirectUri = `${window.location.origin}/auth/callback/microsoft`;
      const loginUrl = `/api/auth/parent/microsoft?redirect_uri=${encodeURIComponent(redirectUri)}`;
      window.location.href = loginUrl;
    } catch (error) {
      console.error("Microsoft login error:", error);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 rounded-full mb-4">
            <span className="text-2xl font-bold text-white">EP</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Portal de Pais</h1>
          <p className="text-gray-600">Acompanhe o progresso do seu filho</p>
        </div>

        {/* Login Card */}
        <Card className="shadow-lg border-0">
          <CardHeader className="space-y-1">
            <CardTitle>Faça login</CardTitle>
            <CardDescription>
              Use sua conta Google, Apple ou Microsoft para acessar o portal
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Google Login */}
            <Button
              onClick={handleGoogleLogin}
              disabled={isLoading}
              variant="outline"
              className="w-full h-12 border-2"
            >
              <Chrome className="w-5 h-5 mr-2" />
              Continuar com Google
            </Button>

            {/* Apple Login */}
            <Button
              onClick={handleAppleLogin}
              disabled={isLoading}
              variant="outline"
              className="w-full h-12 border-2"
            >
              <Apple className="w-5 h-5 mr-2" />
              Continuar com Apple
            </Button>

            {/* Microsoft Login */}
            <Button
              onClick={handleMicrosoftLogin}
              disabled={isLoading}
              variant="outline"
              className="w-full h-12 border-2"
            >
              <Globe className="w-5 h-5 mr-2" />
              Continuar com Microsoft
            </Button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">ou</span>
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                <strong>Primeira vez?</strong> Você receberá um convite por email após a matrícula do seu filho.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Voltar para{" "}
          <a href="/" className="text-green-600 hover:text-green-700 font-medium">
            página inicial
          </a>
        </p>
      </div>
    </div>
  );
}
