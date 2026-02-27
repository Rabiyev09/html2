import requests
import json
url = "https://api.openai.com/v1/chat/completions"

headers = {
    "Content-Type": "application/json",
}

data = {
    "model": "gpt-4o-mini",
    "messages": [
        {"role": "user", "content": "Обьясни, что такое токен в LLM"},
    ]
}

response = requests.post(url, headers=headers, json=data)

result = response.json()

print(result["choices"][0]["message"]["content"])

##print(json.dumps(result, indent=2, ensure_ascii=False))