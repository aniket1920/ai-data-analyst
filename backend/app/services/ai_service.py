from app.services.groq_service import (
    generate_ai_response
)

from app.services.dataset_service import (
    get_dataset
)


def generate_dataset_summary():

    dataset = get_dataset()

    df = dataset["dataframe"]

    if df is None:

        return "No dataset uploaded."

    metadata = dataset["metadata"]

    prompt = f"""
    You are a senior data analyst.

    Analyze this dataset metadata:

    Rows:
    {metadata["rows"]}

    Columns:
    {metadata["column_names"]}

    Data Types:
    {metadata["data_types"]}

    Missing Values:
    {metadata["missing_values"]}

    Sample Rows:
    {metadata["sample_rows"]}

    Generate:
    1. Dataset purpose
    2. Key columns
    3. Trends
    4. Possible anomalies
    5. Business insights
    6. Recommended charts

    Keep response concise and professional.
    """

    response = generate_ai_response(
        prompt
    )

    return response


def ask_dataset_question(question):

    dataset = get_dataset()

    df = dataset["dataframe"]

    if df is None:

        return "No dataset uploaded."

    metadata = dataset["metadata"]

    prompt = f"""
    You are an expert data analyst.

    Dataset Metadata:
    {metadata}

    User Question:
    {question}

    Rules:
    - Give analytical answers
    - Use actual dataset context
    - Be concise
    - Explain reasoning clearly
    """

    response = generate_ai_response(
        prompt
    )

    return response