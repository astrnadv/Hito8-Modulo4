import { useState, useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext";
import style from "./Register.module.css";

const Register = () => {
    const { token, register } = useContext(UserContext);

    const [form, setForm] = useState({
        email: "",
        password: "",
        confirmPassword: "",
    });

    if (token) return <Navigate to="/" />;

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const isFormComplete =
        form.email.trim() !== "" &&
        form.password.trim() !== "" &&
        form.confirmPassword.trim() !== "";

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isFormComplete) {
            alert("Completa todos los campos");
            return;
        }

        if (form.password !== form.confirmPassword) {
            alert("Las contraseñas no coinciden");
            return;
        }

        if (form.password.length < 6) {
            alert("La contraseña debe tener al menos 6 caracteres");
            return;
        }

        try {
            await register(form.email, form.password);
            alert("Registro exitoso ✅");

            setForm({
                email: "",
                password: "",
                confirmPassword: "",
            });
        } catch {
            alert("Error en el registro");
        }
    };

    return (
        <form
            noValidate
            className={style.formulario}
            onSubmit={handleSubmit}
        >
            <h2>Formulario de Registro</h2>

            <p>Correo:</p>
            <input
                type="email"
                placeholder="Email"
                name="email"
                onChange={handleChange}
                value={form.email}
            />

            <p>Contraseña:</p>
            <input
                type="password"
                placeholder="Contraseña"
                name="password"
                onChange={handleChange}
                value={form.password}
            />

            <p>Confirma tu contraseña:</p>
            <input
                type="password"
                placeholder="Confirmar Contraseña"
                name="confirmPassword"
                onChange={handleChange}
                value={form.confirmPassword}
            />

            <button type="submit">Enviar</button>
        </form>
    );
};

export default Register;
