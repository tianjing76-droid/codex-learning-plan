# Codex 入门案例学习计划

这是一个可以直接发布到 GitHub Pages 的静态网页，用 28 天具体案例练习 Codex 的主要工作方式：

- 工作环境窗口、终端、文件引用和权限请求
- 代码阅读、修改、测试和审查
- 浏览器预览与移动端验证
- GitHub、PDF、Word、表格、演示文稿、图片生成和自定义技能

## 本地预览

在项目目录运行：

```bash
python3 -m http.server 8787
```

然后打开：

```text
http://127.0.0.1:8787/
```

也可以直接用浏览器打开 `index.html`。

## 发布到 GitHub Pages

1. 在 GitHub 新建一个仓库，例如 `codex-learning-plan`。
2. 在本地添加远程仓库地址：

```bash
git remote add origin https://github.com/你的用户名/codex-learning-plan.git
```

3. 提交并推送：

```bash
git add index.html styles.css app.js README.md .nojekyll
git commit -m "Add Codex learning plan site"
git push -u origin main
```

4. 打开 GitHub 仓库的 `Settings` -> `Pages`。
5. Source 选择 `Deploy from a branch`。
6. Branch 选择 `main`，Folder 选择 `/root`。
7. 保存后等待几分钟。

发布成功后，访问地址通常是：

```text
https://你的用户名.github.io/codex-learning-plan/
```

## 移动端使用说明

网页本身支持移动端布局，可以直接在手机浏览器中打开 GitHub Pages 链接。

完成进度保存在当前浏览器的本地存储中，所以电脑和手机的进度默认不会同步。如果需要跨设备同步，需要再增加登录或云端数据库功能。
