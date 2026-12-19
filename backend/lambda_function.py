import json
import base64

try:
    from .url_analyzer import analyze_url
except ImportError:
    from url_analyzer import analyze_url


def lambda_handler(event, context):

    # Get HTTP method
    method = (
        event.get("requestContext", {})
        .get("http", {})
        .get("method")
        or event.get("httpMethod", "POST")
    )

    # CORS preflight request
    if method == "OPTIONS":
        return response(200, {"message": "CORS preflight successful"})

    # Health check
    if method == "GET":
        return response(200, {
            "message": "CyberShield AWS Lambda is running"
        })

    if method != "POST":
        return response(405, {
            "error": "Method not allowed"
        })

    try:
        body = event.get("body")

        if event.get("isBase64Encoded") and body:
            body = base64.b64decode(body).decode("utf-8")

        if isinstance(body, str):
            body = json.loads(body)

        if not isinstance(body, dict):
            return response(400, {
                "error": "Invalid request body"
            })

        url = body.get("url")

        if not isinstance(url, str) or not url.strip():
            return response(400, {
                "error": "A valid URL is required"
            })

        result = analyze_url(url)

        if "error" in result:
            return response(400, result)

        return response(200, result)

    except (json.JSONDecodeError, UnicodeDecodeError):
        return response(400, {
            "error": "Invalid JSON request"
        })

    except Exception:
        return response(500, {
            "error": "Internal server error"
        })


def response(status_code, body):

    return {
        "statusCode": status_code,
        "headers": {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type"
        },
        "body": json.dumps(body)
    }