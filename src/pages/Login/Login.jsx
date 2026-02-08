import { useState, useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext";
import style from "./Login.module.css";

const Login = () => {

    const { token, login } = useContext(UserContext);

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    if (token) return <Navigate to="/" />;

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const isFormComplete =
        form.email.trim() !== "" &&
        form.password.trim() !== "";


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isFormComplete) return alert("Completa todos los campos");

        try {
            await login(form.email, form.password);
            alert("Ingreso exitoso ✅");
        } catch {
            alert("Credenciales inválidas");
        }
    };

    return (
        <form
            noValidate
            className={style.formulario}
            onSubmit={handleSubmit}
        >
            <h2 className="tituloForm">Inicia sesión</h2>

            <p className="parrafoForm">Correo:</p>
            <input
                type="email"
                placeholder="Email"
                name="email"
                onChange={handleChange}
                value={form.email}
            />

            <p className="parrafoForm">Contraseña:</p>
            <input
                type="password"
                placeholder="Contraseña"
                name="password"
                onChange={handleChange}
                value={form.password}
            />

            <button type="submit">Ingresar</button>
        </form>
    );
};

export default Login;
