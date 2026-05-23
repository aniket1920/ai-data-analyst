def generate_metadata(df):

    metadata = {
        "rows": df.shape[0],
        "columns": df.shape[1],
        "column_names": list(df.columns),
        "data_types": {
            col: str(dtype)
            for col, dtype in df.dtypes.items()
        },
        "missing_values": df.isnull().sum().to_dict(),
        "sample_rows": df.head(5).fillna("").to_dict(
            orient="records"
        )
    }

    return metadata