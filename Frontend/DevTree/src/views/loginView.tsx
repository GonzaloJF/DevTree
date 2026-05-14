import { Link } from "react-router-dom";
export default function LoginView() {
  return (
    <>
      <div className="text-4xl text-white font-bold">Iniciar Sesion</div>
      <form className="bg-white px-5 py-20 rounded-lg spcace-y-10 mt-10">
        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" placeholder="Ingresa tu email" />
        </div>
        <div>
          <label htmlFor="password"></label>
          <input
            type="password"
            id="password"
            placeholder="Ingresa tu contraseña"
          />
        </div>
      </form>
      <nav className="mt-10">
        <Link
          className="text-center text-white text-lg block"
          to="/auth/register"
        >
          {"¿No tienes cuenta? Registrate aquí"}
        </Link>
      </nav>
    </>
  );
}
