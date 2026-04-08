async function loadUsers() {
  const container = document.getElementById("users");

  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!res.ok) {
      throw new Error("Failed to fetch users");
    }

    const users = await res.json();

    container.innerHTML = users.map(user => `
      <div class="bg-white shadow-md rounded-xl p-4">
        <h2 class="text-lg font-bold">${user.name}</h2>
        <p class="text-gray-500">${user.email}</p>
      </div>
    `).join("");

  } catch (err) {
    container.innerHTML = `<p class="text-red-500">${err.message}</p>`;
  }
}

loadUsers();