# Selenium Automation Testing - Demoblaze

![Selenium](https://img.shields.io/badge/Selenium-4.45.0-43B02A?style=for-the-badge\&logo=selenium\&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)
![Mocha](https://img.shields.io/badge/Mocha-11.7.6-8D6748?style=for-the-badge\&logo=mocha\&logoColor=white)
![Chai](https://img.shields.io/badge/Chai-Assertion-A30701?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge\&logo=node.js\&logoColor=white)

## 📌 Deskripsi Proyek

Proyek ini merupakan implementasi **Web Automation Testing** menggunakan **Selenium WebDriver**, **JavaScript**, **Mocha**, dan **Chai** dengan pendekatan **Page Object Model (POM)**.

Framework ini dibuat untuk melakukan pengujian otomatis pada website **Demoblaze**, mencakup proses registrasi pengguna, login, hingga transaksi pembelian produk.

**Website yang diuji:**

https://www.demoblaze.com/

---

## 📂 Struktur Project

```bash
selenium-demoblaze-js/
│
├── helpers/
│   └── utils.js
│
├── pages/
│   ├── HomePage.js
│   └── CartPage.js
│
├── tests/
│   ├── 1_signup.test.js
│   ├── 2_login.test.js
│   └── 3_transaction.test.js
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## ⚙️ Instalasi

### Clone Repository

```bash
git clone <repository-url>
cd selenium-demoblaze-js
```

### Install Dependency

```bash
npm install
```

---

## ▶️ Menjalankan Automation Test

### Menjalankan Seluruh Test

```bash
npm test
```

### Menjalankan Smoke Test

```bash
npm run test:smoke
```

### Menjalankan Sanity Test

```bash
npm run test:sanity
```

### Menjalankan Regression Test

```bash
npm run test:regression
```

### Menjalankan File Test Tertentu

```bash
npx mocha tests/2_login.test.js
```

---

## 🛠️ Teknologi yang Digunakan

| Teknologi          | Versi  |
| ------------------ | ------ |
| Selenium WebDriver | 4.45.0 |
| Mocha              | 11.7.6 |
| Chai               | 6.2.2  |
| JavaScript         | ES6+   |
| Node.js            | 20+    |

---

## 👨‍💻 Author

**Hafidh Syahputra**

QA Engineer