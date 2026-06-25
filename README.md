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

## 🎯 Cakupan Pengujian

### Registrasi Pengguna

* Registrasi pengguna baru
* Validasi pesan sukses registrasi

### Login Pengguna

* Login menggunakan akun yang valid
* Verifikasi pengguna berhasil masuk ke sistem

### Transaksi Pembelian

* Menambahkan produk ke keranjang
* Verifikasi produk pada keranjang belanja
* Melakukan checkout
* Verifikasi transaksi berhasil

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

## 🏗️ Arsitektur Framework

Framework ini menggunakan konsep **Page Object Model (POM)** untuk meningkatkan maintainability dan reusability script automation.

### Folder Pages

#### HomePage.js

Berisi locator dan fungsi yang berhubungan dengan:

* Registrasi pengguna
* Login pengguna
* Pemilihan produk
* Navigasi halaman

#### CartPage.js

Berisi locator dan fungsi yang berhubungan dengan:

* Keranjang belanja
* Checkout produk
* Verifikasi transaksi

### Folder Helpers

#### utils.js

Berisi fungsi-fungsi bantuan yang dapat digunakan kembali, seperti:

* Setup browser
* Explicit wait
* Helper function lainnya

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
npx mocha tests/2_login.test.js --timeout 40000
```

---

## 🏷️ Kategori Test

Framework ini mendukung pengelompokan test menggunakan tag.

### Smoke Test

```javascript
it("Login berhasil [@smoke]", async () => {
   ...
});
```

### Sanity Test

```javascript
it("Verifikasi halaman profil [@sanity]", async () => {
   ...
});
```

### Regression Test

```javascript
it("Checkout berhasil [@regression]", async () => {
   ...
});
```

---

## 📊 Assertion

Framework menggunakan library **Chai Assertion** untuk melakukan validasi hasil pengujian.

Contoh:

```javascript
expect(actualResult).to.equal(expectedResult);
```

atau

```javascript
expect(alertMessage).to.contain("Product added");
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

## ✅ Fitur Framework

* Selenium WebDriver
* JavaScript (ES6)
* Page Object Model (POM)
* Smoke Testing
* Sanity Testing
* Regression Testing
* Reusable Function
* Explicit Wait
* Modular Structure
* Mudah Dikembangkan

---

## 👨‍💻 Author

**Hafidh Syahputra**

Quality Assurance Engineer

Keahlian:

* Manual Testing
* API Testing
* Automation Testing
* Performance Testing

GitHub:
https://github.com/hast99

LinkedIn:
https://www.linkedin.com/in/hafidh-syahputra/

---

⭐ Jika project ini bermanfaat, jangan lupa berikan Star pada repository ini.
