// ambil elemen dri html
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const toggleLink = document.getElementById("toggleForm");
const formTitle = document.getElementById("formTitle");

// buat ganti mode login/reg
toggleLink.addEventListener("click", (e) => {
  e.preventDefault();
  
  if(loginForm.classList.contains("d-none")){
    // Kembali ke login
    registerForm.classList.add("d-none");
    loginForm.classList.remove("d-none");
    formTitle.textContent = "Login";
    toggleLink.textContent = "Belum punya akun? Daftar di sini";
  }else{
    // Pindah ke register
    loginForm.classList.add("d-none");
    registerForm.classList.remove("d-none");
    formTitle.textContent = "Daftar Akun Baru";
    toggleLink.textContent = "Sudah punya akun? Masuk di sini";
  }
});

// validasi form
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const pass = document.getElementById("regPassword").value;
  const confirm = document.getElementById("regConfirm").value;

  if (pass !== confirm){
    alert("Kata sandi tidak cocok!");
  }else{
    alert("Registrasi berhasil");
  }
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Login berhasil");
});

// show/hide pwd
document.querySelectorAll('.password-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');
    const input = document.getElementById(targetId);
    if (!input) return;

    if (input.type === 'password'){
      input.type = 'text';
      // ganti icon ke eye-slash kalau pakai bootstrap icons
      const icon = btn.querySelector('i');
      if (icon) icon.classList.remove('bi-eye'), icon.classList.add('bi-eye-slash');
      btn.setAttribute('aria-label', 'Sembunyikan kata sandi');
    }else{
      input.type = 'password';
      const icon = btn.querySelector('i');
      if (icon) icon.classList.remove('bi-eye-slash'), icon.classList.add('bi-eye');
      btn.setAttribute('aria-label', 'Tampilkan kata sandi');
    }
  });
});
