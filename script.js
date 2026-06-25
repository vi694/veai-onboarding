"use strict";

// Селекторы элементов формы онбординга Veai.
const form = document.getElementById("onboarding-form");
const companySizeBlock = document.getElementById("company-size");
const companySizeSelect = document.getElementById("company-size-select");
const successScreen = document.getElementById("success");
const successData = document.getElementById("success-data");

// Подпункт «Размер компании» показывается только при выборе «От лица компании».
form.addEventListener("change", (event) => {
  if (event.target.name !== "usage") return;
  const isCompany = event.target.value === "company";
  companySizeBlock.hidden = !isCompany;
  companySizeSelect.required = isCompany;
  if (!isCompany) companySizeSelect.value = "";
});

// Сбор ответов в структуру для отправки на бэкенд.
function collectAnswers() {
  const data = new FormData(form);
  return {
    consent_data: form.consent_data.checked,
    consent_marketing: form.consent_marketing.checked,
    usage: data.get("usage"),
    company_size: data.get("usage") === "company" ? data.get("company_size") : null,
    role: data.get("role"),
    stack: data.getAll("stack"),
    submitted_at: new Date().toISOString(),
  };
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Нативная валидация обязательных полей (согласие на данные, способ, роль).
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const answers = collectAnswers();

  // TODO: заменить на реальный вызов API онбординга.
  // fetch("/api/onboarding", { method: "POST", body: JSON.stringify(answers) })
  console.log("Onboarding answers:", answers);

  form.hidden = true;
  successData.textContent = JSON.stringify(answers, null, 2);
  successScreen.hidden = false;
});
