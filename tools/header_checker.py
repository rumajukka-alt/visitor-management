# --------------------------------
# Visitor Management System
# Version 0.1.1
# File: header_checker.py
# Copyright: BigJ @2026
# --------------------------------

import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
TEMPLATE_DIR = PROJECT_ROOT / "tools" / "templates"
VERSION_FILE = PROJECT_ROOT / "VERSION"

HEADER_MAP = {
    ".py": "Python_header.py",
    ".js": "JSX_header.jsx",
    ".jsx": "JSX_header.jsx",
    ".ts": "JSX_header.jsx",
    ".tsx": "JSX_header.jsx",
    ".sql": "SQL_header.sql",
    ".md": "Markdown_header.md",
    ".html": "HTML_header.html",
    ".htm": "HTML_header.html",
    ".json": "JSON_header.json",
    ".yml": "YAML_header.yml",
    ".yaml": "YAML_header.yml",
    ".bat": "BAT_header.bat",
}

EXCLUDED_DIRS = {
    ".git",
    ".vscode",
    "node_modules",
    "__pycache__",
    "dist",
    "build",
    ".venv",
    "venv"
}

EXCLUDED_FILES = {
    "package-lock.json"
}


def get_version():

    if VERSION_FILE.exists():

        return VERSION_FILE.read_text(
            encoding="utf-8"
        ).strip()

    return "0.0.0"


VERSION = get_version()


def validate_templates():

    missing = []

    for template in set(HEADER_MAP.values()):

        path = TEMPLATE_DIR / template

        if not path.exists():
            missing.append(template)
            continue

        content = path.read_text(
            encoding="utf-8"
        )

        if "{{filename}}" not in content:
            print(
                f"ERROR: Missing {{filename}} in {template}"
            )
            sys.exit(1)

        if "{{version}}" not in content:
            print(
                f"ERROR: Missing {{version}} in {template}"
            )
            sys.exit(1)

    if missing:

        print("\nERROR: Missing templates\n")

        for item in sorted(missing):
            print(item)

        sys.exit(1)


def should_skip(path: Path):

    if TEMPLATE_DIR in path.parents:
        return True

    if path.resolve() == Path(__file__).resolve():
        return True

    if path.name in EXCLUDED_FILES:
        return True

    for part in path.parts:

        if part in EXCLUDED_DIRS:
            return True

    return False


def load_template(ext):

    template_file = HEADER_MAP.get(ext)

    if template_file is None:
        return None

    template_path = TEMPLATE_DIR / template_file

    return template_path.read_text(
        encoding="utf-8"
    )


def get_expected_header(path: Path):

    template = load_template(path.suffix)

    if template is None:
        return None

    return (
        template
        .replace("{{filename}}", path.name)
        .replace("{{version}}", VERSION)
        .rstrip()
    )


def extract_header(content):

    lines = content.splitlines()

    return "\n".join(lines[:15])


def header_exists(content):

    header = extract_header(content)

    return (
        "Visitor Management System" in header
        and "File:" in header
        and "Copyright:" in header
    )


def file_line_valid(content, filename):

    expected = f"File: {filename}"

    for line in content.splitlines()[:15]:

        if "File:" in line:
            return expected in line

    return False


def check_file(path: Path):

    try:

        content = path.read_text(
            encoding="utf-8",
            errors="ignore"
        )

    except Exception:

        return "ERROR"

    if not header_exists(content):
        return "MISSING"

    if not file_line_valid(content, path.name):
        return "INVALID"

    return "OK"


def remove_existing_header(content):

    lines = content.splitlines()

    end_idx = None

    for idx, line in enumerate(lines[:20]):

        if "Copyright:" in line:

            end_idx = idx

            break

    if end_idx is None:
        return content

    body = lines[end_idx + 1:]

    while body and body[0].strip() == "":
        body.pop(0)

    while body and body[0].strip() in (
        "-->",
        "*/"
    ):
        body.pop(0)

    return "\n".join(body)


def fix_file(path: Path):

    expected_header = get_expected_header(path)

    if expected_header is None:
        return "SKIP"

    content = path.read_text(
        encoding="utf-8",
        errors="ignore"
    )

    if not header_exists(content):

        path.write_text(
            expected_header
            + "\n\n"
            + content,
            encoding="utf-8"
        )

        return "FIXED"

    body = remove_existing_header(content)

    path.write_text(
        expected_header
        + "\n\n"
        + body,
        encoding="utf-8"
    )

    return "FIXED"


def main():

    mode = "check"

    if "--fix" in sys.argv:
        mode = "fix"

    validate_templates()

    checked = 0
    ok = 0
    missing = 0
    invalid = 0
    fixed = 0

    print()
    print("Visitor Management Header Checker")
    print("--------------------------------")
    print(f"Mode: {mode}")

    if mode == "check":
        print("READ ONLY MODE")
        print("No files will be modified")

    print()

    for path in PROJECT_ROOT.rglob("*"):

        if not path.is_file():
            continue

        if should_skip(path):
            continue

        if path.suffix not in HEADER_MAP:
            continue

        checked += 1

        result = check_file(path)

        if mode == "check":

            if result == "OK":
                ok += 1
                print(f"OK       {path.relative_to(PROJECT_ROOT)}")

            elif result == "MISSING":
                missing += 1
                print(f"MISSING  {path.relative_to(PROJECT_ROOT)}")

            elif result == "INVALID":
                invalid += 1
                print(f"INVALID  {path.relative_to(PROJECT_ROOT)}")

        else:

            if result == "OK":

                ok += 1

                print(
                    f"OK       {path.relative_to(PROJECT_ROOT)}"
                )

            else:

                fix_file(path)

                fixed += 1

                print(
                    f"FIXED    {path.relative_to(PROJECT_ROOT)}"
                )

    print()
    print("Summary")
    print("--------------------------------")
    print(f"Checked : {checked}")
    print(f"OK      : {ok}")
    print(f"Missing : {missing}")
    print(f"Invalid : {invalid}")
    print(f"Fixed   : {fixed}")


if __name__ == "__main__":
    main()