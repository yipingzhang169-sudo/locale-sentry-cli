# Locale Sentry CLI

Catch missing translation keys and broken interpolation before shipping a locale.
Runs offline with Node.js 20+ and zero dependencies.

离线检查 JSON 翻译文件。无需安装依赖，支持批量检查、嵌套对象和按下标对比数组。

## Try it / 快速开始

~~~sh
node cli.mjs examples/en.json examples/zh.json
node cli.mjs --json examples/en.json examples/zh.json examples/broken.json
~~~

The first command passes. The second reports two problems in broken.json
and exits with code 1. Restore **{{count}}** at /cart/summary and add
/cart/pay to make it pass.

首个文件为基准，后面可以跟多个译文文件。第二条命令演示如何定位缺失的占位符和键。
加上 --json 可输出机器可读的报告，路径使用 JSON Pointer。

## Checks

- Missing and extra keys, mismatched JSON types, and blank translations.
- Simple {name}, {0} and {{user.id}} placeholders can move but must keep their spelling and count.
- Inputs must be UTF-8 JSON objects. For duplicate keys the last value wins.
  ICU plural expressions, escaped braces and translation quality are outside scope.

## CI

After checkout and Node setup, add this step if the script lives in your repository.

~~~yaml
- run: node cli.mjs locales/en.json locales/zh.json locales/fr.json
~~~

Exit codes / 退出码

| Code | Meaning | 含义 |
|---|---|---|
| 0 | Clean | 通过 |
| 1 | Translation issues | 译文存在问题 |
| 2 | Invalid input or usage | 文件或参数错误 |

## Contributing

Run npm test from the project root. For bug reports, include a minimal pair
of catalogs with sensitive strings removed, expected findings and Node version.
Please add a regression test for each fix.

Apache-2.0. See [LICENSE](LICENSE).
