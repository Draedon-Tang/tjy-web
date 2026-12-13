// 简易登录 / 注册逻辑（数据只存在浏览器 localStorage 里）

const loginForm    = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const msgBox       = document.getElementById('msg');

function showMsg(text, ok) {
  msgBox.textContent = text;
  msgBox.className = 'msg ' + (ok ? 'ok' : 'err');
}

// 切换面板
document.getElementById('toRegister').addEventListener('click', function (e) {
  e.preventDefault();
  loginForm.classList.add('hidden');
  registerForm.classList.remove('hidden');
  showMsg('', true);
});

document.getElementById('toLogin').addEventListener('click', function (e) {
  e.preventDefault();
  registerForm.classList.add('hidden');
  loginForm.classList.remove('hidden');
  showMsg('', true);
});

// 注册
registerForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const user  = document.getElementById('regUser').value.trim();
  const pwd   = document.getElementById('regPwd').value;
  const pwd2  = document.getElementById('regPwd2').value;

  if (user.length < 4 || user.length > 16) {
    showMsg('用户名需要 4-16 位', false);
    return;
  }
  if (pwd.length < 6) {
    showMsg('密码至少 6 位', false);
    return;
  }
  if (pwd !== pwd2) {
    showMsg('两次密码不一致', false);
    return;
  }

  localStorage.setItem('user_' + user, pwd);
  showMsg('注册成功，请去登录', true);

  registerForm.reset();
  setTimeout(function () {
    registerForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
  }, 900);
});

// 登录
loginForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const user = document.getElementById('loginUser').value.trim();
  const pwd  = document.getElementById('loginPwd').value;

  const saved = localStorage.getItem('user_' + user);

  if (saved === null) {
    showMsg('用户不存在，请先注册', false);
  } else if (saved !== pwd) {
    showMsg('密码错误', false);
  } else {
    showMsg('登录成功，欢迎 ' + user, true);
  }
});