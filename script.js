const BASE_URL = "https://pet-adoption-system-1-vrrp.onrender.com";

async function loadPets() {
  try {
    const res = await fetch(`${BASE_URL}/api/pets`);

    if (!res.ok) throw new Error("Failed to load pets");

    const data = await res.json();

    const list = document.getElementById("list");
    list.innerHTML = "";

    if (!data.length) {
      list.innerHTML = "<p>No pets found.</p>";
      return;
    }

    data.forEach(pet => {
      const div = document.createElement("div");
      div.className = "pet";

      div.innerHTML = `
        <b>#${pet.id}</b><br>
         ${pet.name} (${pet.breed})<br>
        Age: ${pet.age}<br>
        ${pet.description}<br>
        Adopted: ${pet.adopted}<br>

        <button onclick="deletePet(${pet.id})">Delete</button>
        <button onclick="markAdopted(${pet.id})">Mark Adopted</button>
      `;

      list.appendChild(div);
    });

  } catch (err) {
    console.error("Error loading pets:", err);
    alert("Failed to load pets. Check backend or CORS.");
  }
}

/* =========================
   ADD PET
========================= */
async function addPet() {
  const name = document.getElementById("name").value.trim();
  const breed = document.getElementById("breed").value.trim();
  const age = document.getElementById("age").value;
  const description = document.getElementById("description").value.trim();

  if (!name || !breed || !age || !description) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/api/pets`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, breed, age, description })
    });

    if (!res.ok) throw new Error("Failed to add pet");

    alert("Pet Added!");
    loadPets();

  } catch (err) {
    console.error(err);
    alert("Error adding pet");
  }
}

/* =========================
   DELETE PET
========================= */
async function deletePet(id) {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE"
    });

    if (!res.ok) throw new Error("Delete failed");

    loadPets();

  } catch (err) {
    console.error(err);
    alert("Error deleting pet");
  }
}

/* =========================
   MARK ADOPTED
========================= */
async function markAdopted(id) {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ adopted: true })
    });

    if (!res.ok) throw new Error("Update failed");

    loadPets();

  } catch (err) {
    console.error(err);
    alert("Error updating pet");
  }
}

/* AUTO LOAD */
loadPets();