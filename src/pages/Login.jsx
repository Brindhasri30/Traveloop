const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="bg-slate-900 p-10 rounded-2xl w-[400px] shadow-2xl">
        
        <h1 className="text-4xl font-bold text-center mb-2">
          Traveloop AI
        </h1>

        <p className="text-center text-gray-400 mb-8">
          Smart travel planning made simple.
        </p>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 rounded-lg mb-4 bg-slate-800 outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 rounded-lg mb-6 bg-slate-800 outline-none"
        />

        <button className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg font-semibold transition">
          Login
        </button>

      </div>
    </div>
  );
};

export default Login;