from sqlalchemy import Column, Integer, String,ForeignKey
from sqlalchemy.orm import relationship
from database import Base
from database import engine
from sqlalchemy.orm import relationship
class User (Base):
    __tablename__ = "users"
    id= Column (Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    applications = relationship("JobApplication", back_populates="user")


class JobApplication(Base):
    __tablename__ = "job_applications"

    id = Column(Integer, primary_key=True, index=True)
    company = Column(String)
    role = Column(String)
    platform = Column(String)
    date_applied = Column(String)  # Or Date if you want strict type
    text_snippet = Column(String)

    user_id = Column(Integer, ForeignKey("users.id"))
    user = relationship("User", back_populates="applications")

# Create the database tables if they don't exist
Base.metadata.create_all(bind=engine)