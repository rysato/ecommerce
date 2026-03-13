import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/auth";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const [mode, setMode] = useState("login");
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    const result = mode === "login" ? login(data.email, data.password) : signup(data.email, data.password);
    if (result.success) navigate("/"); else alert(result.error);
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
        <h2>{mode === "login" ? "Login" : "Criar Conta"}</h2>
        <div className="form-group">
          <input type="email" placeholder="Email" {...register("email", { required: true })} />
          {errors.email && <span className="error-msg">Email é obrigatório</span>}
        </div>
        <div className="form-group">
          <input type="password" placeholder="Senha" {...register("password", { required: true, minLength: 6 })} />
          {errors.password && <span className="error-msg">Mínimo de 6 caracteres</span>}
        </div>
        <button type="submit" className="btn btn-primary" style={{width: "100%"}}>
          {mode === "login" ? "Entrar" : "Cadastrar"}
        </button>
        <p style={{marginTop: "15px", cursor: "pointer", color: "#3b82f6"}} onClick={() => setMode(mode === "login" ? "signup" : "login")}>
          {mode === "login" ? "Não tem conta? Cadastre-se" : "Já tem conta? Faça Login"}
        </p>
      </form>
    </div>
  );
}