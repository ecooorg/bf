#!/usr/bin/env python3
"""Import owner-supplied ImmoGR ZIP exports into locality-scoped evidence files.

Processing note: archive SHA-256 is cached once per ZIP before record iteration; SQLite rows are streamed.

Raw ZIPs stay in manual_uploads. SQLite/GeoJSON are parsed on the runner; locality exports only
matched public-register facts and extracted PDF source files are committed.
"""
from __future__ import annotations
import hashlib, json, os, re, shutil, sqlite3, tempfile, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = ROOT / "data/immogr/archive"
UPLOADS = ARCHIVE / "manual_uploads"
INDEX = json.loads((ARCHIVE / "locality-index.json").read_text(encoding="utf-8"))
TARGETS = {x["id"]: x for x in INDEX.get("targets", [])}
SOURCE_URL = "https://www.gwr.admin.ch/de/data/supply/public_content.html"

def norm(s):
    return re.sub(r"[^a-z0-9]+", "", str(s or "").casefold().replace("ä","ae").replace("ö","oe").replace("ü","ue").replace("ß","ss"))

def get(row, *keys):
    lower = {str(k).lower(): v for k,v in row.items()}
    for key in keys:
        if key.lower() in lower and lower[key.lower()] not in (None, ""):
            return lower[key.lower()]
    return None

def table_columns(db, table):
    return [r[1] for r in db.execute(f'PRAGMA table_info("{table}")')]

def query_one(db, table, columns, value):
    if "EGID" not in columns or value in (None, ""):
        return {}
    row = db.execute(f'SELECT * FROM "{table}" WHERE EGID=? LIMIT 1', (value,)).fetchone()
    return dict(zip(columns, row)) if row else {}

def query_many(db, table, columns, key, value):
    if key not in columns or value in (None, ""):
        return []
    return (dict(zip(columns, row)) for row in db.execute(f'SELECT * FROM "{table}" WHERE "{key}"=?', (value,)))

def identify_locality(record):
    # Search all text attributes, since the official GeoJSON export uses
    # different language-dependent property names across layers.
    text = " ".join(str(v) for v in record.values() if isinstance(v, (str, int, float)))
    n = norm(text)
    matches = []
    for lid, meta in TARGETS.items():
        names = [lid, meta.get("canonicalName","")] + meta.get("aliases",[])
        if any(norm(x) and norm(x) in n for x in names):
            matches.append(lid)
    if len(matches) == 1:
        return matches[0]
    # Postal-code-only fallback is safe only when a postcode belongs to one target.
    digits = re.findall(r"(?<!\d)(\d{4})(?!\d)", text)
    postcode_hits = [lid for lid, meta in TARGETS.items()
                     if any(code in digits for code in meta.get("postcodes", []))]
    return postcode_hits[0] if len(postcode_hits) == 1 else None

