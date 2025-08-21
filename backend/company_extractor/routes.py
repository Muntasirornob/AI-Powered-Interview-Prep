# company_extractor/routes.py

from fastapi import APIRouter, UploadFile, File, HTTPException, Form , Query
from sqlalchemy.orm import Session
from company_extractor.extractor import extract_from_image_bytes
from models import JobApplication, User
from database import SessionLocal
from fastapi import Depends

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/extract")
async def extract_job_info(
    file: UploadFile = File(...),
    user_id: int = Form(...),
    db: Session = Depends(get_db)
):
    try:
        image_bytes = await file.read()
        print("File received. Size:", len(image_bytes))

        parsed = extract_from_image_bytes(image_bytes)
        print("Parsed result:", parsed)

        user = db.query(User).filter(User.id == user_id).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        for item in parsed:
            job = JobApplication(**item, user_id=user.id)
            db.add(job)
        db.commit()

        return {"status": "success", "data": parsed}

    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")


@router.get("/list")
def list_applications(user_id: int = Query(...), db: Session = Depends(get_db)):
    apps = db.query(JobApplication).filter(JobApplication.user_id == user_id).all()
    # Convert SQLAlchemy objects to dicts
    return {"data": [
        {
            "id": app.id,
            "company": app.company,
            "role": app.role,
            "platform": app.platform,
            "date_applied": app.date_applied,
            "text_snippet": app.text_snippet
        } for app in apps
    ]}




