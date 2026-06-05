import ReservationCard, { attachCardEvents } from "@/components/ReservationCard";
import { getReservations } from "@/services/reservation.service";
import { getSession } from "@/utils";

export const homeController = async () => {
  const container = document.querySelector("#reservationsContainer");
  if (!container) return;

  const user = getSession();

  const renderReservations = async () => {
    container.innerHTML = `<div class="col-span-2 text-center py-8 text-slate-400">Cargando...</div>`;

    try {
      const all = await getReservations();

      const filtered =
        user.role === "admin"
          ? all
          : all.filter((r) => r.userId === user.id);

      container.innerHTML = filtered.length
        ? filtered.map((r) => ReservationCard(r)).join("")
        : `<div class="w-full text-center py-8 col-span-2">
             <p class="text-slate-400">No hay reservas para mostrar.</p>
           </div>`;

      attachCardEvents(container, renderReservations);
    } catch (err) {
      container.innerHTML = `<div class="col-span-2 text-center py-8 text-red-500">Error al cargar reservas.</div>`;
    }
  };

  renderReservations();
};
