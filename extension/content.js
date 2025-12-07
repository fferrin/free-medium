function freeUrl(url) {
  const urlObj = new URL(url)

  urlObj.host = "freedium-mirror.cfd";

  return urlObj.href;
}

document.addEventListener("readystatechange", (event) => {
  const button = document.createElement("button");
  button.id = "free-medium__button";
  button.innerHTML = "✨ Read for Free";
  button.style.position = "fixed";
  button.style.bottom = "20px";
  button.style.right = "20px";
  button.style.padding = "16px 32px";
  button.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
  button.style.color = "#fff";
  button.style.border = "none";
  button.style.borderRadius = "50px";
  button.style.fontSize = "16px";
  button.style.fontWeight = "600";
  button.style.letterSpacing = "0.5px";
  button.style.cursor = "pointer";
  button.style.zIndex = "9999";
  button.style.boxShadow = "0 8px 20px rgba(102, 126, 234, 0.4), 0 0 0 0 rgba(102, 126, 234, 0.5)";
  button.style.transition = "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)";
  button.style.fontFamily = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif";
  button.style.textTransform = "none";
  button.style.outline = "none";

  // Hover effects
  button.addEventListener("mouseenter", function () {
    button.style.transform = "translateY(-2px) scale(1.05)";
    button.style.boxShadow = "0 12px 30px rgba(102, 126, 234, 0.5), 0 0 0 4px rgba(102, 126, 234, 0.1)";
    button.style.background = "linear-gradient(135deg, #764ba2 0%, #667eea 100%)";
  });

  button.addEventListener("mouseleave", function () {
    button.style.transform = "translateY(0) scale(1)";
    button.style.boxShadow = "0 8px 20px rgba(102, 126, 234, 0.4), 0 0 0 0 rgba(102, 126, 234, 0.5)";
    button.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
  });

  button.addEventListener("mousedown", function () {
    button.style.transform = "translateY(0) scale(0.98)";
  });

  button.addEventListener("mouseup", function () {
    button.style.transform = "translateY(-2px) scale(1.05)";
  });

  button.addEventListener("click", function () {
    window.location.href = freeUrl(document.URL);
  });

  document.body.appendChild(button);
});

