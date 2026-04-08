export function LoginPage() {
  return (
    <div className="bg-[url('/fundobg.jpg')] bg-cover bg-center w-screen h-screen">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="flex items-center justify-center h-full relative">
        <div className="bg-white/10 backdrop-blur-xl w-[420px] rounded-2xl px-8 py-8 border border-white/20 shadow-2xl">
          <h1 className="text-4xl font-bold text-white drop-shadow-lg mb-6 text-center tracking-wide">
            BioConnect
          </h1>

          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-white/90">Login</h2>
            <p className="text-white/70 text-sm mt-1">Acesse sua conta</p>
          </div>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">
                E-mail
              </label>
              <input
                type="email"
                placeholder="E-mail"
                className="w-full px-4 py-3 bg-transparent border-2 border-white/30 rounded-lg focus:outline-none focus:border-transparent
                placeholder-white/50 text-white shadow-[0_0_10px_rgba(255,255,255,0.2)] focus:shadow-[0_0_20px_rgba(255,255,255,0.6)] transition-all duration-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">
                Senha
              </label>
              <input
                type="password"
                placeholder="Senha"
                className="w-full px-4 py-3 bg-transparent border-2 border-white/30 rounded-lg focus:outline-none focus:border-transparent
                         placeholder-white/50 text-white shadow-[0_0_10px_rgba(255,255,255,0.2)] focus:shadow-[0_0_20px_rgba(255,255,255,0.6)] transition-all duration-300"
              />
            </div>
            <button className="w-full bg-white/20 backdrop-blur-sm text-white py-3 rounded-lg font-medium border border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:bg-white/30 hover:shadow-[0_0_25px_rgba(255,255,255,0.5)]
                             transition-all duration-300 transform hover:scale-[1.02] mt-2">
              Entrar
            </button>
            <div className="text-center space-y-3 pt-2">
              <a
                href="#"
                className="block text-sm text-white/70 hover:text-white hover:underline transition-colors duration-200"
              >
                Esqueci minha senha
              </a>
              <a
                href="#"
                className="block text-sm text-white/70 hover:text-white hover:underline transition-colors duration-200"
              >
                Cadastre-se
              </a>
            </div>
            <div className="text-center pt-6 mt-4 border-t border-white/20">
              <p className="text-sm text-white/60 font-medium tracking-wider">
                BIOCONNECT.COM
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
