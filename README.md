# 🌟 My Professional Portfolio - Spruha Kalkundre

This is the code repository for my personal portfolio website, which showcases my skills, experience, and projects. It is built using modern web development technologies and deployed on Google's cloud infrastructure, demonstrating proficiency in both front-end development and automated CI/CD pipeline setup.

---

## 🚀 Live Demo

The website is currently live and hosted on Firebase:

👉 **Live URL (Firebase Default):** `https://portfolio-566e4.web.app`


## 💻 Technology Stack

This project is a single-page application built with the following technologies:

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | **React** | For building a dynamic and component-based user interface. |
| **Language** | **TypeScript** | Ensures type safety, improving code quality and maintainability. |
| **Styling** | **Tailwind CSS** | A utility-first CSS framework for rapid and responsive design. |
| **Deployment Platform** | **Firebase Hosting** | Provides fast, secure hosting with a global CDN and free SSL/HTTPS. |
| **CI/CD** | **GitHub Actions** | Implements Continuous Integration/Deployment for automatic updates. |

---

## ⚙️ Project Setup & Deployment

### Local Development

Follow these steps to get a local copy of the project running:

1.  **Clone the repository:**
    ```bash
    git clone [YOUR GITHUB REPOSITORY URL]
    cd [repository-name]
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

### Continuous Deployment (CI/CD)

The project uses a fully automated deployment pipeline:

* **Build Output:** All production-ready assets are placed in the **`dist`** folder (configured in `firebase.json`).
* **Automation:** Any **Pull Request (PR) merged into the `main` branch** automatically triggers a GitHub Action to:
    1.  Run the build command (`npm run build`).
    2.  Deploy the updated contents of the `dist` folder to Firebase Hosting.

---

## 🛠️ Key Features

* **Responsive Design:** Fully optimized for desktop, tablet, and mobile views.
* **Component-Based Architecture:** Utilizes React components for maintainable and scalable code.
* **Static Hosting:** Leverages Firebase's global CDN for maximum performance and reliability.
* **Project Showcase:** Dedicated sections for Skills, Projects, Certificates, and Contact Form.

---

## 📧 Contact

I'm always open to discussing new opportunities and collaborations.

| Platform | Handle/Link |
| :--- | :--- |
| **Email** | sck57645@gmail.com

---

## ⚖️ License

This project is licensed under the **MIT License**.