import { useState } from "react";
import BannerLogin from "../assets/banner-login.png";
import RightComp from "../assets/sirip-kanan.png";
import Field from "../components/Field";

import { Mail, Key } from "lucide-react";
import { Link, useNavigate } from "react-router";
import api, { errorMessage, setToken } from "../api/client";
import {validateLogin} from "../utils/Validations";

export default function LoginPage() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const[error, setError] = useState(null)
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError({...error, [e.target.name] : undefined})
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validateLogin(form);
    setError(found);
    if(Object.keys(found).length > 0) return;

    setServerError("");
    try {
      const res = await api.post("/auth/login", {
        email: form.email.trim(),
        password: form.password,
      });
      setToken(res.data.accessToken);
      navigate("/");
    } catch (err) {
      setServerError(errorMessage(err));
    }
  }

  
  return (
    <>
      <div className="flex overflow-y-hidden w-full h-screen ">
        <img
          src={BannerLogin}
          alt="login-banner"
          className="h-full object-cover hidden md:block"
        />
        <img src={RightComp} alt="" className="absolute right-0" />
        <div className="form flex flex-1 flex-col items-center justify-center w-full">
          <h1 className="text-4xl font-bold mb-5">Login</h1>
          <p className="text-md text-muted">
            Yuk login dulu, biar bisa beli barang favoritmu!
          </p>
          <form onSubmit={handleSubmit} noValidate className="mt-20 flex flex-col">
            <div className="flex flex-col gap-7">
                <Field
                Icon={Mail}
                placeholder="Email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                error={error?.email}
                />
                <Field
                Icon={Key}
                placeholder="Password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                error={error?.password}
                />
            </div>
            {serverError && <p className="mt-3 text-center text-sm text-red-500">{serverError}</p>}
            <a href="#" className="self-end text-muted mt-3 mr-4">Lupa Password</a>
            <button className="mt-15 px-3 py-4 bg-[#9C3C38] rounded-3xl text-white font-bold text-xl">Log in</button>
          </form>
          <p className="mt-10 text-muted">
            Belum memiliki akun? <Link to="/register" className="text-black font-semibold">Daftar disini</Link>
          </p>
        </div>
      </div>
    </>
  );
}
