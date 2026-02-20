const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "assets/img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "assets/img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "assets/img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "assets/img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "assets/img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "assets/img/female3.png"
  }
];

const teamContainer = document.getElementById("team-container");

for (let i = 0; i < teamMembers.length; i++) {

  const member = teamMembers[i];

    const cardd = `
    <div class="col-12 col-md-6 col-lg-4 mb-4">
      <div class="card h-100 shadow hover-shadow cursor-pointer bg-primary-subtle">
        <div class="d-flex flex-row align-items-center p-3">
          <!-- Immagine a sinistra -->
          <img src="${member.img}" class="img-fluid rounded-4" width="100" height="100" alt="${member.name}">
          
          <!-- Testo a destra -->
          <div class="card-body ms-3">
            <h5 class="card-title text-primary-emphasis mb-1">${member.name}</h5>
            <p class="card-text fw-bold mb-1">${member.role}</p>
            <p class="card-text text-muted mb-0">
              <a class="link-opacity-75 text-decoration-none" href="#">${member.email}</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `;

  const card = `
    <div class="col-12 col-md-6 col-lg-4 mb-4">
      <div class="card h-100 shadow hover-shadow cursor-pointer bg-primary-subtle">
        <div class="d-flex flex-row align-items-center p-3">
          <img src="${member.img}" class="img-fluid rounded-4" width="100" height="100" alt="${member.name}" >
          <div class="card-body">
            <h5 class="card-title text-primary-emphasis mb-1">${member.name}</h5>
            <p class="card-text fw-bold mb-1">${member.role}</p>
            <p class="card-text text-muted mb-0"><a class="link-opacity-75 text-decoration-none" href="#">${member.email}</a></p>
          </div>
        </div>
      </div>
    </div>
  `;

  teamContainer.innerHTML += card;
}