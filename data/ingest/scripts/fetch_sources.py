import requests
import json

def fetch_data(source_url):
    try:
        response = requests.get(source_url)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as e:
        print(f"Error fetching data from {source_url}: {e}")
        return None

def main():
    sources = [
        "https://api.example.com/economic_data",
        "https://api.example.com/salary_data",
        "https://api.example.com/demand_data",
        "https://api.example.com/hiring_data"
    ]

    all_data = {}
    
    for source in sources:
        data = fetch_data(source)
        if data:
            all_data[source] = data

    with open('data/ingest/raw/combined_data.json', 'w') as outfile:
        json.dump(all_data, outfile, indent=4)

if __name__ == "__main__":
    main()