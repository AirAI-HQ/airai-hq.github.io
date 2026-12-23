# 接口参考

以下示例假设 AirAI Server 已在本机运行。除健康检查外，请求都需要携带 `Authorization: Bearer <团队共享令牌>`。

## 健康检查

```sh
curl -fsS http://127.0.0.1:8080/healthz
```

此接口用于检查网关进程。上游是否支持实际推理，需要单独验证。

## 查询模型列表 {#models}

如果按[本地启动](./server.md)生成了示例配置，可在 Server 目录中读取共享令牌并查询。

```sh
token=$(sed -n 's/^AIRAI_TOKEN=//p' .env)
curl -fsS -H "Authorization: Bearer $token" http://127.0.0.1:8080/v1/models
```

示例配置返回以下目录。

```json
{
  "object": "list",
  "data": [{ "id": "demo", "object": "model", "owned_by": "air-ai" }]
}
```

携带 `client_version` 查询参数时，网关返回 Codex 使用的目录格式。两种格式来自同一份允许列表。

## 调用模型

| 接口 | 请求字段 |
| --- | --- |
| `POST /v1/responses` | `model` 和 `input` |
| `POST /v1/chat/completions` | `model` 和 `messages` |

请先配置真实上游，并把下方的 `MODEL_ID` 替换为目录中支持 Chat Completions 的模型。示例沿用上一步的 `token`。**调用可能产生费用。**

```sh
curl -fsSN http://127.0.0.1:8080/v1/chat/completions \
  -H "Authorization: Bearer $token" \
  -H 'Content-Type: application/json' \
  -d '{"model":"MODEL_ID","messages":[{"role":"user","content":"Reply OK"}],"stream":true}'
```

两个接口都支持 SSE 流式输出。将 `stream` 设为 `false` 可请求一次性返回完整结果。
