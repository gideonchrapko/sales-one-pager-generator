# Botpress One-Pager Generator (`app.js`)

This file powers the **interactive one-pager builder and viewer** for Botpress sales. It takes structured inputs (company, ticket volume, tools, pain points, etc.) and generates a **personalized, production-ready sales one-pager** in real time.

---

## 🧠 Overview

`app.js` is responsible for:

- Calculating **pricing comparisons**
- Mapping **pain points → relevant features**
- Rendering a **dynamic one-pager UI**
- Managing **form state + interactions**
- Generating **shareable links**
- Supporting **print + viewer modes**

It consumes configuration from `data.js`.

---

## 🧩 Core Responsibilities

### 1. State Management

```js
let currentSegment = "ceiling";