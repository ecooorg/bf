# Mosaic ImmoGR transfer bundle

Copy the contents of `data/archive_mosaic/immogr/` into `Mosaic/data/immogr/`, merging folders and overwriting same-path files. These files were verified as missing or different in Mosaic. The outer `archive_mosaic` folder and `TRANSFER_MANIFEST.json` are migration aids, not runtime data.

Included: locality manifests, source registries, document indexes, extracted texts referenced by the locality archive, archive collector state files, registry manifest, and official GWR snapshot/manifest.

Excluded: raw manual-upload packages, original images, staging-only property/export files, backups, recovery files, diagnostic runs, candidate/review datasets, and historical reports. They are not required by the current locality-search read path.

No source runtime files are moved or deleted; this is an additional migration bundle.
