import { navigateTo } from "@/router/router";

export default function notFound() {
  setTimeout(() => {
    document.querySelector("#btnHome")?.addEventListener("click", () => navigateTo("/home"));
  });

  return `
    <div class="min-h-screen flex flex-col justify-center items-center bg-slate-100">
      <h1 class="text-6xl font-bold text-slate-300">404</h1>
      <p class="text-slate-500 mt-2 mb-6">Página no encontrada</p>
      <button id="btnHome" class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
        Ir al inicio
      </button>
    </div>
  `;
}