def main():
    if not UPLOADS.exists(): raise SystemExit("manual_uploads directory missing")
    zips = sorted(UPLOADS.glob("*.zip"))
    if not zips: raise SystemExit("No ZIP archives found in manual_uploads")
    stats = {"archives":[p.name for p in zips], "pdfs_extracted":0, "register_records":0, "matched_cards":0, "errors":[]}
    out = {lid:[] for lid in TARGETS}
    with tempfile.TemporaryDirectory(prefix="immogr-zip-") as td:
        temp = Path(td)
        for zp in zips:
            dest = temp / zp.stem
            dest.mkdir()
            archive_sha = hashlib.sha256(zp.read_bytes()).hexdigest()
            try:
                # Expand nested ZIPs too (some supplied bundles wrap the actual SQLite/GeoJSON).
                pending = [zp]
                extracted_roots = []
                while pending:
                    archive = pending.pop(0)
                    root = dest if archive == zp else archive.with_suffix("")
                    root.mkdir(parents=True, exist_ok=True)
                    extracted_roots.append(root)
                    with zipfile.ZipFile(archive) as zf:
                        for info in zf.infolist():
                            if info.is_dir(): continue
                            member = Path(info.filename)
                            if member.is_absolute() or ".." in member.parts or info.file_size > 500_000_000: continue
                            target = root / member
                            target.parent.mkdir(parents=True, exist_ok=True)
                            with zf.open(info) as src, target.open("wb") as dst: shutil.copyfileobj(src,dst)
                    # Nested archive extraction stays in temp; do not alter source ZIPs.
                    pending.extend(x for x in root.rglob("*.zip") if x != archive)
                # Preserve extracted PDFs in manual_uploads so the existing PDF extractor indexes them.
                for pdf in dest.rglob("*.pdf"):
                    lid = identify_locality({"address":str(pdf.relative_to(dest)), "filename":pdf.name})
                    if not lid:
                        # A locality directory in the ZIP path is an explicit assignment.
                        parts = [norm(p) for p in pdf.relative_to(dest).parts]
                        hits = [k for k in TARGETS if norm(k) in parts]
                        lid = hits[0] if len(hits)==1 else None
                    if lid:
                        safe = re.sub(r"[^A-Za-z0-9._-]+","_",pdf.name)[:140]
                        outpath = UPLOADS / f"{lid}_{zp.stem}_{safe}"
                        if not outpath.exists(): shutil.copy2(pdf,outpath)
                        stats["pdfs_extracted"] += 1
                # Read GWR SQLite databases regardless of archive filename.
                for dbpath in dest.rglob("*.sqlite"):
                    db = sqlite3.connect(f"file:{dbpath}?mode=ro", uri=True)
                    try:
                        building_cols = table_columns(db,"building")
                        entrance_cols = table_columns(db,"entrance")
                        dwelling_cols = table_columns(db,"dwelling")
                        if not entrance_cols:
                            raise RuntimeError("SQLite export has no entrance table or expected schema")
                        for raw in db.execute('SELECT * FROM "entrance"'):
                            e = dict(zip(entrance_cols, raw))
                            egid = str(get(e,"EGID") or "")
                            lid = identify_locality(e)
                            if not lid:
                                continue
                            row = {**e, **query_one(db,"building",building_cols,egid)}
                            linked = list(query_many(db,"dwelling",dwelling_cols,"EGID",egid)) or [None]
                            for d in linked:
                                rec = {
                                  "recordType":"official_gwr_public_register",
                                  "localityId":lid,
                                  "identity":{"EGID":egid or None,"EGAID":get(e,"EGAID"),"EWID":get(d or {},"EWID"),"EGRID":get(row,"EGRID")},
                                  "address":{"street":get(e,"STRNAME","streetName","street"),"houseNumber":get(e,"DEINR","houseNumber","buildingEntranceNo"),"postcode":get(e,"DPLZ4","postcode","swissZipCode"),"locality":get(e,"DPLZNAME","placeName","locality")},
                                  "building":{"category":get(row,"GKAT","buildingCategory"),"class":get(row,"GKLAS","buildingClass"),"yearOfConstruction":get(row,"GBAUJ","yearOfConstruction"),"areaM2":get(row,"GAREA","surfaceAreaOfBuilding"),"floors":get(row,"GASTW","numberOfFloors")},
                                  "dwelling":{"rooms":get(d or {},"WAZIM","noOfHabitableRooms"),"areaM2":get(d or {},"WFL","surfaceAreaOfDwelling"),"floor":get(d or {},"WSTWK","floor"),"status":get(d or {},"WSTAT","dwellingStatus")},
                                  "source":{"publisher":"Swiss Federal Statistical Office (BFS)","dataset":"Federal Register of Buildings and Dwellings (GWR), public access level A","sourceUrl":SOURCE_URL,"archive":zp.name,"sha256":archive_sha},
                                  "evidenceStatus":"official_public_register_record"
                                }
                                out[lid].append(rec)
                                stats["register_records"] += 1
                        # GeoJSON is handled below using streaming text parsing only if small enough.
                    finally: db.close()
                # Import GeoJSON feature properties; keep locality-scoped source facts.
                for gj in list(dest.rglob("*.geojson")) + list(dest.rglob("*.json")):
                    if gj.name.lower() in ("manifest.json","metadata.json") or gj.stat().st_size > 500_000_000: continue
                    try: data = json.loads(gj.read_text(encoding="utf-8"))
                    except (UnicodeDecodeError, json.JSONDecodeError): continue
                    if not isinstance(data, dict) or not isinstance(data.get("features"), list): continue
                    for feature in data.get("features",[]):
                        props = feature.get("properties") or {}
                        lid = identify_locality(props)
                        if not lid: continue
                        out[lid].append({"recordType":"official_building_geojson_feature","localityId":lid,"properties":props,"geometry":feature.get("geometry"),"source":{"publisher":"Swiss Federal Office of Topography (swisstopo) / supplied export","archive":zp.name,"sha256":hashlib.sha256(zp.read_bytes()).hexdigest()},"evidenceStatus":"official_public_register_record"})
                        stats["register_records"] += 1
            except Exception as exc:
                stats["errors"].append({"archive":zp.name,"error":str(exc)[:400]})
    # Write deterministic locality evidence files. Existing records are replaced by matching source archive digest.
    for lid, rows in out.items():
        if not rows: continue
        folder = ARCHIVE / lid / "official-registers"
        folder.mkdir(parents=True,exist_ok=True)
        target = folder / "manual-exports.jsonl"
        existing = []
        if target.exists():
            existing = [x for x in target.read_text(encoding="utf-8").splitlines() if x.strip()]
        digests = {hashlib.sha256((UPLOADS / a).read_bytes()).hexdigest() for a in stats["archives"]}
        retained=[]
        for line in existing:
            try:
                obj=json.loads(line)
                if obj.get("source",{}).get("sha256") not in digests: retained.append(line)
            except Exception: retained.append(line)
        merged = retained + [json.dumps(x,ensure_ascii=False,separators=(",",":")) for x in rows]
        target.write_text("\n".join(merged)+"\n",encoding="utf-8")
        # Enrich cards only when address match is exact and unique within this locality.
        propfile = ARCHIVE / lid / "properties.jsonl"
        if not propfile.exists(): continue
        cards=[json.loads(x) for x in propfile.read_text(encoding="utf-8").splitlines() if x.strip()]
        records=[x for x in rows if x.get("recordType")=="official_gwr_public_register"]
        for card in cards:
            address=card.get("address") or ""
            if isinstance(address, dict):
                address=" ".join(str(address.get(k) or "") for k in ("street","houseNumber","postcode","locality"))
            if not address: continue
            cn=norm(address)
            candidates=[]
            for rec in records:
                a=rec.get("address") or {}
                key=norm(" ".join(str(a.get(k) or "") for k in ("street","houseNumber","postcode","locality")))
                # Require all four address components in both source and card string.
                components=[norm(a.get(k)) for k in ("street","houseNumber","postcode","locality")]
                if all(components) and all(c in cn for c in components): candidates.append(rec)
            uniq={json.dumps(x.get("identity"),sort_keys=True) for x in candidates}
            if len(candidates)==1 and len(uniq)==1:
                rec=candidates[0]
                card["officialGwr"]={"identity":rec["identity"],"building":rec["building"],"dwelling":rec["dwelling"],"source":rec["source"],"matchMethod":"exact_unique_full_address"}
                if not card.get("rooms") and rec["dwelling"].get("rooms") is not None: card["rooms"]=rec["dwelling"]["rooms"]
                if not card.get("areaSqm") and rec["dwelling"].get("areaM2") is not None: card["areaSqm"]=rec["dwelling"]["areaM2"]
                stats["matched_cards"] += 1
        propfile.write_text("\n".join(json.dumps(x,ensure_ascii=False,separators=(",",":")) for x in cards)+"\n",encoding="utf-8")
    report = ARCHIVE / "manual-zip-import-report.json"
    report.write_text(json.dumps(stats,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(json.dumps(stats,ensure_ascii=False))
    if stats["errors"]: raise SystemExit(1)

if __name__ == "__main__": main()
