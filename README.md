# 🚀 Multi-Project Repository

This repository contains **three projects** organized in separate folders.  
Each project has its own setup and environment configuration.

---

## 📁 Repository Structure

```text
.
├── Project-1-Smart-Todo-API/
├── Project-2-Creative-Showcase/
├── Project-3-ML-Project/
└── README.md
🛠️ Project 1: Smart ToDo API (Backend)
📌 Description
A RESTful API for task management with user authentication.

⚙️ How to Run (Backend)
1️⃣ Open project folder
bash
Copy code
cd Project-1-Smart-Todo-API
2️⃣ Install dependencies
bash
Copy code
npm install
3️⃣ Create .env file
Create a file named .env in the root of the project.

env
Copy code
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smart_todo
JWT_SECRET=your_jwt_secret
4️⃣ Start server
bash
Copy code
npm run dev
Server will run at:

arduino
Copy code
http://localhost:5000
🎨 Project 2: Creative Showcase (MERN Stack)
📌 Description
A platform where users can upload and showcase images/artwork.

⚙️ How to Run
🔹 Backend Setup
bash
Copy code
cd Project-2-Creative-Showcase/backend
npm install
Create .env file:

env
Copy code
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/creative_showcase
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
JWT_SECRET=your_jwt_secret
Run backend:

bash
Copy code
npm run dev
🔹 Frontend Setup
bash
Copy code
cd ../frontend
npm install
npm start
Frontend runs at:

arduino
Copy code
http://localhost:3000
🤖 Project 3: Machine Learning Project
📌 Description
A machine learning or data analysis project for clustering or prediction.

⚙️ How to Run
1️⃣ Open project folder
bash
Copy code
cd Project-3-ML-Project
2️⃣ Install required libraries
bash
Copy code
pip install -r requirements.txt
3️⃣ Run the script
bash
Copy code
python main.py
🔐 Environment Variables (Important)
.env files are not uploaded to GitHub for security reasons.

Create your own .env file using the format shown above.

Never commit .env files to public repositories.

❌ Common Issues
❌ MongoDB not running → Start MongoDB service

❌ Port already in use → Change PORT in .env

❌ Missing env values → Check .env file

👨‍💻 Author
Name: Nilesh
Course: MCA
