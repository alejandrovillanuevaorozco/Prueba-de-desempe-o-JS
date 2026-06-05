import { saveSession } from "@/utils";
import { navigateTo } from "@/router/router";
import { http } from "@/api/http";

export const loginController = () => {
  const form = document.querySelector("#loginForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = form.email.value.trim();
    const password = form.password.value.trim();
    const errorEl = document.querySelector("#loginError");

    if (!email || !password) {
      errorEl.textContent = "Por favor completa todos los campos.";
      return;
    }

    try {
      const users = await http.get(`/users?email=${email}&password=${password}`);

      if (!users.length) {
        errorEl.textContent = "Credenciales incorrectas. Intenta nuevamente.";
        return;
      }

      saveSession({
        id: users[0].id,
        name: users[0].name,
        role: users[0].role,
      });

      navigateTo("/home");
    } catch (error) {
      console.error(error);
      errorEl.textContent = "Error conectando con el servidor. ¿Está corriendo json-server?";
    }
  });
};
