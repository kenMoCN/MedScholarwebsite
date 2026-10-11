# MedScholar 展示网站

这是 MedScholar 的本地静态展示网站，基于原 `website(1)` 模板改写。无前端框架、无运行时依赖；直接打开 `index.html` 即可阅读。

## 页面内容

- 产品定位与设计初衷
- 课程检索、图片题目、连续追问、视频与论文拓展
- 智能体六环节构建架构图
- 生物化学教学示例和真实程序界面截图
- 安装与首次使用步骤、Windows 安装包下载
- 医学教育用途说明与软件作者署名

## 本地查看

直接双击 `index.html` 即可查看。已安装 Node.js 的电脑也可以在本目录执行 `npm start`，再打开终端打印的本机地址；此命令不需要安装 npm 依赖。网站的站内资源使用相对路径；转移网站时应保留 `css/`、`js/` 和 `img/` 文件夹。

下载按钮指向 [GitHub Releases 安装包](https://github.com/kenMoCN/MedScholar/releases/download/MedScholar/MedScholar_Setup_Win64.exe)，网站不再附带安装程序。使用者须自行配置模型账户，并妥善保管 API Key。若以后发布更新版程序，应同步更新下载链接，并重新核验版本说明和安装包完整性。

可用 `npm run check` 检查站内锚点和静态资源路径。程序截图来自开发过程，展示界面与学习流程，不作为模型每次输出正确率的证明；教学题示例在页面中单独标注。

首页大图和下方三个图文展示区已嵌入用户新提供的无标注程序截图；首页截图在页面显示时裁去窗口标题栏，原图文件不变。对应文件依次为 `img/screenshots/app-home-clean.png`、`course-answer-clean.png`、`image-question-clean.png`、`video-learning-clean.png`。图文区保留模板的浅色几何装饰，同时放大真实截图。下方“程序画面”切换区展示这四张截图。页面不再提供点击放大弹窗。旧截图仍保留在同一目录，但页面不再引用。

## 设计文件

- `index.html`：页面结构与文案
- `css/site.css`：完整响应式样式
- `js/site.js`：移动导航和无障碍截图标签切换
- `img/architecture-build.png`：智能体构建流程图
- `img/screenshots/`：用户提供的真实程序截图

网站仅在本地完成，尚未部署到公开网络。部署时应检查 GitHub Releases 下载链接仍可访问。
