current_dataset = None


def set_dataset(df, filename, metadata):

    global current_dataset

    current_dataset = {
        "df": df,
        "filename": filename,
        "metadata": metadata
    }


def get_dataset():

    global current_dataset

    return current_dataset