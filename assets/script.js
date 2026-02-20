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

  const card = `
    <div class="col-12 col-md-6 col-lg-4 mb-4">
      <div class="card h-100 shadow">
        <img src="${member.img}" class="card-img-top" alt="${member.name}">
        <div class="card-body text-center">
          <h5 class="card-title">${member.name}</h5>
          <p class="card-text fw-bold">${member.role}</p>
          <p class="card-text text-muted">${member.email}</p>
        </div>
      </div>
    </div>
  `;

  teamContainer.innerHTML += card;
}