import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios, { isAxiosError } from "axios";
import ErrorMessage from "../components/errorMessage";
import type { RegisterForm } from "../types";

export default function RegisterView() {
  const initialValues: RegisterForm = {
    name: "",
    email: "",
    handle: "",
    password: "",
    password_confirmation: "",
  };
  const {
    register,
    watch,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({ defaultValues: initialValues });

  const password = watch("password");

  const handleRegister = async (formData: RegisterForm) => {
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/register`,
        formData,
      );
      console.log(data);
      reset();
    } catch (error) {
      if (isAxiosError(error) && error.response) {
        console.log(error.response.data.error);
      }
    }
  };
  return (
    <>
      <div className="text-4xl text-white font-bold">Crea una cuenta</div>;
      <form
        onSubmit={handleSubmit(handleRegister)}
        className=" bg-white px-5 py-20 rounded-lg space-y-10 mt-10"
      >
        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="name" className="text-2x1 text-slate-500">
            Nombre
          </label>
          <input
            id="name"
            placeholder="Tu nombre"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            type="text"
            {...register("name", {
              required: "El nombre es obligatorio",
            })}
          />
          {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
        </div>
        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="name" className="text-2x1 text-slate-500">
            Email
          </label>
          <input
            id="email"
            placeholder="Tu email"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            type="email"
            {...register("email", {
              required: "El email es obligatorio",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "E-mail no válido",
              },
            })}
          />
          {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
        </div>
        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="name" className="text-2x1 text-slate-500">
            Handle
          </label>
          <input
            id="handle"
            placeholder="Tu handle"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            type="text"
            {...register("handle", {
              required: "El handle es obligatorio",
            })}
          />
          {errors.handle && (
            <ErrorMessage>{errors.handle.message}</ErrorMessage>
          )}
        </div>
        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="name" className="text-2x1 text-slate-500">
            Password
          </label>
          <input
            id="password"
            placeholder="Tu password"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            type="password"
            {...register("password", {
              required: "El password es obligatorio",
              minLength: {
                value: 8,
                message: "La cantidad minima son 8 caracteres",
              },
            })}
          />
          {errors.password && (
            <ErrorMessage>{errors.password.message}</ErrorMessage>
          )}
        </div>
        <div className="grid grid-cols-1 space-y-3">
          <label htmlFor="name" className="text-2x1 text-slate-500">
            Confirmacion de la password
          </label>
          <input
            id="confirmPassword"
            placeholder="Confirma tu password"
            className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
            type="password"
            {...register("password_confirmation", {
              required: "El password confirmation es obligatorio",
              validate: (value) =>
                value === password || "Los passwords no son iguales",
            })}
          />
          {errors.password_confirmation && (
            <ErrorMessage>{errors.password_confirmation.message}</ErrorMessage>
          )}
        </div>
        <input
          type="submit"
          className="bg-cyan-400 p-3 text-lg w-full uppercase text-slate-600 rounded-lg font-bold cursor-pointer"
          value="Crear Cuenta"
        />
      </form>
      <nav className=" mt-10">
        <Link className="text-center text-white text-lg block" to="/auth/login">
          ¿Ya tienes una cuenta? Inicia Sesion
        </Link>
      </nav>
    </>
  );
}
