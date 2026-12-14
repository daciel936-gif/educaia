from app.api.routes import health


def test_health_does_not_expose_secrets():
    handler = health()
    try:
        handler.send(None)
    except StopIteration as completed:
        response = completed.value
    else:
        raise AssertionError("Health handler unexpectedly yielded while running")

    assert response.status == "ok"
    assert "api_key" not in response.model_dump_json().lower()
