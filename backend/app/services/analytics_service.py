import pandas as pd
import numpy as np


def generate_analytics(df: pd.DataFrame):

    analytics = {}

    # BASIC INFO
    analytics["rows"] = int(df.shape[0])
    analytics["columns"] = int(df.shape[1])

    # COLUMN TYPES
    numeric_columns = df.select_dtypes(include=np.number).columns.tolist()

    categorical_columns = df.select_dtypes(
        exclude=np.number
    ).columns.tolist()

    analytics["numeric_columns"] = numeric_columns

    analytics["categorical_columns"] = categorical_columns

    # MISSING VALUES
    missing = df.isnull().sum()

    analytics["missing_values"] = {
        col: int(val)
        for col, val in missing.items()
        if val > 0
    }

    # DUPLICATES
    analytics["duplicate_rows"] = int(df.duplicated().sum())

    # NUMERIC SUMMARY
    numeric_summary = {}

    for col in numeric_columns:

        numeric_summary[col] = {
            "mean": round(float(df[col].mean()), 2),
            "median": round(float(df[col].median()), 2),
            "min": round(float(df[col].min()), 2),
            "max": round(float(df[col].max()), 2),
            "std": round(float(df[col].std()), 2)
        }

    analytics["numeric_summary"] = numeric_summary

    # TOP CATEGORIES
    top_categories = {}

    for col in categorical_columns:

        top_categories[col] = (
            df[col]
            .astype(str)
            .value_counts()
            .head(5)
            .to_dict()
        )

    analytics["top_categories"] = top_categories

    # CORRELATIONS
    correlations = {}

    if len(numeric_columns) >= 2:

        corr_matrix = df[numeric_columns].corr()

        for col in numeric_columns:

            correlations[col] = {}

            for other_col in numeric_columns:

                if col != other_col:

                    correlations[col][other_col] = round(
                        float(corr_matrix.loc[col, other_col]),
                        2
                    )

    analytics["correlations"] = correlations

    # OUTLIER DETECTION
    outliers = {}

    for col in numeric_columns:

        q1 = df[col].quantile(0.25)

        q3 = df[col].quantile(0.75)

        iqr = q3 - q1

        lower = q1 - 1.5 * iqr

        upper = q3 + 1.5 * iqr

        count = df[
            (df[col] < lower) |
            (df[col] > upper)
        ].shape[0]

        outliers[col] = int(count)

    analytics["outliers"] = outliers

    return analytics