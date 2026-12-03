"use strict";

function initForms() {
  document.querySelectorAll("[data-form]").forEach(form => {
    let busy = false;
    const status = form.querySelector("[data-form-status]");

    function setError(name, message) {
      const input = form.elements.namedItem(name);
      const error = form.querySelector(`#${name}-error`);
      if (error) error.textContent = message;
      if (input) {
        if (message) input.setAttribute("aria-invalid", "true");
        else input.removeAttribute("aria-invalid");
      }
    }

    form.addEventListener("input", event => {
      if (busy) return;
      if (event.target.name) setError(event.target.name, "");
      status.textContent = "";
    });

    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (busy) return;

      const name = form.elements.namedItem("name").value.trim();
      const email = form.elements.namedItem("email").value.trim();
      const phoneInput = form.elements.namedItem("phone");
      const messageInput = form.elements.namedItem("message");
      const consent = form.elements.namedItem("consent").checked;

      const errors = {
        name: name.length < 2 ? "Введите имя: минимум 2 символа." : "",
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
          ? "" : "Введите корректный e-mail.",
        consent: consent ? "" : "Нужно подтвердить согласие."
      };

      if (phoneInput) {
        const phone = phoneInput.value.trim();
        const digits = phone.replace(/\D/g, "");
        const valid = /^\+?[\d\s()-]+$/.test(phone) &&
          digits.length === 11 && /^[78]/.test(digits);
        errors.phone = valid
          ? "" : "Введите российский номер: +7 (999) 123-45-67.";
      }

      if (messageInput) {
        errors.message = messageInput.value.trim().length >= 10
          ? "" : "Напишите сообщение: минимум 10 символов.";
      }

      Object.entries(errors).forEach(([key, message]) => setError(key, message));

      const firstError = Object.keys(errors).find(key => errors[key]);
      if (firstError) {
        status.textContent = "Проверьте поля формы.";
        form.elements.namedItem(firstError).focus();
        return;
      }

      // Simulate a request without sending personal data.
      busy = true;
      const fieldset = form.querySelector("fieldset");
      const button = form.querySelector('[type="submit"]');
      fieldset.disabled = true;
      form.setAttribute("aria-busy", "true");
      status.textContent = "Подготавливаем заявку…";

      await new Promise(resolve => setTimeout(resolve, 700));

      form.reset();
      fieldset.disabled = false;
      form.removeAttribute("aria-busy");
      status.textContent =
        `${name}, заявка подготовлена. Это учебная имитация: данные не отправлялись.`;
      busy = false;
      button.focus();
    });
  });
}
