from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pymongo import MongoClient

app = FastAPI()

# allow React frontend to talk to backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
client = MongoClient("mongodb://localhost:27017")
db = client["hostel_system"]
students_collection = db["students"]


class Student(BaseModel):
    reg_no: str
    name: str
    department: str
    year: int


@app.get("/")
def home():
    return {"message": "Hostel API Running"}


@app.post("/register")
def register_student(student: Student):

    students_collection.insert_one(student.dict())

    return {"message": "Student registered successfully"}


@app.get("/students")
def get_students():

    students = list(students_collection.find({}, {"_id": 0}))

    return students