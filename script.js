// USERS
let users = JSON.parse(localStorage.getItem("users")) || [];

// MUSHARAXYO
let candidates = JSON.parse(localStorage.getItem("candidates")) || [
  { name: "Musharax A", votes: 0 },
  { name: "Musharax B", votes: 0 },
  { name: "Musharax C", votes: 0 }
];

// IS-DIIWAANGELIN
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const msg = document.getElementById("msg");

    const nameRegex = /^[A-Za-z\s]+$/;

    if (!name || !email || !password) {
      msg.textContent = "Fadlan buuxi dhammaan xogta";
      return;
    }

    if (!nameRegex.test(name)) {
      msg.textContent = "Magaca waa inuu noqdaa xarfo kaliya";
      return;
    }

    if (password.length < 6) {
      msg.textContent = "Furaha sirta waa inuu ka bato 6 xaraf";
      return;
    }

    if (users.find(u => u.email === email)) {
      msg.textContent = "Qofkan hore ayuu u is-diiwaangeliyay";
      return;
    }

    users.push({
      name: name,
      email: email,
      password: password,
      hasVoted: false
    });

    localStorage.setItem("users", JSON.stringify(users));
    msg.textContent = "Is-diiwaangelinta waa guuleysatay ✅";
  });
}

// GALID
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    const loginMsg = document.getElementById("loginMsg");

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      loginMsg.textContent = "Email ama furaha sirta waa qalad";
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    window.location.href = "vote.html";
  });
}

// MUUJINTA MUSHARAXYADA
const candidateDiv = document.getElementById("candidates");
if (candidateDiv) {
  candidates.forEach((c, index) => {
    candidateDiv.innerHTML += `
      <p>${c.name}
      <button onclick="vote(${index})">Codee</button></p>
    `;
  });
  displayResults();
}

// CODEYN
function vote(index) {
  let currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    alert("Waa inaad marka hore is-diiwaangelisaa oo gashaa");
    return;
  }

  if (currentUser.hasVoted) {
    alert("Adigu hore ayaad u codeysay");
    return;
  }

  candidates[index].votes++;
  currentUser.hasVoted = true;

  localStorage.setItem("candidates", JSON.stringify(candidates));

  users = users.map(u =>
    u.email === currentUser.email ? currentUser : u
  );

  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(currentUser));

  alert("Waad ku mahadsan tahay codeyntaada ✅");
  displayResults();
}

// NATIIJADA
function displayResults() {
  const resultsDiv = document.getElementById("results");
  if (!resultsDiv) return;

  resultsDiv.innerHTML = "<h3>Natiijada</h3>";
  candidates.forEach(c => {
    resultsDiv.innerHTML += `<p>${c.name}: ${c.votes} cod</p>`;
  });
}
