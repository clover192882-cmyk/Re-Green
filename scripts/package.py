"""Package only the Vite runtime, with portable forward-slash ZIP entries."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parents[1]
dist = root / 'dist'
release = root / 'releases' / 'Re-Green-play.zip'
release.parent.mkdir(exist_ok=True)
files = [dist / 'index.html', *(p for p in sorted((dist / 'assets').rglob('*')) if p.is_file())]
temporary = release.with_suffix('.tmp')
with ZipFile(temporary, 'w', ZIP_DEFLATED) as package:
    for path in files:
        if path.suffix not in {'.html', '.js', '.css', '.glb', '.png', '.webp', '.jpg', '.svg'}:
            raise ValueError(f'Check unexpected deployment asset {path}')
        package.write(path, path.relative_to(dist).as_posix())
with ZipFile(temporary) as package:
    if package.testzip() or 'index.html' not in package.namelist():
        raise RuntimeError('Release verification failed')
temporary.replace(release)
print(f'Verified {release.name} ({len(files)} files)')
