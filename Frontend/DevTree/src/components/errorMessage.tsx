import type React from "react";

type ErrorMessageProps = {
  children: React.ReactNode;
};

export default function errorMessage({ children }: ErrorMessageProps) {
  return (
    <>
      <p className="bg-red-50 text-red-600 p-3 uppercase text-sm font-bold text-center">
        {children}
      </p>
    </>
  );
}
