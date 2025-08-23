const API_URL = "http://127.0.0.1:8001/api/predict/";

export async function predict(data) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "content-type": "applicationjson"},
        body: JSON.stringify({ data }),

})
    if (!response.ok) {
        throw new Error("Prediction request failed")
    }
    return await response.json()
}

