"use client";
import LoginForm from "@/components/LoginForm";
import "./page.css";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-2xl">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Welcome Back 👋
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Please login to your account
        </p>
        <LoginForm />
      </div>
    </main>
  );
}
