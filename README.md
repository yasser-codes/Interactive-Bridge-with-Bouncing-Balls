# 🖐️ Interactive Bridge with Bouncing Balls 🏀

![Project Demo](https://user-images.githubusercontent.com/23297049/115109033-55f13380-9f5b-11eb-94d5-a925c92058c4.gif)

A fun, interactive web application that uses your webcam to create a physics-based bridge controlled by your hand. Watch as colorful balls bounce and interact with the bridge you create in real-time!

---

## ✨ Features

- **👋 Real-Time Hand Tracking:** Uses your webcam and ml5.js HandPose to detect your thumb and index finger.
- **🌉 Dynamic Physics Bridge:** A bridge, simulated with Matter.js, is suspended between your fingers.
- **🏀 Bouncing Balls:** A continuous stream of colorful, physics-enabled balls fall and interact with the bridge.
- **🎨 Interactive Art:** Move your hand to manipulate the bridge and play with the bouncing balls.

---

## 🛠️ Technologies Used

| Technology | Purpose |
| :--- | :--- |
| ![p5.js](https://img.shields.io/badge/p5.js-ED225D?style=for-the-badge&logo=p5.js&logoColor=white) | Core graphics rendering and interaction loop. |
| ![Matter.js](https://img.shields.io/badge/Matter.js-4B5563?style=for-the-badge) | 2D rigid body physics engine for the bridge and balls. |
| ![ml5.js](https://img.shields.io/badge/ml5.js-FFB81C?style=for-the-badge) | Hand-tracking via the pre-trained HandPose model. |
| ![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white) | Page structure. |
| ![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white) | Basic styling. |

---

## 🚀 Getting Started

To run this project locally, you'll need a modern web browser and a webcam.

### Prerequisites

- A web browser that supports WebRTC (e.g., Chrome, Firefox, Edge).
- A connected webcam.

### Installation & Running

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yasser-codes/Interactive-Bridge-with-Bouncing-Balls.git
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd Interactive-Bridge-with-Bouncing-Balls
    ```

3.  **Run a local server.**
    Since the project uses webcam access (`createCapture`), it needs to be run from a secure context (`https` or `localhost`). The easiest way is to use a simple local server.

    If you have Python installed:
    ```bash
    # For Python 3
    python -m http.server
    ```

    If you have Node.js and `live-server` installed:
    ```bash
    live-server
    ```

4.  **Open the project in your browser** (e.g., `http://localhost:8000`) and allow webcam access when prompted.

5.  **Interact!** Hold up your hand to the camera, and the bridge will appear between your thumb and index finger.

---

> This project is based on a tutorial by **Patt Vira**.