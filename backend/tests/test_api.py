# --------------------------------
# Visitor Management System
# Version 0.1.1
# File: test_api.py
# Copyright: BigJ @2026
# --------------------------------


import requests


BASE_URL = "http://127.0.0.1:8000"


def check_endpoint(path):

    try:

        response = requests.get(
            f"{BASE_URL}{path}"
        )

        if response.status_code == 200:

            print(
                f"[PASS] {path} -> {response.status_code}"
            )

            return True

        print(
            f"[FAIL] {path} -> {response.status_code}"
        )

        return False

    except Exception as e:

        print(
            f"[FAIL] {path} -> {str(e)}"
        )

        return False


def run_tests():

    print()
    print("API Validation")
    print("--------------")

    results = []

    results.append(
        check_endpoint("/")
    )

    results.append(
        check_endpoint("/visitors")
    )

    results.append(
        check_endpoint("/visitors/count")
    )

    results.append(
        check_endpoint("/hosts")
    )

    results.append(
        check_endpoint("/visits")
    )

    results.append(
        check_endpoint("/nda/active")
    )

    results.append(
        check_endpoint("/signatures")
    )

    print()

    if all(results):

        print("TC-API-001 PASS")

    else:

        print("TC-API-001 FAIL")


if __name__ == "__main__":

    run_tests()