"""store profile photo and company logo images in the database

The Account page now uploads a small, resized copy of the image as a
data: URL, which doesn't fit in VARCHAR(512). Storing it in the database
(instead of the uploads folder) keeps it across Render redeploys, which
wipe the disk.

Revision ID: c0r1s2t3u4v5
Revises: b9q0r1s2t3u4
Create Date: 2026-12-13 00:00:00.000000

"""
from typing import Sequence, Union

from alembic import op

# revision identifiers, used by Alembic.
revision: str = 'c0r1s2t3u4v5'
down_revision: Union[str, None] = 'b9q0r1s2t3u4'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("ALTER TABLE business_profiles ALTER COLUMN profile_photo_url TYPE TEXT")
    op.execute("ALTER TABLE business_profiles ALTER COLUMN company_logo_url TYPE TEXT")


def downgrade() -> None:
    # Images longer than 512 characters can't go back; clear them first.
    op.execute("UPDATE business_profiles SET profile_photo_url = NULL WHERE length(profile_photo_url) > 512")
    op.execute("UPDATE business_profiles SET company_logo_url = NULL WHERE length(company_logo_url) > 512")
    op.execute("ALTER TABLE business_profiles ALTER COLUMN profile_photo_url TYPE VARCHAR(512)")
    op.execute("ALTER TABLE business_profiles ALTER COLUMN company_logo_url TYPE VARCHAR(512)")
