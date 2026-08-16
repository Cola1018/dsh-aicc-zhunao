# Contributing

感谢对这个 preset 感兴趣。本仓库是 AICC 主脑方法论的开源版。

## 开发

```sh
git clone https://github.com/Cola1018/dsh-aicc-zhunao.git
cd dsh-aicc-zhunao
npm pack --dry-run   # 验证打包内容
```

## 本地安装测试

```sh
dsh plugin --profile web add .
```

重启后选择「AICC Main Brain」preset 即可试用。

## 提交规范

- `feat:` 新能力
- `fix:` 修复
- `docs:` 文档
- `chore:` 工程维护

## 发布

```sh
npm publish   # 需先 npm adduser 登录
```
