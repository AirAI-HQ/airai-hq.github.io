# 部署与配置

本页面向已获得 AirAI Server 源码的团队管理员。准备 Docker、Docker Compose、OpenSSL 和 curl，在 **Server 源码根目录**运行以下命令。

## 本地启动

下面的命令只在缺少 `.env` 时创建示例配置。已有配置会继续生效。示例上游不会提供真实推理服务。

```sh
if [ ! -e .env ]; then
  (
    umask 077
    cat > .env <<CONFIG
AIRAI_UPSTREAM=https://example.invalid
AIRAI_UPSTREAM_KEY=demo-only
AIRAI_TOKEN=$(openssl rand -hex 32)
AIRAI_MODELS=demo
CONFIG
  )
fi

docker compose up -d --build
curl -fsS --retry 5 --retry-all-errors --retry-delay 1 http://127.0.0.1:8080/healthz
```

健康检查通过后，按[接口参考](./api.md#models)查询目录。使用示例配置应能看到 `demo`。

## 接入真实模型

在 `.env` 中修改以下设置。请将文件保存在服务器本地，避免提交到版本库。

| 变量 | 含义 |
| --- | --- |
| `AIRAI_UPSTREAM` | 上游根地址，结尾不含 `/v1` |
| `AIRAI_UPSTREAM_KEY` | 供应商密钥，仅保存在服务端 |
| `AIRAI_TOKEN` | 团队访问网关的共享令牌 |
| `AIRAI_MODELS` | 上游支持的模型 ID，多个 ID 用英文逗号分隔 |

运行 `docker compose up -d` 应用变更。轮换供应商密钥时，只要共享令牌和访问地址保持不变，团队成员就可以沿用原来的客户端配置。

## 开放团队访问

默认示例仅供本机验证。给团队使用前，先按 Server 随附的部署文档配置内网访问、HTTPS 和访问限制。通过团队认可的安全渠道分发共享令牌。

持有共享令牌的人可以使用该实例发布的模型。令牌泄露时应立即轮换，并通知成员更新客户端。
