# Container Calculator · 智能装箱计算器

多种外箱混合装柜，以及「单品 → 外箱 → 托盘 → 集装箱」规划。支持中英文、尺寸单位切换、3D 查看、装载回放、PNG 与可打印的装柜指导单。

**当前版本：20261212A / 2.0.2。** 基于 20260916D 核心包升级，保留 7002 端口、品牌双轨切换及静态部署。

## 界面预览

![控制台](docs/screenshots/console.png)

> 示例：外箱 A 500 箱 + 外箱 B 180 箱混装，装载率 64.1%，右侧同步给出装载方案、装载步骤与重心校核。

## 端门装载修正（20261212A）

普通干货集装箱按短端双门建模，封闭端为柜内深处。3D 默认剖视，明确标识隐藏的侧壁与顶板，可切换完整外观。模式 A 按深处优先、排内由下往上生成顺序，并处理跨排支撑与端门直线进箱遮挡；回放、步骤列表和装柜单共用同一顺序。步骤位置保留小数精度。详见 [END_DOOR_20261212A.md](END_DOOR_20261212A.md)。

本包取代此前 A / B 包，包含 B 版全部修复。

## 二次复核（B 版历史）

B 版已修复 A 包的精度边界、导出合并和旧结果问题。新增输出一致性检查、输入修改后结果失效、整批导入校验、实际载重输入与套装子箱重量。复核范围、可复现案例及尚未完成的真实订单验收见 [RECHECK_20261211B.md](RECHECK_20261211B.md)。

## 本次变更

| 范围 | 新行为 |
| --- | --- |
| 散箱限重 | 按实际摆放累计重量；超重订单拆柜，未装货物单独列出 |
| SKU 属性 | 相同尺寸也保留各自重量、方向、数量和堆码限制，不再共用第一项属性 |
| 几何检查 | 统一检查越界、重叠、方向、数量、完整底面支撑及跨 SKU 承托链层数 |
| 单一货物 | 增加允许朝向的逐层网格方案，消除限制层数后的悬空余箱 |
| 叠装 | 重量按单件填写；整叠累计质量，不足整叠的尾数单独计算尺寸、质量与件数 |
| 配比 | 比较所有候选柜型；一套超重则返回 0；严格与补装方案都经过约束校验 |
| 托盘 | 列阵、行间错位、四箱风车生成真实坐标；箱数与 3D 使用同一份摆放 |
| 托盘重量 | 空箱重、空托重、托盘载货上限可编辑；整柜重量含空托；超重时减少整托数 |
| 高度与占地 | 超高返回 0 层；溢出量计入整托占地；取消仅凭高度自动叠放整托 |
| 计算交互 | A、B 使用独立 Worker，支持停止、60 秒超时、输入错误提示 |
| 3D | 哑光分色货物、金属柜架、木质托盘、浅底阴影、自动取景；同 SKU 固定色 |
| 渲染 | 实例化货物、共享几何体、释放资源、按需绘制，像素比上限 2 |
| 回放与导出 | 默认完整显示；端门装载顺序回放、支撑箱先就位；PNG 与装柜单页内预览、下载 / 打印 |
| 部署 | Node 24、锁文件安装、非 root 容器、健康检查、依赖修复 |

详见 [CHANGELOG.md](CHANGELOG.md)、[ALGORITHM_SUMMARY.md](ALGORITHM_SUMMARY.md) 与 [TEST_REPORT.md](TEST_REPORT.md)。

## 更新原服务器

先备份原应用目录和镜像。**在原部署目录中更新文件，保留 `.env`、反向代理配置和私有 `assets/logo.png`。** 无需清空服务器其他目录。

### Docker 在线构建

```bash
docker compose up -d --build
docker compose ps
curl http://127.0.0.1:7002/health
curl http://127.0.0.1:7002/api/version
```

健康接口应返回 `status: "ok"`，版本为 `20261212A`。原来转发至 7002 的 `c.seans.cc.cd` 规则可以沿用；部署后强制刷新页面。

Compose 项目名固定为 `container-calculator`，容器名为 `container-calculator-7002`。如旧容器来自另一个 Compose 项目，先在**旧目录**使用原配置停止旧服务，避免同名冲突。

原部署依赖外部网络 `container-calculator_default`。如果反向代理通过这个既有网络访问容器，使用：

```bash
docker compose -f docker-compose.yml -f docker-compose.network.yml up -d --build
```

外部网络须已存在；按主机 IP + 7002 转发时通常无需覆盖文件。

### 预构建镜像 / 离线部署

服务器 ZIP 附带 `images/container-calculator-20261212A-linux-amd64.tar`：

```bash
docker load -i images/container-calculator-20261212A-linux-amd64.tar
docker compose up -d --no-build
```

沿用外部网络时同样追加 `-f docker-compose.network.yml`。镜像为 **Linux x86-64 / amd64**；ARM64 请在线构建。GitHub 源码 ZIP 不含镜像。

### Node.js 直接运行

安装 Node.js 24 LTS（支持 Node 22 及以上）：

```bash
npm ci --omit=dev
npm start
```

