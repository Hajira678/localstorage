// Always load fresh safe data
function getStoredLinks() {
  try {
    const data = JSON.parse(localStorage.getItem("links"));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

let links = getStoredLinks();

document.addEventListener("DOMContentLoaded", () => {
  const saveBtn = document.getElementById("saveBtn");
  if (saveBtn) {
    saveBtn.addEventListener("click", saveLink);
  }

  showLinks();
});

function saveLink() {
  const nameInput = document.getElementById("name");
  const urlInput = document.getElementById("url");

  const name = nameInput.value.trim();
  let url = urlInput.value.trim();

  if (name.length < 3) {
    return showMessage("Name must be at least 3 characters ❌");
  }

  if (!url) {
    return showMessage("URL cannot be empty ❌");
  }

  // Auto add https if missing
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = "https://" + url;
  }

  // Simple safe URL validation
  try {
    new URL(url);
  } catch {
    return showMessage("Invalid URL ❌");
  }

  // Prevent duplicate
  if (links.some(link => link.url === url)) {
    return showMessage("This link already exists ❌");
  }

  links.push({ name, url });
  localStorage.setItem("links", JSON.stringify(links));

  nameInput.value = "";
  urlInput.value = "";

  showLinks();
  showMessage("Link saved successfully ✅");
}

function showLinks() {
  const list = document.getElementById("linkList");
  if (!list) return;

  list.innerHTML = "";

  // Clean broken entries automatically
  links = links.filter(item => item && item.name && item.url);
  localStorage.setItem("links", JSON.stringify(links));

  if (links.length === 0) {
    list.innerHTML = "<p style='opacity:0.6'>No saved links yet</p>";
    return;
  }

  links.forEach((item, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <a href="${item.url}" target="_blank">${item.name}</a>
      <button data-index="${index}">❌</button>
    `;

    li.querySelector("button").addEventListener("click", () => {
      deleteLink(index);
    });

    list.appendChild(li);
  });
}

function deleteLink(index) {
  links.splice(index, 1);
  localStorage.setItem("links", JSON.stringify(links));
  showLinks();
}

function showMessage(text) {
  const msg = document.getElementById("message");
  if (!msg) return;

  msg.textContent = text;
  msg.style.opacity = "1";

  setTimeout(() => {
    msg.style.opacity = "0";
  }, 2500);
}