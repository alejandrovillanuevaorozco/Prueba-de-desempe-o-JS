import Sidebar from "@/components/Sidebar";
import { getSession } from "@/utils";
import { homeController } from "@/controllers/home.controller";
import { navigateTo } from "@/router/router";

export default function homeView() {
  const user = getSession();

  setTimeout(() => {
    homeController();

    document.querySelector("#btnNewReservation")?.addEventListener("click", () => {
      navigateTo("/reservations/new");
    });
  });

  return `
    <div class="flex min-h-screen">
      ${Sidebar()}

      <main class="flex-1 bg-slate-100 p-6">
        <div class="mb-6">
          <h1 class="text-2xl font-bold text-slate-800">Bienvenido, ${user?.name} 👋</h1>
          <p class="text-slate-500 text-sm capitalize">Rol: ${user?.role}</p>
        </div>

        ${
          user?.role === "admin"
            ? `<div class="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
                <h2 class="font-bold text-blue-800 mb-1">Panel Administrador</h2>
                <p class="text-blue-600 text-sm">Puedes ver, aprobar, rechazar y eliminar todas las reservas.</p>
               </div>`
            : `<div class="bg-green-50 border border-green-200 p-4 rounded-lg mb-6">
                <h2 class="font-bold text-green-800 mb-1">Panel Usuario</h2>
                <p class="text-green-600 text-sm">Solo puedes ver y gestionar tus propias reservas.</p>
                <button id="btnNewReservation" class="flex flex-row gap-2 mt-3 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm transition"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>Nueva Reserva
                </button>
               </div>`
        }

        <section class="bg-white p-5 rounded-lg shadow">
          <div class="flex justify-between items-center mb-4">
            <h2 class="font-bold text-xl text-slate-800">Reservas</h2>
            <span class="text-sm text-slate-400">
              ${user?.role === "admin" ? "Todas las reservas" : "Tus reservas"}
            </span>
          </div>

          <div id="reservationsContainer" class="grid gap-4 md:grid-cols-2">
            <div class="col-span-2 text-center py-8 text-slate-400">Cargando reservas...</div>
          </div>
        </section>
      </main>
    </div>
  `;
}
