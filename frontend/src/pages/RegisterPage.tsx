import { useState } from "react";
import type { FormEvent } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import * as authService from "../api/auth-service";
import { useAuth } from "../context/AuthContext";
import { getApiErrorMessage } from "../api/client";

interface RegisterErrors {
  name?: string;
  email?: string;
  password?: string;
  password2?: string;
}

function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [apiError, setApiError] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setApiError("");

    const nextErrors: RegisterErrors = {};
    if (name.trim().length < 3) {
      nextErrors.name = "Ad soyad en az 3 karakter olmalı.";
    }
    if (!email.includes("@")) {
      nextErrors.email = "Geçerli bir e-posta girin.";
    }
    if (password.length < 6) {
      nextErrors.password = "Şifre en az 6 karakter olmalı.";
    }
    if (password2 !== password) {
      nextErrors.password2 = "Şifreler aynı değil.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    const cleanEmail = email.trim();
    try {
      await authService.register({
        name: name.trim(),
        email: cleanEmail,
        password,
      });
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (!err.response) {
          setApiError("Sunucuya ulaşılamadı.");
        } else if (err.response.status === 409) {
          setApiError("Bu e-posta zaten kayıtlı.");
        } else {
          setApiError(getApiErrorMessage(err));
        }
      } else {
        setApiError("Beklenmeyen bir hata oluştu.");
      }
      setSubmitting(false);
      return;
    }

    try {
      await login({ email: cleanEmail, password });
      navigate("/admin");
    } catch {
      navigate("/login");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {apiError && (
        <div className="mesaj mesaj-hata" role="alert">
          <p>{apiError}</p>
        </div>
      )}
      <form className="form" noValidate onSubmit={handleSubmit}>
        <p className="alan">
          <label htmlFor="name">Ad Soyad</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={errors.name ? true : undefined}
          />
          <span className="hata-metni">{errors.name}</span>
        </p>
        <p className="alan">
          <label htmlFor="email">E-posta</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={errors.email ? true : undefined}
          />
          <span className="hata-metni">{errors.email}</span>
        </p>
        <p className="alan">
          <label htmlFor="password">Şifre</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={errors.password ? true : undefined}
          />
          <span className="hata-metni">{errors.password}</span>
        </p>
        <p className="alan">
          <label htmlFor="password2">Şifre (tekrar)</label>
          <input
            type="password"
            id="password2"
            value={password2}
            onChange={(e) => setPassword2(e.target.value)}
            aria-invalid={errors.password2 ? true : undefined}
          />
          <span className="hata-metni">{errors.password2}</span>
        </p>
        <p className="form-butonlar">
          <button type="submit" className="buton" disabled={submitting}>
            {submitting ? "Kayıt yapılıyor..." : "Kayıt ol"}
          </button>
        </p>
      </form>
      <p className="form-baglantilar">
        <Link to="/login">Zaten hesabın var mı? Giriş yap</Link>
      </p>
    </>
  );
}

export default RegisterPage;
