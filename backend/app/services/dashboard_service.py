import pandas as pd

from app.services.dataset_service import (
    get_dataset
)


def detect_column_types(df):

    numeric_cols = []
    categorical_cols = []
    date_cols = []

    for col in df.columns:

        if pd.api.types.is_numeric_dtype(df[col]):

            numeric_cols.append(col)

        elif pd.api.types.is_datetime64_any_dtype(df[col]):

            date_cols.append(col)

        else:

            categorical_cols.append(col)

    return {
        "numeric": numeric_cols,
        "categorical": categorical_cols,
        "date": date_cols
    }


def generate_dashboard_config():

    dataset = get_dataset()

    df = dataset["dataframe"]

    if df is None:

        return {
            "error": "No dataset uploaded"
        }

    column_types = detect_column_types(df)

    charts = []

    numeric_cols = column_types["numeric"]
    categorical_cols = column_types["categorical"]

    # BAR CHARTS

    if len(categorical_cols) > 0 and len(numeric_cols) > 0:

        for num_col in numeric_cols[:2]:

            charts.append({
                "chart_type": "bar",
                "title": f"{num_col} by {categorical_cols[0]}",
                "x": categorical_cols[0],
                "y": num_col
            })

    # HISTOGRAMS

    for num_col in numeric_cols[:2]:

        charts.append({
            "chart_type": "histogram",
            "title": f"Distribution of {num_col}",
            "x": num_col
        })

    # PIE CHART

    if len(categorical_cols) > 0:

        charts.append({
            "chart_type": "pie",
            "title": f"{categorical_cols[0]} Distribution",
            "names": categorical_cols[0]
        })

    return {
        "charts": charts,
        "column_types": column_types
    }