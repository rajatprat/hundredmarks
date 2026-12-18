from pathlib import Path
import shutil
site=Path(__file__).resolve().parents[1]/'site/cbse'
for grade in (8,9):
 p=site/f'class-{grade}'
 if p.exists():shutil.rmtree(p)
