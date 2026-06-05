import Sidebar from "@/components/Sidebar";
import ReservationCard, { attachCardEvents } from "@/components/ReservationCard";
import { getReservations } from "@/services/reservation.service";
import { getSession, isAdmin } from "@/utils";
import { navigateTo } from "@/router/router";

export default function reservationsView() {
  // Guard: solo admin
  if (!isAdmin()) {
    setTimeout(() => navigateTo("/home"));
    return `<p class="p-8 text-red-500 font-bold">Acceso denegado. Solo administradores.</p>`;
  }

  setTimeout(() => loadReservations());

  return `
    <div class="flex min-h-screen">
      ${Sidebar()}
      <main class="flex-1 bg-slate-100 p-6">
        <div class="flex justify-between items-center mb-6">
          <h1 class="text-2xl font-bold text-slate-800">Gestión de Reservas</h1>
          <button onclick="window.navigateTo('/reservations/new')"
            class="flex flex-row gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm transition">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
        Nueva Reserva
          </button>
        </div>

        <div id="reservationsContainer" class="grid gap-4 md:grid-cols-2">
          <div class="col-span-2 text-center py-8 text-slate-400">Cargando...</div>
        </div>
      </main>
    </div>
  `;
}

async function loadReservations() {
  const container = document.querySelector("#reservationsContainer");
  if (!container) return;

  window.navigateTo = navigateTo;

  try {
    const all = await getReservations();
    container.innerHTML = all.length
      ? all.map((r) => ReservationCard(r)).join("")
      : `<div class="col-span-2 text-center py-8 text-slate-400">No hay reservas.</div>`;

    attachCardEvents(container, loadReservations);
  } catch (err) {
    container.innerHTML = `<div class="col-span-2 text-red-500 text-center py-8">Error al cargar.</div>`;
  }
}
