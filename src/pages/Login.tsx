import { useNavigate } from "react-router-dom";
import LoginForm from "@/components/auth/LoginForm";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = (email: string, password: string) => {
    // TODO: Backend authentication will be implemented with Supabase
    console.log("Login attempt:", { email, password });
    
    toast({
      title: "Giriş Başarılı!",
      description: "Dashboard'a yönlendiriliyorsunuz...",
    });
    
    // Simulate successful login and redirect
    setTimeout(() => {
      navigate("/dashboard");
    }, 1500);
  };

  return <LoginForm onLogin={handleLogin} />;
}