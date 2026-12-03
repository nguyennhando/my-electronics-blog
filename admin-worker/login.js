export const MIN_PASSWORD_LENGTH = 15;

const copy = {
  de: {
    title: "Admin-Anmeldung", github: "Mit GitHub anmelden", passwordMode: "Mit Blog-Konto anmelden",
    or: "Oder",
    username: "Benutzername", password: "Passwort", submit: "Anmelden", back: "Zurück zum Blog",
    githubError: "Die GitHub-Anmeldung ist fehlgeschlagen. Bitte erneut versuchen.",
    accountError: "Dieses GitHub-Konto hat keinen Admin-Zugriff.",
    passwordError: "Benutzername oder Passwort ist falsch.",
    rateError: "Zu viele Versuche. Bitte in einer Minute erneut versuchen.",
    unavailableError: "Die Anmeldung mit dem Blog-Konto ist noch nicht eingerichtet.",
    passwordTitle: "Blog-Passwort festlegen", confirm: "Passwort wiederholen", save: "Passwort speichern",
    remember: "Angemeldet bleiben", forgotPassword: "Passwort vergessen? Mit GitHub neu festlegen", showPassword: "Passwort anzeigen", hidePassword: "Passwort ausblenden",
    passwordHint: `Benutzername: nguyennhando. Verwenden Sie mindestens ${MIN_PASSWORD_LENGTH} Zeichen.`,
    passwordInvalid: `Das Passwort muss mindestens ${MIN_PASSWORD_LENGTH} Zeichen lang sein und beide Eingaben müssen übereinstimmen.`,
    passwordSaved: "Das Blog-Passwort wurde gespeichert.", passwordSaveError: "Das Passwort konnte vorübergehend nicht gespeichert werden. Bitte versuchen Sie es erneut.", backEditor: "Zurück zum Editor",
  },
  en: {
    title: "Admin sign-in", github: "Sign in with GitHub", passwordMode: "Sign in with blog account",
    or: "Or",
    username: "Username", password: "Password", submit: "Sign in", back: "Back to blog",
    githubError: "GitHub sign-in failed. Please try again.",
    accountError: "This GitHub account does not have admin access.",
    passwordError: "The username or password is incorrect.",
    rateError: "Too many attempts. Please try again in a minute.",
    unavailableError: "Blog account sign-in has yet to be configured.",
    passwordTitle: "Set blog password", confirm: "Confirm password", save: "Save password",
    remember: "Keep me signed in", forgotPassword: "Forgot password? Reset with GitHub", showPassword: "Show password", hidePassword: "Hide password",
    passwordHint: `Username: nguyennhando. Use at least ${MIN_PASSWORD_LENGTH} characters.`,
    passwordInvalid: `Use at least ${MIN_PASSWORD_LENGTH} characters and enter the same password twice.`,
    passwordSaved: "Your blog password was saved.", passwordSaveError: "The password could not be saved temporarily. Please try again.", backEditor: "Back to editor",
  },
  vi: {
    title: "Đăng nhập quản trị", github: "Đăng nhập bằng GitHub", passwordMode: "Đăng nhập bằng tài khoản blog",
    or: "Hoặc",
    username: "Tên tài khoản", password: "Mật khẩu", submit: "Đăng nhập", back: "Quay lại blog",
    githubError: "Đăng nhập GitHub thất bại. Vui lòng thử lại.",
    accountError: "Tài khoản GitHub này không có quyền quản trị blog.",
    passwordError: "Tên tài khoản hoặc mật khẩu chưa đúng.",
    rateError: "Bạn đã thử quá nhiều lần. Vui lòng thử lại sau một phút.",
    unavailableError: "Tài khoản blog chưa được thiết lập.",
    passwordTitle: "Đặt mật khẩu blog", confirm: "Nhập lại mật khẩu", save: "Lưu mật khẩu",
    remember: "Ghi nhớ đăng nhập", forgotPassword: "Quên mật khẩu? Đặt lại bằng GitHub", showPassword: "Hiện mật khẩu", hidePassword: "Ẩn mật khẩu",
    passwordHint: `Tên tài khoản là nguyennhando. Mật khẩu cần ít nhất ${MIN_PASSWORD_LENGTH} ký tự.`,
    passwordInvalid: `Mật khẩu cần ít nhất ${MIN_PASSWORD_LENGTH} ký tự và hai lần nhập phải giống nhau.`,
    passwordSaved: "Đã lưu mật khẩu blog.", passwordSaveError: "Tạm thời chưa thể lưu mật khẩu. Vui lòng thử lại.", backEditor: "Quay lại editor",
  },
};

