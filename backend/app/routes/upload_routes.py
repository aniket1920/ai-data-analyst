from fastapi import APIRouter, UploadFile, File
import shutil
import os
import pandas as pd

from app.utils.file_parser import parse_file
from app.utils.sampling import generate_metadata

from app.services.dataset_service import (
    set_dataset
)

from app.services.analytics_service import generate_analytics


router = APIRouter(
    prefix="/upload",
    tags=["Upload"]
)

UPLOAD_FOLDER = "uploads"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)


@router.post("/")
async def upload_dataset(
    file: UploadFile = File(...)
):

    try:

        filename = file.filename

        extension = filename.split(".")[-1]

        if extension not in ["csv", "xlsx"]:

            return {
                "error": "Only CSV/XLSX allowed"
            }

        file_path = os.path.join(
            UPLOAD_FOLDER,
            filename
        )

        with open(file_path, "wb") as buffer:

            shutil.copyfileobj(
                file.file,
                buffer
            )

        # PARSE DATASET
        df = parse_file(
            file_path,
            extension
        )

        # GENERATE METADATA
        metadata = generate_metadata(df)

        # GENERATE ANALYTICS
        analytics = generate_analytics(df)

        # STORE DATASET
        set_dataset(
            df,
            filename,
            metadata
        )

        return {
            "success": True,
            "filename": filename,
            "metadata": metadata,
            "analytics": analytics
        }

    except Exception as e:

        return {
            "success": False,
            "error": str(e)
        }