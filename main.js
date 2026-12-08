// ===== Shared JavaScript for all pages =====

// Address of the C++ backend (we will build it in the next steps)
const API_BASE = "http://localhost:18080";

// Show a message inside an element (type = "error" or "success")
function showMessage(element, text, type) {
  element.textContent = text;
  element.className = "form-message " + type;
}
