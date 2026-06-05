import Sidebar from "@/components/Sidebar";
import { createReservation, getReservations } from "@/services/reservation.service";
import { getSession } from "@/utils";
import { navigateTo } from "@/router/router";

export default function newReservationView() {
  setTimeout(() => {
    const form = document.querySelector("#newReservationForm");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const user = getSession();
      const errorEl = document.querySelector("#formError");
      errorEl.textContent = "";

      const workspace = form.workspace.value.trim();
      const date = form.date.value;
      const startHour = form.startHour.value;
      const endHour = form.endHour.value;
      const reason = form.reason.value.trim();

      // Validar horas
      if (startHour >= endHour) {
        errorEl.textContent = "La hora de inicio debe ser anterior a la de fin.";
        return;
      }

      // Validar duplicados
      try {
        const existing = await getReservations();
        const duplicate = existing.find(
          (r) =>
            r.workspace === workspace &&
            r.date === date &&
            r.status !== "cancelled" &&
            r.status !== "rejected" &&
            !(endHour <= r.startHour || startHour >= r.endHour)
        );

        if (duplicate) {
          errorEl.textContent = "Ya existe una reserva para ese espacio y horario.";
          return;
        }

        await createReservation({
          userId: user.id,
          workspace,
          date,
          startHour,
          endHour,
          reason,
          status: "pending",
        });

        navigateTo("/home");
      } catch (err) {
        errorEl.textContent = "Error al crear la reserva.";
      }
    });
  });

  const workspaces = ["Oficina Privada A", "Oficina Privada B", "Sala de Reuniones 1", "Sala de Reuniones 2", "Espacio Coworking", "Auditorio"];

  return `
    <div class="flex min-h-screen">
      ${Sidebar()}
      <main class="flex-1 bg-slate-100 p-6">
        <h1 class="text-2xl font-bold text-slate-800 mb-6">Nueva Reserva</h1>

        <div class="bg-white rounded-lg shadow p-6 max-w-lg">
          <form id="newReservationForm" class="flex flex-col gap-4">

            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Espacio</label>
              <select name="workspace" class="border border-slate-300 w-full p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                <option value="">Seleccionar espacio...</option>
                ${workspaces.map((w) => `<option value="${w}">${w}</option>`).join("")}
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Fecha</label>
              <input type="date" name="date" class="border border-slate-300 w-full p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" required>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Hora inicio</label>
                <input type="time" name="startHour" class="border border-slate-300 w-full p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" required>
              </div>
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Hora fin</label>
                <input type="time" name="endHour" class="border border-slate-300 w-full p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" required>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Motivo</label>
              <textarea name="reason" rows="3" placeholder="Describe el motivo de la reserva..." class="border border-slate-300 w-full p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" required></textarea>
            </div>

            <p id="formError" class="text-red-500 text-sm min-h-[1.25rem]"></p>

            <div class="flex gap-3">
              <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition font-medium">
                Crear Reserva
              </button>
              <button type="button" onclick="history.back()" class="bg-slate-200 hover:bg-slate-300 text-slate-700 px-6 py-2 rounded transition">
                Cancelar
              </button>
            </div>

          </form>
        </div>
      </main>
    </div>
  `;
}
