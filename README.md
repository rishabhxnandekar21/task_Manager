# 📝 Task Manager Application

A full-stack Task Manager application built using Node.js and Express.js, designed to demonstrate CRUD operations, Docker containerization, and cloud deployment using AWS services.

---

## 📖 Project Overview

This project is a CRUD-based Task Manager application developed to gain hands-on experience with modern backend development and DevOps practices.

The application is containerized using Docker, with images stored in AWS Elastic Container Registry (ECR). It is deployed on an AWS EC2 instance and integrated with MongoDB for data persistence.

Through this project, I gained practical exposure to:

* Building RESTful APIs using Node.js and Express
* Containerizing applications using Docker
* Managing Docker images with AWS ECR
* Deploying applications on AWS EC2
* Connecting cloud-hosted applications with a database

---

## 🎯 Learning Outcomes

This project played an important role in strengthening my understanding of real-world DevOps and cloud practices.

Through this hands-on implementation, I developed a clear understanding of how Docker images are created, managed, and maintained in real-world workflows. I also explored how containerized applications are stored in AWS ECR and deployed on EC2 instances for scalable hosting.

This project marks a step forward in my DevOps journey, where I focused on bridging the gap between theoretical knowledge and practical implementation. By working on this, I gained deeper insights into cloud infrastructure, containerization, and deployment strategies.

I am actively continuing to explore and deepen my knowledge in DevOps and cloud technologies by building and experimenting with similar projects.

---

## 🚀 Features

* Create, update, and delete tasks
* RESTful API implementation
* Simple and clean UI
* Dockerized application
* Cloud deployment on AWS

---

## 🛠️ Tech Stack

### 💻 Application

* Node.js
* Express.js
* HTML
* CSS

### 🗄️ Database

* MongoDB

### ⚙️ DevOps & Cloud

* Docker
* AWS EC2
* AWS ECR

---

## 🏗️ Architecture

The application follows a containerized cloud deployment architecture:

1. Application is developed using Node.js and Express.js
2. Docker image is created locally
3. Image is pushed to AWS ECR
4. EC2 instance pulls the image from ECR
5. Docker container runs on EC2
6. Application connects to MongoDB database

### 🔁 Workflow Summary

Local Development → Docker Build → Push to AWS ECR → Pull on EC2 → Run Container → Connect to MongoDB

---

## 📌 Architecture Flow

```
[ Local Machine ]
        ↓
[ Docker Build ]
        ↓
[ AWS ECR ]
        ↓
[ AWS EC2 ]
        ↓
[ Running Container ]
        ↓
[ MongoDB ]
```

---

## ⚙️ Setup & Installation

### 1. Clone the repository

```bash
git clone https://github.com/rishabhxnandekar21/task_Manager.git
cd task_Manager
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Run the application

```bash
npm start
```

---

## 🐳 Running with Docker

### Build Docker Image

```bash
docker build -t task-manager .
```

### Run Container

```bash
docker run -p 3000:3000 task-manager
```

---

## 🌐 API Endpoints

| Method | Endpoint   | Description       |
| ------ | ---------- | ----------------- |
| GET    | /tasks     | Get all tasks     |
| POST   | /tasks     | Create a new task |
| PUT    | /tasks/:id | Update a task     |
| DELETE | /tasks/:id | Delete a task     |

---

## 📌 Future Improvements

* Add authentication (JWT)
* Improve UI using React
* Add CI/CD pipeline
* Use Kubernetes for orchestration

---

## 👨‍💻 Author

**Rishabh Nandekar**
📧 [rishabhnandekar380@gmail.com](mailto:rishabhnandekar380@gmail.com)
📱 8878535377

---

## 📜 License

This project is open-source and available under the MIT License.
