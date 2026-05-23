from fastapi import APIRouter
import math

from app.services.dataset_service import get_dataset
from app.utils.chart_generator import generate_charts

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


def clean_nan(obj):

    if isinstance(obj, dict):
        return {k: clean_nan(v) for k, v in obj.items()}

    elif isinstance(obj, list):
        return [clean_nan(v) for v in obj]

    elif isinstance(obj, float):
        if math.isnan(obj) or math.isinf(obj):
            return 0

    return obj


@router.get("/generate")
async def generate_dashboard():

    dataset = get_dataset()

    if dataset is None:
        return {
            "success": False,
            "error": "No dataset uploaded"
        }

    df = dataset["df"]

    if df is None:
        return {
            "success": False,
            "error": "Dataset missing"
        }

    charts = generate_charts(df)

    charts = clean_nan(charts)

    return {
        "success": True,
        "dashboard": {
            "charts": charts
        }
    }