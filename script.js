const updatedAt = document.getElementById("updated-at");

if (updatedAt) {
  const date = new Date();
  const stamp = new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(date);

  updatedAt.textContent = `最后更新：${stamp}`;
}
