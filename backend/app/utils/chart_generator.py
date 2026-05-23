import pandas as pd
import numpy as np


def smart_chart_generator(df):

    charts = []

    if df is None or df.empty:
        return charts

    # CLEAN DATA
    df = df.replace([np.inf, -np.inf], np.nan)

    # REMOVE FULLY EMPTY COLUMNS
    df = df.dropna(axis=1, how="all")

    # DETECT COLUMNS
    numeric_columns = df.select_dtypes(
        include=["int64", "float64"]
    ).columns.tolist()

    categorical_columns = df.select_dtypes(
        include=["object"]
    ).columns.tolist()

    # REMOVE BAD COLUMNS
    categorical_columns = [
        col for col in categorical_columns
        if "unnamed" not in col.lower()
    ]

    numeric_columns = [
        col for col in numeric_columns
        if "unnamed" not in col.lower()
    ]

    # LIMIT DATA SIZE
    preview_df = df.head(100)

    # -------------------------
    # BAR CHART
    # -------------------------
    if (
        len(categorical_columns) > 0
        and len(numeric_columns) > 0
    ):

        charts.append({
            "chart_type": "bar",
            "title": f"{numeric_columns[0]} by {categorical_columns[0]}",
            "x": categorical_columns[0],
            "y": numeric_columns[0]
        })

    # -------------------------
    # PIE CHART
    # -------------------------
    if (
        len(categorical_columns) > 0
        and len(numeric_columns) > 0
    ):

        unique_count = preview_df[categorical_columns[0]].nunique()

        if unique_count <= 10:

            charts.append({
                "chart_type": "pie",
                "title": f"{categorical_columns[0]} Distribution",
                "x": categorical_columns[0],
                "y": numeric_columns[0]
            })

    # -------------------------
    # HISTOGRAM
    # -------------------------
    for column in numeric_columns[:2]:

        charts.append({
            "chart_type": "histogram",
            "title": f"{column} Distribution",
            "x": column
        })

    # -------------------------
    # SCATTER PLOT
    # -------------------------
    if len(numeric_columns) >= 2:

        charts.append({
            "chart_type": "scatter",
            "title": f"{numeric_columns[0]} vs {numeric_columns[1]}",
            "x": numeric_columns[0],
            "y": numeric_columns[1]
        })

    # -------------------------
    # LINE CHART
    # -------------------------
    date_columns = []

    for col in df.columns:

        try:
            pd.to_datetime(df[col])
            date_columns.append(col)
        except:
            pass

    if (
        len(date_columns) > 0
        and len(numeric_columns) > 0
    ):

        charts.append({
            "chart_type": "line",
            "title": f"{numeric_columns[0]} Trend Over Time",
            "x": date_columns[0],
            "y": numeric_columns[0]
        })

    # -------------------------
    # AREA CHART
    # -------------------------
    if len(numeric_columns) >= 2:

        charts.append({
            "chart_type": "area",
            "title": f"{numeric_columns[0]} & {numeric_columns[1]} Analysis",
            "x": numeric_columns[0],
            "y": numeric_columns[1]
        })

    return charts


# IMPORTANT
# Compatibility wrapper
def generate_charts(df):
    return smart_chart_generator(df)