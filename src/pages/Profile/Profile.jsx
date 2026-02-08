import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import style from "./Profile.module.css";
import { useNavigate } from "react-router-dom";

const Profile = () => {
    const { email, logout } = useContext(UserContext);
    const navigate = useNavigate();

    return (
        <div className={style.profile}>
            <div className={style.avatar}>AM</div>

            <div className={style.info}>
                <p><strong>Email:</strong> {email}</p>

                <button className={style.logout} onClick={() => {
                    logout();
                    navigate("/");
                }}>
                    Cerrar sesión
                </button>
            </div>
        </div>
    );
};

export default Profile;
