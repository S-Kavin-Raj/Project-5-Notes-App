const overlay = document.querySelector(".overlay");
      const background = document.querySelector(".overlay-background");
      const addButton = document.querySelector(".new-button");
      const cancelButton = document.querySelector("#cancel-button");
      const saveButton = document.querySelector(".save-button");
      const barsContainer = document.getElementById("bars");

      function saveNotesToLocalStorage() {
        const notes = [];
        document.querySelectorAll(".bar").forEach((bar) => {
          const title = bar.querySelector(".title").innerText;
          const content = bar.querySelector(".paragraph").innerText;
          notes.push({ title, content });
        });
        localStorage.setItem("myNotes", JSON.stringify(notes));
      }

      function loadNotesFromLocalStorage() {
        const storedNotes = JSON.parse(localStorage.getItem("myNotes")) || [];
        storedNotes.forEach((note) => createNote(note.title, note.content));
      }

      function createNote(title, content) {
        const div = document.createElement("div");
        div.className = "bar";
        div.innerHTML = `
        <h1 class="title">${title}</h1>
        <p class="paragraph">${content}</p>
        <button class="delete">Delete</button>
      `;
        div.querySelector(".delete").addEventListener("click", () => {
          div.remove();
          saveNotesToLocalStorage();
        });
        barsContainer.appendChild(div);
      }

      addButton.addEventListener("click", () => {
        overlay.style.display = "block";
        background.style.display = "block";
      });

      cancelButton.addEventListener("click", () => {
        overlay.style.display = "none";
        background.style.display = "none";
      });

      saveButton.addEventListener("click", () => {
        const title = document.getElementById("note-title").value.trim();
        const content = document.getElementById("note-content").value.trim();
        if (!title || !content) return;
        createNote(title, content);
        saveNotesToLocalStorage();
        document.getElementById("note-title").value = "";
        document.getElementById("note-content").value = "";
        overlay.style.display = "none";
        background.style.display = "none";
      });

      window.addEventListener("DOMContentLoaded", loadNotesFromLocalStorage);