function page(lang, title, content) {
  const nonce = crypto.randomUUID().replaceAll("-", "");
  return new Response(`<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>${title} · Nguyen Nhan Do</title>
  <style>
    :root { color-scheme: dark; font-family: system-ui, sans-serif; background: #070b15; color: #eef5ff; }
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px; background: radial-gradient(ellipse at top, #10283a, transparent 62%); }
    main { width: min(100%, 28rem); padding: clamp(20px, 5vw, 36px); border: 1px solid #254052; border-radius: 22px; background: #0b1423; }
    nav { display: flex; gap: .65rem; justify-content: end; font-size: .85rem; }
    a { color: #a4c6db; }
    nav a[aria-current] { color: #69e6ff; font-weight: 700; }
    h1 { margin: 1rem 0 1.5rem; font-size: clamp(1.5rem, 6vw, 2rem); }
    form { display: grid; gap: 12px; margin-top: 16px; }
    label { display: grid; gap: 6px; font-size: .92rem; }
    input, button, .github { border-radius: 10px; padding: .75rem; font: inherit; }
    input { width: 100%; border: 1px solid #375568; color: inherit; background: #080f1b; }
    button, .github { border: 1px solid transparent; cursor: pointer; text-align: center; font-weight: 700; }
    .github { display: block; background: #67e8f9; color: #071420; text-decoration: none; }
    button { background: #183e50; color: inherit; }
    .divider { display: flex; align-items: center; gap: .75rem; margin: 1.25rem 0; color: #7692a3; font-size: .82rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; }
    .divider::before, .divider::after { content: ""; flex: 1; height: 1px; background: #254052; }
    .blog-login { margin-bottom: 1.4rem; }
    .blog-login h2 { margin: 0 0 .85rem; font-size: 1.05rem; }
    .password-field { position: relative; }
    .password-field input { padding-right: 3.25rem; }
    .password-toggle { position: absolute; top: 50%; right: .4rem; width: 2.45rem; height: 2.45rem; padding: 0; transform: translateY(-50%); border-color: transparent; background: transparent; color: #a4c6db; }
    .password-toggle:hover { background: #183e50; color: #fff; }
    .password-toggle svg { width: 1.25rem; height: 1.25rem; vertical-align: middle; fill: none; stroke: currentColor; stroke-width: 1.8; }
    .login-options { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem 1rem; margin-top: .2rem; }
    .remember { display: inline-flex; grid-template-columns: none; align-items: center; gap: .55rem; cursor: pointer; }
    .remember input { width: 1.05rem; height: 1.05rem; margin: 0; padding: 0; accent-color: #67e8f9; }
    .forgot { font-size: .86rem; }
    [role=alert] { color: #fecdd3; font-size: .9rem; }
    :focus-visible { outline: 2px solid #67e8f9; outline-offset: 3px; }
  </style>
</head>
<body>
  <main>
    ${content}
  </main>
  <script nonce="${nonce}">
    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-password-toggle]");
      if (!button) return;
      const input = document.getElementById(button.dataset.passwordToggle);
      if (!input) return;
      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      button.setAttribute("aria-pressed", String(!showing));
      button.setAttribute("aria-label", showing ? button.dataset.showLabel : button.dataset.hideLabel);
      input.focus();
    });
  </script>
</body>
</html>`, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Referrer-Policy": "same-origin",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": `default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-${nonce}'; frame-ancestors 'none'; form-action 'self'; base-uri 'none'`,
    },
  });
}

export function loginPage(lang, error, blog) {
  const t = copy[lang];
  const messages = {
    github: t.githubError, account: t.accountError, password: t.passwordError,
    rate: t.rateError, unavailable: t.unavailableError,
  };
  const message = Object.hasOwn(messages, error) ? messages[error] : "";
  return page(lang, t.title, `
    <nav aria-label="Language">${Object.keys(copy).map((item) =>
      `<a href="/login?lang=${item}" lang="${item}"${item === lang ? ' aria-current="page"' : ""}>${item.toUpperCase()}</a>`).join("")}</nav>
    <h1>${t.title}</h1>
    ${message ? `<p role="alert">${message}</p>` : ""}
    <a class="github" href="/auth/github?lang=${lang}">${t.github}</a>
    <div class="divider"><span>${t.or}</span></div>
    <section class="blog-login" aria-labelledby="blog-login-title">
      <h2 id="blog-login-title">${t.passwordMode}</h2>
      <form method="post" action="/auth/password?lang=${lang}">
        <label>${t.username}<input name="username" autocomplete="username" maxlength="64" required></label>
        <label>${t.password}<span class="password-field"><input id="login-password" type="password" name="password" autocomplete="current-password" maxlength="128" required><button type="button" class="password-toggle" data-password-toggle="login-password" data-show-label="${t.showPassword}" data-hide-label="${t.hidePassword}" aria-label="${t.showPassword}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.7"/></svg></button></span></label>
        <div class="login-options">
          <label class="remember"><input type="checkbox" name="remember" value="1">${t.remember}</label>
          <a class="forgot" href="/auth/github?lang=${lang}&amp;next=password">${t.forgotPassword}</a>
        </div>
        <button type="submit">${t.submit}</button>
      </form>
    </section>
    <a href="${blog}">${t.back}</a>`);
}

export function passwordSettingsPage(lang, blogPath, state) {
  const t = copy[lang];
  return page(lang, t.passwordTitle, `
    <h1>${t.passwordTitle}</h1>
    ${state === "saved" ? `<p role="status">${t.passwordSaved}</p>` : `
    <p>${t.passwordHint}</p>
    ${state === "error" ? `<p role="alert">${t.passwordSaveError}</p>` : ""}
    ${state === "invalid" ? `<p role="alert">${t.passwordInvalid}</p>` : ""}
    <form method="post" action="/settings/password?lang=${lang}">
      <input type="hidden" name="username" autocomplete="username" value="nguyennhando">
      <label>${t.password}<span class="password-field"><input id="new-password" type="password" name="password" autocomplete="new-password" minlength="${MIN_PASSWORD_LENGTH}" maxlength="128" required><button type="button" class="password-toggle" data-password-toggle="new-password" data-show-label="${t.showPassword}" data-hide-label="${t.hidePassword}" aria-label="${t.showPassword}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.7"/></svg></button></span></label>
      <label>${t.confirm}<span class="password-field"><input id="confirm-password" type="password" name="confirm" autocomplete="new-password" minlength="${MIN_PASSWORD_LENGTH}" maxlength="128" required><button type="button" class="password-toggle" data-password-toggle="confirm-password" data-show-label="${t.showPassword}" data-hide-label="${t.hidePassword}" aria-label="${t.showPassword}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.7"/></svg></button></span></label>
      <button type="submit">${t.save}</button>
    </form>`}
    <p><a href="${blogPath}?admin=1&amp;lang=${lang}">${t.backEditor}</a></p>`);
}
