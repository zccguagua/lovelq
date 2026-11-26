# lovelq

郑程程 ❤ 刘青 的静态首页，纯 HTML/CSS/JS，无任何依赖。

- 直接双击 `index.html` 即可预览
- 点击/触摸屏幕会迸发小爱心；键盘 `Enter` / `空格` 也可以
- 响应式，适配手机与桌面

## 部署到 GitHub Pages

1. 在 GitHub 新建一个空仓库（例如 `lovelq`，不要勾选添加 README）。
2. 在本目录执行：

```bash
git init
git add .
git commit -m "Add homepage"
git branch -M main
git remote add origin https://github.com/<你的用户名>/lovelq.git
git push -u origin main
```

3. 仓库 → Settings → Pages → Build and deployment：
   - Source 选 **Deploy from a branch**
   - Branch 选 **main**，目录选 **/(root)**，点 Save
4. 等待 1–2 分钟，访问：

```
https://<你的用户名>.github.io/lovelq/
```

## 绑定自己的域名（可选）

在 Pages 页面填入 Custom domain 后，到域名 DNS 面板添加记录：

- 子域名（如 `love.example.com`）→ CNAME 指向 `<你的用户名>.github.io`
- 根域名（如 `example.com`）→ A 记录指向：
  - `185.199.108.153`
  - `185.199.109.153`
  - `185.199.110.153`
  - `185.199.111.153`

然后回到 Pages 勾选 **Enforce HTTPS**（证书签发可能需要几分钟到几小时）。
