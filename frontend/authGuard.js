(function checkAuth() {
  const token = localStorage.getItem("token");

  // If token not present → redirect
  if (!token) {
    window.location.href = "index.html";
  }
})();
