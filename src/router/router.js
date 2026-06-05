import loginView from "@/views/loginView";
import homeView from "@/views/homeView";
import reservationsView from "@/views/reservationsView";
import newReservationView from "@/views/newReservationView";
import notFound from "@/views/notFound";
import { isAuthenticated, getSession } from "@/utils";

const routes = {
  "/": loginView,
  "/home": homeView,
  "/reservations": reservationsView,
  "/reservations/new": newReservationView,
};

export const navigateTo = (path) => {
  history.pushState({}, "", path);
  router();
};

export const router = () => {
  const app = document.querySelector("#app");
  const path = window.location.pathname;

  // Si está autenticado y va a login, redirigir a home
  if (path === "/" && isAuthenticated()) {
    return navigateTo("/home");
  }

  // Si no está autenticado y va a ruta protegida, redirigir a login
  if (path !== "/" && !isAuthenticated()) {
    return navigateTo("/");
  }

  const view = routes[path] || notFound;
  app.innerHTML = view();
};

window.addEventListener("popstate", router);
