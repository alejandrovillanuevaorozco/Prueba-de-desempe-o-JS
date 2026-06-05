import { loginController } from "@/controllers/login.controller";

export default function loginView() {
  setTimeout(() => {
    loginController();
  });

  return `
    <div class="bg-[url(src/assets/img/login_img/ofice.avif)] bg-cover bg-no-repeat min-h-screen flex justify-center items-center bg-slate-100">
      <div class="bg-white p-8 rounded-lg shadow-md w-96">
      <h1 class="font-serif text-5xl text-bright-gold">Eclipse Workspaces <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
</svg>
</h1>
        <p class="text-slate-500 mb-6 text-sm">Sistema de Reserva de Espacios</p>
        <form id="loginForm" class="flex flex-col gap-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Correo electrónico</label>
            <input
              type="email"
              name="email"
              placeholder="correo@empresa.com"
              class="border border-slate-300 w-full p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Contraseña</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              class="border border-slate-300 w-full p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
          </div>

          <p id="loginError" class="text-red-500 text-sm min-h-[1.25rem]"></p>

          <button
            type="submit"
            class="bg-blue-600 hover:bg-blue-700 text-white w-full py-2 rounded transition font-medium"
          >
            Ingresar
          </button>
        </form>
      </div>
    </div>
  `;
}
