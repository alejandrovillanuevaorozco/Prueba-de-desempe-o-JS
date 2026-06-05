import { getSession } from "@/utils";
import { updateReservation, deleteReservation } from "@/services/reservation.service";
import { navigateTo } from "@/router/router";

const STATUS_LABELS = {
  pending: { label: "Pendiente", cls: "bg-yellow-100 text-yellow-800" },
  approved: { label: "Aprobada", cls: "bg-green-100 text-green-800" },
  rejected: { label: "Rechazada", cls: "bg-red-100 text-red-800" },
  cancelled: { label: "Cancelada", cls: "bg-slate-100 text-slate-500" },
};

export default function ReservationCard(reservation) {
  const { id, workspace, date, startHour, endHour, reason, status, userId } = reservation;
  const user = getSession();
  const isAdmin = user?.role === "admin";
  const isOwner = user?.id === userId;
  const statusInfo = STATUS_LABELS[status] || { label: status, cls: "bg-gray-100 text-gray-700" };

  const canEdit = isAdmin || (isOwner && status === "pending");
  const canCancel = (isOwner || isAdmin) && status !== "cancelled" && status !== "rejected";
  const canApproveReject = isAdmin && status === "pending";

  return `
    <article class="bg-white border border-slate-200 rounded-lg p-4 shadow-sm" data-id="${id}">
      <div class="flex justify-between items-start mb-2">
        <h3 class="font-bold text-slate-800">${workspace}</h3>
        <span class="text-xs px-2 py-1 rounded-full font-medium ${statusInfo.cls}">${statusInfo.label}</span>
      </div>

      <p class="text-sm text-slate-600">📅 ${date}</p>
      <p class="text-sm text-slate-600">🕐 ${startHour} - ${endHour}</p>
      <p class="text-sm text-slate-600 mt-1">💬 ${reason}</p>

      <div class="flex gap-2 mt-3 flex-wrap">
        ${canApproveReject ? `
          <button data-action="approve" data-id="${id}" class="text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded transition">✔ Aprobar</button>
          <button data-action="reject" data-id="${id}" class="text-xs bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition">✘ Rechazar</button>
        ` : ""}
        ${canCancel ? `
          <button data-action="cancel" data-id="${id}" class="text-xs bg-orange-500 hover:bg-orange-600 text-white px-3 py-1 rounded transition">Cancelar</button>
        ` : ""}
        ${isAdmin ? `
          <button data-action="delete" data-id="${id}" class="text-xs bg-slate-400 hover:bg-slate-500 text-white px-3 py-1 rounded transition">Eliminar</button>
        ` : ""}
      </div>
    </article>
  `;
}

export function attachCardEvents(container, onRefresh) {
  container.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;

    const action = btn.dataset.action;
    const id = parseInt(btn.dataset.id);

    try {
      if (action === "approve") await updateReservation(id, { status: "approved" });
      if (action === "reject")  await updateReservation(id, { status: "rejected" });
      if (action === "cancel")  await updateReservation(id, { status: "cancelled" });
      if (action === "delete")  await deleteReservation(id);
      onRefresh();
    } catch (err) {
      alert("Error al actualizar la reserva.");
    }
  });
}
