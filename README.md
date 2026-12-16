# stylelint-config-moccu

![Build Status](https://github.com/moccu/stylelint-config-moccu/workflows/Build/badge.svg)

The stylelint config we use at Moccu.

## Installation

[npm](https://www.npmjs.com/package/@moccu/stylelint-config)

```
$ npm install --save-dev @moccu/stylelint-config stylelint
```

### Usage

| Config | Use for |
| --- | --- |
| `@moccu/stylelint-config` | SCSS |
| `@moccu/stylelint-config/tailwindcss` | Tailwind CSS 3 and 4 |
| `@moccu/stylelint-config/vue` | Vue and Nuxt, including Tailwind CSS |

#### SCSS

```
{
  "extends": "@moccu/stylelint-config"
}
```

#### TailwindCSS

Independent of the SCSS config. Only reports errors (based on `stylelint-config-recommended`), code style is left to Prettier. SCSS syntax is not supported.

```
{
  "extends": "@moccu/stylelint-config/tailwindcss"
}
```

#### Vue / Nuxt

Extends the Tailwind CSS config and checks `.vue` files as well as `.css` files. No additional packages are needed.

```
{
  "extends": "@moccu/stylelint-config/vue"
}
```

## License

[MIT](./LICENSE)
