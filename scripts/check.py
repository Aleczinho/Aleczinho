from pathlib import Path
import re
import xml.etree.ElementTree as ET

for path in Path("assets").rglob("*.svg"):
    root = ET.parse(path).getroot()
    assert root.tag == "{http://www.w3.org/2000/svg}svg" and root.get("viewBox"), path
    assert root.find("{*}title") is not None, path
    for elem in root.iter():
        assert elem.tag.split("}")[-1].lower() not in ("script", "foreignobject", "iframe"), path
        for key, value in elem.attrib.items():
            key = key.split("}")[-1].lower()
            assert not key.startswith("on"), path
            if key in ("href", "src"):
                assert value.startswith("#"), path
    assert not re.search(r"@import|url\(\s*[^#\s]", path.read_text("utf8"), re.I), path

for name in ("README.md", "README.pt-BR.md"):
    text = Path(name).read_text("utf8")
    for image in re.findall(r"<img\b[^>]*>", text):
        assert 'alt="' in image, image
    for link in re.findall(r'(?:srcset="|src="|href="|\]\()([^")]+)', text):
        if not link.startswith("https://"):
            assert Path(link).is_file(), link
    print(name, "OK")