let cardBg = "";
let allPosts = JSON.parse(localStorage.getItem("posts")) || [];
let editIndex = null;
function saveData() {
  localStorage.setItem("posts", JSON.stringify(allPosts));
}


function renderPosts() {
  var posts = document.getElementById("posts");
  posts.innerHTML = "";

  allPosts.forEach((item, index) => {
    posts.innerHTML += `
      <div class="card mb-2">
        <div class="card-header">~Post</div>
        <div style="background-image:url(${item.bg})" class="card-body">
          <figure>
            <blockquote class="blockquote">
              <p>${item.title}</p>
            </blockquote>
            <figcaption class="blockquote-footer">
              ${item.description}
            </figcaption>
          </figure>
        </div>
        <div class="ms-auto m-2">
          <button onclick="editPost(${index})" class="btn btn-success">Edit</button>
          <button onclick="deletePost(${index})" class="btn btn-danger">Delete</button>
        </div>
      </div>
    `;
  });
}


function post() {
  var title = document.getElementById("title");
  var description = document.getElementById("description");

  if (title.value.trim() && description.value.trim()) {

    let obj = {
      title: title.value,
      description: description.value,
      bg: cardBg
    };

    if (editIndex === null) {
      allPosts.push(obj);
    } else {
      allPosts[editIndex] = obj;
      editIndex = null;
    }

    saveData();
    renderPosts();

  } else {
    Swal.fire("Error", "Title & description can't be empty!", "error");
  }

  title.value = "";
  description.value = "";
  cardBg = "";
}

// DELETE with confirmation
function deletePost(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "This post will be deleted!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!"
  }).then((result) => {
    if (result.isConfirmed) {
      allPosts.splice(index, 1);
      saveData();
      renderPosts();

      Swal.fire("Deleted!", "This post has been deleted..", "success");
    }
  });
}

// EDIT with SweetAlert modal
function editPost(index) {
  let data = allPosts[index];

  Swal.fire({
    title: "Edit Post",
    html: `
      <input id="swalTitle" class="swal2-input" placeholder="Title" value="${data.title}">
      <textarea id="swalDesc" class="swal2-textarea" placeholder="Description">${data.description}</textarea>
    `,
    confirmButtonText: "Update",
    focusConfirm: false,
    preConfirm: () => {
      let newTitle = document.getElementById("swalTitle").value;
      let newDesc = document.getElementById("swalDesc").value;

      if (!newTitle || !newDesc) {
        Swal.showValidationMessage("Fields cannot be empty!");
        return false;
      }

      return { newTitle, newDesc };
    }
  }).then((result) => {
    if (result.isConfirmed) {
      allPosts[index].title = result.value.newTitle;
      allPosts[index].description = result.value.newDesc;

      saveData();
      renderPosts();

      Swal.fire("Updated!", "The post will be updated..", "success");
    }
  });
}

// IMAGE SELECT
function selectImg(src) {
  cardBg = src;

  var bgImg = document.getElementsByClassName("bgImg");
  for (var i = 0; i < bgImg.length; i++) {
    bgImg[i].className = "bgImg";
  }

  event.target.classList.add("selectedImg");
}

// LOAD
renderPosts();