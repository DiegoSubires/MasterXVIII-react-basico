import React from "react";
import { useNavigate } from "react-router-dom";
import { switchRoutes } from "@/core/router/routes";
import { isValidLogin } from "./api/login.api";
import classes from "./login.module.scss";

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const success = await isValidLogin({ username, password });

    if (success) {
      navigate(switchRoutes.list);
    } else {
      alert("Usuario o clave incorrectos (admin / test)");
    }
  };

  return (
    <div className={classes.container}>
      <form className={classes.formCard} onSubmit={handleSubmit}>
        <h2>Identificación</h2>
        <div className={classes.inputGroup}>
          <label htmlFor="user">Usuario:</label>
          <input
            id="user"
            type="text"
            value={username}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setUsername(e.target.value)
            }
          />
        </div>
        <div className={classes.inputGroup}>
          <label htmlFor="pass">Contraseña:</label>
          <input
            id="pass"
            type="password"
            value={password}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setPassword(e.target.value)
            }
          />
        </div>
        <button type="submit" className={classes.loginButton}>
          Acceder
        </button>
      </form>
    </div>
  );
};
