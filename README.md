# My Node App

A monorepo Node.js application with two packages:

## Structure

```
packages/
├── website/   — Express server serving the website and notebook (port from config.json, default 4000)
└── utils/     — CLI utility commands
```

## Setup

```bash
npm install
```

## Running

Start the website server:
```bash
npm run start:website
```

Run a utility command:
```bash
npm run utils -- greet Alice
npm run utils -- info
npm run utils -- --help
```
