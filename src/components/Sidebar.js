import { removeSession, getSession } from "@/utils";
import { navigateTo } from "@/router/router";

export default function Sidebar() {
  const user = getSession();

  setTimeout(() => {
    // Links SPA sin recarga
    document.querySelectorAll("[data-link]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        navigateTo(link.getAttribute("href"));
      });
    });

    // FIX: el original llamaba removeSession pero nunca la importaba ni ejecutaba
    document.querySelector("#logoutBtn")?.addEventListener("click", () => {
      removeSession();
      navigateTo("/");
    });
  });

  return `
    <aside class="w-64 bg-slate-900 text-white h-screen p-5 flex flex-col">
      <h2 class="text-2xl font-bold mb-8">Eclipse Workspaces</h2>

      <nav class="flex flex-col gap-2 flex-1">
        <a href="/home" class=" flex flex-row gap-2 px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-xl transition" data-link>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
        <path stroke-linecap="round" stroke-linejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
 Inicio
        </a>

        <a href="/reservations/new" class="flex flex-row gap-2 px-3 py-2 bg-green-700 hover:bg-green-600 rounded-xl transition" data-link><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
</svg>
 Nueva Reserva
        </a>

        ${
          user?.role === "admin"
            ? `<a href="/reservations" class="flex flex-row gap-2  px-3 py-2 bg-blue-700 hover:bg-blue-600 rounded-xl transition" data-link><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M8.242 5.992h12m-12 6.003H20.24m-12 5.999h12M4.117 7.495v-3.75H2.99m1.125 3.75H2.99m1.125 0H5.24m-1.92 2.577a1.125 1.125 0 1 1 1.591 1.59l-1.83 1.83h2.16M2.99 15.745h1.125a1.125 1.125 0 0 1 0 2.25H3.74m0-.002h.375a1.125 1.125 0 0 1 0 2.25H2.99" />
</svg>
Todas las Reservas
               </a>`
            : ""
        }
      </nav>

      <div class="mt-auto pt-4 border-t border-slate-700">
        <p class="text-sm text-slate-400 mb-1">${user?.name}</p>
        <p class="text-xs text-slate-500 mb-3 capitalize">${user?.role}</p>
        <button
          id="logoutBtn"
          class="w-full text-left cursor-pointer text-red-400 hover:text-white hover:bg-red-600 px-3 py-2 rounded-xl transition"
        >
          🚪 Cerrar sesión
        </button>
      </div>
    </aside>
  `;
}
