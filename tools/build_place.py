"""Đóng gói code trong src/ thành file DontCastAShadow.rbxlx mở thẳng bằng Roblox Studio.

Không cần cài Rojo. Cấu trúc giống default.project.json:
  src/shared  -> ReplicatedStorage/Shared
  src/server  -> ServerScriptService/Server
  src/client  -> StarterPlayer/StarterPlayerScripts/Client

Chạy: python3 tools/build_place.py
"""

from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "DontCastAShadow.rbxlx"

_counter = 0


def _ref():
    global _counter
    _counter += 1
    return f"RBX{_counter:08X}"


def _item(class_name, name, children="", extra=""):
    return (
        f'<Item class="{class_name}" referent="{_ref()}">'
        f'<Properties><string name="Name">{escape(name)}</string>{extra}</Properties>'
        f"{children}</Item>\n"
    )


def _script(path):
    source = path.read_text(encoding="utf-8")
    if "]]>" in source:
        raise ValueError(f"{path} chứa ']]>' nên không đặt được vào CDATA")
    stem = path.name.removesuffix(".luau")
    if stem.endswith(".server"):
        class_name, name = "Script", stem.removesuffix(".server")
    elif stem.endswith(".client"):
        class_name, name = "LocalScript", stem.removesuffix(".client")
    else:
        class_name, name = "ModuleScript", stem
    extra = f'<ProtectedString name="Source"><![CDATA[{source}]]></ProtectedString>'
    return _item(class_name, name, extra=extra)


def _folder(path, name):
    children = ""
    for child in sorted(path.iterdir()):
        if child.is_dir():
            children += _folder(child, child.name)
        elif child.suffix == ".luau":
            children += _script(child)
    return _item("Folder", name, children)


def build():
    src = ROOT / "src"
    body = (
        _item("Workspace", "Workspace")
        + _item("Lighting", "Lighting", extra='<token name="Technology">4</token>')
        + _item("ReplicatedStorage", "ReplicatedStorage", _folder(src / "shared", "Shared"))
        + _item("ServerScriptService", "ServerScriptService", _folder(src / "server", "Server"))
        + _item(
            "StarterPlayer",
            "StarterPlayer",
            _item("StarterPlayerScripts", "StarterPlayerScripts", _folder(src / "client", "Client")),
        )
    )
    xml = (
        '<roblox xmlns:xmime="http://www.w3.org/2005/05/xmlmime" '
        'xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" '
        'xsi:noNamespaceSchemaLocation="http://www.roblox.com/roblox.xsd" version="4">\n'
        f"{body}</roblox>\n"
    )
    OUTPUT.write_text(xml, encoding="utf-8")
    print(f"Đã tạo {OUTPUT.relative_to(ROOT)}")


if __name__ == "__main__":
    build()