默认 `0.0.0.0:7002`，环境变量 `PORT` 可改端口；长期运行沿用自己的 systemd / PM2。

### 纯静态部署

将 `deploy/` **全部内容**上传到 HTTP / HTTPS 静态站点。包内包含所需 JS、CSS、Three.js 和 OrbitControls。不要双击 HTML 使用 `file://`，Worker 需要同源 HTTP 服务。

静态部署默认 SEAN 品牌，无 `/health` 和 `/api/version`，页面回退读取 `version.json`。源码修改后运行 `npm run build:static`，新模块须一起上传，不能只覆盖 app.js。

## 更新 GitHub

将 **GitHub 源码 ZIP** 解压到现有仓库工作目录，检查差异再提交：

```bash
npm ci
npm test
npm run build:static
git status --short
git diff --stat
git add app.js pallet-optimizer.js geometry-core.js loading-sequence.js result-audit.js optimizer-service.js optimizer-worker.js scene-kit.js export-viewer.js refinement.css index.html lib-loader.js
git add README.md CHANGELOG.md ALGORITHM_SUMMARY.md TEST_REPORT.md RECHECK_20261211B.md END_DOOR_20261212A.md package.json package-lock.json Dockerfile docker-compose.yml docker-compose.network.yml .dockerignore .gitignore lib scripts deploy vendor version.json
git commit -m "Fix end-door loading sequence and container cutaway"
git push origin master
```

公开包已排除私有 `assets/logo.png`、镜像和 node_modules；`.gitignore` 也排除这些文件。提交前确认没有加入个人环境文件。分支名以实际仓库为准；本次交付未代为推送 GitHub。

## 输入与结果

- 模式 A 内部使用 cm / kg。标准箱重量是每箱重量；**叠装重量是每件重量**。数量 0 表示不装，留空表示不限。叠装尾数会生成独立装载单位。
- 最大堆码层数包含该箱自身，限制它上方的承托链，包括其他 SKU。留空只表示没有输入抗压层数约束。
- A 可在“载重上限”填写实柜额定值，留空沿用参考柜型，自定义柜型留空则未核定载重。A 默认扣除 1.5% 尺寸余量及长度方向 5 cm 门端避让。B 使用实际输入尺寸及溢出量，不自动套用散箱余量。
- B 初始空箱 0.5 kg、空托 25 kg、托盘载货上限 1000 kg 都是**可编辑假设**，按实物修改；整托不叠放。
- B 行间错位只错开同层相邻行，各层重复相同布局，保持支撑；不是工程认证的交叉咬合堆码。风车允许中心空隙。
- A 利用率为货物体积 / 柜内容积；B 为整托包络 / 柜内容积，含托盘与包络内空隙，二者不可直接比较。
- 缺少重量时，只核对已知部分质量，并显示体积中心；不冒充真实质量重心。偏移阈值仅用于配重提示。
- 算法为启发式可行方案搜索，**不保证全局最优或数学意义的最大装载量**。端门检查仅覆盖长方体保持最终高度与朝向、从门端沿长度方向直线平移时的箱间遮挡。未模拟实际门洞与密封结构、抬升及转向、变形、摩擦、抗压强度、绑扎、轴荷、叉车通道与异形件；现场条件需要另外核对。
- 每柜 / 每托上限 12000 模型单位，最多 40 类货物，已知数量最多计算 100 柜；超限会提示或列出未装项。

3D 有 1.2% 视觉内缩和轻微倒角，方便看清箱边。**算法与报表使用原始实际尺寸**，视觉间隙不会增加装载数量。模式 B 只有一种货物，因此货物统一蓝色。

## 测试与维护

```bash
npm test
npm run test:set-load
npm run test:audit
npm run test:end-door
npm audit --omit=dev
npm run build:static
```

启动服务后打开 `/scripts/render-check.html`，点击 `Run 60 rebuilds` 复现 3D 资源测试。

`version.json` 为发布版本真源，Git hash 为附加信息。下一次发布运行 `npm run version:sync`，再运行 `npm run build:static`；本次发布不必重新生成版本。

| 文件 | 用途 |
| --- | --- |
| app.js | A 模式 UI、原排布候选、报告、回放 |
| loading-sequence.js | 短端进箱依赖、支撑先后、回放 / 单据步骤 |
| geometry-core.js | 约束校验与托盘二维排布 |
| optimizer-service.js / optimizer-worker.js | A 流程与 A / B 计算线程 |
| pallet-optimizer.js | B 算法、界面、场景 |
| scene-kit.js | 材质、实例化、灯光、镜头与释放资源 |
| export-viewer.js / refinement.css | 导出预览与响应式样式 |
| server.js | HTTP、品牌、健康检查 |

## 品牌与许可

默认 `assets/logo.jpg`（SEAN）；服务器 `PRIVATE_BRAND=true` 且存在 `assets/logo.png` 时动态切换为部署方私有品牌，保持单一 index.html。服务器包保留部署方提供的私有标志，GitHub 包排除。

项目沿用原仓库声明的 MIT 许可。Three.js / OrbitControls 许可见 `vendor/LICENSE.three.txt`；品牌图片不因代码许可自动获得使用授权。

