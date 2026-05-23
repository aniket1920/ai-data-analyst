import pandas as pd


def parse_file(file_path, file_extension):

    if file_extension == "csv":

        df = pd.read_csv(file_path)

    elif file_extension == "xlsx":

        df = pd.read_excel(file_path)

    else:

        raise Exception("Unsupported file type")

    return df