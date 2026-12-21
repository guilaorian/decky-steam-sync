// Open Heroic on one game's page and press its Install button (Heroic's own "install?" link is broken in 2.22).
(async () => {
  const root = document.getElementById("root"), key = Object.keys(root || {}).find((k) => k.startsWith("__reactContainer"));
  if (!key) return "loading";
  const stack = [root[key]];
  let router = null;
  while (stack.length && !router) {
    const f = stack.pop();
    if (f?.memoizedProps?.router?.navigate) router = f.memoizedProps.router;
    if (f?.child) stack.push(f.child);
    if (f?.sibling) stack.push(f.sibling);
  }
  if (!router) return "loading";
  const gameInfo = await window.api.getGameInfo("__APP__", "__RUNNER__");
  if (!gameInfo) return "loading";
  await router.navigate("/gamepage/__RUNNER__/__APP__", { state: { gameInfo } });
  for (let i = 0; i < 20; i++) {
    const b = [...document.querySelectorAll("button")].find((x) => (x.innerText || "").trim() === "INSTALL");
    if (b) { b.click(); return "ok"; }
    await new Promise((r) => setTimeout(r, 500));
  }
  return "no install button";
})()
