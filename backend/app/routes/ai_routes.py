from fastapi import APIRouter

from app.services.dataset_service import get_dataset

router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)

@router.get("/summary")
async def generate_summary():

    try:

        dataset = get_dataset()

        if dataset is None:
            return {
                "success": False,
                "error": "No dataset uploaded"
            }

        df = dataset["df"]
        metadata = dataset["metadata"]

        rows = metadata["rows"]
        columns = metadata["columns"]

        numeric_columns = []
        categorical_columns = []

        for col, dtype in metadata["data_types"].items():

            dtype = str(dtype)

            if (
                "int" in dtype or
                "float" in dtype
            ):
                numeric_columns.append(col)

            else:
                categorical_columns.append(col)

        summary = f"""
# Dataset Analysis Report

## Dataset Overview
- Rows: {rows}
- Columns: {columns}

## Column Analysis
- Numeric Columns: {len(numeric_columns)}
- Categorical Columns: {len(categorical_columns)}

## Numeric Columns
{", ".join(numeric_columns)}

## Categorical Columns
{", ".join(categorical_columns)}

## Key Insights

1. Dataset contains {rows} records.
2. Dataset contains {columns} columns.
3. {len(numeric_columns)} numeric columns detected.
4. {len(categorical_columns)} categorical columns detected.

"""

        if rows > 10000:
            summary += "\n5. Large dataset detected.\n"

        missing_total = 0
        for value in metadata["missing_values"].values():
            missing_total += value

        if missing_total > 0:
            summary += "\n6. Dataset contains missing values.\n"
        else:
            summary += "\n6. Dataset quality looks excellent.\n"

        return {
            "success": True,
            "summary": summary
        }

    except Exception as e:

        print(e)

        return {
            "success": False,
            "error": str(e)
        }