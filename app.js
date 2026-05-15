const API_URL = "https://api.greenapi.com";

const $ = (id) => document.getElementById(id);

const fields = {
  idInstance: $("idInstance"),
  apiTokenInstance: $("apiTokenInstance"),
  phoneMessage: $("phoneMessage"),
  message: $("message"),
  phoneFile: $("phoneFile"),
  urlFile: $("urlFile"),
  response: $("response"),
};

function trim(value) {
  return value.trim();
}

function toChatId(phone) {
  const digits = trim(phone).replace(/\D/g, "");
  if (!digits) {
    throw new Error("Укажите номер телефона.");
  }
  return `${digits}@c.us`;
}

function getCredentials() {
  const idInstance = trim(fields.idInstance.value);
  const apiTokenInstance = trim(fields.apiTokenInstance.value);

  if (!idInstance || !apiTokenInstance) {
    throw new Error("Заполните idInstance и ApiTokenInstance.");
  }

  return { apiUrl: API_URL, idInstance, apiTokenInstance };
}

function buildUrl(method) {
  const { apiUrl, idInstance, apiTokenInstance } = getCredentials();
  return `${apiUrl}/waInstance${idInstance}/${method}/${apiTokenInstance}`;
}

function showResponse(data) {
  fields.response.value =
    typeof data === "string" ? data : JSON.stringify(data, null, 2);
}

function showError(error) {
  const message = error instanceof Error ? error.message : String(error);
  fields.response.value = JSON.stringify({ error: message }, null, 2);
}

function setLoading(isLoading) {
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.disabled = isLoading;
  });
}

async function callApi(method, options = {}) {
  setLoading(true);

  try {
    const response = await fetch(buildUrl(method), options);
    const text = await response.text();

    let body = text;
    try {
      body = text ? JSON.parse(text) : {};
    } catch {
      body = text;
    }

    showResponse(body);
    return { response, body };
  } catch (error) {
    showError(error);
    throw error;
  } finally {
    setLoading(false);
  }
}

function fileNameFromUrl(url) {
  try {
    const pathname = new URL(url).pathname;
    const name = pathname.split("/").filter(Boolean).pop();
    if (name && name.includes(".")) {
      return name;
    }
  } catch {
    /* ignore */
  }
  return "file.png";
}

async function getSettings() {
  await callApi("getSettings", { method: "GET" });
}

async function getStateInstance() {
  await callApi("getStateInstance", { method: "GET" });
}

async function sendMessage() {
  const chatId = toChatId(fields.phoneMessage.value);
  const message = trim(fields.message.value);

  if (!message) {
    showError(new Error("Введите текст сообщения."));
    return;
  }

  await callApi("sendMessage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chatId, message }),
  });
}

async function sendFileByUrl() {
  const chatId = toChatId(fields.phoneFile.value);
  const urlFile = trim(fields.urlFile.value);

  if (!urlFile) {
    showError(new Error("Укажите URL файла."));
    return;
  }

  await callApi("sendFileByUrl", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chatId,
      urlFile,
      fileName: fileNameFromUrl(urlFile),
    }),
  });
}

const handlers = {
  getSettings,
  getStateInstance,
  sendMessage,
  sendFileByUrl,
};

document.querySelectorAll("[data-method]").forEach((button) => {
  button.addEventListener("click", () => {
    const handler = handlers[button.dataset.method];
    if (handler) {
      handler();
    }
  });
});

fields.response.value = JSON.stringify(
  { idMessage: "3EB0C7C7D097B7C7C030" },
  null,
  2,
);
